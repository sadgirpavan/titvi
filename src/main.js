import { Capacitor, SystemBars, registerPlugin } from "@capacitor/core";
import { App } from "@capacitor/app";
import { LocalNotifications } from "@capacitor/local-notifications";
import { Filesystem, Directory } from "@capacitor/filesystem";
import { Share } from "@capacitor/share";
import * as fb from "./fb.js";
import { iceServers } from "./firebase-config.js";
import { boot } from "./app.js";

const native = Capacitor.isNativePlatform();
// Clock and battery icons: light on dark themes, dark on light ones.
window.gappBars = dark => { if (native) SystemBars?.setStyle?.({ style: dark ? "DARK" : "LIGHT" })?.catch?.(() => {}); };
// Bytes moved by the phone so far; the page turns two readings into a speed.
if (native) { const net = registerPlugin("NetSpeed"); window.gappNet = async () => (await net.read()).bytes;
  // Status video: the phone's own chip makes it small (first 2 minutes, one file).
  const sec = registerPlugin("Secure"); window.gappSecure = on => sec.set({ on: !!on }).catch(() => {}); window.gappAppSet = () => sec.appSettings().catch(() => {}); window.gappPerms = () => sec.perms();
  const vq = registerPlugin("VideoSqueeze");
  window.gappVideo = {
    async pick(onP, o = {}) {
      const h = await vq.addListener("progress", e => onP(e.p));
      try {
        const r = await vq.pick({ maxMs: o.maxMs || 120000, height: 640, bitrate: o.bitrate || 800000, cam: !!o.cam });
        const b = await (await fetch(Capacitor.convertFileSrc("file://" + r.path))).blob();
        return { b: new Blob([b], { type: "video/mp4" }), d: r.ms / 1000, long: r.long };
      } finally { h.remove(); }
    },
    // Trim: pick or record, get the length and a strip of frames, then squeeze only [startMs, endMs].
    choose: o => vq.choose({ maxMs: o.maxMs || 120000, cam: !!o.cam }),
    async squeezeChosen(onP, o = {}) {
      const h = await vq.addListener("progress", e => onP(e.p));
      try {
        const r = await vq.squeezeChosen({ maxMs: o.maxMs || 120000, height: 640, bitrate: o.bitrate || 800000, startMs: Math.round(o.startMs || 0), endMs: Math.round(o.endMs || 0), speed: o.speed || 1, mute: !!o.mute });
        const b = await (await fetch(Capacitor.convertFileSrc("file://" + r.path))).blob();
        return { b: new Blob([b], { type: "video/mp4" }), d: r.ms / 1000, long: r.long };
      } finally { h.remove(); }
    },
    cancel: () => vq.cancel(),
  };
}
let nid = 1, allowed = false;
window.gappMedia = fb.media;
window.gappShareText = async text => { await Share.share({ text }).catch(() => {}); };
window.gappShare = async (uri, title) => { await Share.share({ title, files: [uri] }).catch(() => {}); };
boot({
  fb, iceServers, native,
  async askNotify() {
    if (!native) return;
    try {
      allowed = (await LocalNotifications.requestPermissions()).display === "granted";
      if (allowed) {
        await LocalNotifications.createChannel({ id: "msg", name: "Messages", importance: 4, visibility: 0 });
        await LocalNotifications.createChannel({ id: "call", name: "Calls", importance: 5, visibility: 1 });
      }
    } catch { allowed = false; }
  },
  notify(title, body, room, call) {
    if (!allowed) return;
    LocalNotifications.schedule({ notifications: [{ id: nid++, title, body, channelId: call ? "call" : "msg", extra: { room } }] }).catch(() => {});
  },
  // Android opens its own list: save to Files or Drive, or open in another app.
  async saveFile(name, data) {
    if (!native) { const a = document.createElement("a"); a.href = data; a.download = name; a.click(); return; }
    const f = await Filesystem.writeFile({ path: name, data: data.slice(data.indexOf(",") + 1), directory: Directory.Cache });
    await Share.share({ title: name, files: [f.uri] }).catch(() => {});
  },
  onOpen(fn) { if (native) LocalNotifications.addListener("localNotificationActionPerformed", e => fn(e.notification?.extra?.room)); },
  onBack(fn) { if (native) App.addListener("backButton", () => { if (!fn()) App.minimizeApp(); }); }
});

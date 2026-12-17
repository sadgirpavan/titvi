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
if (native) { const net = registerPlugin("NetSpeed"); window.gappNet = async () => (await net.read()).bytes; }
let nid = 1, allowed = false;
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

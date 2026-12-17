import { Capacitor, SystemBars } from "@capacitor/core";
import { App } from "@capacitor/app";
import { LocalNotifications } from "@capacitor/local-notifications";
import * as fb from "./fb.js";
import { iceServers } from "./firebase-config.js";
import { boot } from "./app.js";

const native = Capacitor.isNativePlatform();
// Clock and battery icons: light on dark themes, dark on light ones.
window.gappBars = dark => { if (native) SystemBars?.setStyle?.({ style: dark ? "DARK" : "LIGHT" })?.catch?.(() => {}); };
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
  onOpen(fn) { if (native) LocalNotifications.addListener("localNotificationActionPerformed", e => fn(e.notification?.extra?.room)); },
  onBack(fn) { if (native) App.addListener("backButton", () => { if (!fn()) App.minimizeApp(); }); }
});

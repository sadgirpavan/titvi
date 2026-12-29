package com.sadgirpavan.titvi.app;

import android.content.Intent;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.os.Build;
import android.util.Base64;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

// टिटवी म्युझिक: फोनमधली गाणी स्क्रीन बंद असतानाही चालू राहावीत म्हणून (आवाज WebView मधूनच येतो).
// YouTube च्या गाण्यांसाठी हे कधीच वापरलं जात नाही (src/music-bg.js पाहा).
@CapacitorPlugin(name = "TitviMusic")
public class TitviMusicPlugin extends Plugin {
  private static TitviMusicPlugin me;

  @Override
  public void load() { me = this; }

  // लॉक स्क्रीन / सूचनेवरचं बटण → ॲपमधला प्लेअर
  static void action(String a, long posMs) {
    final TitviMusicPlugin p = me;
    if (p == null) return;
    JSObject o = new JSObject();
    o.put("a", a);
    if (posMs >= 0) o.put("pos", posMs / 1000.0);
    p.notifyListeners("action", o);
  }

  private static String cut(String s, int n) { return s == null ? "" : s.length() > n ? s.substring(0, n) : s; }

  @PluginMethod
  public void update(PluginCall call) {
    final String title = cut(call.getString("title", ""), 160), artist = cut(call.getString("artist", ""), 120), art = call.getString("art");
    final boolean playing = Boolean.TRUE.equals(call.getBoolean("playing", false));
    final double pos = call.getDouble("pos", 0.0), dur = call.getDouble("dur", 0.0), speed = call.getDouble("speed", 1.0);
    Bitmap b = null;
    if (art != null && art.length() < 700000) {
      try { byte[] d = Base64.decode(art.substring(art.indexOf(',') + 1), Base64.DEFAULT); b = BitmapFactory.decodeByteArray(d, 0, d.length); } catch (Exception e) { b = null; }
    }
    final Bitmap bmp = b;
    getActivity().runOnUiThread(() -> {
      TitviMusicService.set(title, artist, playing, (long) (pos * 1000), (long) (dur * 1000), (float) speed, art != null, bmp);
      JSObject r = new JSObject();
      try {
        if (TitviMusicService.me != null) TitviMusicService.me.show();
        else if (playing) {
          Intent i = new Intent(getContext(), TitviMusicService.class);
          if (Build.VERSION.SDK_INT >= 26) getContext().startForegroundService(i); else getContext().startService(i);
        }
        r.put("ok", true);
      } catch (Exception e) { r.put("ok", false); r.put("err", String.valueOf(e.getMessage())); }
      call.resolve(r);
    });
  }

  @PluginMethod
  public void stop(PluginCall call) {
    getActivity().runOnUiThread(() -> { TitviMusicService.end(); call.resolve(); });
  }

  @Override
  protected void handleOnDestroy() { TitviMusicService.end(); if (me == this) me = null; }
}

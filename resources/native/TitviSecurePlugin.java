package com.sadgirpavan.titvi.app;

import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.os.Build;
import android.view.WindowManager;
import androidx.core.app.NotificationCompat;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

// टिटवी: लॉक/लपवलेले चॅट उघडे असताना स्क्रीनशॉट, स्क्रीन रेकॉर्डिंग बंद आणि रीसेंट ॲप्समध्ये मजकूर लपलेला.
@CapacitorPlugin(name = "TitviSecure")
public class TitviSecurePlugin extends Plugin {
  @PluginMethod
  public void secure(PluginCall call) {
    final boolean on = Boolean.TRUE.equals(call.getBoolean("on", false));
    getActivity().runOnUiThread(() -> {
      if (on) getActivity().getWindow().addFlags(WindowManager.LayoutParams.FLAG_SECURE);
      else getActivity().getWindow().clearFlags(WindowManager.LayoutParams.FLAG_SECURE);
      call.resolve();
    });
  }

  // फोनच्या स्क्रीनवरचा आयकॉन बदला (AndroidManifest मधले activity-alias; tools/icons.py पाहा)
  private static final String[] ICONS = { "t1", "t2", "t3", "t4", "t5", "t6", "t7", "t8", "t9", "t10", "t11", "t12", "t13", "t14", "t15", "h1", "h2", "h3", "h4", "bird" };

  @PluginMethod
  public void setIcon(PluginCall call) {
    final String name = call.getString("name", "t7");
    if (!java.util.Arrays.asList(ICONS).contains(name)) { call.reject("unknown icon"); return; }
    try {
      PackageManager pm = getContext().getPackageManager();
      String pkg = MainActivity.class.getPackage().getName();
      // आधी नवीन चालू, मग जुने बंद — म्हणजे आयकॉन कधीच गायब होत नाही
      pm.setComponentEnabledSetting(new ComponentName(getContext(), pkg + ".Icon_" + name), PackageManager.COMPONENT_ENABLED_STATE_ENABLED, PackageManager.DONT_KILL_APP);
      for (String k : ICONS) {
        if (!k.equals(name)) pm.setComponentEnabledSetting(new ComponentName(getContext(), pkg + ".Icon_" + k), PackageManager.COMPONENT_ENABLED_STATE_DISABLED, PackageManager.DONT_KILL_APP);
      }
      call.resolve();
    } catch (Exception e) { call.reject("icon: " + e.getMessage()); }
  }

  // ॲप मागे असताना नवीन मेसेज / कॉलची सूचना
  private static int nid = 100;

  @PluginMethod
  public void askNotify(PluginCall call) {
    if (Build.VERSION.SDK_INT >= 33 && getContext().checkSelfPermission("android.permission.POST_NOTIFICATIONS") != PackageManager.PERMISSION_GRANTED) {
      getActivity().requestPermissions(new String[] { "android.permission.POST_NOTIFICATIONS" }, 771);
    }
    call.resolve();
  }

  @PluginMethod
  public void notify(PluginCall call) {
    try {
      Context c = getContext();
      boolean ring = Boolean.TRUE.equals(call.getBoolean("call", false));
      String ch = ring ? "titvi_call" : "titvi_msg";
      NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
      if (Build.VERSION.SDK_INT >= 26) nm.createNotificationChannel(new NotificationChannel(ch, ring ? "कॉल" : "मेसेज", NotificationManager.IMPORTANCE_HIGH));
      Intent i = new Intent(c, MainActivity.class).setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_NEW_TASK);
      PendingIntent pi = PendingIntent.getActivity(c, 0, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
      nm.notify(ring ? 99 : nid++, new NotificationCompat.Builder(c, ch).setSmallIcon(android.R.drawable.stat_notify_chat)
        .setContentTitle(call.getString("title", "टिटवी")).setContentText(call.getString("body", "")).setAutoCancel(true)
        .setPriority(NotificationCompat.PRIORITY_HIGH).setContentIntent(pi).build());
      call.resolve();
    } catch (Exception e) { call.reject("notify: " + e.getMessage()); }
  }
}

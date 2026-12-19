package com.sadgirpavan.gapp;

import android.view.WindowManager;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/** Turns screenshot and screen-recording blocking on or off for the Gapp window. */
@CapacitorPlugin(name = "Secure")
public class SecurePlugin extends Plugin {
    /** Whether the phone has given Gapp the camera, the microphone and notifications. */
    @PluginMethod
    public void perms(PluginCall call) {
        android.content.Context c = getContext();
        com.getcapacitor.JSObject o = new com.getcapacitor.JSObject();
        o.put("camera", c.checkSelfPermission(android.Manifest.permission.CAMERA) == android.content.pm.PackageManager.PERMISSION_GRANTED);
        o.put("mic", c.checkSelfPermission(android.Manifest.permission.RECORD_AUDIO) == android.content.pm.PackageManager.PERMISSION_GRANTED);
        o.put("notif", androidx.core.app.NotificationManagerCompat.from(c).areNotificationsEnabled());
        call.resolve(o);
    }

    /** Opens this app's page in the phone's settings (permissions, notifications, storage). */
    @PluginMethod
    public void appSettings(PluginCall call) {
        android.content.Intent i = new android.content.Intent(android.provider.Settings.ACTION_APPLICATION_DETAILS_SETTINGS);
        i.setData(android.net.Uri.fromParts("package", getContext().getPackageName(), null));
        i.addFlags(android.content.Intent.FLAG_ACTIVITY_NEW_TASK);
        getContext().startActivity(i);
        call.resolve();
    }

    @PluginMethod
    public void set(PluginCall call) {
        final boolean on = Boolean.TRUE.equals(call.getBoolean("on", false));
        getActivity().runOnUiThread(() -> {
            if (on) getActivity().getWindow().addFlags(WindowManager.LayoutParams.FLAG_SECURE);
            else getActivity().getWindow().clearFlags(WindowManager.LayoutParams.FLAG_SECURE);
            call.resolve();
        });
    }
}

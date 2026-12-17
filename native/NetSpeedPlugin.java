package com.sadgirpavan.gapp;

import android.net.TrafficStats;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/** Counts the bytes the phone has sent and received, so the home screen can show the network speed. */
@CapacitorPlugin(name = "NetSpeed")
public class NetSpeedPlugin extends Plugin {
    @PluginMethod
    public void read(PluginCall call) {
        long in = TrafficStats.getTotalRxBytes(), out = TrafficStats.getTotalTxBytes();
        if (in == TrafficStats.UNSUPPORTED || out == TrafficStats.UNSUPPORTED) { call.reject("unsupported"); return; }
        JSObject r = new JSObject();
        r.put("bytes", in + out);
        call.resolve(r);
    }
}

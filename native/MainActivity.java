package com.sadgirpavan.gapp;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(NetSpeedPlugin.class);
        super.onCreate(savedInstanceState);
    }
}

package com.sadgirpavan.titvi.app;

import android.view.WindowManager;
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
}

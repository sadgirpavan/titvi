package com.sadgirpavan.titvi.app;

import android.os.Bundle;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

// टिटवी: फोनची वरची पट्टी (वेळ, बॅटरी, नेटवर्क) दिसू द्या — गडद आयकॉन, ॲपच्या हलक्या रंगावर.
public class MainActivity extends BridgeActivity {
  @Override
  public void onCreate(Bundle savedInstanceState) {
    registerPlugin(TitviSecurePlugin.class); // स्क्रीनशॉट संरक्षण
    registerPlugin(TitviMusicPlugin.class); // स्क्रीन बंद असतानाही गाणी
    super.onCreate(savedInstanceState);
    setupBars();
  }

  @Override
  public void onWindowFocusChanged(boolean hasFocus) {
    super.onWindowFocusChanged(hasFocus);
    if (hasFocus) setupBars();
  }

  private void setupBars() {
    WindowInsetsControllerCompat c = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
    c.show(WindowInsetsCompat.Type.statusBars());
    c.setAppearanceLightNavigationBars(true);
    c.setAppearanceLightStatusBars(true);
  }
}

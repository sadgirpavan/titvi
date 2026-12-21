package com.sadgirpavan.titvi.app;

import android.os.Bundle;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

// टिटवी: फोनची वरची पट्टी लपवून ॲपची स्वतःची तारीख/स्पीड ओळ दाखवा (Pavan च्या डिझाइनप्रमाणे).
// वरून खाली स्वाइप केलं की फोनची पट्टी थोडा वेळ दिसते.
public class MainActivity extends BridgeActivity {
  @Override
  public void onCreate(Bundle savedInstanceState) {
    super.onCreate(savedInstanceState);
    hideStatusBar();
  }

  @Override
  public void onWindowFocusChanged(boolean hasFocus) {
    super.onWindowFocusChanged(hasFocus);
    if (hasFocus) hideStatusBar();
  }

  private void hideStatusBar() {
    WindowInsetsControllerCompat c = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
    c.hide(WindowInsetsCompat.Type.statusBars());
    c.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
    c.setAppearanceLightNavigationBars(true);
    c.setAppearanceLightStatusBars(true);
  }
}

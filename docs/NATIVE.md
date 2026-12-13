# Native Android notes (Capacitor)

Some features need a small native piece; the web code is already wired to receive it.

## Screenshot alerts
Browsers cannot detect phone screenshots. In `MainActivity.java` (Android 14+, `Activity.ScreenCaptureCallback`):
```java
import android.app.Activity.ScreenCaptureCallback;
private ScreenCaptureCallback shot = () -> runOnUiThread(() ->
  getBridge().getWebView().evaluateJavascript("window.dispatchEvent(new Event('titviScreenshot'))", null));
@Override protected void onStart(){ super.onStart();
  if (android.os.Build.VERSION.SDK_INT >= 34) registerScreenCaptureCallback(getMainExecutor(), shot); }
@Override protected void onStop(){ super.onStop();
  if (android.os.Build.VERSION.SDK_INT >= 34) unregisterScreenCaptureCallback(shot); }
```
Manifest: `<uses-permission android:name="android.permission.DETECT_SCREEN_CAPTURE"/>`. The app listens for `titviScreenshot` and posts "X took a screenshot" in the chat. (Older Android: not possible without storage observers.)

## Screen sharing in calls
`getDisplayMedia` is unavailable in Android WebView. Needs a MediaProjection foreground service plugin that supplies a video track; a call screen share would use `replaceTrack`, so only the track source must change. Works today on desktop browsers.

## Speech (voice-note text, live captions)
Uses `SpeechRecognition`. In the Android WebView install a speech plugin (e.g. `@capacitor-community/speech-recognition`) and expose it as `window.webkitSpeechRecognition`-compatible, or Chrome-based testing only.

## Push notifications
See `docs/SERVERLESS.md`.

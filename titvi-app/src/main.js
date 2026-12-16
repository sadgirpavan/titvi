// Entry for the Android app and the hosted web build: connect Firebase, then start the app.
import "./style.css";
import { Capacitor } from "@capacitor/core";
import { makeBackend } from "./backend-fb.js";

(async () => {
  const backend = makeBackend();
  if (Capacitor.isNativePlatform()) {
    // Native fingerprint lock (Android BiometricPrompt, strong biometrics only).
    const { BiometricAuth, AndroidBiometryStrength } = await import("@aparajita/capacitor-biometric-auth");
    window.TitviNativeBio = BiometricAuth;
    window.TitviBioStrong = AndroidBiometryStrength.strong;
  }
  backend.link = Capacitor.isNativePlatform() ? "" : location.origin + location.pathname;
  window.TitviBackendReady = Promise.resolve(backend);
  window.TA.start();
})();

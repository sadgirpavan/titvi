// Firebase console -> Project settings -> Your apps -> Web app -> Config.
// These values are not passwords: they are public in every app. Never put a service-account key here.
export const firebaseConfig = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_PROJECT.firebaseapp.com",
  projectId: "PASTE_PROJECT",
  storageBucket: "PASTE_PROJECT.firebasestorage.app",
  messagingSenderId: "PASTE_SENDER_ID",
  appId: "PASTE_APP_ID"
};

// STUN finds a direct path between two phones. On some mobile networks a TURN server is needed too:
// add it here as { urls, username, credential } when you have one.
export const iceServers = [
  { urls: "stun:stun.l.google.com:19302" },
  { urls: "stun:stun1.l.google.com:19302" }
];

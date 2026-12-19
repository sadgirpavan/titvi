// Firebase console -> Project settings -> Your apps -> Web app -> Config.
// These values are not passwords: they are public in every app. Never put a service-account key here.
export const firebaseConfig = {
  apiKey: "AIzaSyBk3-cTq7W5SHS4Fyu8z6Fr6fvopueIKzM",
  authDomain: "titvi-54b53.firebaseapp.com",
  projectId: "titvi-54b53",
  storageBucket: "titvi-54b53.firebasestorage.app",
  messagingSenderId: "1059267442284",
  appId: "1:1059267442284:web:661cef2364620da5b64a49"
};

// STUN finds a direct path between two phones. On some mobile networks a TURN server is needed too:
// add it here as { urls, username, credential } when you have one.
export const iceServers = [
  { urls: "stun:stun.l.google.com:19302" },
  { urls: "stun:stun1.l.google.com:19302" }
];

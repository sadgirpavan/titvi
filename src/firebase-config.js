// Titvi Firebase project: titvi-54b53 (web app titvi-web).
// ही माहिती गुप्त नाही; सुरक्षा firestore.rules मधून येते.
export const firebaseConfig = {
  apiKey: "AIzaSyBk3-cTq7W5SHS4Fyu8z6Fr6fvopueIKzM",
  authDomain: "titvi-54b53.firebaseapp.com",
  projectId: "titvi-54b53",
  storageBucket: "titvi-54b53.firebasestorage.app",
  messagingSenderId: "1059267442284",
  appId: "1:1059267442284:web:661cef2364620da5b64a49"
};

// कॉलसाठी सर्व्हर. STUN मोफत आहे आणि बहुतेक वाय-फाय नेटवर्कवर चालते.
// मोबाइल डेटावर (Jio/Airtel) कॉल जोडला जात नसेल तर TURN सर्व्हर जोडा (README पहा):
//   { urls: "turn:YOUR_TURN_HOST:443?transport=tcp", username: "USER", credential: "PASS" }
export const iceServers = [
  { urls: "stun:stun.l.google.com:19302" },
  { urls: "stun:stun1.l.google.com:19302" }
];

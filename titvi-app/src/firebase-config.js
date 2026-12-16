// Firebase प्रोजेक्ट बनवल्यानंतर इथे तुमचा firebaseConfig पेस्ट करा.
// Paste your Firebase web config here once the Firebase project exists.
// ही माहिती गुप्त नाही; सुरक्षा firestore.rules मधून येते.
export const firebaseConfig = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_PROJECT_ID.firebaseapp.com",
  projectId: "PASTE_PROJECT_ID",
  storageBucket: "PASTE_PROJECT_ID.appspot.com",
  messagingSenderId: "PASTE_SENDER_ID",
  appId: "PASTE_APP_ID"
};

// कॉलसाठी सर्व्हर. STUN मोफत आहे आणि बहुतेक वाय-फाय नेटवर्कवर चालते.
// मोबाइल डेटावर (Jio/Airtel) कॉल जोडला जात नसेल तर TURN सर्व्हर जोडा (README पहा):
//   { urls: "turn:YOUR_TURN_HOST:443?transport=tcp", username: "USER", credential: "PASS" }
export const iceServers = [
  { urls: "stun:stun.l.google.com:19302" },
  { urls: "stun:stun1.l.google.com:19302" }
];

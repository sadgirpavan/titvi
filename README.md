# Gapp (Android)

खाजगी चॅट, ग्रुप, स्टोरी, आवाजाचे मेसेज आणि एकास एक कॉल. Capacitor + Firebase.

## APK कुठे मिळते
प्रत्येक बदलानंतर GitHub आपोआप APK बनवते. repo मधल्या **Releases** मधून `gapp.apk` डाउनलोड करून उघडा.

## Firebase जोडणे (एकदाच)
1. console.firebase.google.com वर `Gapp` नावाचे नवीन प्रोजेक्ट बनवा (Spark, मोफत).
2. **Authentication -> Sign-in method -> Email/Password** चालू करा.
3. **Firestore Database -> Create database** (location: `asia-south1`, production mode).
4. **Firestore -> Rules** मध्ये `firestore.rules` मधला सगळा मजकूर पेस्ट करून Publish करा.
5. **Project settings -> Your apps -> Web (</>)** मधून Config मिळेल. ती सहा मूल्ये `src/firebase-config.js` मध्ये भरा.

Firebase जोडेपर्यंत ॲप फक्त त्याच फोनवर चालते.
`serviceAccount.json` किंवा पासवर्ड या repo मध्ये कधीही टाकू नका.

## मर्यादा
- ॲप पूर्ण बंद असताना मेसेज आणि कॉलची सूचना येत नाही (त्यासाठी सर्व्हर लागतो).
- काही मोबाइल नेटवर्कवर कॉलसाठी TURN सर्व्हर लागतो (`src/firebase-config.js`).
- चॅट एंड-टू-एंड एन्क्रिप्टेड नाहीत.

## तपासणी
नकली सर्व्हरसोबत पूर्ण ॲप तपासले आहे. `firestore.rules` खऱ्या Firebase वर तपासणे बाकी आहे.

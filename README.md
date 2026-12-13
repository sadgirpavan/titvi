# टिटवी (Titvi) v1.0.0 — Chat Smarter, Live Better

पांढरा + जांभळा प्रीमियम UI. चॅट, ग्रुप (सदस्य जोडा/काढा, ग्रुप प्रोफाइल), स्टेटस (टेक्स्ट/फोटो/व्हिडिओ, २४ तास), व्हॉइस आणि व्हिडिओ कॉल, प्रोफाइल, आणि सेटिंग्ज (ॲप लॉक PIN + फिंगरप्रिंट, गोपनीयता, थीम: जांभळा/निळा/हिरवा/काळा, वॉलपेपर, भाषा मराठी/हिंदी/English, नोटिफिकेशन, स्टोरेज, मदत, About).

## १. Firebase जोडा (फोनवरून होते)
1. console.firebase.google.com → प्रोजेक्ट बनवा.
2. Authentication → Sign-in method: **Email/Password** आणि **Google** चालू करा.
3. Firestore Database → Create database → `asia-south1` → Production mode.
4. Firestore → **Rules**: `firestore.rules` चा पूर्ण मजकूर पेस्ट करून **Publish** करा (ग्रुप, स्टेटस, कॉल यांचे नवे नियम त्यात आहेत).
5. Project settings → Your apps → Web (`</>`) → `firebaseConfig` कॉपी करा आणि `src/firebase-config.js` मध्ये पेस्ट करा.

## २. “फक्त उघडा” वेब आवृत्ती (इन्स्टॉल नको)
GitHub repository मध्ये सर्व फाइल्स अपलोड करा → Settings → Pages → Source: **GitHub Actions** → Actions → **Titvi web** → Run. मिळालेली लिंक फोनच्या ब्राउझरमध्ये उघडा.
लिंकचे डोमेन (`नाव.github.io`) Firebase → Authentication → Settings → **Authorized domains** मध्ये जोडा.

## ३. APK
Actions → **Build Titvi APK** → Run workflow → शेवटी **titvi-apk** डाउनलोड करा → `app-debug.apk` इन्स्टॉल करा.
(कॅमेरा, मायक्रोफोन, फिंगरप्रिंट परवानग्या workflow आपोआप जोडतो.)

## ४. कॉलबद्दल माहीत असावे
- कॉल थेट फोन-ते-फोन (WebRTC) चालतात; सिग्नलिंग Firestore मधून. वाय-फायवर बहुतेक चालतात.
- मोबाइल डेटावर (Jio/Airtel) कॉल जुळला नाही तर TURN सर्व्हर लागतो: `src/firebase-config.js` मध्ये `iceServers` मध्ये जोडा (मोफत पर्याय: metered.ca).
- कॉल येण्याची रिंग फक्त ॲप उघडे असताना वाजते (पुश नोटिफिकेशन पुढच्या टप्प्यात).
- claude.ai मधील प्रिव्ह्यूमध्ये कॅमेरा/मायक्रोफोन/कॉल चालत नाहीत; ते APK किंवा वेब लिंकवर चालतात.

## ५. सुरक्षा
- ॲप लॉक: PIN (PBKDF2-SHA256, १५०,००० फेऱ्या, ५ चुकांनंतर थांबा) + Android फिंगरप्रिंट (strong biometrics). विसरलेला PIN रीसेट होत नाही.
- गोपनीयता पर्याय (last seen, फोटो, read receipts) ॲपमध्ये लागू होतात; चॅट अजून end-to-end एन्क्रिप्टेड नाहीत.
- ही debug APK आहे; Play Store साठी signed release पुढे.

## ६. नवीन फीचर्स (कुठे सापडतात)
* **चॅटमध्ये** (📎 / ✨ बटण): भाषांतर, टोन बदल, व्याकरण दुरुस्ती, क्विक रिप्लाय, चॅट सारांश, पोल, शेड्यूल मेसेज, संगीत शेअर, फोटो एडिटर, स्टिकर; संदेशावर दाबून: एडिट (हिस्ट्री), भाषांतर, व्हॉइस नोट → मजकूर. चॅट मेनू: गायब होणारे संदेश, लपवलेली चॅट.
* **ड्रॉवर (☰)**: Communities, Creative Studio, Security (२-स्टेप, स्क्रीनशॉट अलर्ट, स्पॅम), Hidden chats, Call & voice tools (स्क्रीन शेअर, लाइव्ह कॅप्शन, नॉइज रिडक्शन), Cloud messaging.
* **चॅट्स टॅबवरील पट्टी**: News, Titvi AI, Reels (+Reel creator), Games Zone.

### Games Zone (फक्त १० गेम्स)
Chess, Ludo (2/3/4 खेळाडू), Snakes & Ladders, Cricket, Car Racing, Bike Racing, 2048, Tic Tac Toe, Carrom, Sudoku.
* हब: गडद जांभळा + निऑन कार्ड्स, प्रत्येक गेमचे स्वतःचे चित्र (SVG) आणि Play बटण (`public/g_art.js`, `public/games.js`).
* गेम्सचा कोड फक्त Games उघडल्यावर लोड होतो (`public/lazy.js`; वेब बिल्डमध्ये `<script type="text/plain" data-lazy="games">`, APK मध्ये `<script src>`).
* मोड: कॉम्प्युटर विरुद्ध, एका फोनवर मित्रांसोबत, ऑनलाइन (Firebase/लोकल बॅकएंड असेल तेव्हा). Cricket/Racing/2048/Sudoku एकट्याने.
* प्रगती सेव्ह: बोर्ड गेम्स (Chess, Ludo, Snakes, Tic Tac Toe, Carrom) आणि 2048/Sudoku बंद केल्यावर तिथूनच सुरू होतात. हेडरमधील ↻ बटणाने नवा खेळ.
* "3D": CSS/canvas ने बनवलेले pseudo-3D (खरे WebGL/Three.js नाही), त्यामुळे कमी RAM च्या फोनवरही चालते.
* APK: `.github/workflows/build-apk.yml` (GitHub Actions) किंवा `npm run build && npx cap sync android` नंतर Android Studio.
* **Firestore नियम**: `firebase deploy --only firestore:rules` (नवीन फीचर्ससाठी अपडेट केले आहेत). `docs/SERVERLESS.md`, `docs/NATIVE.md` वाचा.
* AI फीचर्ससाठी ऑनलाइन AI लागतो (README-ai.md); नसल्यास सोपा ऑफलाइन मोड चालतो.
* **Settings → Theme & Colors:** पूर्ण ॲपचे रंग (बॅकग्राउंड, हेडर, फूटर, नेव्ह, टॉप मेनू, चॅट बॉक्स, बबल्स, बटणे, आयकॉन, मजकूर, बॉर्डर), 10 रंग पर्याय (Black…Rainbow), ग्रेडियंट 2–5 रंग, Light/Dark/AMOLED/Custom, लाइव्ह प्रिव्ह्यू, सेव्ह थीम्स.
* **Titvi AI:** चित्र बनवा (ऑनलाइन worker = खरे AI चित्र; ऑफलाइन = शब्दांवरून कलाकृती), फोटो एडिट (सूचनेवरून), भाषांतर, व्हॉइस (स्पीकर बटण). `server/ai-worker.js` पुन्हा deploy करा (इमेज रूट जोडला आहे).

## Calls (v2)
Dark Calls home (All / Incoming / Outgoing / Missed, contact search, per-phone delete, blocked list), outgoing-ringing and incoming screens, voice (mute, speaker, hold) and video (camera, flip, full screen) calls over WebRTC (`public/calls.js` engine, `public/callui.js` UI). Signalling uses `calls/{id}` docs (rules in `firestore.rules`). Link quality is measured every 2 s; on a weak link video bitrate/resolution drop and, if it stays bad, video pauses so the voice stays clear. ICE restart reconnects after network switches. Media is encrypted (DTLS-SRTP) device to device and both phones show the same security code. For calls across different networks configure TURN servers in the backend `ice` list. Removed: old call extras (screen share, live captions) in `calls_x.js`.

# Play Store वर Titvi टाकणे (फक्त फोनवरून)

## आधी लागणारे
1. **Google Play Developer खाते**: play.google.com/console → एकदाचे US$25. ओळख पडताळणी लागते.
2. **Firebase** तयार (README §१) आणि `src/firebase-config.js` मध्ये config भरलेले.
3. **GitHub खाते** आणि **private** repository (सर्व फाइल्स अपलोड).
4. **ईमेल** `public/privacy.html` मध्ये `YOUR_EMAIL@example.com` च्या जागी तुमचा खरा ईमेल.

## १. वेब आवृत्ती (प्रायव्हसी पॉलिसी लिंकसाठीही हवी)
Actions → **Titvi web** → Run. लिंक मिळेल: `https://नाव.github.io/रेपो/`. प्रायव्हसी पॉलिसी: `…/privacy.html`.
(Private repo वर GitHub Pages साठी paid plan लागतो; मोफत Pages साठी repo public ठेवावा लागतो. public repo मध्ये `firebase-config.js` ची माहिती गुप्त नसते, सुरक्षा `firestore.rules` मधून येते. signing key GitHub Secrets मध्ये राहते, कोडमध्ये नाही.)

## २. अपलोड की (एकदाच)
1. repo → Settings → Secrets and variables → Actions → New secret: `KEYSTORE_PASSWORD` = तुमचा मोठा पासवर्ड (कुठे तरी लिहून ठेवा).
2. Actions → **Create Play upload key (run ONCE)** → Run. झाल्यावर त्या run चे **Summary** उघडा, तिथला लांब मजकूर कॉपी करा.
3. नवा secret `KEYSTORE_BASE64` = तो मजकूर. नंतर तो run डिलीट करा. **हे पुन्हा चालवू नका.** `titvi-upload-key-backup` आर्टिफॅक्ट डाउनलोड करून सुरक्षित ठेवा.

## ३. AAB बनवा
Actions → **Build Titvi release (AAB for Google Play)** → Run → शेवटी **titvi-release-aab** डाउनलोड → `app-release.aab`. प्रत्येक वेळी आवृत्ती क्रमांक आपोआप वाढतो.

## ४. Play Console मध्ये
1. Create app → नाव Titvi, भाषा मराठी, App, Free.
2. **App content**: Privacy policy लिंक, Ads (नाही), App access (लॉगिन लागते: चाचणी ईमेल+पासवर्ड द्या), Content rating प्रश्नावली, Target audience (१८+ किंवा १३+), **Data safety** (नाव, ईमेल, फोन, फोटो/व्हिडिओ, मेसेज, ऑडिओ गोळा होतात; Firebase ला पाठवले जातात; एन्क्रिप्शन transit मध्ये; **खाते डिलीट** ॲपमध्ये आणि privacy लिंकवर), Account deletion URL = privacy लिंक.
3. Store listing: नाव, छोटे/मोठे वर्णन, आयकॉन 512×512, फीचर ग्राफिक 1024×500, किमान २ फोन स्क्रीनशॉट.
4. **Testing → Closed testing** → नवा track → `app-release.aab` अपलोड → ≥12 टेस्टर्सचे ईमेल जोडा → त्यांना लिंक पाठवा.
5. नवीन वैयक्तिक खात्यांना: किमान **१२ टेस्टर्स सलग १४ दिवस** opted-in असल्यावरच Production साठी अर्ज करता येतो ([Google चे नियम](https://support.google.com/googleplay/android-developer/answer/14151465)).
6. नंतर Production → अर्ज → पुनरावलोकन (काही दिवस).

## लक्षात ठेवा
- पुश नोटिफिकेशन नाही: ॲप बंद असताना कॉल/मेसेजची सूचना येणार नाही (Cloud Functions + Blaze प्लॅन लागेल).
- मोबाइल डेटावर कॉलसाठी TURN सर्व्हर (Calls → ⋯ → कॉल सेटिंग्ज).
- Chat अजून end-to-end एन्क्रिप्टेड नाही; Data safety मध्ये तसेच सांगा.

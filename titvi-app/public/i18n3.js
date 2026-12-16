/* last extra strings */
(function(){
const A={
mr:{callErr:"कॉल जोडता आला नाही. पुन्हा प्रयत्न करा.",callNAClaude:"कॉल हा claude.ai प्रिव्ह्यूमध्ये चालत नाही. Titvi ॲप (APK) किंवा होस्ट केलेल्या लिंकवर कॉल करा.",flip:"कॅमेरा बदला",missedCall:"{name} यांचा मिस्ड कॉल",callNoDev:"माइक किंवा कॅमेरा सापडला नाही.",
 ck_out:"केलेला कॉल",ck_in:"आलेला कॉल",ck_missed:"मिस्ड कॉल",ck_noanswer:"उत्तर नाही",ck_declined:"नाकारला",ck_rejected:"तुम्ही नाकारला",ck_busy:"व्यस्त"},
hi:{callErr:"कॉल नहीं जुड़ सका। फिर कोशिश करें।",callNAClaude:"कॉल claude.ai प्रीव्यू में नहीं चलता। Titvi ऐप (APK) या होस्ट किए गए लिंक पर कॉल करें।",flip:"कैमरा बदलें",missedCall:"{name} की मिस्ड कॉल",callNoDev:"माइक या कैमरा नहीं मिला।",
 ck_out:"किया गया कॉल",ck_in:"आया कॉल",ck_missed:"मिस्ड कॉल",ck_noanswer:"जवाब नहीं",ck_declined:"अस्वीकार किया",ck_rejected:"आपने अस्वीकार किया",ck_busy:"व्यस्त"},
en:{callErr:"Couldn't connect the call. Try again.",callNAClaude:"Calls don't run in the claude.ai preview. Use the Titvi app (APK) or the hosted link.",flip:"Flip camera",missedCall:"Missed call from {name}",callNoDev:"No microphone or camera found.",
 ck_out:"Outgoing",ck_in:"Incoming",ck_missed:"Missed",ck_noanswer:"No answer",ck_declined:"Declined",ck_rejected:"You declined",ck_busy:"Busy"}};
for(const l in A)Object.assign(window.TI.D[l],A[l]);
})();

/* extra strings (added with the redesign) */
(function(){
const A={
mr:{sys_created:"{a} यांनी ग्रुप “{n}” बनवला",sys_added:"{a} यांनी {b} यांना जोडले",sys_removed:"{a} यांनी {b} यांना काढले",sys_left:"{a} ग्रुप सोडून गेले",
 deleteMsgBody:"हा मेसेज सर्वांसाठी हटवला जाईल.",botPhoto:"सुंदर फोटो! 📷",botR1:"छान! 😊",botR2:"अजून सांगा",botR3:"हाहा 😄",botR4:"मी टिटवीचा डेमो मित्र आहे. खऱ्या मित्राला बोलवा! 🐦",
 clearChat:"चॅट साफ करा",clearChatBody:"फक्त तुमच्या फोनवरून जुने मेसेज लपतील.",groupBy:"{n} सदस्य",removeMember:"ग्रुपमधून काढा",removeMemberAsk:"{name} यांना ग्रुपमधून काढायचे?",leave:"बाहेर पडा",
 typeStatus:"तुमचे स्टेटस लिहा…",color:"रंग",processing:"व्हिडिओ तयार होत आहे",processingBody:"थोडा वेळ थांबा…",callNATitle:"कॉल येथे चालत नाही",callMissedFrom:"{name} यांचा मिस्ड कॉल",
 call_calling:"कॉल करत आहे…",call_incomingVoice:"व्हॉइस कॉल येत आहे",call_incomingVideo:"व्हिडिओ कॉल येत आहे",call_connecting:"जोडत आहे…",call_active:"",
 callEnd_declined:"कॉल नाकारला",callEnd_missed:"उत्तर मिळाले नाही",callEnd_cancelled:"कॉल रद्द केला",callEnd_busy:"समोरची व्यक्ती व्यस्त आहे",callEnd_ended:"कॉल संपला",callEnd_lost:"कनेक्शन तुटले"},
hi:{sys_created:"{a} ने ग्रुप “{n}” बनाया",sys_added:"{a} ने {b} को जोड़ा",sys_removed:"{a} ने {b} को हटाया",sys_left:"{a} ग्रुप छोड़कर गए",
 deleteMsgBody:"यह संदेश सभी के लिए हटा दिया जाएगा।",botPhoto:"सुंदर फ़ोटो! 📷",botR1:"बढ़िया! 😊",botR2:"और बताइए",botR3:"हाहा 😄",botR4:"मैं टिटवी का डेमो दोस्त हूँ। किसी असली दोस्त को बुलाइए! 🐦",
 clearChat:"चैट साफ़ करें",clearChatBody:"सिर्फ़ आपके फ़ोन से पुराने संदेश छिपेंगे।",groupBy:"{n} सदस्य",removeMember:"ग्रुप से हटाएँ",removeMemberAsk:"{name} को ग्रुप से हटाएँ?",leave:"बाहर निकलें",
 typeStatus:"अपना स्टेटस लिखें…",color:"रंग",processing:"वीडियो तैयार हो रहा है",processingBody:"थोड़ा इंतज़ार करें…",callNATitle:"कॉल यहाँ नहीं चलता",callMissedFrom:"{name} की मिस्ड कॉल",
 call_calling:"कॉल कर रहे हैं…",call_incomingVoice:"वॉइस कॉल आ रही है",call_incomingVideo:"वीडियो कॉल आ रही है",call_connecting:"जोड़ रहे हैं…",call_active:"",
 callEnd_declined:"कॉल अस्वीकार की",callEnd_missed:"जवाब नहीं मिला",callEnd_cancelled:"कॉल रद्द की",callEnd_busy:"सामने वाला व्यस्त है",callEnd_ended:"कॉल समाप्त",callEnd_lost:"कनेक्शन टूट गया"},
en:{sys_created:"{a} created the group “{n}”",sys_added:"{a} added {b}",sys_removed:"{a} removed {b}",sys_left:"{a} left the group",
 deleteMsgBody:"This message will be deleted for everyone.",botPhoto:"Lovely photo! 📷",botR1:"Nice! 😊",botR2:"Tell me more",botR3:"Haha 😄",botR4:"I'm Titvi's demo friend. Invite a real friend to chat! 🐦",
 clearChat:"Clear chat",clearChatBody:"Older messages are hidden on this phone only.",groupBy:"{n} members",removeMember:"Remove from group",removeMemberAsk:"Remove {name} from the group?",leave:"Leave",
 typeStatus:"Type your status…",color:"Colour",processing:"Preparing video",processingBody:"Please wait a moment…",callNATitle:"Calls don't work here",callMissedFrom:"Missed call from {name}",
 call_calling:"Calling…",call_incomingVoice:"Incoming voice call",call_incomingVideo:"Incoming video call",call_connecting:"Connecting…",call_active:"",
 callEnd_declined:"Call declined",callEnd_missed:"No answer",callEnd_cancelled:"Call cancelled",callEnd_busy:"User is busy",callEnd_ended:"Call ended",callEnd_lost:"Connection lost"}};
for(const l in A)Object.assign(window.TI.D[l],A[l]);
})();

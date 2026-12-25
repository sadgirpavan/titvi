/* टिटवी bundle — tools/build.py ने बनवलेली फाइल. थेट बदलू नका. */

/* ===== utils.js ===== */
// Shared helpers for every module. Load this before all other scripts.

window.escapeHtml = function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
};

window.isSafeUrl = function isSafeUrl(url) {
  try {
    const parsed = new URL(String(url || '').trim());
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
};

// Moved here from chats.js so every module can use them.
function formatNow() {
  return new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

// Short initials that don't cut a Devanagari letter in half (e.g. "प्रिया" gives "प्रि", not "प्").
function nameInitials(name, len = 2) {
  const str = String(name);
  let end = Math.min(len, str.length);
  while (end < str.length && (/\p{M}/u.test(str[end]) || str[end - 1] === '\u094D')) end++;
  return str.slice(0, end);
}

;
/* ===== i18n.js ===== */
// टिटवी — ॲपची भाषा (भारतीय २२ भाषा + आंतरराष्ट्रीय भाषा)
// शब्द: वरची ५ बटणे (खालची ओळ), खालचा बार, सर्च, मेसेज बॉक्स, पाठवा, सेटिंग्स.
(function () {
  const KEY = 'titvi_app_lang_v1';

  // [code, स्वतःच्या लिपीतले नाव, गट]
  const LANGS = [
    ['mr', 'मराठी', 'in'], ['hi', 'हिन्दी', 'in'], ['en', 'English', 'in'],
    ['as', 'অসমীয়া', 'in'], ['bn', 'বাংলা', 'in'], ['brx', 'बड़ो (Bodo)', 'in'],
    ['doi', 'डोगरी (Dogri)', 'in'], ['gu', 'ગુજરાતી', 'in'], ['kn', 'ಕನ್ನಡ', 'in'],
    ['ks', 'کٲشُر (Kashmiri)', 'in'], ['kok', 'कोंकणी (Konkani)', 'in'], ['mai', 'मैथिली (Maithili)', 'in'],
    ['ml', 'മലയാളം', 'in'], ['mni', 'মৈতৈলোন্ (Manipuri)', 'in'], ['ne', 'नेपाली', 'in'],
    ['or', 'ଓଡ଼ିଆ', 'in'], ['pa', 'ਪੰਜਾਬੀ', 'in'], ['sa', 'संस्कृतम्', 'in'],
    ['sat', 'ᱥᱟᱱᱛᱟᱲᱤ (Santali)', 'in'], ['sd', 'سنڌي (Sindhi)', 'in'], ['ta', 'தமிழ்', 'in'],
    ['te', 'తెలుగు', 'in'], ['ur', 'اردو', 'in'],
    ['es', 'Español', 'world'], ['fr', 'Français', 'world'], ['de', 'Deutsch', 'world'],
    ['pt', 'Português', 'world'], ['it', 'Italiano', 'world'], ['ru', 'Русский', 'world'],
    ['ar', 'العربية', 'world'], ['zh', '中文', 'world'], ['ja', '日本語', 'world'],
    ['ko', '한국어', 'world'], ['id', 'Bahasa Indonesia', 'world'], ['tr', 'Türkçe', 'world'],
    ['th', 'ไทย', 'world'], ['vi', 'Tiếng Việt', 'world'], ['sw', 'Kiswahili', 'world']
  ];

  // क्रम: news, channel, reel, post, gems, chats, groups, status, calls, ai, search, msg, send, settings, applang
  const T = {
    mr: ['बातम्या', 'चॅनेल्स', 'रील्स', 'पोस्ट', 'जेम्स', 'Chats', 'Groups', 'Status', 'Calls', 'AI', 'संवाद किंवा व्यक्ती शोधा... (Search chats...)', 'मेसेज लिहा...', 'पाठवा', 'प्रोफाइल व सेटिंग्स', 'ॲपची भाषा'],
    hi: ['समाचार', 'चैनल', 'रील्स', 'पोस्ट', 'जेम्स', 'चैट', 'ग्रुप', 'स्टेटस', 'कॉल', 'AI', 'चैट या व्यक्ति खोजें...', 'संदेश लिखें...', 'भेजें', 'प्रोफ़ाइल और सेटिंग्स', 'ऐप की भाषा'],
    en: ['News', 'Channels', 'Reels', 'Posts', 'Gems', 'Chats', 'Groups', 'Status', 'Calls', 'AI', 'Search chats or people...', 'Type a message...', 'Send', 'Profile & Settings', 'App language'],
    as: ['বাতৰি', 'চেনেল', 'ৰিল', 'পোষ্ট', 'জেমছ', 'চেট', 'গ্ৰুপ', 'ষ্টেটাছ', 'কল', 'AI', 'চেট বা ব্যক্তি বিচাৰক...', 'বাৰ্তা লিখক...', 'পঠিয়াওক', 'প্ৰফাইল আৰু ছেটিংছ', 'এপৰ ভাষা'],
    bn: ['খবর', 'চ্যানেল', 'রিলস', 'পোস্ট', 'জেমস', 'চ্যাট', 'গ্রুপ', 'স্ট্যাটাস', 'কল', 'AI', 'চ্যাট বা ব্যক্তি খুঁজুন...', 'বার্তা লিখুন...', 'পাঠান', 'প্রোফাইল ও সেটিংস', 'অ্যাপের ভাষা'],
    brx: ['खौरां', 'चेनेल', 'रिल', 'पोस्ट', 'जेम्स', 'चेट', 'ग्रुप', 'स्टेटास', 'कल', 'AI', 'चेट एबा मानसि नागिर...', 'खौरां लिर...', 'दैथाय', 'प्रफाइल आरो सेटिंस', 'एपनि राव'],
    doi: ['खबरां', 'चैनल', 'रील्स', 'पोस्ट', 'जेम्स', 'चैट', 'ग्रुप', 'स्टेटस', 'कॉल', 'AI', 'चैट जां व्यक्ति लब्भो...', 'संदेश लिखो...', 'भेजो', 'प्रोफाइल ते सेटिंग्स', 'ऐप दी भाशा'],
    gu: ['સમાચાર', 'ચેનલ', 'રીલ્સ', 'પોસ્ટ', 'જેમ્સ', 'ચેટ', 'ગ્રુપ', 'સ્ટેટસ', 'કૉલ', 'AI', 'ચેટ અથવા વ્યક્તિ શોધો...', 'સંદેશ લખો...', 'મોકલો', 'પ્રોફાઇલ અને સેટિંગ્સ', 'એપની ભાષા'],
    kn: ['ಸುದ್ದಿ', 'ಚಾನೆಲ್', 'ರೀಲ್ಸ್', 'ಪೋಸ್ಟ್', 'ಜೆಮ್ಸ್', 'ಚಾಟ್', 'ಗುಂಪು', 'ಸ್ಟೇಟಸ್', 'ಕರೆ', 'AI', 'ಚಾಟ್ ಅಥವಾ ವ್ಯಕ್ತಿ ಹುಡುಕಿ...', 'ಸಂದೇಶ ಬರೆಯಿರಿ...', 'ಕಳುಹಿಸಿ', 'ಪ್ರೊಫೈಲ್ ಮತ್ತು ಸೆಟ್ಟಿಂಗ್ಸ್', 'ಆ್ಯಪ್ ಭಾಷೆ'],
    ks: ['خبر', 'چینل', 'ریلز', 'پوسٹ', 'جیمز', 'چیٹ', 'گروپ', 'سٹیٹس', 'کال', 'AI', 'چیٹ یا شخص ژھانڈِو...', 'پیغام لیکھِو...', 'سوزِو', 'پروفائل تہٕ سیٹنگز', 'ایپ ہُند زبان'],
    kok: ['खबरो', 'चॅनल', 'रील्स', 'पोस्ट', 'जेम्स', 'चॅट', 'ग्रुप', 'स्टेटस', 'कॉल', 'AI', 'चॅट वा मनीस सोदात...', 'संदेश बरयात...', 'धाडात', 'प्रोफायल आनी सेटिंग्स', 'ॲपाची भास'],
    mai: ['समाचार', 'चैनल', 'रील्स', 'पोस्ट', 'जेम्स', 'चैट', 'ग्रुप', 'स्टेटस', 'कॉल', 'AI', 'चैट वा व्यक्ति खोजू...', 'संदेश लिखू...', 'पठाउ', 'प्रोफाइल आ सेटिंग्स', 'ऐपक भाषा'],
    ml: ['വാർത്ത', 'ചാനൽ', 'റീൽസ്', 'പോസ്റ്റ്', 'ജെംസ്', 'ചാറ്റ്', 'ഗ്രൂപ്പ്', 'സ്റ്റാറ്റസ്', 'കോൾ', 'AI', 'ചാറ്റ് അല്ലെങ്കിൽ ആളെ തിരയുക...', 'സന്ദേശം എഴുതുക...', 'അയയ്ക്കുക', 'പ്രൊഫൈലും ക്രമീകരണങ്ങളും', 'ആപ്പ് ഭാഷ'],
    mni: ['পাউ', 'চেনেল', 'রিল', 'পোস্ট', 'জেম', 'চেট', 'গ্রুপ', 'স্টেটস', 'কল', 'AI', 'চেট নত্রগা মী থিবা...', 'পাউ ইবা...', 'থাবা', 'প্রোফাইল অমসুং সেটিংস', 'এপকী লোন'],
    ne: ['समाचार', 'च्यानल', 'रिल्स', 'पोस्ट', 'जेम्स', 'च्याट', 'समूह', 'स्टाटस', 'कल', 'AI', 'च्याट वा व्यक्ति खोज्नुहोस्...', 'सन्देश लेख्नुहोस्...', 'पठाउनुहोस्', 'प्रोफाइल र सेटिङ', 'एपको भाषा'],
    or: ['ଖବର', 'ଚ୍ୟାନେଲ', 'ରିଲ୍ସ', 'ପୋଷ୍ଟ', 'ଜେମ୍ସ', 'ଚାଟ୍', 'ଗ୍ରୁପ୍', 'ଷ୍ଟାଟସ୍', 'କଲ୍', 'AI', 'ଚାଟ୍ ବା ବ୍ୟକ୍ତି ଖୋଜନ୍ତୁ...', 'ବାର୍ତ୍ତା ଲେଖନ୍ତୁ...', 'ପଠାନ୍ତୁ', 'ପ୍ରୋଫାଇଲ୍ ଓ ସେଟିଂସ୍', 'ଆପ୍ ଭାଷା'],
    pa: ['ਖ਼ਬਰਾਂ', 'ਚੈਨਲ', 'ਰੀਲਾਂ', 'ਪੋਸਟ', 'ਜੈਮਜ਼', 'ਚੈਟ', 'ਗਰੁੱਪ', 'ਸਟੇਟਸ', 'ਕਾਲ', 'AI', 'ਚੈਟ ਜਾਂ ਵਿਅਕਤੀ ਲੱਭੋ...', 'ਸੁਨੇਹਾ ਲਿਖੋ...', 'ਭੇਜੋ', 'ਪ੍ਰੋਫਾਈਲ ਅਤੇ ਸੈਟਿੰਗਾਂ', 'ਐਪ ਦੀ ਭਾਸ਼ਾ'],
    sa: ['वार्ताः', 'प्रणालिकाः', 'रील्स', 'प्रकाशनम्', 'मणयः', 'संवादाः', 'समूहाः', 'स्थितिः', 'आह्वानानि', 'AI', 'संवादं जनं वा अन्विष्यतु...', 'सन्देशं लिखतु...', 'प्रेषयतु', 'परिचयः विन्यासाः च', 'अनुप्रयोगस्य भाषा'],
    sat: ['ᱠᱷᱚᱵᱚᱨ', 'ᱪᱮᱱᱮᱞ', 'ᱨᱤᱞᱥ', 'ᱯᱚᱥᱴ', 'ᱡᱮᱢᱥ', 'ᱪᱮᱴ', 'ᱜᱽᱨᱩᱯ', 'ᱥᱴᱮᱴᱟᱥ', 'ᱠᱚᱞ', 'AI', 'ᱪᱮᱴ ᱥᱮ ᱦᱚᱲ ᱥᱮᱸᱫᱽᱨᱟ...', 'ᱠᱷᱚᱵᱚᱨ ᱚᱞ ᱢᱮ...', 'ᱠᱩᱞ ᱢᱮ', 'ᱯᱨᱚᱯᱷᱟᱭᱤᱞ ᱟᱨ ᱥᱮᱴᱤᱝ', 'ᱮᱯ ᱨᱮᱭᱟᱜ ᱯᱟᱹᱨᱥᱤ'],
    sd: ['خبرون', 'چينل', 'ريلز', 'پوسٽ', 'جيمز', 'چيٽ', 'گروپ', 'اسٽيٽس', 'ڪال', 'AI', 'چيٽ يا ماڻهو ڳوليو...', 'پيغام لکو...', 'موڪليو', 'پروفائيل ۽ سيٽنگون', 'ايپ جي ٻولي'],
    ta: ['செய்திகள்', 'சேனல்', 'ரீல்ஸ்', 'பதிவு', 'ஜெம்ஸ்', 'அரட்டை', 'குழு', 'நிலை', 'அழைப்பு', 'AI', 'அரட்டை அல்லது நபரைத் தேடு...', 'செய்தியை எழுது...', 'அனுப்பு', 'சுயவிவரம் & அமைப்புகள்', 'ஆப் மொழி'],
    te: ['వార్తలు', 'ఛానెల్', 'రీల్స్', 'పోస్ట్', 'జెమ్స్', 'చాట్', 'గ్రూప్', 'స్టేటస్', 'కాల్', 'AI', 'చాట్ లేదా వ్యక్తిని వెతకండి...', 'సందేశం రాయండి...', 'పంపు', 'ప్రొఫైల్ & సెట్టింగ్స్', 'యాప్ భాష'],
    ur: ['خبریں', 'چینل', 'ریلز', 'پوسٹ', 'جیمز', 'چیٹ', 'گروپ', 'اسٹیٹس', 'کال', 'AI', 'چیٹ یا شخص تلاش کریں...', 'پیغام لکھیں...', 'بھیجیں', 'پروفائل اور ترتیبات', 'ایپ کی زبان'],
    es: ['Noticias', 'Canales', 'Reels', 'Publicar', 'Gemas', 'Chats', 'Grupos', 'Estados', 'Llamadas', 'IA', 'Buscar chats o personas...', 'Escribe un mensaje...', 'Enviar', 'Perfil y ajustes', 'Idioma de la app'],
    fr: ['Actualités', 'Chaînes', 'Reels', 'Publier', 'Gemmes', 'Discussions', 'Groupes', 'Statut', 'Appels', 'IA', 'Rechercher...', 'Écrire un message...', 'Envoyer', 'Profil et paramètres', "Langue de l'app"],
    de: ['Nachrichten', 'Kanäle', 'Reels', 'Posten', 'Edelsteine', 'Chats', 'Gruppen', 'Status', 'Anrufe', 'KI', 'Chats oder Personen suchen...', 'Nachricht schreiben...', 'Senden', 'Profil & Einstellungen', 'App-Sprache'],
    pt: ['Notícias', 'Canais', 'Reels', 'Postar', 'Gemas', 'Conversas', 'Grupos', 'Status', 'Chamadas', 'IA', 'Pesquisar conversas...', 'Escreva uma mensagem...', 'Enviar', 'Perfil e configurações', 'Idioma do app'],
    it: ['Notizie', 'Canali', 'Reel', 'Pubblica', 'Gemme', 'Chat', 'Gruppi', 'Stato', 'Chiamate', 'IA', 'Cerca chat o persone...', 'Scrivi un messaggio...', 'Invia', 'Profilo e impostazioni', "Lingua dell'app"],
    ru: ['Новости', 'Каналы', 'Рилс', 'Пост', 'Самоцветы', 'Чаты', 'Группы', 'Статус', 'Звонки', 'ИИ', 'Поиск чатов...', 'Напишите сообщение...', 'Отправить', 'Профиль и настройки', 'Язык приложения'],
    ar: ['الأخبار', 'القنوات', 'ريلز', 'نشر', 'الجواهر', 'الدردشات', 'المجموعات', 'الحالة', 'المكالمات', 'ذكاء', 'ابحث في الدردشات...', 'اكتب رسالة...', 'إرسال', 'الملف الشخصي والإعدادات', 'لغة التطبيق'],
    zh: ['新闻', '频道', '短视频', '发布', '宝石', '聊天', '群组', '动态', '通话', 'AI', '搜索聊天或联系人...', '输入消息...', '发送', '个人资料和设置', '应用语言'],
    ja: ['ニュース', 'チャンネル', 'リール', '投稿', 'ジェム', 'チャット', 'グループ', 'ステータス', '通話', 'AI', 'チャットや人を検索...', 'メッセージを入力...', '送信', 'プロフィールと設定', 'アプリの言語'],
    ko: ['뉴스', '채널', '릴스', '게시', '젬', '채팅', '그룹', '상태', '통화', 'AI', '채팅 또는 사람 검색...', '메시지 입력...', '보내기', '프로필 및 설정', '앱 언어'],
    id: ['Berita', 'Saluran', 'Reels', 'Posting', 'Permata', 'Obrolan', 'Grup', 'Status', 'Panggilan', 'AI', 'Cari obrolan atau orang...', 'Tulis pesan...', 'Kirim', 'Profil & Pengaturan', 'Bahasa aplikasi'],
    tr: ['Haberler', 'Kanallar', 'Reels', 'Gönderi', 'Mücevherler', 'Sohbetler', 'Gruplar', 'Durum', 'Aramalar', 'YZ', 'Sohbet veya kişi ara...', 'Mesaj yaz...', 'Gönder', 'Profil ve Ayarlar', 'Uygulama dili'],
    th: ['ข่าว', 'ช่อง', 'รีล', 'โพสต์', 'อัญมณี', 'แชท', 'กลุ่ม', 'สถานะ', 'โทร', 'AI', 'ค้นหาแชทหรือบุคคล...', 'พิมพ์ข้อความ...', 'ส่ง', 'โปรไฟล์และการตั้งค่า', 'ภาษาของแอป'],
    vi: ['Tin tức', 'Kênh', 'Reels', 'Đăng', 'Đá quý', 'Trò chuyện', 'Nhóm', 'Trạng thái', 'Cuộc gọi', 'AI', 'Tìm cuộc trò chuyện...', 'Nhập tin nhắn...', 'Gửi', 'Hồ sơ & Cài đặt', 'Ngôn ngữ ứng dụng'],
    sw: ['Habari', 'Chaneli', 'Reels', 'Chapisha', 'Vito', 'Gumzo', 'Vikundi', 'Hali', 'Simu', 'AI', 'Tafuta gumzo au mtu...', 'Andika ujumbe...', 'Tuma', 'Wasifu na Mipangilio', 'Lugha ya programu']
  };
  const MUSIC = {"mr": "गाणी", "hi": "संगीत", "en": "Music", "as": "সংগীত", "bn": "গান", "brx": "मेथाइ", "doi": "संगीत", "gu": "સંગીત", "kn": "ಸಂಗೀತ", "ks": "موسیقی", "kok": "संगीत", "mai": "संगीत", "ml": "സംഗീതം", "mni": "ঈশৈ", "ne": "सङ्गीत", "or": "ସଙ୍ଗୀତ", "pa": "ਸੰਗੀਤ", "sa": "सङ्गीतम्", "sat": "ᱥᱮᱨᱮᱧ", "sd": "موسيقي", "ta": "இசை", "te": "సంగీతం", "ur": "موسیقی", "es": "Música", "fr": "Musique", "de": "Musik", "pt": "Música", "it": "Musica", "ru": "Музыка", "ar": "الموسيقى", "zh": "音乐", "ja": "音楽", "ko": "음악", "id": "Musik", "tr": "Müzik", "th": "เพลง", "vi": "Âm nhạc", "sw": "Muziki"};
  const LIB = {"mr": "पुस्तकं", "hi": "पुस्तकें", "en": "Books", "as": "কিতাপ", "bn": "বই", "brx": "बिजाब", "doi": "कताबां", "gu": "પુસ્તકો", "kn": "ಪುಸ್ತಕ", "ks": "کِتابہٕ", "kok": "पुस्तकां", "mai": "पोथी", "ml": "പുസ്തകം", "mni": "লাইরিক", "ne": "पुस्तक", "or": "ବହି", "pa": "ਕਿਤਾਬਾਂ", "sa": "पुस्तकानि", "sat": "ᱯᱚᱛᱷᱤ", "sd": "ڪتاب", "ta": "புத்தகங்கள்", "te": "పుస్తకాలు", "ur": "کتابیں", "es": "Libros", "fr": "Livres", "de": "Bücher", "pt": "Livros", "it": "Libri", "ru": "Книги", "ar": "الكتب", "zh": "图书", "ja": "本", "ko": "도서", "id": "Buku", "tr": "Kitaplar", "th": "หนังสือ", "vi": "Sách", "sw": "Vitabu"};
  const GAM = {"mr": "Games", "hi": "गेम्स", "en": "Games", "as": "খেল", "bn": "গেম", "brx": "गेम", "doi": "खेढां", "gu": "ગેમ્સ", "kn": "ಆಟಗಳು", "ks": "گیمز", "kok": "खेळ", "mai": "खेल", "ml": "ഗെയിമുകൾ", "mni": "শান্নবা", "ne": "खेल", "or": "ଖେଳ", "pa": "ਗੇਮਾਂ", "sa": "क्रीडाः", "sat": "ᱮᱱᱮᱡ", "sd": "رانديون", "ta": "விளையாட்டு", "te": "ఆటలు", "ur": "گیمز", "es": "Juegos", "fr": "Jeux", "de": "Spiele", "pt": "Jogos", "it": "Giochi", "ru": "Игры", "ar": "الألعاب", "zh": "游戏", "ja": "ゲーム", "ko": "게임", "id": "Game", "tr": "Oyunlar", "th": "เกม", "vi": "Trò chơi", "sw": "Michezo"};
  const K = ['news', 'channel', 'reel', 'post', 'gems', 'chats', 'groups', 'status', 'calls', 'ai', 'search', 'msg', 'send', 'settings', 'applang'];
  const RTL = new Set(['ar', 'ur', 'ks', 'sd']);

  const getLang = () => { try { return localStorage.getItem(KEY) || 'mr'; } catch (e) { return 'mr'; } };
  const t = (key) => {
    const row = T[getLang()] || T.mr;
    return row[K.indexOf(key)] ?? T.mr[K.indexOf(key)];
  };

  function apply() {
    const lang = getLang();
    document.documentElement.lang = lang;
    ['news', 'channel', 'reel', 'post', 'gems'].forEach((k) => {
      const el = document.querySelector(`.hub-card[data-tab="${k}"] .sub`);
      if (el) el.textContent = t(k);
    });
    const ms = document.querySelector('.hub-card[data-tab="music"] .sub');
    if (ms) ms.textContent = MUSIC[lang] || 'Music';
    const ls = document.querySelector('.hub-card[data-tab="library"] .sub');
    if (ls) ls.textContent = LIB[lang] || 'Books';
    const gl = document.querySelector('.bottom-nav .hex-wrap[data-tab="gems"] .lbl');
    if (gl) gl.textContent = GAM[lang] || 'Games';
    ['chats', 'groups', 'status', 'calls'].forEach((k) => {
      const el = document.querySelector(`.bottom-nav .hex-wrap[data-tab="${k}"] .lbl`);
      if (el) el.textContent = t(k);
    });
    const view = document.getElementById('mainView');
    if (!view) return;
    const sb = view.querySelector('#chatSearchBox');
    if (sb && sb.placeholder !== t('search')) sb.placeholder = t('search');
    view.querySelectorAll('#chatMsgInput, #groupMsgInput').forEach((i) => {
      if (i.placeholder !== t('msg')) i.placeholder = t('msg');
      i.dir = RTL.has(lang) ? 'rtl' : 'auto';
      const btn = i.form && i.form.querySelector('button[type="submit"]');
      if (btn && btn.textContent !== t('send')) btn.textContent = t('send');
    });
    const h = view.querySelector('[data-i18n="settings"]');
    if (h && h.textContent !== t('settings')) h.textContent = t('settings');
    const lh = view.querySelector('[data-i18n="applang"]');
    if (lh && lh.textContent !== '🌐 ' + t('applang')) lh.textContent = '🌐 ' + t('applang');
  }

  window.TITVI_LANGS = LANGS;
  window.titviT = t;
  window.getAppLang = getLang;
  window.setAppLang = (code) => {
    if (!T[code]) return;
    try { localStorage.setItem(KEY, code); } catch (e) {}
    apply();
    if (window.titviTranslateScreen) window.titviTranslateScreen();
    if (typeof window.renderProfileModule === 'function' && document.querySelector('[data-i18n="applang"]')) window.renderProfileModule();
  };
  window.appLangOptions = () => {
    const cur = getLang();
    const opt = (g) => LANGS.filter((l) => l[2] === g)
      .map(([c, n]) => `<option value="${c}" ${c === cur ? 'selected' : ''}>${n}</option>`).join('');
    return `<optgroup label="🇮🇳 भारतीय भाषा">${opt('in')}</optgroup><optgroup label="🌍 आंतरराष्ट्रीय भाषा">${opt('world')}</optgroup>`;
  };
  window.applyAppLang = apply;

  document.addEventListener('DOMContentLoaded', () => {
    apply();
    const view = document.getElementById('mainView');
    if (view) new MutationObserver(() => apply()).observe(view, { childList: true, subtree: true });
  });
})();

;
/* ===== i18n-dict.js ===== */
// टिटवी — मराठी मजकूराचं हिंदी / इंग्रजी भाषांतर (स्क्रीनवरचा मजकूर आपोआप बदलतो)
(function () {
  const D = {
    // सेटिंग्स विभाग
    'खाते व ओळख': ['खाता और पहचान', 'Account & Identity'],
    'फोटो, नाव, यूजरनेम, QR, डिव्हाइस': ['फोटो, नाम, यूज़रनेम, QR, डिवाइस', 'Photo, name, username, QR, devices'],
    'गोपनीयता': ['गोपनीयता', 'Privacy'],
    'कोण काय पाहू शकतो': ['कौन क्या देख सकता है', 'Who can see what'],
    'सुरक्षा': ['सुरक्षा', 'Security'],
    'ॲप लॉक, व्हॉल्ट, PIN, संरक्षण': ['ऐप लॉक, वॉल्ट, PIN, सुरक्षा', 'App lock, vault, PIN, protection'],
    'चॅट्स': ['चैट्स', 'Chats'],
    'थीम, भाषांतर, बॅकअप, फोल्डर': ['थीम, अनुवाद, बैकअप, फ़ोल्डर', 'Theme, translation, backup, folders'],
    'स्टेटस, पोस्ट व रील्स': ['स्टेटस, पोस्ट और रील्स', 'Status, Posts & Reels'],
    'प्रायव्हसी, आर्काइव्ह, क्वालिटी': ['प्राइवेसी, आर्काइव, क्वालिटी', 'Privacy, archive, quality'],
    'ग्रुप्स, चॅनेल्स व कम्युनिटी': ['ग्रुप, चैनल और कम्युनिटी', 'Groups, Channels & Communities'],
    'परवानग्या, स्लो मोड': ['अनुमतियाँ, स्लो मोड', 'Permissions, slow mode'],
    'कॉल्स': ['कॉल', 'Calls'],
    'रिंगटोन, गोंगाट, डेटा': ['रिंगटोन, शोर, डेटा', 'Ringtone, noise, data'],
    'नोटिफिकेशन': ['सूचनाएँ', 'Notifications'],
    'आवाज, प्रिव्ह्यू, शांत वेळ': ['आवाज़, प्रीव्यू, शांत समय', 'Sound, preview, quiet hours'],
    'म्युझिक व लायब्ररी': ['म्यूज़िक और लाइब्रेरी', 'Music & Library'],
    'क्वालिटी, ऑफलाइन, वाचन': ['क्वालिटी, ऑफ़लाइन, पढ़ना', 'Quality, offline, reading'],
    'बातम्या': ['समाचार', 'News'],
    'भाषा, आवडते विषय, अलर्ट': ['भाषा, पसंदीदा विषय, अलर्ट', 'Language, favourite topics, alerts'],
    'टिटवी AI': ['टिटवी AI', 'Titvi AI'],
    'AI चालू/बंद, स्मार्ट उत्तरं': ['AI चालू/बंद, स्मार्ट जवाब', 'AI on/off, smart replies'],
    'भाषा': ['भाषा', 'Language'],
    'ॲपची भाषा (३७), तारीख': ['ऐप की भाषा (37), तारीख', 'App language (37), date'],
    'दिसणं': ['दिखावट', 'Appearance'],
    'थीम, रंग, षटकोन, फॉन्ट': ['थीम, रंग, षट्कोण, फ़ॉन्ट', 'Theme, colour, hexagons, font'],
    'स्टोरेज व नेटवर्क': ['स्टोरेज और नेटवर्क', 'Storage & Network'],
    'जागा, डाउनलोड, बॅटरी': ['जगह, डाउनलोड, बैटरी', 'Space, downloads, battery'],
    'सुलभता': ['सुलभता', 'Accessibility'],
    'मोठी अक्षरं, कॉन्ट्रास्ट': ['बड़े अक्षर, कॉन्ट्रास्ट', 'Large text, contrast'],
    'डिजिटल वेलबीइंग': ['डिजिटल वेलबीइंग', 'Digital Wellbeing'],
    'पालक नियंत्रण': ['पेरेंटल कंट्रोल', 'Family Controls'],
    'मुलांसाठी सुरक्षित टिटवी': ['बच्चों के लिए सुरक्षित टिटवी', 'Safe Titvi for kids'],
    'गेम्स व रिवॉर्ड्स': ['गेम्स और रिवॉर्ड्स', 'Games & Rewards'],
    'गेम सेटिंग्स, Gems': ['गेम सेटिंग्स, Gems', 'Game settings, Gems'],
    'प्रीमियम': ['प्रीमियम', 'Premium'],
    'लवकरच सुरू होईल': ['जल्द शुरू होगा', 'Coming soon'],
    'मदत व माहिती': ['मदद और जानकारी', 'Help & About'],
    'मदत, तक्रार, नियम, आवृत्ती': ['मदद, शिकायत, नियम, संस्करण', 'Help, report, terms, version'],
    'सर्व्हरनंतर': ['सर्वर के बाद', 'after server'],
    'लवकरच': ['जल्द', 'soon'],
    'सेटिंग्समध्ये शोधा...': ['सेटिंग्स में खोजें...', 'Search settings...'],
    'बदला': ['बदलें', 'Edit'],
    '+ @यूजरनेम ठेवा': ['+ @यूज़रनेम रखें', '+ Set @username'],
    'माझ्याबद्दल काहीतरी लिहा...': ['अपने बारे में कुछ लिखें...', 'Write something about you...'],
    'टिटवी वापरकर्ता': ['टिटवी यूज़र', 'Titvi user'],
    // वारंवार येणारे पर्याय
    'सर्व': ['सभी', 'Everyone'], 'संपर्क': ['संपर्क', 'Contacts'], 'कोणीच नाही': ['कोई नहीं', 'Nobody'],
    'क्लोज फ्रेंड्स': ['क्लोज़ फ्रेंड्स', 'Close friends'], 'बंद': ['बंद', 'Off'], 'नेहमी': ['हमेशा', 'Always'],
    'फक्त WiFi': ['सिर्फ़ WiFi', 'WiFi only'], 'लहान': ['छोटा', 'Small'], 'मध्यम': ['मध्यम', 'Medium'], 'मोठा': ['बड़ा', 'Large'],
    '☀️ लाइट': ['☀️ लाइट', '☀️ Light'], '🌌 डार्क': ['🌌 डार्क', '🌌 Dark'], 'फोनप्रमाणे': ['फ़ोन के अनुसार', 'System'],
    'थीम': ['थीम', 'Theme'], 'मुख्य रंग (Accent)': ['मुख्य रंग (Accent)', 'Accent colour'],
    'षटकोन मेन्यूचा क्रम': ['षट्कोण मेनू का क्रम', 'Hexagon menu order'], 'फॉन्ट शैली': ['फ़ॉन्ट शैली', 'Font style'],
    'कॉम्पॅक्ट मोड': ['कॉम्पैक्ट मोड', 'Compact mode'], 'ॲनिमेशन कमी करा': ['एनिमेशन कम करें', 'Reduce animations'],
    'ॲपची भाषा': ['ऐप की भाषा', 'App language'], 'भाषांतराची भाषा': ['अनुवाद की भाषा', 'Translation language'],
    'तारखेचा प्रकार': ['तारीख़ का प्रारूप', 'Date format'], 'वेळ': ['समय', 'Time'],
    'लास्ट सीन व ऑनलाइन': ['लास्ट सीन और ऑनलाइन', 'Last seen & online'],
    'वाचल्याच्या खुणा (✓✓)': ['पढ़ने के निशान (✓✓)', 'Read receipts (✓✓)'],
    'ॲप लॉक': ['ऐप लॉक', 'App lock'], 'आवाज': ['आवाज़', 'Sound'], 'व्हायब्रेशन': ['वाइब्रेशन', 'Vibration'],
    'अक्षराचा आकार': ['अक्षर का आकार', 'Font size'], 'चॅट वॉलपेपर': ['चैट वॉलपेपर', 'Chat wallpaper'],
    'मोठी अक्षरं': ['बड़े अक्षर', 'Large text'], 'जास्त कॉन्ट्रास्ट': ['ज़्यादा कॉन्ट्रास्ट', 'High contrast'],
    '🚪 लॉगआउट': ['🚪 लॉगआउट', '🚪 Log out'], 'खातं डिलीट करा': ['खाता डिलीट करें', 'Delete account'],
    // मुख्य स्क्रीन
    'Profile & Settings': ['प्रोफ़ाइल और सेटिंग्स', 'Profile & Settings'],
    '📚 Library': ['📚 लाइब्रेरी', '📚 Library'], '🎵 Music': ['🎵 म्यूज़िक', '🎵 Music'],
    '📱 माझी पुस्तकं': ['📱 मेरी किताबें', '📱 My books'], '📚 अभ्यास': ['📚 पढ़ाई', '📚 Study'], '🌐 मोफत': ['🌐 मुफ़्त', '🌐 Free'],
    '🔥 ऑनलाइन गाणी': ['🔥 ऑनलाइन गाने', '🔥 Online songs'], '📱 माझी गाणी': ['📱 मेरे गाने', '📱 My songs'],
    'शोधा': ['खोजें', 'Search'], 'पाठवा': ['भेजें', 'Send'], 'विचारा': ['पूछें', 'Ask'],
    'मेसेज लिहा...': ['संदेश लिखें...', 'Type a message...'], 'AI ला प्रश्न विचारा...': ['AI से सवाल पूछें...', 'Ask AI anything...'],
    'गाणं किंवा कलाकार शोधा...': ['गाना या कलाकार खोजें...', 'Search song or artist...'],
    'पुस्तक किंवा लेखक शोधा...': ['किताब या लेखक खोजें...', 'Search book or author...'],
    'टिटवी AI': ['टिटवी AI', 'Titvi AI'], 'ऑफलाइन मोड': ['ऑफ़लाइन मोड', 'Offline mode'],
    'सगळे': ['सभी', 'All'], '👨‍👩‍👧 कुटुंब': ['👨‍👩‍👧 परिवार', '👨‍👩‍👧 Family'], '🧑‍🤝‍🧑 मित्र': ['🧑‍🤝‍🧑 दोस्त', '🧑‍🤝‍🧑 Friends'],
    '💼 काम': ['💼 काम', '💼 Work'], 'आत्ता पाहा': ['अभी देखें', 'View now'],
    '+ नवीन ग्रुप': ['+ नया ग्रुप', '+ New group'], 'Muted पहा': ['Muted देखें', 'View muted'],
    'आजचा स्टेटस लिहा...': ['आज का स्टेटस लिखें...', "Write today's status..."], 'शेअर करा': ['शेयर करें', 'Share'],
    '📷 फोटो': ['📷 फोटो', '📷 Photo'], '🎨 रंग': ['🎨 रंग', '🎨 Colour'],
    'फोटो': ['फोटो', 'Photo'], 'कॅमेरा': ['कैमरा', 'Camera'], 'फाइल': ['फ़ाइल', 'File'], 'लोकेशन': ['लोकेशन', 'Location'],
    'ऑडिओ': ['ऑडियो', 'Audio'], '🌐 भाषांतराची भाषा': ['🌐 अनुवाद की भाषा', '🌐 Translation language'],
    '📁 फोल्डरमध्ये टाका': ['📁 फ़ोल्डर में डालें', '📁 Move to folder'],
    '⏰ शेड्यूल मेसेज (टाइम-कॅप्सूल)': ['⏰ शेड्यूल संदेश (टाइम-कैप्सूल)', '⏰ Schedule message (time capsule)'],
    '☆ Star करा': ['☆ Star करें', '☆ Star'], '★ Star काढा': ['★ Star हटाएँ', '★ Unstar']
  };
  const IDX = { hi: 0, en: 1 };
  const reverse = {};
  Object.entries(D).forEach(([mr, arr]) => arr.forEach((t) => { reverse[t] = mr; }));

  function tr(root) {
    const lang = window.getAppLang ? window.getAppLang() : 'mr';
    const i = IDX[lang];
    // चॅनल (व्हिडिओ), म्युझिक व लायब्ररी पूर्ण मराठीत आहेत — तिथे एखादाच शब्द बदलू नका (मिश्र भाषा होते)
    const SKIP = '.vd-wrap, .vd-sheet, .vd-ov, #vdPlayer, .vd-timer, .mu-wrap, .mu-sheet, .lb-wrap, #lbSheet';
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.parentElement && n.parentElement.closest(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((n) => {
      const raw = n.nodeValue; const t = raw.trim();
      if (!t || t.length > 80) return;
      let pre = '', body = t;
      let mr = D[body] ? body : reverse[body];
      if (!mr) { const m = t.match(/^(\S+\s+)(.+)$/); if (m) { pre = m[1]; body = m[2]; mr = D[body] ? body : reverse[body]; } }
      if (!mr) return;
      const want = pre + (i === undefined ? mr : D[mr][i]);
      if (want !== t) n.nodeValue = raw.replace(t, want);
    });
    root.querySelectorAll('input[placeholder], textarea[placeholder]').forEach((el) => {
      if (el.closest(SKIP)) return;
      const t = el.placeholder; const mr = D[t] ? t : reverse[t];
      if (!mr) return;
      const want = i === undefined ? mr : D[mr][i];
      if (want !== t) el.placeholder = want;
    });
  }
  let busy = false;
  window.titviTranslateScreen = () => {
    if (busy) return; busy = true;
    try { tr(document.body); } finally { busy = false; }
  };
  document.addEventListener('DOMContentLoaded', () => {
    window.titviTranslateScreen();
    new MutationObserver(() => { if (!busy) requestAnimationFrame(window.titviTranslateScreen); })
      .observe(document.body, { childList: true, subtree: true });
  });
})();

;
/* ===== settings.js ===== */
// टिटवी — पूर्ण सेटिंग्स (१७ विभाग, क्रमाने)
// कल्पना: WhatsApp, Telegram, Instagram, X, Snapchat — पण नाव, मांडणी व डिझाइन टिटवीचं स्वतःचं.
// 🟢 = फोनवर आत्ताच चालतं • "सर्व्हरनंतर" = Firebase जोडल्यावर दुसऱ्यांवर परिणाम होईल (निवड आत्ताच लक्षात राहते)
(function () {
  const KEY = 'titvi_settings_v1';
  const DEF = {
    // खाते
    findByPhone: true, autoDeleteInactive: '12m',
    // गोपनीयता
    lastSeen: 'all', photoWho: 'all', aboutWho: 'all', readTicks: true, moodRing: true, statusWho: 'contacts',
    groupAdd: 'contacts', callWho: 'all', mentionWho: 'all', replyWho: 'all', dmFrom: 'all', ghostMode: false,
    screenshotAlert: true, suggestMe: true, disappearing: 'off', mutedWords: '',
    // सुरक्षा
    appLock: false, hideLocked: true, twoStep: false, loginAlert: true, spamGuard: true, unknownSeparate: true,
    // चॅट्स
    translateLang: 'mr', enterSend: true, drafts: true, voiceText: false, keepArchived: true,
    // फीड / मीडिया
    autoplay: 'wifi', sensitive: 'less', hideLikes: false, commentWho: 'all', allowRemix: true, allowDownload: false,
    statusArchive: true, uploadQuality: 'high', musicQuality: 'normal', rememberPage: true,
    // कॉल्स
    ring: 'ringvib', noiseCut: true, lowDataCall: false, silenceUnknown: false, hideIp: false, liveCaptions: false,
    // नोटिफिकेशन
    nMsg: true, nGroup: true, nCall: true, nStatus: true, nReel: false, nLikes: true, nMentions: true,
    sound: true, vibrate: true, preview: true, badge: true, quiet: false, quietFrom: '22:00', quietTo: '07:00',
    // ग्रुप्स
    joinApproval: true, communityWrite: 'admins', channelNotif: true,
    // दिसणं व सुलभता
    theme: 'sun', wall: 'none', font: 'm', compact: false, reduceMotion: false, highContrast: false, imgCaptions: true,
    hexOrder: 'news,channel,reel,post,library,music',
    // भाषा
    dateFmt: 'dmy', timeFmt: '12',
    // स्टोरेज
    dlMobile: 'photos', dlWifi: 'all', compress: true, dataSaver: false, cooling: false,
    // वेळेचं भान
    dailyLimit: 'off', breakEvery: 'off', sleepMode: false,
    // AI
    aiOn: true, aiMode: 'offline', smartReply: true, chatSummary: true,
    // पालक
    parentMode: false,
    // नवीन (Pavan ची २० विभागांची यादी)
    phoneWho: 'contacts', typingShow: true, recordingShow: true, liveLoc: 'off', bubble: 'theme', autoTranslate: false,
    statusLife: '24h', statusDrafts: true, postWho: 'all', hdUpload: true, inviteWho: 'admins', adminCtl: 'normal',
    memberEdit: 'no', slowMode: 'off', announceMode: false, ringtone: 'titvi', callVibrate: true,
    newsLang: 'mr', newsCats: 'maharashtra,education,tech', breakingAlerts: true, personalFeed: true,
    aiOffline: true, voiceAi: false, accent: 'violet', accentCustom: '#8b5cf6', tint: 45, fontStyle: 'system', largeText: false, focusMode: false,
    gameSound: true, gameNotif: true, bioUnlock: false, eq: 'flat'
  };
  let S = { ...DEF };
  try { S = { ...DEF, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} apply(); };
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const WHO = [['all', 'सर्व'], ['contacts', 'संपर्क'], ['none', 'कोणीच नाही']];
  const WALLS = [
    ['none', 'साधी', 'linear-gradient(180deg,#f1f5fb,#faf7f2)'],
    ['lavender', 'लव्हेंडर', 'linear-gradient(160deg,#ede9fe,#fdf2f8)'],
    ['mint', 'पुदिना', 'linear-gradient(160deg,#dcfce7,#ecfeff)'],
    ['peach', 'पीच', 'linear-gradient(160deg,#ffedd5,#fef3c7)'],
    ['sky', 'आकाश', 'linear-gradient(160deg,#dbeafe,#e0e7ff)'],
    ['dots', 'ठिपके', 'radial-gradient(#c4b5fd 1.2px, transparent 1.3px) 0 0/18px 18px, linear-gradient(#faf5ff,#faf5ff)'],
    ['night', 'रात्र', 'linear-gradient(160deg,#1e1b4b,#312e81)']
  ];
  const NEWS_CATS = [['maharashtra', 'महाराष्ट्र'], ['india', 'भारत'], ['world', 'जग'], ['education', 'शिक्षण'], ['jobs', 'नोकरी'], ['tech', 'तंत्रज्ञान'], ['sports', 'खेळ'], ['farming', 'शेती'], ['business', 'व्यापार'], ['health', 'आरोग्य']];
  const ACCENTS = [['violet', '#8b5cf6'], ['pink', '#ec4899'], ['red', '#ef4444'], ['orange', '#f97316'], ['amber', '#f59e0b'], ['green', '#22c55e'],
    ['teal', '#14b8a6'], ['sky', '#0ea5e9'], ['blue', '#3b82f6'], ['indigo', '#6366f1'], ['brown', '#a16207'], ['slate', '#475569']];
  // ---------- रंगांचं गणित ----------
  const hx = (h) => { h = String(h || '').replace('#', ''); if (h.length === 3) h = h.split('').map((c) => c + c).join(''); const n = parseInt(h, 16); return isNaN(n) ? [139, 92, 246] : [n >> 16 & 255, n >> 8 & 255, n & 255]; };
  const toHex = (r) => '#' + r.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  function rgb2hsl([r, g, b]) { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b); let h = 0, s2 = 0; const l = (mx + mn) / 2;
    if (mx !== mn) { const d = mx - mn; s2 = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; }
    return [h, s2, l]; }
  function hsl2rgb(h, s2, l) { h = ((h % 360) + 360) % 360 / 360; const f = (p, q, t) => { t = (t + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < .5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; };
    if (!s2) return [l * 255, l * 255, l * 255]; const q = l < .5 ? l * (1 + s2) : l + s2 - l * s2, p2 = 2 * l - q; return [f(p2, q, h + 1 / 3) * 255, f(p2, q, h) * 255, f(p2, q, h - 1 / 3) * 255]; }
  const accentHex = () => S.accent === 'custom' ? (S.accentCustom || '#8b5cf6') : (ACCENTS.find((x) => x[0] === S.accent) || ACCENTS[0])[1];
  function applyAccent(b, dark) {
    const ac = hx(accentHex()); const [h, sat, l] = rgb2hsl(ac);
    const a2 = S.accent === 'violet' ? hx('#ec4899') : hsl2rgb(h + 38, Math.min(1, sat * 1.05), Math.min(.62, Math.max(.45, l)));
    const ad = mix(ac, [0, 0, 0], .14), al = mix(ac, [255, 255, 255], .3);
    const set = (k, v) => b.style.setProperty(k, v);
    set('--accent', toHex(ac)); set('--accent-d', toHex(ad)); set('--accent-l', toHex(al)); set('--accent2', toHex(a2));
    set('--accent-rgb', ac.map(Math.round).join(',')); set('--accent-d-rgb', ad.map(Math.round).join(',')); set('--accent-l-rgb', al.map(Math.round).join(',')); set('--accent2-rgb', a2.map(Math.round).join(','));
    const k = Math.max(0, Math.min(100, +S.tint || 0)) / 100;
    const W = [255, 255, 255], A = ac.map(Math.round).join(','), A2 = a2.map(Math.round).join(',');
    let bg, top, nav;
    if (dark) {
      const base = [11, 16, 32];
      top = toHex(mix(base, ac, .16 * k));
      bg = `radial-gradient(circle at 100% 0%, rgba(${A},${(.12 + .3 * k).toFixed(2)}), transparent 48%), radial-gradient(circle at 0% 100%, rgba(${A2},${(.08 + .22 * k).toFixed(2)}), transparent 48%), linear-gradient(180deg, ${top} 0%, ${toHex(mix([15, 20, 38], ac, .12 * k))} 55%, ${toHex(mix([20, 15, 36], a2, .14 * k))} 100%)`;
      nav = toHex(mix([19, 24, 42], ac, .14 * k));
    } else {
      top = toHex(mix(W, ac, .05 + .17 * k));
      bg = `radial-gradient(circle at 100% 0%, rgba(${A},${(.08 + .32 * k).toFixed(2)}), transparent 46%), radial-gradient(circle at 0% 100%, rgba(${A2},${(.06 + .26 * k).toFixed(2)}), transparent 46%), linear-gradient(180deg, ${top} 0%, ${toHex(mix(W, ac, .03 + .1 * k))} 50%, ${toHex(mix(W, a2, .03 + .1 * k))} 100%)`;
      nav = toHex(mix(W, ac, .02 + .08 * k));
    }
    const isDefault = S.accent === 'violet' && +S.tint === 0;
    if (isDefault) { b.style.removeProperty('background'); b.style.removeProperty('--nav-tint'); }
    else { b.style.setProperty('background', bg, 'important'); set('--nav-tint', nav); }
    b.style.setProperty('--top-tint', top);
    if (!dark && S.wall === 'none') b.style.setProperty('--chat-wall', `linear-gradient(180deg, ${top}, ${toHex(mix(W, a2, .03 + .1 * k))})`);
    if (dark && (S.wall === 'none' || !S.wall)) b.style.setProperty('--chat-wall', `linear-gradient(180deg, ${top}, ${toHex(mix([20, 15, 36], a2, .14 * k))})`);
    const tc = document.querySelector('meta[name="theme-color"]'); if (tc) tc.content = top;
  }
  window.titviAccentLive = (k, v) => { S[k] = v; if (k === 'accentCustom' || k === 'hue') S.accent = 'custom'; applyAccent(document.body, document.body.classList.contains('theme-dark')); const pv = document.getElementById('accentPreview'); if (pv) pv.dataset.v = Date.now(); };
  window.titviAccentHue = (deg) => { const [, sat, l] = rgb2hsl(hx(accentHex())); window.titviAccentLive('accentCustom', toHex(hsl2rgb(+deg, Math.max(.55, sat), Math.min(.6, Math.max(.42, l))))); const c = document.getElementById('accentPick'); if (c) c.value = S.accentCustom; };
  window.titviAccentSave = () => { save(); rerender(); };
  window.titviAccentHueOf = () => Math.round(rgb2hsl(hx(accentHex()))[0]);
  const HEX_NAMES = { news: '📰 News', channel: '📢 Channel', reel: '🎬 Reel', post: '🖼️ Post', library: '📚 Library', music: '🎵 Music' };

  // ---------- ॲपवर परिणाम ----------
  function apply() {
    const b = document.body;
    if (!b) return;
    b.classList.remove('fs-s', 'fs-m', 'fs-l');
    b.classList.add('fs-' + S.font);
    b.classList.toggle('no-read-ticks', !S.readTicks);
    b.classList.toggle('compact-list', !!S.compact);
    b.classList.toggle('reduce-motion', !!(S.reduceMotion || S.cooling));
    b.classList.toggle('high-contrast', !!S.highContrast);
    b.classList.toggle('hide-locked', !!S.hideLocked && !vaultOpen);
    b.classList.toggle('no-mood-ring', !S.moodRing);
    const w = WALLS.find((x) => x[0] === S.wall) || WALLS[0];
    b.style.setProperty('--chat-wall', w[2]);
    b.classList.toggle('wall-dark', S.wall === 'night');
    // वरच्या षटकोनांचा क्रम
    const nav = document.querySelector('.top-nav');
    if (nav) S.hexOrder.split(',').forEach((t) => { const el = nav.querySelector(`.hub-card[data-tab="${t}"]`); if (el) nav.appendChild(el); });
    window.TITVI_COMPRESS = S.compress !== false;
    if (S.largeText && S.font !== 'l') b.classList.add('fs-l');
    b.classList.remove('font-round', 'font-serif');
    if (S.fontStyle === 'round') b.classList.add('font-round');
    if (S.fontStyle === 'serif') b.classList.add('font-serif');
    b.dataset.bubble = S.bubble;
    const dark = S.theme === 'aurora' || (S.theme === 'auto' && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
    b.classList.toggle('theme-dark', !!dark);
    if (dark && (S.wall === 'none' || !S.wall)) b.style.setProperty('--chat-wall', 'linear-gradient(180deg,#0f1426,#140f24)');
    applyAccent(b, dark);
    applyPhotos();
  }

  async function applyPhotos() {
    const av = localStorage.getItem('titvi_avatar_media_v1');
    const cv = localStorage.getItem('titvi_cover_media_v1');
    if (!window.TitviMedia) return;
    if (av) { const u = await window.TitviMedia.url(av); if (u) document.querySelectorAll('.avatar-ring img, .profile-hero-ava img').forEach((i) => { i.src = u; }); }
    if (cv) { const u = await window.TitviMedia.url(cv); const h = document.querySelector('.profile-hero'); if (u && h) h.style.setProperty('--cover', `url("${u}")`), h.classList.add('has-cover'); }
  }
  window.titviApplyPhotos = applyPhotos;

  function inQuiet() {
    if (S.focusMode || S.sleepMode) { const h = new Date().getHours(); if (S.focusMode || h >= 22 || h < 7) return true; }
    if (!S.quiet) return false;
    const now = new Date(); const m = now.getHours() * 60 + now.getMinutes();
    const p = (t) => { const [h, mm] = t.split(':').map(Number); return h * 60 + mm; };
    const a = p(S.quietFrom), z = p(S.quietTo);
    return a <= z ? (m >= a && m < z) : (m >= a || m < z);
  }
  let ac = null;
  window.titviFeedback = () => {
    if (inQuiet()) return;
    if (S.vibrate && navigator.vibrate) navigator.vibrate(18);
    if (S.sound) {
      try {
        ac = ac || new (window.AudioContext || window.webkitAudioContext)();
        const o = ac.createOscillator(); const g = ac.createGain();
        o.type = 'sine'; o.frequency.value = 880; g.gain.value = 0.06;
        o.connect(g); g.connect(ac.destination); o.start();
        g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 0.12); o.stop(ac.currentTime + 0.13);
      } catch (e) {}
    }
  };

  // ---------- वेळेचं भान: आज किती वेळ ----------
  const USE_KEY = 'titvi_usage_v1';
  const today = () => new Date().toISOString().slice(0, 10);
  let usage = {}; try { usage = JSON.parse(localStorage.getItem(USE_KEY) || '{}'); } catch (e) {}
  let sessionMin = 0; let warnedLimit = false;
  setInterval(() => {
    if (document.hidden) return;
    const d = today(); usage[d] = (usage[d] || 0) + 1; sessionMin += 1;
    try { localStorage.setItem(USE_KEY, JSON.stringify(usage)); } catch (e) {}
    if (S.dailyLimit !== 'off' && !warnedLimit && usage[d] >= +S.dailyLimit) {
      warnedLimit = true; alert(`⏰ आज तुम्ही टिटवी ${usage[d]} मिनिटं वापरलं. तुम्ही ठेवलेली मर्यादा पूर्ण झाली.`);
    }
    if (S.breakEvery !== 'off' && sessionMin % +S.breakEvery === 0) alert('🌿 थोडी विश्रांती घ्या — डोळे आणि मन ताजंतवानं करा.');
  }, 60000);
  const minutesToday = () => usage[today()] || 0;

  // ---------- ॲप लॉक व व्हॉल्ट ----------
  let vaultOpen = false;
  const pinOf = () => localStorage.getItem('titvi_chat_pin_v1') || '1234';
  function lockScreen(onOk, title) {
    const el = document.createElement('div');
    el.className = 'app-lock';
    el.innerHTML = `
      <div class="app-lock-box">
        <div style="font-size:38px;">🔐</div>
        <div style="font-weight:800;font-size:18px;margin:6px 0 4px;">${esc(title || 'टिटवी लॉक आहे')}</div>
        <div style="font-size:12.5px;color:#6b7280;margin-bottom:14px;">उघडण्यासाठी तुमचा ४ अंकी PIN टाका</div>
        <input type="password" inputmode="numeric" maxlength="4" class="app-lock-input" autofocus />
        <div class="app-lock-err"></div>
      </div>`;
    document.body.appendChild(el);
    const inp = el.querySelector('input');
    setTimeout(() => inp.focus(), 100);
    const bio = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.NativeBiometric;
    if (S.bioUnlock && bio) {
      const bb = document.createElement('button'); bb.className = 'app-lock-bio'; bb.textContent = '👆 फिंगरप्रिंटने उघडा';
      const tryBio = async () => {
        try {
          const ok = await bio.isAvailable();
          if (!ok || !ok.isAvailable) { bb.textContent = 'या फोनमध्ये फिंगरप्रिंट सेट नाही — PIN वापरा'; return; }
          await bio.verifyIdentity({ reason: 'टिटवी उघडा', title: 'टिटवी', subtitle: 'बोट लावा किंवा चेहरा दाखवा', negativeButtonText: 'PIN वापरा' });
          el.remove(); onOk && onOk();
        } catch (e) { /* रद्द केलं — PIN वापरा */ }
      };
      bb.onclick = tryBio;
      el.querySelector('.app-lock-box').appendChild(bb);
      setTimeout(tryBio, 300);
    }
    inp.addEventListener('input', () => {
      if (inp.value.length < 4) return;
      if (inp.value === pinOf()) { el.remove(); onOk && onOk(); }
      else { el.querySelector('.app-lock-err').textContent = 'PIN चुकीचा आहे'; inp.value = ''; if (navigator.vibrate) navigator.vibrate(120); }
    });
    if (onOk && title) {
      const c = document.createElement('button'); c.className = 'app-lock-cancel'; c.textContent = 'रद्द करा';
      c.onclick = () => el.remove(); el.querySelector('.app-lock-box').appendChild(c);
    }
  }
  document.addEventListener('DOMContentLoaded', () => {
    if (S.appLock) lockScreen(null);
    try { const h = JSON.parse(localStorage.getItem('titvi_login_hist_v1') || '[]'); h.unshift(Date.now()); localStorage.setItem('titvi_login_hist_v1', JSON.stringify(h.slice(0, 30))); } catch (e) {}
  });

  // ---------- क्रिया ----------
  const A = {
    editName: () => window.editProfileName && window.editProfileName(),
    editHandle: () => {
      const v = (prompt('तुमचं @यूजरनेम (इंग्रजी अक्षरं, अंक, _):', localStorage.getItem('titvi_handle_v1') || '') || '').trim().replace(/^@/, '');
      if (!v) return;
      if (!/^[a-zA-Z0-9_]{3,20}$/.test(v)) { alert('३ ते २० अक्षरं: a-z, 0-9 आणि _ एवढंच वापरा.'); return; }
      localStorage.setItem('titvi_handle_v1', v); rerender();
    },
    editBio: () => {
      const v = prompt('माझ्याबद्दल (बायो):', localStorage.getItem('titvi_bio_v1') || '');
      if (v === null) return; localStorage.setItem('titvi_bio_v1', v.trim().slice(0, 140)); rerender();
    },
    editContact: () => {
      const v = prompt('मोबाइल नंबर किंवा ईमेल:', localStorage.getItem('titvi_contact_v1') || '');
      if (v === null) return; localStorage.setItem('titvi_contact_v1', v.trim()); rerender();
    },
    changePin: () => window.changeChatPin && window.changeChatPin(),
    openVault: () => lockScreen(() => { vaultOpen = true; apply(); window.openTab && window.openTab('chats'); alert('🔓 लपवलेल्या चॅट्स आता दिसत आहेत. ॲप बंद केल्यावर पुन्हा लपतील.'); }, 'लपवलेल्या चॅट्स'),
    safetyCheck: () => {
      const tips = [];
      if (!S.appLock) tips.push('• ॲप लॉक बंद आहे — चालू करा');
      if (pinOf() === '1234') tips.push('• PIN अजून 1234 आहे — बदला');
      if (S.lastSeen === 'all') tips.push('• लास्ट सीन सगळ्यांना दिसतो');
      if (!S.spamGuard) tips.push('• स्पॅम संरक्षण बंद आहे');
      alert(tips.length ? '🛡️ सुरक्षा तपासणी:\n\n' + tips.join('\n') : '🛡️ सगळं सुरक्षित आहे ✅');
    },
    downloadData: () => {
      const data = {};
      for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith('titvi_')) data[k] = localStorage.getItem(k); }
      const blob = new Blob([JSON.stringify({ app: 'Titvi', date: new Date().toISOString(), data }, null, 2)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'titvi-maza-data.json'; a.click();
    },
    backupChats: () => A.downloadData(),
    clearChats: () => {
      if (!confirm('सगळ्या चॅट्समधले मेसेज साफ करायचे? हे परत आणता येणार नाही.')) return;
      ['titvi_chats_v4', 'titvi_chats_v3', 'titvi_chats_v2', 'titvi_chats_v1'].forEach((k) => localStorage.removeItem(k));
      location.reload();
    },
    storage: async () => {
      let txt = '';
      try { const e = await navigator.storage.estimate(); txt = `टिटवीने फोनमध्ये वापरलेली जागा: ${((e.usage || 0) / 1048576).toFixed(1)} MB`; } catch (e) { txt = 'जागेची माहिती मिळाली नाही.'; }
      alert('🗂️ ' + txt + '\n\n(फोटो, फाइल्स, गाणी आणि पुस्तकं यात मोजली आहेत)');
    },
    clearCache: async () => {
      try { if (window.caches) { const ks = await caches.keys(); await Promise.all(ks.map((k) => caches.delete(k))); } } catch (e) {}
      alert('🧹 जुना कॅशे साफ झाला. तुमच्या चॅट्स, फोटो, गाणी व पुस्तकं सुरक्षित आहेत.');
    },
    clearAi: () => { if (confirm('टिटवी AI सोबतच्या गप्पांचा इतिहास साफ करायचा?')) { localStorage.removeItem('titvi_ai_messages_v1'); alert('AI इतिहास साफ झाला.'); } },
    resetAll: () => window.resetTitviLocalData && window.resetTitviLocalData(),
    deleteAccount: () => {
      if (!confirm('खातं डिलीट केल्यावर या फोनवरचा टिटवीचा सगळा डेटा जाईल. पुढे जायचं?')) return;
      if (prompt('खात्री करण्यासाठी DELETE असं लिहा:') !== 'DELETE') return;
      Object.keys(localStorage).filter((k) => k.startsWith('titvi_')).forEach((k) => localStorage.removeItem(k));
      try { indexedDB.deleteDatabase('titvi_media_v1'); indexedDB.deleteDatabase('titvi_music_v1'); } catch (e) {}
      location.reload();
    },
    invite: async () => {
      const text = 'मी टिटवी (Titvi) वापरतोय — चॅट, ग्रुप, स्टेटस, कॉल, म्युझिक, पुस्तकं सगळं एकाच ॲपमध्ये! 🐦';
      try { if (navigator.share) { await navigator.share({ title: 'Titvi', text }); return; } } catch (e) { return; }
      try { await navigator.clipboard.writeText(text); alert('आमंत्रणाचा मेसेज कॉपी झाला. WhatsApp/SMS मध्ये पेस्ट करा.'); } catch (e) { alert(text); }
    },
    help: () => alert('❓ मदत\n\n• सेटिंग्समध्ये 🔍 शोधा वापरा\n• काही अडलं तर स्क्रीनशॉट काढून पाठवा\n• "सर्व्हरनंतर" लिहिलेल्या सेटिंग्स Firebase जोडल्यावर पूर्ण चालतील'),
    report: () => { const t = prompt('काय अडचण आली ते थोडक्यात लिहा:'); if (t) { const r = JSON.parse(localStorage.getItem('titvi_reports_v1') || '[]'); r.push({ t, d: Date.now() }); localStorage.setItem('titvi_reports_v1', JSON.stringify(r)); alert('धन्यवाद! तक्रार नोंदवली.'); } },
    terms: () => alert('📜 नियम व प्रायव्हसी\n\n• तुमच्या चॅट्स, फोटो, गाणी व पुस्तकं तुमच्या फोनमध्येच साठवली जातात.\n• टिटवी तुमचा डेटा विकत नाही.\n• इतरांना त्रास देणारा, बेकायदेशीर कंटेंट पाठवू नका.\n• सविस्तर पॉलिसी Play Store प्रकाशनावेळी जोडली जाईल.'),
    logout: () => alert('🚪 लॉगआउट सर्व्हर (Firebase) जोडल्यावर चालेल. आत्ता टिटवी फक्त या फोनवर आहे.'),
    addAccount: () => alert('➕ दुसरं खातं जोडणं सर्व्हर (Firebase) जोडल्यावर चालेल.'),
    sessions: () => alert('📱 सक्रिय डिव्हाइस:\n\n• हा फोन (आत्ता वापरात) ✅\n\nइतर डिव्हाइसची यादी सर्व्हर जोडल्यावर दिसेल.'),
    blocked: () => {
      const list = JSON.parse(localStorage.getItem('titvi_blocked_v1') || '[]');
      const add = prompt((list.length ? 'ब्लॉक केलेले:\n' + list.join('\n') + '\n\n' : 'अजून कोणी ब्लॉक नाही.\n\n') + 'ब्लॉक करायचं नाव लिहा (रिकामं सोडलं तर काही बदल नाही):');
      if (add && add.trim()) { list.push(add.trim()); localStorage.setItem('titvi_blocked_v1', JSON.stringify(list)); alert(add.trim() + ' ब्लॉक केलं.'); }
    },
    closeFriends: () => {
      const v = prompt('क्लोज फ्रेंड्सची नावं (स्वल्पविराम , ने वेगळी):', localStorage.getItem('titvi_close_friends_v1') || '');
      if (v !== null) { localStorage.setItem('titvi_close_friends_v1', v); rerender(); }
    },
    mutedWords: () => {
      const v = prompt('म्यूट शब्द (हे शब्द असलेले मेसेज/पोस्ट कमी दाखवा) — स्वल्पविराम , ने वेगळे:', S.mutedWords);
      if (v !== null) { S.mutedWords = v.trim(); save(); rerender(); }
    },
    quietTime: () => {
      const f = prompt('शांत वेळ कधीपासून? (उदा. 22:00)', S.quietFrom); if (!f || !/^\d{1,2}:\d{2}$/.test(f)) return;
      const t = prompt('कधीपर्यंत? (उदा. 07:00)', S.quietTo); if (!t || !/^\d{1,2}:\d{2}$/.test(t)) return;
      S.quietFrom = f.padStart(5, '0'); S.quietTo = t.padStart(5, '0'); S.quiet = true; save(); rerender();
    },
    hexUp: (t) => { const o = S.hexOrder.split(','); const i = o.indexOf(t); if (i > 0) { [o[i - 1], o[i]] = [o[i], o[i - 1]]; S.hexOrder = o.join(','); save(); rerender(); } },
    hexDown: (t) => { const o = S.hexOrder.split(','); const i = o.indexOf(t); if (i >= 0 && i < o.length - 1) { [o[i + 1], o[i]] = [o[i], o[i + 1]]; S.hexOrder = o.join(','); save(); rerender(); } },
    openMusic: () => window.openTab && window.openTab('music'),
    openLibrary: () => window.openTab && window.openTab('library'),
    openGames: () => window.openTab && window.openTab('gems'),
    soon: () => alert('हे लवकरच येतंय 🙂'),
    schedInfo: () => alert('⏰ कोणतीही चॅट उघडा → वर ⋮ दाबा → “शेड्यूल मेसेज” → मेसेज व वेळ टाका. ठरलेल्या वेळी मेसेज आपोआप जाईल.'),
    folderInfo: () => { alert('📁 चॅट यादीत वर कुटुंब/मित्र/काम/अभ्यास फोल्डर्स आहेत. चॅट उघडा → ⋮ → “फोल्डरमध्ये टाका”.'); window.openTab && window.openTab('chats'); },
    profilePhoto: () => pickImage('titvi_avatar_media_v1'),
    coverPhoto: () => pickImage('titvi_cover_media_v1'),
    editPhone: () => { const v = prompt('मोबाइल नंबर:', localStorage.getItem('titvi_phone_v1') || ''); if (v !== null) { localStorage.setItem('titvi_phone_v1', v.trim()); rerender(); } },
    editEmail: () => { const v = prompt('ईमेल:', localStorage.getItem('titvi_email_v1') || ''); if (v !== null) { if (v && !/^\S+@\S+\.\S+$/.test(v.trim())) { alert('ईमेल बरोबर टाका.'); return; } localStorage.setItem('titvi_email_v1', v.trim()); rerender(); } },
    qr: () => showQr(),
    loginHistory: () => { const h = JSON.parse(localStorage.getItem('titvi_login_hist_v1') || '[]'); alert('🕒 लॉगिन इतिहास (हा फोन):\n\n' + (h.slice(0, 10).map((t) => new Date(t).toLocaleString('mr-IN')).join('\n') || 'नोंद नाही')); },
    verify: () => alert('✔️ खातं व्हेरिफिकेशन सर्व्हर (Firebase) जोडल्यावर चालेल.'),
    hiddenStatus: () => editList('titvi_hide_status_v1', 'स्टेटस कोणापासून लपवायचं'),
    mutedUsers: () => editList('titvi_muted_users_v1', 'म्यूट केलेले लोक'),
    starred: () => { window.openTab && window.openTab('chats'); setTimeout(() => window.setChatFilter && window.setChatFilter('starred'), 50); },
    expenseInfo: () => alert('💰 कोणत्याही ग्रुपमध्ये जा → वर "+ खर्च" दाबा → रक्कम टाका. टिटवी प्रत्येकाचा वाटा मोजेल.'),
    openPosts: () => window.openTab && window.openTab('post'),
    openAi: () => window.openTab && window.openTab('ai'),
    toggleNewsCat: (v) => { const a = S.newsCats.split(',').filter(Boolean); const i = a.indexOf(v); if (i >= 0) a.splice(i, 1); else a.push(v); S.newsCats = a.join(','); save(); rerender(); },
    activity: () => { const days = []; for (let i = 6; i >= 0; i--) { const d = new Date(Date.now() - i * 864e5).toISOString().slice(0, 10); days.push(`${d.slice(5)} : ${usage[d] || 0} मिनिटं`); } alert('📊 गेल्या ७ दिवसांचा वापर:\n\n' + days.join('\n')); },
    feedback: () => { const t = prompt('टिटवीबद्दल तुमचं मत / सूचना:'); if (t) { const r = JSON.parse(localStorage.getItem('titvi_feedback_v1') || '[]'); r.push({ t, d: Date.now() }); localStorage.setItem('titvi_feedback_v1', JSON.stringify(r)); alert('धन्यवाद! 🙏'); } }
  };
  function pickImage(key) {
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*';
    inp.onchange = async () => {
      const f = inp.files && inp.files[0]; if (!f || !window.TitviMedia) return;
      const id = await window.TitviMedia.put(f); localStorage.setItem(key, id); rerender(); applyPhotos();
    };
    inp.click();
  }
  function editList(key, title) {
    const list = JSON.parse(localStorage.getItem(key) || '[]');
    const v = prompt(`${title}\n(नावं स्वल्पविराम , ने वेगळी करा)`, list.join(', '));
    if (v === null) return;
    localStorage.setItem(key, JSON.stringify(v.split(',').map((x) => x.trim()).filter(Boolean))); rerender();
  }
  function showQr() {
    const handle = localStorage.getItem('titvi_handle_v1');
    if (!handle) { alert('आधी @यूजरनेम ठेवा.'); A.editHandle(); return; }
    const el = document.createElement('div'); el.className = 'app-lock';
    el.innerHTML = `<div class="app-lock-box qr-box"><div style="font-weight:800;font-size:18px;">माझा टिटवी QR</div><div id="qrHere" class="qr-here">QR बनवत आहे...</div><div style="color:#7c3aed;font-weight:700;">@${esc(handle)}</div><button class="app-lock-cancel">बंद करा</button></div>`;
    document.body.appendChild(el);
    el.querySelector('button').onclick = () => el.remove();
    const draw = () => { const box = el.querySelector('#qrHere'); box.textContent = ''; new window.QRCode(box, { text: 'titvi://user/' + handle, width: 200, height: 200, colorDark: '#4c1d95', colorLight: '#ffffff' }); };
    if (window.QRCode) draw();
    else { const sc = document.createElement('script'); sc.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js'; sc.onload = draw; sc.onerror = () => { el.querySelector('#qrHere').textContent = 'QR साठी इंटरनेट लागेल.'; }; document.head.appendChild(sc); }
  }
  window.titviSetAction = (name, arg) => { if (A[name]) A[name](arg); };

  // ---------- विभाग (Pavan च्या क्रमाने, २०) ----------
  const T = (k, label, sub, server) => ({ kind: 't', k, label, sub, server });
  const C = (k, label, opts, server, sub) => ({ kind: 'c', k, label, opts, server, sub });
  const X = (fn, label, sub, danger, server) => ({ kind: 'a', fn, label, sub, danger, server });
  const H = (html, label) => ({ kind: 'h', html, label });
  const SOON = (label, sub) => ({ kind: 'a', fn: 'soon', label, sub, server: 'soon' });
  const ls = (k, d) => esc(localStorage.getItem(k) || d);
  const listCount = (k) => { try { return JSON.parse(localStorage.getItem(k) || '[]').length; } catch (e) { return 0; } };

  const SECTIONS = [
    { id: 'account', ic: '👤', t: 'खाते व ओळख', s: 'फोटो, नाव, यूजरनेम, QR, डिव्हाइस', items: () => [
      X('profilePhoto', 'प्रोफाइल फोटो', 'गॅलरीतून फोटो निवडा'),
      X('coverPhoto', 'कव्हर फोटो', 'प्रोफाइलमागचा मोठा फोटो'),
      X('editName', 'नाव', esc(window.getProfileName ? getProfileName() : '')),
      X('editHandle', 'यूजरनेम (बदला)', localStorage.getItem('titvi_handle_v1') ? '@' + ls('titvi_handle_v1', '') : 'अजून ठेवलं नाही'),
      X('editBio', 'बायो', ls('titvi_bio_v1', 'काहीतरी लिहा...')),
      X('qr', 'माझा QR कोड', 'स्कॅन करून लोक तुम्हाला जोडतील'),
      X('editPhone', 'मोबाइल नंबर (बदला)', ls('titvi_phone_v1', 'जोडा')),
      X('editEmail', 'ईमेल (बदला)', ls('titvi_email_v1', 'जोडा')),
      X('addAccount', 'अनेक खाती', 'दुसरं खातं जोडा', false, true),
      X('addAccount', 'खातं बदला (Switch)', '', false, true),
      X('sessions', 'लिंक केलेले डिव्हाइस', 'कुठे कुठे टिटवी उघडं आहे'),
      X('loginHistory', 'लॉगिन इतिहास', 'या फोनवर टिटवी कधी उघडलं'),
      X('downloadData', 'खात्याचा डेटा डाउनलोड करा', 'सगळ्या चॅट्स व सेटिंग्सची प्रत'),
      X('verify', 'खातं व्हेरिफाय करा ✔️', 'नंबर/ईमेल पडताळणी', false, true),
      X('logout', '🚪 लॉगआउट', '', true),
      X('deleteAccount', 'खातं डिलीट करा', 'या फोनवरचा सगळा डेटा जाईल', true)
    ] },
    { id: 'privacy', ic: '🔒', t: 'गोपनीयता', s: 'कोण काय पाहू शकतो', items: () => [
      C('lastSeen', 'लास्ट सीन व ऑनलाइन', WHO, true),
      C('photoWho', 'प्रोफाइल फोटो कोण पाहू शकतो', WHO, true),
      C('aboutWho', 'बायो कोण पाहू शकतो', WHO, true),
      C('phoneWho', 'मोबाइल नंबर कोण पाहू शकतो', WHO, true),
      T('readTicks', 'वाचल्याच्या खुणा (✓✓)', 'बंद केलं तर ✓✓ दिसणार नाहीत'),
      T('typingShow', 'टाइप करतोय... दाखवा', '', true),
      T('recordingShow', 'व्हॉइस रेकॉर्ड करतोय... दाखवा', '', true),
      T('screenshotAlert', 'स्क्रीनशॉट अलर्ट', '', true),
      C('dmFrom', 'कोण मला मेसेज करू शकतो', WHO, true),
      C('callWho', 'कोण मला कॉल करू शकतो', WHO, true),
      C('groupAdd', 'कोण मला ग्रुपमध्ये जोडू शकतो', WHO, true),
      C('mentionWho', 'कोण मला टॅग/मेन्शन करू शकतो', WHO, true),
      C('liveLoc', 'लाइव्ह लोकेशन', [['off', 'बंद (घोस्ट)'], ['close', 'क्लोज फ्रेंड्स'], ['contacts', 'संपर्क']], true),
      C('statusWho', 'स्टेटस कोण पाहू शकतो', [['all', 'सर्व'], ['contacts', 'संपर्क'], ['close', 'क्लोज फ्रेंड्स']], true),
      X('closeFriends', 'क्लोज फ्रेंड्स', ls('titvi_close_friends_v1', 'अजून कोणी नाही')),
      X('hiddenStatus', 'स्टेटस कोणापासून लपवायचं', `${listCount('titvi_hide_status_v1')} लोक`),
      X('mutedUsers', 'म्यूट केलेले लोक', `${listCount('titvi_muted_users_v1')} लोक`),
      X('mutedWords', 'म्यूट शब्द', esc(S.mutedWords || 'हे शब्द असलेलं काही दिसू नये')),
      X('blocked', 'ब्लॉक केलेले लोक', `${listCount('titvi_blocked_v1')} लोक`)
    ] },
    { id: 'security', ic: '🛡️', t: 'सुरक्षा', s: 'ॲप लॉक, व्हॉल्ट, PIN, संरक्षण', items: () => [
      T('appLock', 'ॲप लॉक', 'टिटवी उघडताना PIN विचारा'),
      T('hideLocked', 'चॅट लॉक: लॉक चॅट्स आपोआप लपवा', ''),
      X('openVault', '🔐 लपवलेल्या चॅट्स (व्हॉल्ट)', 'PIN टाकून उघडा'),
      T('bioUnlock', 'फिंगरप्रिंट / फेस अनलॉक', 'ॲप लॉक उघडताना बोट लावा (PIN ऐवजी)'),
      X('changePin', 'PIN / पासवर्ड बदला', 'सध्या ••••'),
      T('twoStep', 'दोन टप्प्यांची पडताळणी', '', true),
      X('sessions', 'विश्वासू डिव्हाइस', ''),
      T('loginAlert', 'लॉगिन अलर्ट', '', true),
      T('spamGuard', 'स्पॅम संरक्षण', 'संशयास्पद लिंक्सबद्दल सावध करा', true),
      T('unknownSeparate', 'अनोळखी मेसेज फिल्टर', 'वेगळ्या यादीत ठेवा', true),
      T('silenceUnknown', 'अनोळखी कॉल संरक्षण', 'अनोळखी कॉल शांत करा', true),
      X('safetyCheck', '🛡️ सुरक्षा तपासणी', '')
    ] },
    { id: 'chats', ic: '💬', t: 'चॅट्स', s: 'थीम, भाषांतर, बॅकअप, फोल्डर', items: () => [
      H(`<div class="wall-grid">${WALLS.map(([v, t, bg]) => `
        <button type="button" class="wall-opt ${S.wall === v ? 'active' : ''}" onclick="window.titviSetting('wall','${v}')" style="background:${bg};">
          <span style="${v === 'night' ? 'color:#fff;' : ''}">${t}</span></button>`).join('')}</div>`, 'चॅट वॉलपेपर'),
      C('bubble', 'चॅट थीम (माझ्या मेसेजचा रंग)', [['theme', 'थीम रंग'], ['sky', 'निळा'], ['violet', 'जांभळा'], ['mint', 'हिरवा'], ['rose', 'गुलाबी']]),
      C('font', 'अक्षराचा आकार', [['s', 'लहान'], ['m', 'मध्यम'], ['l', 'मोठा']]),
      T('enterSend', 'Enter दाबून पाठवा', ''),
      T('autoTranslate', 'आपोआप भाषांतर', ''),
      C('translateLang', 'भाषांतराची भाषा', [['mr', 'मराठी'], ['hi', 'हिंदी'], ['en', 'English']]),
      T('voiceText', 'व्हॉइस → मजकूर', '', true),
      X('schedInfo', '⏰ शेड्यूल मेसेज (टाइम-कॅप्सूल)', 'चॅट उघडा → ⋮ → शेड्यूल मेसेज'),
      T('drafts', 'ड्राफ्ट मेसेज जपा', ''),
      X('backupChats', 'चॅट बॅकअप', 'फोनमध्ये प्रत'),
      X('backupChats', 'चॅट एक्सपोर्ट', 'फाइल डाउनलोड'),
      T('keepArchived', 'आर्काइव्ह चॅट्स आर्काइव्हमध्येच ठेवा', ''),
      X('folderInfo', '📁 चॅट फोल्डर्स', 'कुटुंब, मित्र, काम, अभ्यास'),
      X('starred', '⭐ Star केलेल्या चॅट्स', ''),
      X('expenseInfo', '💰 ग्रुप खर्च विभागणी', 'ग्रुपमध्ये "+ खर्च" वापरा'),
      X('clearChats', 'सगळ्या चॅट्स साफ करा', '', true)
    ] },
    { id: 'media', ic: '📸', t: 'स्टेटस, पोस्ट व रील्स', s: 'प्रायव्हसी, आर्काइव्ह, क्वालिटी', items: () => [
      C('statusWho', 'स्टेटस प्रायव्हसी', [['all', 'सर्व'], ['contacts', 'संपर्क'], ['close', 'क्लोज फ्रेंड्स']], true),
      T('statusArchive', 'स्टेटस आर्काइव्ह', '२४ तासांनंतर फक्त तुम्हाला दिसेल'),
      C('statusLife', 'स्टेटस आपोआप डिलीट', [['24h', '२४ तास'], ['48h', '४८ तास'], ['7d', '७ दिवस']]),
      T('statusDrafts', 'स्टेटस ड्राफ्ट्स जपा', ''),
      C('postWho', 'पोस्ट व रील्स कोण पाहू शकतो', WHO, true),
      C('commentWho', 'कमेंट कोण करू शकतो', WHO, true),
      T('hideLikes', 'लाइक्सची संख्या लपवा', '', true),
      T('allowDownload', 'डाउनलोडला परवानगी', '', true),
      T('allowRemix', 'रिमिक्सला परवानगी', '', true),
      T('hdUpload', 'HD अपलोड क्वालिटी', ''),
      C('autoplay', 'व्हिडिओ ऑटो-प्ले', [['always', 'नेहमी'], ['wifi', 'फक्त WiFi'], ['off', 'बंद']]),
      C('sensitive', 'संवेदनशील कंटेंट फिल्टर', [['more', 'कमी फिल्टर'], ['less', 'मध्यम'], ['least', 'जास्त फिल्टर']]),
      X('openPosts', '🔖 सेव्ह केलेल्या पोस्ट व रील्स', '')
    ] },
    { id: 'groups', ic: '👥', t: 'ग्रुप्स, चॅनेल्स व कम्युनिटी', s: 'परवानग्या, स्लो मोड', items: () => [
      T('joinApproval', 'जॉइन रिक्वेस्ट (आधी परवानगी)', '', true),
      C('inviteWho', 'कोण इतरांना आमंत्रण देऊ शकतो', [['all', 'सर्व सदस्य'], ['admins', 'फक्त ॲडमिन']], true),
      C('adminCtl', 'ॲडमिन नियंत्रण', [['strict', 'कडक'], ['normal', 'साधारण']], true),
      C('memberEdit', 'सदस्य ग्रुपची माहिती बदलू शकतात', [['yes', 'हो'], ['no', 'नाही']], true),
      C('communityWrite', 'पोस्ट कोण करू शकतो', [['all', 'सर्व'], ['admins', 'फक्त ॲडमिन']], true),
      C('replyWho', 'उत्तर कोण देऊ शकतो', WHO, true),
      C('slowMode', 'स्लो मोड', [['off', 'बंद'], ['10s', '१० से.'], ['1m', '१ मि.'], ['5m', '५ मि.']], true),
      T('announceMode', 'घोषणा मोड', 'फक्त ॲडमिन मेसेज पाठवू शकतात', true),
      T('channelNotif', 'चॅनेल नोटिफिकेशन', '')
    ] },
    { id: 'calls', ic: '📞', t: 'कॉल्स', s: 'रिंगटोन, गोंगाट, डेटा', items: () => [
      C('ringtone', 'रिंगटोन', [['titvi', '🐦 टिटवी'], ['classic', 'क्लासिक'], ['soft', 'सौम्य']]),
      T('callVibrate', 'व्हायब्रेशन', ''),
      T('noiseCut', 'नॉइज कॅन्सलेशन', ''),
      T('lowDataCall', 'कमी डेटा मोड', ''),
      T('silenceUnknown', 'अनोळखी कॉल शांत करा', '', true),
      T('liveCaptions', 'लाइव्ह कॅप्शन', '', true),
      T('hideIp', 'IP ॲड्रेस लपवा', '', true)
    ] },
    { id: 'notif', ic: '🔔', t: 'नोटिफिकेशन', s: 'आवाज, प्रिव्ह्यू, शांत वेळ', items: () => [
      T('nMsg', 'मेसेज', ''), T('nGroup', 'ग्रुप', ''), T('nCall', 'कॉल', ''), T('nStatus', 'स्टेटस', ''),
      T('nReel', 'पोस्ट व रील्स', ''), T('channelNotif', 'चॅनेल', ''), T('nLikes', 'लाइक व कमेंट', ''), T('nMentions', 'मेन्शन', ''),
      T('sound', 'आवाज', ''), T('vibrate', 'व्हायब्रेशन', ''),
      T('preview', 'नोटिफिकेशन प्रिव्ह्यू', ''), T('badge', 'बॅज काउंट', ''),
      T('quiet', '🌙 शांत वेळ', `${S.quietFrom} ते ${S.quietTo}`),
      X('quietTime', 'शांत वेळ बदला', `${S.quietFrom} – ${S.quietTo}`)
    ] },
    { id: 'music', ic: '🎵', t: 'म्युझिक व लायब्ररी', s: 'क्वालिटी, ऑफलाइन, वाचन', items: () => [
      C('musicQuality', 'ऑडिओ क्वालिटी', [['high', 'उच्च'], ['normal', 'साधारण'], ['low', 'कमी डेटा']]),
      X('openMusic', 'ऑफलाइन डाउनलोड्स', 'म्युझिक → माझं संगीत → ऑफलाइन'),
      X('openMusic', '📝 गाण्याचे बोल (Lyrics)', 'प्लेअरमध्ये “लिरिक्स” दाबा — सोपा अर्थ व कराओकेसह'),
      C('eq', '🎚️ इक्वलायझर', [['flat', 'साधा'], ['vocal', 'व्होकल'], ['bass', 'बास बूस्ट'], ['lofi', 'लो-फाय'], ['bhajan', 'भजन / कीर्तन'], ['car', 'गाडीत'], ['night', 'रात्री हळू']], false, 'फोनमधील व ऑफलाइन गाण्यांसाठी'),
      X('openMusic', 'सेव्ह केलेली गाणी', ''),
      X('openLibrary', 'सेव्ह केलेली पुस्तकं', ''),
      T('rememberPage', 'वाचनाची प्रगती (शेवटचं पान) लक्षात ठेवा', '')
    ] },
    { id: 'news', ic: '📰', t: 'बातम्या', s: 'भाषा, आवडते विषय, अलर्ट', items: () => [
      C('newsLang', 'बातम्यांची भाषा', [['mr', 'मराठी'], ['hi', 'हिंदी'], ['en', 'English']]),
      H(`<div class="set-choices">${NEWS_CATS.map(([v, t]) => `<button type="button" class="pill-btn ${S.newsCats.split(',').includes(v) ? 'active' : ''}" onclick="window.titviSetAction('toggleNewsCat','${v}')">${t}</button>`).join('')}</div>`, 'आवडते विषय (अनेक निवडा)'),
      T('breakingAlerts', 'ब्रेकिंग न्यूज अलर्ट', ''),
      T('personalFeed', 'माझ्या आवडीनुसार फीड', '')
    ] },
    { id: 'ai', ic: '🤖', t: 'टिटवी AI', s: 'AI चालू/बंद, स्मार्ट उत्तरं', items: () => [
      T('aiOn', 'AI चालू / बंद', ''),
      T('aiOffline', 'ऑफलाइन AI मोड', 'नेट नसतानाही साधी उत्तरं'),
      T('smartReply', 'स्मार्ट उत्तरं', ''),
      T('chatSummary', 'चॅटचा सारांश', ''),
      T('voiceAi', 'व्हॉइस AI', 'बोलून प्रश्न विचारा'),
      X('openAi', 'AI इतिहास', 'AI सोबतच्या गप्पा पाहा'),
      X('clearAi', 'AI इतिहास साफ करा', '', true)
    ] },
    { id: 'lang', ic: '🌐', t: 'भाषा', s: 'ॲपची भाषा (३७), तारीख', items: () => [
      H(`<select onchange="window.setAppLang(this.value)" class="set-select">${window.appLangOptions ? window.appLangOptions() : ''}</select>`, 'ॲपची भाषा'),
      C('translateLang', 'भाषांतराची भाषा', [['mr', 'मराठी'], ['hi', 'हिंदी'], ['en', 'English']]),
      C('dateFmt', 'तारखेचा प्रकार', [['dmy', '22/12/2026'], ['mdy', '12/22/2026'], ['ymd', '2026-12-22']]),
      C('timeFmt', 'वेळ', [['12', '१२ तास'], ['24', '२४ तास']])
    ] },
    { id: 'look', ic: '🎨', t: 'दिसणं', s: 'थीम, रंग, षटकोन, फॉन्ट', items: () => [
      C('theme', 'थीम', [['sun', '☀️ लाइट'], ['aurora', '🌌 डार्क'], ['auto', 'फोनप्रमाणे']]),
      H(`<div class="accent-ed">
        <div class="accent-prev" id="accentPreview"><span class="ap-bar"></span><span class="ap-bubble">नमस्कार! 👋</span><span class="ap-btn">पाठवा</span><span class="ap-chip">निवडलेलं</span></div>
        <div class="accent-row">${ACCENTS.map(([v, c]) => `<button type="button" class="accent-dot ${S.accent === v ? 'active' : ''}" style="background:${c};" onclick="window.titviSetting('accent','${v}')" aria-label="${v}"></button>`).join('')}
          <label class="accent-dot accent-custom ${S.accent === 'custom' ? 'active' : ''}" style="background:${S.accent === 'custom' ? esc(S.accentCustom) : 'conic-gradient(red,yellow,lime,cyan,blue,magenta,red)'}" aria-label="स्वतःचा रंग">
            <input id="accentPick" type="color" value="${esc(accentHex())}" oninput="window.titviAccentLive('accentCustom',this.value);this.parentNode.style.background=this.value" onchange="window.titviAccentSave()"></label></div>
        <div class="accent-lbl">रंगछटा बदला <small>(सरकवा)</small></div>
        <input type="range" class="accent-hue" min="0" max="359" value="${window.titviAccentHueOf ? window.titviAccentHueOf() : 260}" oninput="window.titviAccentHue(this.value)" onchange="window.titviAccentSave()">
        <div class="accent-lbl">बॅकग्राउंडमध्ये रंग <small>${+S.tint || 0}%</small></div>
        <input type="range" class="accent-tint" min="0" max="100" step="5" value="${+S.tint || 0}" oninput="window.titviAccentLive('tint',+this.value);this.previousElementSibling.querySelector('small').textContent=this.value+'%'" onchange="window.titviAccentSave()">
        <div class="accent-hex">निवडलेला रंग: <b>${esc(accentHex()).toUpperCase()}</b> <button type="button" class="pill-btn" onclick="window.titviSetting('accent','violet');window.titviSetting('tint',45)">मूळ रंग</button></div>
      </div>`, 'ॲपचा रंग (थीम कलर)'),
      SOON('ॲप आयकॉन बदला', 'पुढच्या APK मध्ये'),
      H(`<div class="hex-order">${S.hexOrder.split(',').map((t, i, arr) => `
        <div class="hex-order-row"><span>${HEX_NAMES[t] || t}</span>
          <button type="button" class="pill-btn" ${i === 0 ? 'disabled' : ''} onclick="window.titviSetAction('hexUp','${t}')">↑</button>
          <button type="button" class="pill-btn" ${i === arr.length - 1 ? 'disabled' : ''} onclick="window.titviSetAction('hexDown','${t}')">↓</button></div>`).join('')}</div>`, 'षटकोन मेन्यूचा क्रम'),
      C('fontStyle', 'फॉन्ट शैली', [['system', 'साधा'], ['round', 'गोलसर'], ['serif', 'पुस्तकी']]),
      T('compact', 'कॉम्पॅक्ट मोड', 'यादीत जास्त चॅट्स'),
      T('reduceMotion', 'ॲनिमेशन कमी करा', '')
    ] },
    { id: 'storage', ic: '💾', t: 'स्टोरेज व नेटवर्क', s: 'जागा, डाउनलोड, बॅटरी', items: () => [
      X('storage', 'स्टोरेज वापर', 'टिटवीने किती जागा घेतली'),
      X('clearCache', 'कॅशे साफ करा', 'तुमचा डेटा जाणार नाही'),
      C('dlMobile', 'मोबाइल डेटावर आपोआप डाउनलोड', [['none', 'काहीच नाही'], ['photos', 'फोटो'], ['all', 'सगळं']]),
      C('dlWifi', 'WiFi वर आपोआप डाउनलोड', [['none', 'काहीच नाही'], ['photos', 'फोटो'], ['all', 'सगळं']]),
      T('dataSaver', 'डेटा सेव्हर', ''),
      T('compress', 'इमेज कॉम्प्रेशन', 'फोटो आपोआप लहान करा'),
      T('cooling', '🔋 बॅटरी सेव्हर', 'ॲनिमेशन बंद, फोन गरम होणार नाही')
    ] },
    { id: 'access', ic: '♿', t: 'सुलभता', s: 'मोठी अक्षरं, कॉन्ट्रास्ट', items: () => [
      T('largeText', 'मोठी अक्षरं', ''),
      T('highContrast', 'जास्त कॉन्ट्रास्ट', ''),
      T('reduceMotion', 'हालचाल कमी', ''),
      T('imgCaptions', 'स्क्रीन रीडर (फोटोंचं वर्णन)', ''),
      T('liveCaptions', 'लाइव्ह कॅप्शन', '', true)
    ] },
    { id: 'time', ic: '⏳', t: 'डिजिटल वेलबीइंग', s: `आज ${minutesToday()} मिनिटं`, items: () => [
      H(`<div class="time-today"><b>${minutesToday()}</b><span>मिनिटं आज टिटवीवर (स्क्रीन टाइम)</span></div>`, ''),
      C('dailyLimit', 'रोजची मर्यादा', [['off', 'बंद'], ['30', '३० मि.'], ['60', '१ तास'], ['120', '२ तास']]),
      C('breakEvery', 'ब्रेक आठवण', [['off', 'बंद'], ['20', 'दर २० मि.'], ['40', 'दर ४० मि.']]),
      T('sleepMode', '🌙 झोपेचा मोड', 'रात्री आवाज/व्हायब्रेशन बंद'),
      T('focusMode', '🎯 फोकस मोड', 'आवाज बंद, रील्सचे नोटिफिकेशन बंद')
    ] },
    { id: 'family', ic: '👨‍👩‍👧', t: 'पालक नियंत्रण', s: 'मुलांसाठी सुरक्षित टिटवी', items: () => [
      T('parentMode', 'मुलांचं खातं', 'संवेदनशील कंटेंट व अनोळखी मेसेज बंद'),
      C('dailyLimit', 'स्क्रीन टाइम नियंत्रण', [['off', 'बंद'], ['30', '३० मि.'], ['60', '१ तास'], ['120', '२ तास']]),
      C('sensitive', 'कंटेंट फिल्टर', [['more', 'कमी'], ['less', 'मध्यम'], ['least', 'जास्त']]),
      X('activity', 'ॲक्टिव्हिटी रिपोर्ट', 'गेल्या ७ दिवसांचा वापर')
    ] },
    { id: 'games', ic: '🎮', t: 'गेम्स व रिवॉर्ड्स', s: 'गेम सेटिंग्स, Gems', items: () => [
      T('gameSound', 'गेममधले आवाज', ''),
      T('gameNotif', 'गेम नोटिफिकेशन', ''),
      X('openGames', '💎 रिवॉर्ड्स व Gems', 'तुमचे Gems पाहा, गेम खेळा')
    ] },
    { id: 'premium', ic: '💎', t: 'प्रीमियम', s: 'लवकरच सुरू होईल', items: () => [
      H(`<div class="premium-box"><div class="premium-title">💎 Titvi Premium</div>
        <ul><li>जाहिराती नाहीत</li><li>HD अपलोड व जास्त स्टोरेज</li><li>खास थीम व आयकॉन</li><li>क्रिएटर्सना कमाई</li></ul>
        <div class="premium-soon">लवकरच सुरू होईल</div></div>`, ''),
      SOON('प्रीमियम प्लॅन्स', ''),
      SOON('सबस्क्रिप्शन', ''),
      SOON('पेमेंट पद्धती', ''),
      SOON('बिलिंग इतिहास', ''),
      SOON('खरेदी परत आणा (Restore)', '')
    ] },
    { id: 'help', ic: '🆘', t: 'मदत व माहिती', s: 'मदत, तक्रार, नियम, आवृत्ती', items: () => [
      X('help', 'मदत केंद्र', ''),
      X('report', 'सपोर्टशी संपर्क', ''),
      X('report', 'बग कळवा 🐞', ''),
      X('feedback', 'अभिप्राय पाठवा', ''),
      X('terms', 'प्रायव्हसी पॉलिसी', ''),
      X('terms', 'नियम व अटी', ''),
      H(`<div class="set-row"><span><b>ॲप आवृत्ती</b><small>Titvi 2.2 • ${window.titviVersion ? 'आवृत्ती ' + window.titviVersion.slice(0, 7) : 'लाइव्ह अपडेट चालू'}</small></span><button class="cb" style="padding:8px 14px;border-radius:999px;background:var(--accent,#7c3aed);color:#fff;font-weight:700;border:none" onclick="window.titviCheckUpdate ? window.titviCheckUpdate() : location.reload()">अपडेट तपासा</button></div>`, ''),
      SOON('ॲपला रेटिंग द्या ⭐', 'Play Store वर आल्यावर'),
      X('invite', 'ॲप शेअर करा', '')
    ] }
  ];

  // ---------- दाखवणे ----------
  let openSection = null;
  let searchText = '';
  const chip = (server) => server === 'soon' ? '<em class="set-chip soon">लवकरच</em>' : server ? '<em class="set-chip">सर्व्हरनंतर</em>' : '';
  function itemHTML(it) {
    if (it.kind === 't') return `
      <label class="set-row">
        <span><b>${it.label}${chip(it.server)}</b>${it.sub ? `<small>${it.sub}</small>` : ''}</span>
        <input type="checkbox" class="set-switch" ${S[it.k] ? 'checked' : ''} onchange="window.titviSetting('${it.k}', this.checked)" />
      </label>`;
    if (it.kind === 'c') return `
      <div class="set-row set-row-col"><span><b>${it.label}${chip(it.server)}</b>${it.sub ? `<small>${it.sub}</small>` : ''}</span>
        <div class="set-choices">${it.opts.map(([v, t]) => `<button type="button" class="pill-btn ${S[it.k] === v ? 'active' : ''}" onclick="window.titviSetting('${it.k}','${v}')">${t}</button>`).join('')}</div>
      </div>`;
    if (it.kind === 'a') return `
      <button type="button" class="set-row set-action ${it.danger ? 'danger' : ''}" onclick="window.titviSetAction('${it.fn}')">
        <span><b>${it.label}${chip(it.server)}</b>${it.sub ? `<small>${it.sub}</small>` : ''}</span><i>›</i>
      </button>`;
    if (it.kind === 'h') return `<div class="set-row set-row-col">${it.label ? `<span><b>${it.label}</b></span>` : ''}${it.html}</div>`;
    return '';
  }
  const plain = (s) => String(s || '').replace(/<[^>]+>/g, '').toLowerCase();

  window.titviSettingsHTML = () => {
    if (openSection) {
      const sec = SECTIONS.find((x) => x.id === openSection);
      return `
        <div class="set-sub-head">
          <button class="back-btn" onclick="window.titviOpenSection(null)" aria-label="मागे"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg></button>
          <h2 style="font-size:19px;">${sec.ic} ${sec.t}</h2>
        </div>
        <div class="shell-card set-card">${sec.items().map(itemHTML).join('')}</div>`;
    }
    const q = searchText.trim().toLowerCase();
    let list;
    if (q) {
      const hits = [];
      SECTIONS.forEach((sec) => sec.items().forEach((it) => {
        if (plain(it.label + ' ' + (it.sub || '') + ' ' + sec.t).includes(q)) hits.push({ sec, it });
      }));
      list = hits.length
        ? `<div class="shell-card set-card">${hits.map(({ sec, it }) => `<div class="set-hit-sec">${sec.ic} ${sec.t}</div>${itemHTML(it)}`).join('')}</div>`
        : `<div class="shell-card" style="text-align:center;color:#6b7280;">"${esc(searchText)}" साठी काही सापडलं नाही</div>`;
    } else {
      list = `<div class="shell-card set-card set-menu">${SECTIONS.map((sec) => `
        <button type="button" class="set-row set-action" onclick="window.titviOpenSection('${sec.id}')">
          <span class="set-ic">${sec.ic}</span>
          <span style="flex:1;"><b>${sec.t}</b><small>${typeof sec.s === 'function' ? sec.s() : sec.s}</small></span><i>›</i>
        </button>`).join('')}</div>`;
    }
    return `
      <form class="search-pill-box" onsubmit="event.preventDefault()" style="margin-bottom:12px;">
        <span class="search-ico"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg></span>
        <input id="setSearch" value="${esc(searchText)}" placeholder="सेटिंग्समध्ये शोधा..." oninput="window.titviSettingsSearch(this.value)" style="flex:1;min-width:0;background:none;border:none !important;outline:none;font-size:13px;padding:6px 0 !important;" />
      </form>
      <div id="setList">${list}</div>`;
  };
  function rerender() { if (typeof window.renderProfileModule === 'function' && document.querySelector('#mainView .set-card, #mainView #setSearch')) window.renderProfileModule(); }
  window.titviOpenSection = (id) => { openSection = id; searchText = ''; rerender(); document.getElementById('mainView')?.scrollTo(0, 0); };
  window.titviSettingsSearch = (v) => {
    searchText = v;
    const box = document.getElementById('setList');
    if (!box) return;
    const html = window.titviSettingsHTML();
    const tmp = document.createElement('div'); tmp.innerHTML = html;
    box.innerHTML = tmp.querySelector('#setList').innerHTML;
  };
  window.titviSettingsReset = () => { openSection = null; searchText = ''; };
  window.titviSetting = (k, v) => { S[k] = v; save(); rerender(); };
  window.titviSettings = () => ({ ...S });

  document.addEventListener('DOMContentLoaded', apply);
  apply();
})();

;
/* ===== attach.js ===== */
// टिटवी — चॅटमध्ये 📎 जोडणी: फोटो, कॅमेरा, फाइल, लोकेशन
// फोटो/फाइल्स फोनमध्येच (IndexedDB) साठवल्या जातात; मेसेजमध्ये फक्त त्यांचा id.
(function () {
  const DB = 'titvi_media_v1';
  const MAX_FILE = 25 * 1024 * 1024; // २५ MB

  function db() {
    return new Promise((res, rej) => {
      const r = indexedDB.open(DB, 1);
      r.onupgradeneeded = () => r.result.createObjectStore('files');
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
  }
  async function put(blob) {
    const id = 'f_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
    const d = await db();
    await new Promise((res, rej) => {
      const tx = d.transaction('files', 'readwrite');
      tx.objectStore('files').put(blob, id);
      tx.oncomplete = res; tx.onerror = () => rej(tx.error);
    });
    return id;
  }
  const urlCache = new Map();
  async function url(id) {
    if (urlCache.has(id)) return urlCache.get(id);
    const d = await db();
    const blob = await new Promise((res) => {
      const q = d.transaction('files').objectStore('files').get(id);
      q.onsuccess = () => res(q.result); q.onerror = () => res(null);
    });
    if (!blob) return '';
    const u = URL.createObjectURL(blob);
    urlCache.set(id, u);
    return u;
  }
  async function get(id) {
    const d = await db();
    return new Promise((res) => { const q = d.transaction('files').objectStore('files').get(id); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); });
  }
  async function del(id) {
    const d = await db();
    if (urlCache.has(id)) { try { URL.revokeObjectURL(urlCache.get(id)); } catch (e) {} urlCache.delete(id); }
    return new Promise((res) => { const tx = d.transaction('files', 'readwrite'); tx.objectStore('files').delete(id); tx.oncomplete = () => res(true); tx.onerror = () => res(false); });
  }
  window.TitviMedia = { put, url, get, del };
  window.titviMsgPreview = (m) => {
    if (!m) return '';
    if (m.type === 'image') return '📷 फोटो';
    if (m.type === 'file') return '📄 ' + (m.name || 'फाइल');
    if (m.type === 'location') return '📍 लोकेशन';
    if (m.type === 'contact') return '👤 ' + (m.name || 'संपर्क');
    return m.text || '';
  };
  window.onTitviAttach = (t, payload) => {
    if (t === 'ai') window.addAiAttachment && window.addAiAttachment(payload);
    else if (t === 'group') window.addGroupAttachment && window.addGroupAttachment(payload);
    else window.addChatAttachment && window.addChatAttachment(payload);
  };

  // मोठा फोटो लहान करा (जागा वाचवायला)
  function shrinkImage(file, max = 1280) {
    return new Promise((res) => {
      const img = new Image();
      const u = URL.createObjectURL(file);
      img.onload = () => {
        const k = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(u);
        c.toBlob((b) => res(b || file), 'image/jpeg', 0.85);
      };
      img.onerror = () => { URL.revokeObjectURL(u); res(file); };
      img.src = u;
    });
  }
  const sizeText = (n) => n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB';
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ---------- 📎 मेन्यू ----------
  let target = null; // 'chat' | 'group'
  const IC = {
    photo: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 9"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>',
    file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    location: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    audio: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
    contact: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.2-4 4.4-6 8-6s6.8 2 8 6"/>'
  };
  const svg = (k) => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</svg>`;
  function tile(k, label, hint, inner) {
    return `<label class="att-tile att-${k}"><span class="att-ic">${svg(k)}</span><b>${label}</b><small>${hint}</small>${inner}</label>`;
  }
  function sheetBody() {
    const ai = target === 'ai';
    return `
      <div class="att-handle"></div>
      <div class="att-head"><b>${ai ? 'AI ला पाठवा' : 'शेअर करा'}</b><button type="button" class="att-x" onclick="window.closeAttachSheet()" aria-label="बंद">✕</button></div>
      <div class="att-grid">
        ${tile('photo', 'फोटो', 'गॅलरीतून', `<input type="file" accept="image/*" ${ai ? '' : 'multiple'} onchange="window.attachPicked(this,'image')" hidden />`)}
        ${tile('camera', 'कॅमेरा', 'आत्ता फोटो काढा', `<input type="file" accept="image/*" capture="environment" onchange="window.attachPicked(this,'image')" hidden />`)}
        ${tile('file', 'फाइल', 'PDF, डॉक्स, इतर', `<input type="file" ${ai ? '' : 'multiple'} onchange="window.attachPicked(this,'file')" hidden />`)}
        ${ai ? '' : `
        ${tile('location', 'लोकेशन', 'आत्ताची जागा', `<button type="button" hidden></button>`).replace('<label class="att-tile att-location"', '<label class="att-tile att-location" onclick="event.preventDefault();window.attachLocation()"')}
        ${tile('audio', 'ऑडिओ', 'गाणी, रेकॉर्डिंग', `<input type="file" accept="audio/*" onchange="window.attachPicked(this,'file')" hidden />`)}
        ${tile('contact', 'संपर्क', 'नाव व नंबर', '').replace('<label class="att-tile att-contact"', '<label class="att-tile att-contact" onclick="event.preventDefault();window.attachContact()"')}`}
      </div>
      ${ai ? '<div class="att-note">AI फोटो आणि फाइल पाहून उत्तर देईल</div>' : ''}`;
  }
  window.openAttachSheet = (t) => {
    target = t;
    let s = document.getElementById('attachSheet');
    if (!s) {
      s = document.createElement('div');
      s.id = 'attachSheet';
      s.innerHTML = `<div class="attach-backdrop" onclick="window.closeAttachSheet()"></div><div class="attach-panel att-panel"></div>`;
      document.body.appendChild(s);
    }
    s.querySelector('.attach-panel').innerHTML = sheetBody();
    requestAnimationFrame(() => s.classList.add('open'));
  };
  window.closeAttachSheet = () => document.getElementById('attachSheet')?.classList.remove('open');

  function send(payload) {
    window.closeAttachSheet();
    if (typeof window.onTitviAttach === 'function') window.onTitviAttach(target, payload);
  }

  window.attachPicked = async (input, kind) => {
    const files = Array.from(input.files || []);
    input.value = '';
    for (const f of files) {
      if (f.size > MAX_FILE) { alert(`"${f.name}" खूप मोठी आहे (२५ MB पेक्षा जास्त).`); continue; }
      try {
        if (kind === 'image' && f.type.startsWith('image/')) {
          const blob = window.TITVI_COMPRESS === false ? f : await shrinkImage(f);
          send({ type: 'image', mediaId: await put(blob), text: '' });
        } else {
          send({ type: 'file', mediaId: await put(f), name: f.name, size: f.size, mime: f.type || '', text: f.name });
        }
      } catch (e) { alert('फाइल जोडता आली नाही.'); }
    }
  };

  window.attachLocation = () => {
    if (!navigator.geolocation) { alert('या फोनमध्ये लोकेशनची सोय नाही.'); return; }
    window.closeAttachSheet();
    navigator.geolocation.getCurrentPosition(
      (p) => send({ type: 'location', lat: +p.coords.latitude.toFixed(6), lon: +p.coords.longitude.toFixed(6), text: '📍 माझं लोकेशन' }),
      (err) => alert(err && err.code === 1
        ? 'लोकेशनची परवानगी मिळाली नाही. फोनच्या Settings मध्ये टिटवीला Location परवानगी द्या.'
        : 'लोकेशन मिळालं नाही. GPS चालू आहे का ते पाहा.'),
      { enableHighAccuracy: true, timeout: 15000 }
    );
  };

  window.attachContact = () => {
    const panel = document.querySelector('#attachSheet .attach-panel');
    if (!panel) return;
    panel.innerHTML = `
      <div class="att-handle"></div>
      <div class="att-head"><button type="button" class="att-x" onclick="window.openAttachSheet(target_)" aria-label="मागे">←</button><b>संपर्क पाठवा</b><span style="width:34px"></span></div>
      <div class="att-form">
        <label>नाव</label><input id="attCName" placeholder="उदा. राहुल देशमुख" maxlength="40" />
        <label>मोबाइल नंबर</label><input id="attCPhone" type="tel" inputmode="tel" placeholder="उदा. 98xxxxxxxx" maxlength="15" />
        <button type="button" class="att-send" onclick="window.attachContactSend()">पाठवा</button>
      </div>`.replace('target_', "'" + target + "'");
    setTimeout(() => document.getElementById('attCName')?.focus(), 60);
  };
  window.attachContactSend = () => {
    const name = (document.getElementById('attCName')?.value || '').trim();
    const phone = (document.getElementById('attCPhone')?.value || '').replace(/[^0-9+]/g, '');
    if (!name) { alert('नाव लिहा'); return; }
    if (phone.replace('+', '').length < 6) { alert('बरोबर मोबाइल नंबर लिहा'); return; }
    send({ type: 'contact', name, phone, text: '👤 ' + name });
  };

  // ---------- मेसेजमध्ये दाखवणे ----------
  window.titviMsgMedia = (m) => {
    if (!m || !m.type) return '';
    if (m.type === 'image') return `<img class="msg-photo" data-media="${esc(m.mediaId)}" alt="फोटो" onclick="event.stopPropagation();window.openMediaFull('${esc(m.mediaId)}')" />`;
    if (m.type === 'file') return `
      <a class="msg-file" data-media-link="${esc(m.mediaId)}" data-name="${esc(m.name)}" onclick="event.stopPropagation()" href="#">
        <span class="msg-file-ic">📄</span>
        <span style="min-width:0;"><b>${esc(m.name)}</b><small>${sizeText(m.size || 0)} • उघडा</small></span>
      </a>`;
    if (m.type === 'location') {
      const q = `${m.lat},${m.lon}`;
      return `
        <a class="msg-loc" href="https://www.google.com/maps?q=${encodeURIComponent(q)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">
          <span class="msg-loc-map">📍</span>
          <span><b>लोकेशन</b><small>${esc(q)} • नकाशावर उघडा</small></span>
        </a>`;
    }
    if (m.type === 'contact') return `
      <a class="msg-file" href="tel:${esc(m.phone)}" onclick="event.stopPropagation()">
        <span class="msg-file-ic">👤</span>
        <span style="min-width:0;"><b>${esc(m.name)}</b><small>${esc(m.phone || '')} • कॉल करा</small></span>
      </a>`;
    return '';
  };

  // फोटो/फाइल्स स्क्रीनवर आल्यावर लोड करा
  async function hydrate(root) {
    root.querySelectorAll('img[data-media]:not([src])').forEach(async (img) => {
      const u = await url(img.dataset.media);
      if (u) img.src = u; else img.alt = 'फोटो सापडला नाही';
    });
    root.querySelectorAll('a[data-media-link]:not([data-ready])').forEach(async (a) => {
      a.dataset.ready = '1';
      const u = await url(a.dataset.mediaLink);
      if (u) { a.href = u; a.download = a.dataset.name || 'file'; }
    });
  }
  window.openMediaFull = async (id) => {
    const u = await url(id);
    if (!u) return;
    const v = document.createElement('div');
    v.className = 'media-full';
    v.innerHTML = `<img src="${u}" alt="" /><button aria-label="बंद">✕</button>`;
    v.onclick = () => v.remove();
    document.body.appendChild(v);
  };

  document.addEventListener('DOMContentLoaded', () => {
    const view = document.getElementById('mainView');
    if (view) new MutationObserver(() => hydrate(view)).observe(view, { childList: true, subtree: true });
  });
})();

// ---------- कीबोर्ड उघडल्यावर टायपिंग बार कीबोर्डच्या वर ----------
(function () {
  const vv = window.visualViewport;
  function fit() {
    const h = vv ? vv.height : window.innerHeight;
    document.body.style.height = h + 'px';
    const kbOpen = window.screen && (window.screen.height - h > 200);
    document.body.classList.toggle('kb-open', !!kbOpen && document.activeElement && /INPUT|TEXTAREA/.test(document.activeElement.tagName));
    if (vv) window.scrollTo(0, 0);
  }
  if (vv) { vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit); }
  window.addEventListener('resize', fit);
  document.addEventListener('focusin', (e) => {
    if (!/INPUT|TEXTAREA/.test(e.target.tagName)) return;
    setTimeout(() => {
      fit();
      const view = document.getElementById('mainView');
      if (view && (e.target.id === 'chatMsgInput' || e.target.id === 'groupMsgInput')) view.scrollTop = view.scrollHeight;
      e.target.scrollIntoView({ block: 'nearest' });
    }, 350);
  });
  document.addEventListener('focusout', () => setTimeout(fit, 200));
  document.addEventListener('DOMContentLoaded', fit);
})();

;
/* ===== translate.js ===== */
const TRANSLATE_LANG_KEY = 'titvi_translate_lang_v1';

const SUPPORTED_LANGUAGES = [
  { code: 'mr', label: 'मराठी (MR)', name: 'Marathi' },
  { code: 'hi', label: 'हिन्दी (HI)', name: 'Hindi' },
  { code: 'en', label: 'English (EN)', name: 'English' },
  { code: 'ta', label: 'தமிழ் (TA)', name: 'Tamil' },
  { code: 'te', label: 'తెలుగు (TE)', name: 'Telugu' },
  { code: 'kn', label: 'ಕನ್ನಡ (KN)', name: 'Kannada' },
  { code: 'ml', label: 'മലയാളം (ML)', name: 'Malayalam' },
  { code: 'gu', label: 'ગુજરાતી (GU)', name: 'Gujarati' },
  { code: 'bn', label: 'বাংলা (BN)', name: 'Bengali' },
  { code: 'pa', label: 'ਪੰਜਾਬੀ (PA)', name: 'Punjabi' },
  { code: 'ur', label: 'اردو (UR)', name: 'Urdu' },
  { code: 'es', label: 'Español (ES)', name: 'Spanish' },
  { code: 'fr', label: 'Français (FR)', name: 'French' },
  { code: 'de', label: 'Deutsch (DE)', name: 'German' },
  { code: 'ja', label: '日本語 (JA)', name: 'Japanese' },
  { code: 'ko', label: '한국어 (KO)', name: 'Korean' },
  { code: 'ar', label: 'العربية (AR)', name: 'Arabic' },
  { code: 'zh', label: '中文 (ZH)', name: 'Chinese' },
  { code: 'ru', label: 'Русский (RU)', name: 'Russian' },
  { code: 'pt', label: 'Português (PT)', name: 'Portuguese' }
];

const QUICK_TRANSLATIONS = {
  en: {
    'नमस्कार': 'Hello',
    'कसा आहेस?': 'How are you?',
    'धन्यवाद': 'Thank you',
    'उद्या संध्याकाळी ५ वाजता भेटूया! 👍': "Let's meet tomorrow at 5 PM! 👍"
  },
  hi: {
    'नमस्कार': 'नमस्ते',
    'कसा आहेस?': 'कैसे हो?',
    'धन्यवाद': 'धन्यवाद'
  },
  mr: {
    'Hello': 'नमस्कार',
    'How are you?': 'कसा आहेस?',
    'Thank you': 'धन्यवाद'
  }
};

const TRANSLATION_FALLBACK_LANG = SUPPORTED_LANGUAGES[2];

function getLangMeta(code) {
  return SUPPORTED_LANGUAGES.find((l) => l.code === code) || TRANSLATION_FALLBACK_LANG;
}

// chats.js calls this: returns the translated text, or null when no translation is available.
// 1) offline dictionary, 2) the HTTPS AI endpoint set in Titvi AI (if any).
window.translateText = async function translateText(text, lang) {
  const clean = String(text || '').trim();
  if (!clean) return null;

  const localHit = QUICK_TRANSLATIONS[lang]?.[clean];
  if (localHit) return localHit;

  const endpoint = (localStorage.getItem('titvi_ai_endpoint_key_v1') || '').trim();
  if (!navigator.onLine || !endpoint || !window.isSafeUrl?.(endpoint)) return null;

  const langMeta = getLangMeta(lang);
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt: `Translate accurately to ${langMeta.name} (${langMeta.code}). Return only the translated text:\n${clean}`
      })
    });
    if (!res.ok) return null;
    const data = await res.json();
    return String(data.reply || data.text || '').trim() || null;
  } catch {
    return null;
  }
};

;
/* ===== chats.js ===== */
(() => {
  const CHATS_KEY = 'titvi_chats_v4'; // v3: फोटोसारख्या नवीन नमुना चॅट्स
  const PIN_KEY = 'titvi_chat_pin_v1';
  const LANG_KEY = 'titvi_translate_lang_v1';

  const esc = (s) =>
    window.escapeHtml
      ? window.escapeHtml(String(s ?? ''))
      : String(s ?? '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  // नमुना चॅट्स — Pavan च्या फोटोप्रमाणे
  const DEFAULT_CHATS = [
    {
      id: 'c1', avatar: './img/av-rahul.png', name: 'राहुल देशमुख', initials: 'रा', ring: '#14b8a6', time: '10:08 PM',
      unread: 2, starred: false, locked: false, online: true, voice: true,
      messages: [
        { id: 'm1', from: 'them', text: 'नमस्कार! कसा आहेस?', time: '10:05 PM' },
        { id: 'm2', from: 'them', text: 'उद्या संध्याकाळी ५ वाजता नक्की भेटूया! 👍', time: '10:08 PM' }
      ]
    },
    {
      id: 'c2', avatar: './img/av-priya.png', name: 'प्रिया पाटील', initials: 'प्रि', ring: '#ec4899', time: '09:45 PM',
      unread: 0, starred: false, locked: false,
      messages: [
        { id: 'm3', from: 'me', text: 'प्रोजेक्ट रिपोर्ट शेअर केलाय, चेक कर.', time: '09:45 PM' }
      ]
    },
    {
      id: 'c3', avatar: './img/av-satish.png', name: 'सतीश काळे', initials: 'स', ring: '#3b82f6', time: '08:30 PM',
      unread: 0, starred: false, locked: false,
      messages: [
        { id: 'm4', from: 'them', text: 'नवीन रील्स खूप भारी वाटली! 🔥🚀', time: '08:30 PM' }
      ]
    },
    {
      id: 'c4', avatar: './img/av-sneha.png', name: 'स्नेहा सावंत', initials: 'स्ने', ring: '#f59e0b', time: '07:15 PM',
      unread: 1, starred: false, locked: false,
      messages: [
        { id: 'm5', from: 'them', text: 'टिटवी ॲपवर नवीन अपडेट मिळाले का?', time: '07:15 PM' }
      ]
    },
    {
      id: 'c5', avatar: './img/av-amit.png', name: 'अमित साळुंखे', initials: 'अ', ring: '#8b5cf6', time: '06:12 PM',
      unread: 0, starred: false, locked: false, group: true,
      messages: [
        { id: 'm6', from: 'them', text: '📷 Sent a photo', time: '06:12 PM' }
      ]
    },
    {
      id: 'c6', avatar: './img/av-kiran.png', name: 'किरण जोशी', initials: 'कि', ring: '#10b981', time: 'Yesterday',
      unread: 0, starred: false, locked: false,
      messages: [
        { id: 'm7', from: 'them', text: 'उद्या गावी निघतोय, भेटूया!', time: 'Yesterday' }
      ]
    }
  ];

  const LANGS = [
    ['mr', 'मराठी'], ['hi', 'हिन्दी'], ['en', 'English'], ['ta', 'தமிழ்'],
    ['te', 'తెలుగు'], ['kn', 'ಕನ್ನಡ'], ['ml', 'മലയാളം'], ['gu', 'ગુજરાતી'],
    ['bn', 'বাংলা'], ['pa', 'ਪੰਜਾਬੀ'], ['ur', 'اردو'], ['es', 'Español'],
    ['fr', 'Français'], ['de', 'Deutsch'], ['ja', '日本語'], ['ko', '한국어'],
    ['ar', 'العربية'], ['zh', '中文'], ['ru', 'Русский'], ['pt', 'Português']
  ];

  let chats = loadChats();
  let activeChatId = null;
  let unlockedIds = new Set();
  let filterMode = 'all';
  // 📁 चॅट फोल्डर्स
  const FOLDERS = [['all', 'सगळे'], ['family', '👨‍👩‍👧 कुटुंब'], ['friends', '🧑‍🤝‍🧑 मित्र'], ['work', '💼 काम'], ['study', '📚 अभ्यास']];
  let folder = 'all';
  window.setChatFolder = (f) => { folder = f; window.renderChatsModule(); };
  let searchText = '';
  let selectedMsgIndex = null;

  function loadChats() {
    try {
      const raw = JSON.parse(localStorage.getItem(CHATS_KEY) || 'null');
      return Array.isArray(raw) && raw.length ? raw : structuredClone(DEFAULT_CHATS);
    } catch {
      return structuredClone(DEFAULT_CHATS);
    }
  }

  function saveChats() {
    try {
      localStorage.setItem(CHATS_KEY, JSON.stringify(chats));
    } catch {
      // स्टोरेज मर्यादा आल्यास शांतपणे दुर्लक्ष
    }
  }

  function getPin() {
    return localStorage.getItem(PIN_KEY) || '1234';
  }

  function getLang() {
    return localStorage.getItem(LANG_KEY) || 'mr';
  }

  window.setChatFilter = (mode) => {
    if (mode === 'groups') {
      window.openTab?.('groups');
      return;
    }
    filterMode = mode;
    window.renderChatsModule();
  };

  window.openChatThread = (id) => {
    const chat = chats.find((c) => c.id === id);
    if (!chat) return;

    if (chat.locked && !unlockedIds.has(id)) {
      const entered = prompt('हा चॅट उघडण्यासाठी PIN टाका:');
      if (entered !== getPin()) {
        alert('चुकीचा PIN!');
        return;
      }
      unlockedIds.add(id);
    }

    chat.unread = 0;
    activeChatId = id;
    selectedMsgIndex = null;
    saveChats();
    window.renderChatsModule();
  };

  window.closeChatThread = () => {
    activeChatId = null;
    selectedMsgIndex = null;
    window.renderChatsModule();
  };

  // 📎 फोटो/फाइल/लोकेशन चॅटमध्ये
  window.addChatAttachment = (payload) => {
    const chat = chats.find((c) => c.id === activeChatId);
    if (!chat) return;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    chat.messages.push({ id: 'm_' + Date.now() + Math.random().toString(36).slice(2, 5), from: 'me', time: now, ...payload });
    chat.time = now;
    saveChats();
    window.titviFeedback && window.titviFeedback();
    window.renderChatsModule();
  };

  // Library मधून पुस्तक पाठवण्यासाठी
  window.titviChatList = () => chats.map((c) => ({ id: c.id, name: c.name }));
  window.addChatAttachmentTo = (chatId, payload) => {
    const chat = chats.find((c) => c.id === chatId);
    if (!chat) return;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    chat.messages.push({ id: 'm_' + Date.now(), from: 'me', time: now, ...payload });
    chat.time = now;
    saveChats();
  };

  window.setChatFolderOf = (id, f) => {
    const c = chats.find((x) => x.id === id); if (!c) return;
    c.folder = f || ''; saveChats();
  };

  // ⏰ शेड्यूल मेसेज: ठरलेल्या वेळी आपोआप जातो (ॲप उघडं असताना / पुढच्या वेळी उघडल्यावर)
  window.scheduleChatMessage = (id) => {
    const c = chats.find((x) => x.id === id); if (!c) return;
    const text = (prompt('कोणता मेसेज पाठवायचा?') || '').trim(); if (!text) return;
    const def = new Date(Date.now() + 60 * 60000);
    const pad = (n) => String(n).padStart(2, '0');
    const when = prompt('कधी पाठवायचा? (दिवस-महिना-वर्ष तास:मिनिट)\nउदा. ' + `${pad(def.getDate())}-${pad(def.getMonth() + 1)}-${def.getFullYear()} ${pad(def.getHours())}:${pad(def.getMinutes())}`,
      `${pad(def.getDate())}-${pad(def.getMonth() + 1)}-${def.getFullYear()} ${pad(def.getHours())}:${pad(def.getMinutes())}`);
    const m = (when || '').match(/^(\d{1,2})-(\d{1,2})-(\d{4})\s+(\d{1,2}):(\d{2})$/);
    if (!m) { if (when) alert('वेळ नीट लिहा, उदा. 25-12-2026 09:30'); return; }
    const at = new Date(+m[3], +m[2] - 1, +m[1], +m[4], +m[5]).getTime();
    if (at <= Date.now()) { alert('भविष्यातली वेळ निवडा.'); return; }
    c.scheduled = c.scheduled || [];
    c.scheduled.push({ text, at });
    saveChats();
    alert(`⏰ मेसेज ${new Date(at).toLocaleString('mr-IN')} ला ${c.name} यांना जाईल.`);
    window.renderChatsModule();
  };
  function deliverScheduled() {
    let changed = false;
    chats.forEach((c) => {
      if (!c.scheduled || !c.scheduled.length) return;
      const due = c.scheduled.filter((s) => s.at <= Date.now());
      if (!due.length) return;
      due.forEach((s) => {
        const t = new Date(s.at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        c.messages.push({ id: 'm_' + s.at, from: 'me', text: s.text, time: t, scheduled: true });
        c.time = t;
      });
      c.scheduled = c.scheduled.filter((s) => s.at > Date.now());
      changed = true;
    });
    if (changed) {
      saveChats();
      const v = document.getElementById('mainView');
      if (v && v.querySelector('.chats-home, #chatMsgInput')) window.renderChatsModule();
    }
  }
  setInterval(deliverScheduled, 20000);
  setTimeout(deliverScheduled, 1500);

  window.sendChatMessage = (e) => {
    e.preventDefault();
    const input = document.getElementById('chatMsgInput');
    const text = (input?.value || '').trim();
    const chat = chats.find((c) => c.id === activeChatId);
    if (!text || !chat) return;

    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    chat.messages.push({ id: 'm_' + Date.now(), from: 'me', text, time: now });
    chat.time = now;
    input.value = '';
    saveChats();
    window.titviFeedback && window.titviFeedback();
    window.renderChatsModule();
  };

  window.createNewChat = () => {
    const name = (prompt('नवीन व्यक्तीचे नाव लिहा:') || '').trim();
    if (!name) return;
    // Changed: nameInitials (utils.js) keeps a Devanagari letter whole, e.g. "प्रि" not "प्".
    const initials = window.nameInitials ? window.nameInitials(name) : name.slice(0, 2);
    const id = 'c_' + Date.now();
    chats.unshift({
      id,
      name,
      initials,
      ring: '#34d399',
      time: 'आत्ताच',
      unread: 0,
      starred: false,
      locked: false,
      messages: []
    });
    saveChats();
    activeChatId = id;
    window.renderChatsModule();
  };

  window.toggleChatStar = (id) => {
    const chat = chats.find((c) => c.id === id);
    if (!chat) return;
    chat.starred = !chat.starred;
    saveChats();
    window.renderChatsModule();
  };

  window.selectChatMsg = (idx) => {
    selectedMsgIndex = selectedMsgIndex === idx ? null : idx;
    window.renderChatsModule();
  };

  window.copyChatMsg = async (idx) => {
    const chat = chats.find((c) => c.id === activeChatId);
    const msg = chat?.messages?.[idx];
    if (!msg) return;
    try {
      await navigator.clipboard?.writeText(msg.text);
      alert('मेसेज कॉपी झाला.');
    } catch {
      alert(msg.text);
    }
  };

  window.deleteChatMsg = (idx) => {
    const chat = chats.find((c) => c.id === activeChatId);
    if (!chat || !chat.messages[idx]) return;
    chat.messages.splice(idx, 1);
    selectedMsgIndex = null;
    saveChats();
    window.renderChatsModule();
  };

  window.translateChatMsg = async (idx) => {
    const chat = chats.find((c) => c.id === activeChatId);
    const msg = chat?.messages?.[idx];
    if (!msg) return;

    const lang = getLang();
    msg.translations = msg.translations || {};

    if (msg.activeLang === lang && msg.translations[lang]) {
      delete msg.activeLang;
      window.renderChatsModule();
      return;
    }

    if (msg.translations[lang]) {
      msg.activeLang = lang;
      window.renderChatsModule();
      return;
    }

    if (window.translateText) {
      const out = await window.translateText(msg.text, lang);
      if (out) {
        msg.translations[lang] = out;
        msg.activeLang = lang;
        saveChats();
        window.renderChatsModule();
        return;
      }
    }

    // Changed: the fallback is shown but not saved, so a later tap (e.g. once online) can retry.
    msg.fallbackTranslation = `[${lang.toUpperCase()}] ${msg.text}`;
    msg.activeLang = lang;
    window.renderChatsModule();
  };

  window.changeChatTranslateLang = (lang) => {
    localStorage.setItem(LANG_KEY, lang);
    window.renderChatsModule();
  };

  // वरच्या 🔍 बटणाने: Chats उघडून सर्च बारवर कर्सर
  window.focusChatSearch = () => {
    window.openTab('chats');
    setTimeout(() => document.getElementById('chatSearchBox')?.focus(), 50);
  };

  // फिल्टर बटण: All → Unread → Starred
  window.cycleChatFilter = () => {
    const modes = ['all', 'unread', 'starred'];
    window.setChatFilter(modes[(modes.indexOf(filterMode) + 1) % modes.length]);
  };

  // 🎤 बोलून शोधा (फोनमध्ये सोय असेल तर)
  window.voiceChatSearch = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      alert('या फोनमध्ये बोलून शोधायची सोय अजून नाही. कृपया टाइप करा.');
      return;
    }
    const rec = new SR();
    rec.lang = 'mr-IN';
    rec.onresult = (e) => {
      searchText = e.results[0][0].transcript || '';
      window.renderChatsModule();
    };
    rec.onerror = () => alert('आवाज ऐकू आला नाही. पुन्हा प्रयत्न करा.');
    rec.start();
  };

  function renderList(view) {
    const q = searchText.trim().toLowerCase();
    const list = chats.filter((c) => {
      if (filterMode === 'unread' && !(c.unread > 0)) return false;
      if (filterMode === 'starred' && !c.starred) return false;
      if (folder !== 'all' && c.folder !== folder) return false;
      if (!q) return true;
      const last = c.messages[c.messages.length - 1]?.text || '';
      return c.name.toLowerCase().includes(q) || (!c.locked && last.toLowerCase().includes(q));
    });

    const pills = ['all', 'unread', 'groups', 'starred']
      .map((m) => `<button class="pill-btn ${filterMode === m ? 'active' : ''}" onclick="window.setChatFilter('${m}')">${m[0].toUpperCase() + m.slice(1)}</button>`)
      .join('');

    const rows = list.map((c) => {
      const lastMsg = c.locked ? '🔒 PIN लॉक केलेला संवाद' : (window.titviMsgPreview ? window.titviMsgPreview(c.messages[c.messages.length - 1]) : '') || 'नवीन संवाद सुरू करा';
      const last = c.messages[c.messages.length - 1];
      const ticks = !c.locked && last?.from === 'me'
        ? '<svg class="row-ticks" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#10b981" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 13l4 4 8-9M10 16l1 1 9-10"/></svg>'
        : '';
      const voice = c.voice
        ? '<svg class="row-voice" viewBox="0 0 28 16" width="26" height="14" fill="none" stroke="#db2777" stroke-width="2" stroke-linecap="round"><path d="M2 6v4M6 3v10M10 5v6M14 2v12M18 5v6M22 3v10M26 6v4"/></svg>'
        : '';
      return `
        <div class="chat-row-card" data-locked="${c.locked ? 1 : 0}" onclick="window.openChatThread('${c.id}')">
          <div class="row-avatar${c.online ? ' online' : ''}" style="--ring:${esc(c.ring)}">
            ${c.avatar && /^\.\/img\/[\w-]+\.png$/.test(c.avatar)
              ? `<img src="${c.avatar}" alt="" />`
              : `<span>${c.group ? '👥' : esc(c.initials)}</span>`}
          </div>
          <div class="row-main">
            <div class="row-top">
              <span class="row-name">${esc(c.name)}</span>
              ${c.starred ? '<span style="color:#f59e0b;">★</span>' : ''}
              ${c.locked ? '<span>🔒</span>' : ''}
              <span class="row-time">${esc(c.time)}</span>
            </div>
            <div class="row-bottom">
              <span class="row-last">${ticks}${esc(lastMsg)}</span>
              ${voice}
              ${c.unread > 0 ? `<span class="row-unread">${c.unread}</span>` : ''}
            </div>
          </div>
        </div>
      `;
    }).join('');

    view.innerHTML = `
      <div class="search-pill-box chats-home">
        <span class="search-ico"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg></span>
        <input id="chatSearchBox" value="${esc(searchText)}" placeholder="संवाद किंवा व्यक्ती शोधा... (Search chats...)" style="flex:1;min-width:0;background:none;border:none;outline:none;color:#fff;font-size:13px;" />
        <button class="search-mic-btn" type="button" onclick="window.voiceChatSearch()" title="बोलून शोधा"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg></button>
        <button class="search-filter-btn2" type="button" onclick="window.cycleChatFilter()" title="फिल्टर"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg></button>
      </div>
      <div class="folder-chips">${FOLDERS.map(([f, t]) => `<button class="pill-btn ${folder === f ? 'active' : ''}" onclick="window.setChatFolder('${f}')">${t}${f !== 'all' ? ` <small>${chats.filter((c) => c.folder === f).length}</small>` : ''}</button>`).join('')}</div>
      ${rows || `<div class="shell-card" style="text-align:center;color:#6b7280;">${folder !== 'all' ? 'या फोल्डरमध्ये अजून चॅट नाही.<br>चॅट उघडा → ⋮ → "फोल्डरमध्ये टाका"' : 'कोणतेही संवाद सापडले नाहीत.'}</div>`}
      <button class="fab-compose" onclick="window.createNewChat()" title="नवीन चॅट"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6"/><path d="M18.4 2.6a2 2 0 0 1 2.9 2.9L12 14.8l-3.8.9.9-3.8z"/></svg></button>
    `;

    const input = document.getElementById('chatSearchBox');
    input?.addEventListener('input', (e) => {
      searchText = e.target.value;
      renderList(view);
      const next = document.getElementById('chatSearchBox');
      if (next) {
        next.focus();
        next.setSelectionRange(next.value.length, next.value.length);
      }
    });
  }

  // ⋮ मेन्यू उघड/बंद
  window.toggleThreadMenu = (e) => {
    e.stopPropagation();
    document.getElementById('threadMenu')?.classList.toggle('open');
  };
  document.addEventListener('click', (e) => {
    if (!e.target.closest?.('.thread-menu-wrap')) document.getElementById('threadMenu')?.classList.remove('open');
  });

  function renderThread(view, chat) {
    const curLang = getLang();
    const opts = LANGS.map(([code, label]) => `<option value="${code}" ${curLang === code ? 'selected' : ''}>${label}</option>`).join('');

    const msgs = chat.messages.map((m, idx) => {
      const isMe = m.from === 'me';
      const trans = m.activeLang ? (m.translations?.[m.activeLang] || m.fallbackTranslation) : '';
      const isSel = selectedMsgIndex === idx;
      return `
        <div style="display:flex;justify-content:${isMe ? 'flex-end' : 'flex-start'};margin-bottom:8px;">
          <div onclick="window.selectChatMsg(${idx})" style="max-width:82%;padding:10px 12px;border-radius:16px;background:${isMe ? 'rgba(34,211,238,0.18)' : 'rgba(30,41,59,0.92)'};border:1px solid ${isSel ? '#c084fc' : 'rgba(255,255,255,0.12)'};cursor:pointer;">
            ${window.titviMsgMedia ? window.titviMsgMedia(m) : ''}
            ${m.text && m.type !== 'file' && m.type !== 'contact' ? `<div style="font-size:14px;">${esc(m.text)}</div>` : ''}
            ${trans ? `<div style="margin-top:6px;padding-top:5px;border-top:1px dashed rgba(255,255,255,0.2);font-size:12px;color:#34d399;">${esc(trans)}</div>` : ''}
            <div style="font-size:10px;color:#94a3b8;text-align:right;margin-top:4px;">${esc(m.time)}</div>
            ${isSel ? `
              <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap;" onclick="event.stopPropagation()">
                <button onclick="window.translateChatMsg(${idx})" style="padding:4px 8px;font-size:11px;">🌐 भाषांतर</button>
                <button onclick="window.copyChatMsg(${idx})" style="padding:4px 8px;font-size:11px;">📋 कॉपी</button>
                <button onclick="window.deleteChatMsg(${idx})" style="padding:4px 8px;font-size:11px;">🗑️ डिलीट</button>
              </div>
            ` : ''}
          </div>
        </div>
      `;
    }).join('');

    view.innerHTML = `
      <div class="shell-card" style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">
        <div style="display:flex;align-items:center;gap:8px;min-width:0;">
          <button class="back-btn" onclick="window.closeChatThread()" title="मागे" aria-label="मागे"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg></button>
          <strong style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(chat.name)}</strong>
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          <div class="thread-menu-wrap">
            <button type="button" class="thread-more-btn" onclick="window.toggleThreadMenu(event)" title="अधिक">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>
            </button>
            <div class="thread-menu" id="threadMenu">
              <label class="thread-menu-item">🌐 भाषांतराची भाषा
                <select onchange="window.changeChatTranslateLang(this.value)">
                  ${opts}
                </select>
              </label>
              <button type="button" class="thread-menu-item" onclick="window.toggleChatStar('${chat.id}')">${chat.starred ? '★ Star काढा' : '☆ Star करा'}</button>
              <label class="thread-menu-item">📁 फोल्डरमध्ये टाका
                <select onchange="window.setChatFolderOf('${chat.id}', this.value)">
                  ${FOLDERS.map(([f, t]) => `<option value="${f === 'all' ? '' : f}" ${(chat.folder || '') === (f === 'all' ? '' : f) ? 'selected' : ''}>${f === 'all' ? 'कोणत्याही फोल्डरमध्ये नाही' : t}</option>`).join('')}
                </select>
              </label>
              <button type="button" class="thread-menu-item" onclick="window.scheduleChatMessage('${chat.id}')">⏰ शेड्यूल मेसेज (टाइम-कॅप्सूल)</button>
              ${(chat.scheduled || []).length ? `<div class="thread-menu-note">⏳ ${chat.scheduled.length} मेसेज ठरलेल्या वेळी जातील</div>` : ''}
            </div>
          </div>
        </div>
      </div>
      <div style="min-height:240px;margin-bottom:12px;">${msgs || '<div class="shell-card">पहिला मेसेज पाठवा.</div>'}</div>
      <form onsubmit="window.sendChatMessage(event)" style="display:flex;gap:8px;">
        <button type="button" class="attach-btn" onclick="window.openAttachSheet('chat')" aria-label="जोडा"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5l-8.6 8.6a5.5 5.5 0 0 1-7.8-7.8l9.2-9.2a3.7 3.7 0 0 1 5.2 5.2l-9.2 9.2a1.8 1.8 0 0 1-2.6-2.6l8.5-8.5"/></svg></button>
        <input id="chatMsgInput" placeholder="मेसेज लिहा..." style="flex:1;padding:11px 14px;border-radius:999px;border:1px solid rgba(255,255,255,0.18);background:#0f172a;color:#fff;outline:none;" />
        <button type="submit" style="padding:10px 16px;border-radius:999px;background:linear-gradient(135deg,#22d3ee,#c084fc);color:#060a13;border:none;">पाठवा</button>
      </form>
    `;
  }

  window.renderChatsModule = () => {
    const view = document.getElementById('mainView');
    if (!view) return false;
    const active = activeChatId ? chats.find((c) => c.id === activeChatId) : null;
    if (active) renderThread(view, active);
    else renderList(view);
    return true;
  };
})();

;
/* ===== groups.js ===== */
// टिटवी — ग्रुप्स (सर्व प्रकारचे: शिक्षण, व्यवसाय, बिझनेस, शेती, बातम्या…)
// यादी • ग्रुप फीड • माहिती • अ‍ॅडमिन पॅनल • प्रगत सेटिंग्ज • क्विझ/पोल • नोट्स वाचक • अभ्यास संग्रह • लीडरबोर्ड • चर्चा
(function () {
  const KEY = 'titvi_groups_v3';
  const MISS_KEY = 'titvi_grp_mistakes';
  const BM_KEY = 'titvi_grp_bookmarks';
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MR = (n) => String(n).replace(/\d/g, (d) => '०१२३४५६७८९'[d]);

  // ---------- प्रकार (कॅटेगरी) ----------
  const CATS = [
    ['शिक्षण', '📚', ['quiz', 'note', 'text', 'poll']],
    ['व्यवसाय', '💼', ['product', 'text', 'poll', 'alert']],
    ['बिझनेस', '🏪', ['product', 'alert', 'text', 'poll']],
    ['शेती', '🌾', ['rate', 'text', 'poll', 'alert']],
    ['बातम्या', '📰', ['text', 'alert', 'poll']],
    ['मनोरंजन', '🎬', ['text', 'poll', 'quiz']],
    ['तंत्रज्ञान', '💻', ['text', 'poll', 'quiz', 'note']],
    ['नोकरी', '🧑‍💼', ['text', 'alert', 'note', 'quiz']],
    ['आरोग्य', '🩺', ['text', 'note', 'poll']],
    ['क्रीडा', '🏏', ['text', 'poll', 'quiz']],
    ['खाद्य', '🍲', ['text', 'product', 'poll']],
    ['प्रवास', '✈️', ['text', 'poll']],
    ['भक्ती', '🛕', ['text', 'alert']],
    ['गाव / स्थानिक', '🏘️', ['text', 'alert', 'poll', 'rate']],
    ['सरकारी योजना', '🏛️', ['text', 'note', 'alert']],
    ['इतर', '✨', ['text', 'poll', 'quiz']]
  ];
  const catOf = (c) => CATS.find((x) => x[0] === (c && c.cat)) || CATS[CATS.length - 1];
  const PT = {
    text: ['📝', 'पोस्ट / फोटो', 'मजकूर, फोटो, लिंक'],
    quiz: ['✅', 'क्विझ / पोल', 'प्रश्न, पर्याय, टायमर'],
    poll: ['📊', 'पोल (मतदान)', 'लोकांचं मत घ्या'],
    note: ['📄', 'नोट्स / PDF', 'वाचायला नोट्स किंवा PDF'],
    product: ['🛍️', 'उत्पादन / ऑफर', 'फोटो, किंमत, संपर्क'],
    rate: ['📈', 'बाजारभाव / दरपत्रक', 'वस्तू व आजचे दर'],
    alert: ['⚡', 'फ्लॅश अलर्ट', 'ठराविक वेळेची घोषणा']
  };

  // ---------- आयकॉन ----------
  const P = {
    back: '<path d="M19 12H5M11 18l-6-6 6-6"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>', share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',
    bookmark: '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>', more: '<circle cx="12" cy="5" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="12" cy="19" r="1.3"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/><circle cx="16" cy="16" r="3"/><path d="M16 15v1.2l.8.6"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>', users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><path d="M16 4.2a3.5 3.5 0 0 1 0 6.6M18 14.6c2 .7 3.2 2.6 3.6 5.4"/>',
    mega: '<path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12"/>',
    shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>', lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
    ucheck: '<circle cx="9" cy="8" r="4"/><path d="M2 21c.9-3.8 3.7-6 7-6 1.3 0 2.5.3 3.5.9"/><path d="M15 18l2 2 4-4"/>',
    phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>', wifi: '<path d="M2 8.8a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',
    book: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>', aa: '<path d="M3 19l5-14 5 14M5 14h6M15 19v-6a3 3 0 0 1 6 0v6M15 16h6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', quiz: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8l1.5 1.5L12 7M8 14l1.5 1.5L12 13M14 8.5h3M14 14.5h3"/>',
    pin: '<path d="M15 3l6 6-3 1-4 4 1 5-2 1-4-4-5 5M9 11l-4-1 6-6 1 4"/>', eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
    fwd: '<path d="M15 5l6 6-6 6"/><path d="M21 11H9a6 6 0 0 0-6 6v2"/>', bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
    belloff: '<path d="M6 8a6 6 0 0 1 9.3-5M18 8c0 7 3 9 3 9H9M3 17s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0M3 3l18 18"/>',
    flag: '<path d="M4 22V4M4 4h12l-2 4 2 4H4"/>', logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>',
    check: '<path d="M5 12l5 5L20 7"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', play: '<path d="M7 4l13 8-13 8z" fill="currentColor"/>', pause: '<path d="M7 4h3v16H7zM14 4h3v16h-3z" fill="currentColor"/>',
    vol: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/>', mute: '<path d="M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6"/>',
    trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>', refresh: '<path d="M3 12a9 9 0 0 1 15.5-6.3L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.3L3 16M3 21v-5h5"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>', chev: '<path d="M9 6l6 6-6 6"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>', chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.4A8 8 0 1 1 21 12z"/>',
    send: '<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15"/>'
  };
  const I = (k, sz) => `<svg class="ci" viewBox="0 0 24 24" width="${sz || 22}" height="${sz || 22}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${P[k] || ''}</svg>`;

  // ---------- नमुना ग्रुप्स ----------
  const now = Date.now();
  const R = () => ({ '👍': 0, '❤️': 0, '🔥': 0, '💯': 0 });
  const DEFAULTS = [
    { id: 'titvi', name: 'टिटवी अधिकृत ग्रुप', handle: 'titvi', desc: 'नवीन फीचर्स, अपडेट्स आणि टिप्स', followers: 1200, cat: 'तंत्रज्ञान', verified: true, following: true, founded: now - 400 * 864e5,
      pinned: 'टिटवीचे नवीन अपडेट्स इथे सगळ्यात आधी येतात.', notes: [],
      posts: [{ id: 'tp1', type: 'text', text: '🎵 म्युझिक आणि 📚 लायब्ररी आता टिटवीत! वरच्या षटकोनांतून उघडा.', time: now - 864e5, views: 980, react: { '👍': 41, '❤️': 22, '🔥': 9, '💯': 3 } }] },
    { id: 'sai', name: 'साई अकॅडमी चोपडा', handle: 'sai_academy', desc: 'पोलीस भरती, स्पर्धा परीक्षा, चालू घडामोडी आणि मराठी व्याकरण विषयांचे अचूक मार्गदर्शन व सराव क्विझ.', followers: 14600, cat: 'शिक्षण', verified: true, following: true, founded: new Date('2022-12-12').getTime(),
      pinned: 'दररोज सकाळी ८ वाजता नवीन मराठी व्याकरण क्विझ पोस्ट केली जाते.',
      posts: [
        { id: 'q1', type: 'quiz', tag: 'मराठी व्याकरण', question: "'तिचे मुख चंद्रासारखे सुंदर आहे.' या वाक्यातील अलंकार ओळखा?", options: ['उत्प्रेक्षा', 'अपन्हुती', 'उपमा', 'रूपक'], correct: 2, votes: [5, 9, 82, 4], explanation: "'सारखे' हा साम्यवाचक शब्द असल्याने हा उपमा अलंकार आहे.", views: 6300, react: { '👍': 6, '❤️': 2, '🔥': 1, '💯': 0 }, time: now - 36e5 },
        { id: 'q2', type: 'quiz', tag: 'क्रियापद', question: "'आईने मुलाला पुस्तक वाचविले.' या वाक्यातील क्रियापदाचा प्रकार ओळखा.", options: ['शक्य क्रियापद', 'प्रयोजक क्रियापद', 'संयुक्त क्रियापद', 'अकर्मक क्रियापद'], correct: 1, votes: [7, 86, 6, 1], explanation: 'जेव्हा कर्ता स्वतः क्रिया न करता दुसऱ्याकडून करवून घेतो, तेव्हा प्रयोजक क्रियापद होते.', views: 5900, react: { '👍': 9, '❤️': 3, '🔥': 2, '💯': 1 }, time: now - 72e5 },
        { id: 'q3', type: 'quiz', tag: 'समास', question: "'पीतांबर' या शब्दाचा समास ओळखा.", options: ['कर्मधारय', 'बहुव्रीही', 'द्वंद्व', 'तत्पुरुष'], correct: 1, votes: [41, 48, 5, 6], explanation: 'पिवळे आहे अंबर ज्याचे तो (श्रीकृष्ण) — इतर पदाचा बोध होतो म्हणून बहुव्रीही.', views: 4100, react: R(), time: now - 9e6 },
        { id: 'pl1', type: 'poll', question: 'पुढचा सराव पेपर कोणत्या दिवशी घ्यावा?', options: ['शनिवार', 'रविवार'], votes: [120, 310], anon: true, views: 2100, react: R(), time: now - 2e7 }
      ],
      notes: [{ id: 'n1', title: 'प्रकरण ३ : अलंकार व त्यांचे प्रकार', size: 9.5 * 1048576,
        body: '१. शब्दालंकार: शब्दांच्या विशिष्ट वापरामुळे जेव्हा भाषेला सौंदर्य प्राप्त होते, तेव्हा त्याला शब्दालंकार म्हणतात.\n- अनुप्रास अलंकार: उदा. काकूने काकाचे कामाचे कागद…\n- यमक अलंकार: उदा. मना सज्जना भक्तिपंथेचि जावे…\n- श्लेष अलंकार: एकच शब्द वाक्यात दोन अर्थांनी वापरणे.\n२. अर्थालंकार: शब्दांच्या अर्थामुळे भाषेचे सौंदर्य वाढल्यास अर्थालंकार होतो.\n- उपमा अलंकार: दोन वस्तूंतील साम्य दाखवण्यासाठी सम, सारखा, गत, परी हे शब्द येतात. उदा. तिचे मुख चंद्रासारखे सुंदर आहे.\n- उत्प्रेक्षा अलंकार: जणू, काय, गमते, भासे.\n- रूपक अलंकार: उपमेय आणि उपमान एकरूप मानणे.' }] },
    { id: 'patil', name: 'पाटील कापड केंद्र', handle: 'patil_kapad', desc: 'साड्या, ड्रेस मटेरियल आणि लग्नाचा बस्ता — योग्य दरात. होम डिलिव्हरी उपलब्ध.', followers: 3200, cat: 'बिझनेस', verified: false, following: false, founded: now - 200 * 864e5, contact: '9876543210',
      pinned: 'दिवाळी ऑफर: प्रत्येक खरेदीवर १०% सूट!', notes: [],
      posts: [
        { id: 'pr1', type: 'product', title: 'पैठणी साडी (रेशमी)', price: '4500', mrp: '5500', desc: 'हातमागावरची अस्सल पैठणी, ६ रंगांत उपलब्ध.', contact: '9876543210', time: now - 5e6, views: 1800, react: { '👍': 40, '❤️': 31, '🔥': 12, '💯': 4 } },
        { id: 'pr2', type: 'text', text: '🛍️ नवीन कॉटन ड्रेस मटेरियलचा स्टॉक आला आहे. दुकानात नक्की भेट द्या!', time: now - 3e7, views: 900, react: R() }
      ] },
    { id: 'agri', name: 'कृषी सल्ला महाराष्ट्र', handle: 'krushi_salla', desc: 'आजचे बाजारभाव, हवामान अंदाज आणि नवीन सरकारी योजना.', followers: 1200000, cat: 'शेती', verified: true, following: false, founded: now - 900 * 864e5,
      pinned: '', notes: [],
      posts: [
        { id: 'rt1', type: 'rate', title: 'आजचे बाजारभाव — जळगाव बाजार समिती', unit: '₹/क्विंटल', rows: [['कापूस', '7200', '+150'], ['सोयाबीन', '4650', '-40'], ['तूर', '9800', '+200'], ['मका', '2150', '0']], time: now - 4e6, views: 8800, react: { '👍': 210, '❤️': 18, '🔥': 5, '💯': 9 } },
        { id: 'ap1', type: 'text', text: '🌾 पेरणीपूर्वी माती परीक्षण करून घ्या — खताचा खर्च कमी होतो.', time: now - 5e7, views: 8800, react: R() }
      ] },
    { id: 'news', name: 'मराठी ताज्या बातम्या', handle: 'marathi_batmya', desc: 'महाराष्ट्रातील महत्त्वाच्या घडामोडी', followers: 4200000, cat: 'बातम्या', verified: true, following: true, founded: now - 1500 * 864e5, pinned: '', notes: [],
      posts: [{ id: 'np1', type: 'text', text: '📰 आजच्या ठळक बातम्या लवकरच इथे दिसतील.', time: now - 18e5, views: 22000, react: { '👍': 120, '❤️': 14, '🔥': 30, '💯': 2 } }] },
    { id: 'shinde', name: 'शिंदे इलेक्ट्रिकल सर्व्हिस', handle: 'shinde_electric', desc: 'घरगुती वायरिंग, इन्व्हर्टर, सोलर बसवणे व दुरुस्ती. एका कॉलवर सेवा.', followers: 850, cat: 'व्यवसाय', verified: false, following: false, founded: now - 120 * 864e5, contact: '9123456780', pinned: '', notes: [],
      posts: [{ id: 'sv1', type: 'product', title: 'सोलर पॅनल बसवणे (३ kW)', price: '135000', mrp: '', desc: 'सरकारी सबसिडीची संपूर्ण मदत. ५ वर्षे सर्व्हिस वॉरंटी.', contact: '9123456780', time: now - 8e6, views: 400, react: R() }] },
    { id: 'ent', name: 'मराठी कट्टा मनोरंजन', handle: 'marathi_katta', desc: 'सिनेमा, रील्स आणि विनोद', followers: 950000, cat: 'मनोरंजन', verified: false, following: false, founded: now - 700 * 864e5, pinned: '', notes: [],
      posts: [{ id: 'ep1', type: 'text', text: '😄 आजचा विनोद: गुरुजी — "उशिरा का आलास?" बंड्या — "घंटा लवकर वाजली!"', time: now - 4e6, views: 15000, react: { '👍': 90, '❤️': 40, '🔥': 12, '💯': 6 } }] }
  ];

  function norm(c) {
    c.posts = c.posts || []; c.notes = c.notes || []; c.qa = c.qa || []; c.sched = c.sched || []; c.drafts = c.drafts || [];
    c.posts.forEach((p) => { if (p.type === 'quiz' || p.type === 'poll') p.votes = p.votes || p.options.map(() => 0); });
    c.safe = Object.assign({ lock: false, expiry: '24h', approval: false, saver: false, lite: false, font: 16, notif: true, reactions: ['👍', '❤️', '🔥', '💯'], membersVisible: 'admin' }, c.safe || {});
    c.handle = c.handle || (c.id + '').replace(/[^a-z0-9_]/gi, '').toLowerCase() || 'channel';
    c.founded = c.founded || Date.now(); c.privacy = c.privacy || 'public';
    return c;
  }
  function load() {
    try {
      const d = JSON.parse(localStorage.getItem(KEY));
      if (Array.isArray(d) && d.length) {
        DEFAULTS.forEach((x) => { if (!d.some((y) => y.id === x.id)) d.push(JSON.parse(JSON.stringify(x))); });
        return d.map(norm);
      }
    } catch (e) {}
    return JSON.parse(JSON.stringify(DEFAULTS)).map(norm);
  }
  let channels = load();
  const getJ = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  let mistakes = getJ(MISS_KEY, []);
  let bookmarks = getJ(BM_KEY, []);
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(channels)); } catch (e) { toast('फोनमध्ये जागा कमी आहे'); } };
  const saveMiss = () => { try { localStorage.setItem(MISS_KEY, JSON.stringify(mistakes)); } catch (e) {} };
  const saveBm = () => { try { localStorage.setItem(BM_KEY, JSON.stringify(bookmarks)); } catch (e) {} };

  function toast(msg) {
    let t = document.getElementById('grpToast');
    if (!t) { t = document.createElement('div'); t.id = 'grpToast'; t.className = 'chn-toast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 1800);
  }
  if (!window.titviToast) window.titviToast = toast;

  // ---------- स्थिती ----------
  const S = { view: 'directory', ch: null, cat: 'सगळे', q: '', tab: 'all', note: null, page: 0, font: 0, speed: 1, mute: false, atab: 'files', stab: 'miss', ctab: 'qa', quiz: null, stack: [] };
  const find = (id) => channels.find((c) => c.id === id);
  const cur = () => find(S.ch);
  const fmt = (n) => n >= 1e6 ? (n / 1e6).toFixed(1).replace('.0', '') + 'M' : n >= 1e3 ? (n / 1e3).toFixed(1).replace('.0', '') + 'K' : String(n | 0);
  const ago = (t) => { const m = Math.max(1, Math.round((Date.now() - t) / 6e4)); return m < 60 ? m + ' मि.' : m < 1440 ? Math.round(m / 60) + ' तास' : Math.round(m / 1440) + ' दिवस'; };
  const when = (t) => { const d = new Date(t), n = new Date(); const y = new Date(); y.setDate(n.getDate() - 1);
    const hm = d.toLocaleTimeString('mr-IN', { hour: '2-digit', minute: '2-digit' });
    if (d.toDateString() === n.toDateString()) return 'आज, ' + hm; if (d.toDateString() === y.toDateString()) return 'काल, ' + hm;
    return d.toLocaleDateString('mr-IN', { day: 'numeric', month: 'short' }) + ' • ' + hm; };
  const sizeT = (n) => n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round((n || 0) / 1024)) + ' KB';
  const hue = (s) => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; };
  const avatar = (c, size) => {
    const z = size || 48;
    const bg = `background:linear-gradient(135deg,hsl(${hue(c.name)},72%,58%),hsl(${(hue(c.name) + 50) % 360},70%,52%))`;
    if (c.logo) return `<div class="chn-av" style="width:${z}px;height:${z}px;${bg}"><img data-media="${esc(c.logo)}" alt=""></div>`;
    return `<div class="chn-av" style="width:${z}px;height:${z}px;font-size:${z / 2.5}px;${bg}">${esc((c.name || '?').trim().charAt(0))}</div>`;
  };
  const ver = (c) => c.verified ? `<span class="chn-ver" title="सत्यापित">${I('check', 11)}</span>` : '';
  const sw = (on, fn) => `<button type="button" class="chn-sw ${on ? 'on' : ''}" onclick="event.stopPropagation();${fn}" role="switch" aria-checked="${!!on}"><i></i></button>`;
  const row = (ic, title, sub, right, fn, cls) => `<div class="chn-lrow2 ${cls || ''}" ${fn ? `onclick="${fn}"` : ''}><span class="li">${I(ic)}</span><div class="lt"><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</div>${right || ''}</div>`;

  // ---------- हेडर ----------
  function topbar(title, sub, right, opts) {
    const o = opts || {};
    return `<div class="chn-top">
      <button class="chn-ib" onclick="grpBack()" aria-label="मागे">${I('back')}</button>
      ${o.logo ? avatar(o.logo, 40) : ''}
      <div class="chn-tt"><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</div>
      ${right || ''}
    </div>`;
  }

  // ---------- १. यादी ----------
  function directory() {
    const q = S.q.trim().toLowerCase();
    const list = channels.filter((c) => (S.cat === 'सगळे' || c.cat === S.cat || (S.cat === 'माझे' && (c.following || c.mine)))
      && (!q || c.name.toLowerCase().includes(q) || (c.desc || '').toLowerCase().includes(q) || (c.cat || '').includes(q)));
    const miss = mistakes.filter((m) => m.state !== 'ok').length;
    return `<div class="chn-dhead"><div><b>टिटवी ग्रुप्स</b><small>शिक्षण, व्यवसाय, शेती, बातम्या — सर्व प्रकार</small></div>
        <button class="chn-grad" onclick="grpGo('create')">${I('plus', 16)} नवीन ग्रुप</button></div>
      <div class="chn-seg"><button class="on">📢 ग्रुप्स</button><button onclick="grpGo('study')">🎯 माझा संग्रह${miss ? ` (${MR(miss)})` : ''}</button></div>
      <div class="chn-searchw">${I('search', 18)}<input class="chn-search" placeholder="ग्रुप, व्यवसाय किंवा विषय शोधा..." value="${esc(S.q)}" oninput="grpSearch(this.value)"></div>
      <div class="chn-chips">${[['सगळे', '🌐'], ['माझे', '⭐'], ...CATS.map((x) => [x[0], x[1]])].map(([k, e]) => `<button class="${S.cat === k ? 'on' : ''}" onclick="grpCat('${k}')">${e} ${k}</button>`).join('')}</div>
      <div id="grpList">${list.length ? list.map((c) => {
        const last = c.posts[0];
        const lt = !last ? esc(c.desc) : last.type === 'quiz' ? '✅ क्विझ: ' + esc(last.question) : last.type === 'poll' ? '📊 पोल: ' + esc(last.question) : last.type === 'product' ? '🛍️ ' + esc(last.title) + ' — ₹' + esc(last.price) : last.type === 'rate' ? '📈 ' + esc(last.title) : esc(last.text);
        return `<div class="chn-card chn-row" onclick="grpOpen('${c.id}')">
          ${avatar(c)}
          <div class="chn-info"><div class="n">${esc(c.name)} ${ver(c)}${c.mine ? ' <span class="chn-mine">माझा</span>' : ''}</div>
            <div class="m">${catOf(c)[1]} ${esc(c.cat)} • ${fmt(c.followers)} सदस्य${c.privacy === 'private' ? ' • 🔒' : ''}</div>
            <div class="m last">${lt}</div></div>
          ${c.mine ? '' : `<button class="chn-follow ${c.following ? 'on' : ''}" onclick="grpFollow(event,'${c.id}')">${c.following ? 'जॉईन केले' : c.requested ? 'विनंती पाठवली' : '+ जॉईन'}</button>`}
        </div>`;
      }).join('') : `<div class="chn-empty">असा ग्रुप सापडला नाही.<br><button class="chn-link" onclick="grpGo('create')">स्वतःचा ग्रुप तयार करा</button></div>`}</div>`;
  }

  // ---------- २. नवीन ग्रुप ----------
  let draftCh = null;
  function createView() {
    const d = draftCh || (draftCh = { name: '', desc: '', cat: 'शिक्षण', privacy: 'public', logo: null, contact: '' });
    const biz = ['व्यवसाय', 'बिझनेस', 'खाद्य', 'शेती', 'गाव / स्थानिक'].includes(d.cat);
    return `${topbar('नवीन ग्रुप तयार करा', 'टिटवी ग्रुप्स', `<button class="chn-ib" onclick="alert('कोणत्याही विषयाचा ग्रुप बनवा: शिक्षण, व्यवसाय, दुकान, शेती, बातम्या… सदस्यांना पोस्ट, क्विझ, ऑफर, बाजारभाव पाठवा.')">${I('info')}</button>`)}
      <div class="chn-pad">
        <label class="chn-logoup">${d.logo ? `<img data-media="${esc(d.logo)}" alt="">` : I('camera', 30)}<span class="plus">${I('plus', 14)}</span>
          <input type="file" accept="image/*" hidden onchange="grpLogoPick(this)"></label>
        <div class="chn-center"><b>ग्रुप लोगो अपलोड करा</b><small>चौकोनी फोटो, PNG किंवा JPG</small></div>
        <div class="chn-card">
          <label class="chn-fl">ग्रुपचे नाव <i>*</i></label>
          <div class="chn-cnt"><input id="cfN" maxlength="50" value="${esc(d.name)}" placeholder="उदा. पोलीस भरती अपडेट्स / पाटील कापड केंद्र" oninput="grpDraft('name',this.value);this.nextElementSibling.textContent=MRc(this.value.length)+'/५०'"><span>${MR(d.name.length)}/५०</span></div>
          <label class="chn-fl">ग्रुप माहिती <i>*</i></label>
          <div class="chn-cnt"><textarea id="cfD" maxlength="300" rows="2" placeholder="ग्रुपविषयी थोडक्यात माहिती लिहा..." oninput="grpDraft('desc',this.value);this.nextElementSibling.textContent=MRc(this.value.length)+'/३००'">${esc(d.desc)}</textarea><span>${MR(d.desc.length)}/३००</span></div>
          <label class="chn-fl">कॅटेगरी निवडा</label>
          <div class="chn-chips wrap">${CATS.map((x) => `<button type="button" class="${d.cat === x[0] ? 'on' : ''}" onclick="grpDraft('cat','${x[0]}',1)">${x[1]} ${x[0]}${d.cat === x[0] ? ' ✓' : ''}</button>`).join('')}</div>
          ${biz ? `<label class="chn-fl">संपर्क नंबर (ग्राहकांसाठी)</label><input id="cfC" class="chn-in" type="tel" maxlength="13" value="${esc(d.contact)}" placeholder="उदा. 98xxxxxxxx" oninput="grpDraft('contact',this.value)">` : ''}
          <div class="chn-hint">${catOf(d)[2].map((t) => PT[t][0] + ' ' + PT[t][1]).join(' • ')} — या ग्रुपमध्ये सहज पाठवता येईल</div>
        </div>
        <div class="chn-card"><label class="chn-fl">ग्रुपचा प्रकार</label>
          <div class="chn-type">
            <button type="button" class="${d.privacy === 'public' ? 'on' : ''}" onclick="grpDraft('privacy','public',1)"><span class="rd"></span><b>सार्वजनिक (Public)</b><small>कोणीही शोधू आणि जॉईन करू शकेल</small></button>
            <button type="button" class="${d.privacy === 'private' ? 'on' : ''}" onclick="grpDraft('privacy','private',1)"><span class="rd"></span><b>खाजगी (Private)</b><small>फक्त लिंकद्वारेच जॉईन करता येईल</small></button>
          </div></div>
      </div>
      <div class="chn-bottom"><button class="chn-grad big" onclick="grpCreate()">ग्रुप तयार करा ${I('fwd', 18)}</button><small>ग्रुप तयार करून तुम्ही टिटवीच्या नियम व अटी मान्य करत आहात.</small></div>`;
  }
  window.MRc = MR;

  // ---------- ३. फीड ----------
  function linkify(t) {
    return esc(t).replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener" onclick="event.stopPropagation()">$1</a>').replace(/\n/g, '<br>');
  }
  function postCard(c, p) {
    const bm = bookmarks.some((b) => b.ch === c.id && b.pid === p.id);
    let body = '';
    if (p.type === 'quiz') body = quizBody(c, p);
    else if (p.type === 'poll') body = pollBody(c, p);
    else if (p.type === 'product') {
      const off = p.mrp && +p.mrp > +p.price ? Math.round((1 - p.price / p.mrp) * 100) : 0;
      const tel = String(p.contact || c.contact || '').replace(/[^0-9]/g, '');
      body = `${p.mediaId ? `<img class="chn-pimg" data-media="${esc(p.mediaId)}" alt="" onclick="openMediaFull('${esc(p.mediaId)}')">` : ''}
        <span class="chn-badge biz">🛍️ ${c.cat === 'व्यवसाय' ? 'सेवा / ऑफर' : 'उत्पादन / ऑफर'}</span>
        <div class="chn-q">${esc(p.title)}</div>
        <div class="chn-price">₹${Number(p.price || 0).toLocaleString('en-IN')} ${off ? `<s>₹${Number(p.mrp).toLocaleString('en-IN')}</s><em>${MR(off)}% सूट</em>` : ''}</div>
        ${p.desc ? `<div class="chn-text">${linkify(p.desc)}</div>` : ''}
        ${tel ? `<div class="chn-row2"><a class="chn-btn green" href="tel:${tel}">${I('phone', 16)} कॉल करा</a><a class="chn-btn wa" href="https://wa.me/${tel.length === 10 ? '91' + tel : tel}?text=${encodeURIComponent('नमस्कार, टिटवीवर पाहिलं: ' + p.title)}" target="_blank" rel="noopener">${I('chat', 16)} WhatsApp</a></div>` : ''}`;
    } else if (p.type === 'rate') {
      body = `<span class="chn-badge farm">📈 बाजारभाव • ${esc(p.unit || '₹')}</span><div class="chn-q">${esc(p.title)}</div>
        <div class="chn-rates">${p.rows.map(([n, v, ch]) => { const d = +ch || 0; return `<div><span>${esc(n)}</span><b>₹${Number(v).toLocaleString('en-IN')}</b><i class="${d > 0 ? 'up' : d < 0 ? 'down' : ''}">${d > 0 ? '▲ ' + d : d < 0 ? '▼ ' + Math.abs(d) : '—'}</i></div>`; }).join('')}</div>`;
    } else {
      body = `${p.mediaId ? `<img class="chn-pimg" data-media="${esc(p.mediaId)}" alt="" onclick="openMediaFull('${esc(p.mediaId)}')">` : ''}<div class="chn-text">${linkify(p.text || '')}</div>`;
    }
    const reacts = (c.safe.reactions || []).filter(Boolean);
    return `<div class="chn-card chn-post" data-post="${p.id}">${body}
      <div class="chn-foot">
        <div class="chn-reacts">${reacts.map((e) => `<button class="${p.my === e ? 'on' : ''}" onclick="grpReact('${c.id}','${p.id}','${e}')">${e} ${MR(((p.react || {})[e]) || 0)}</button>`).join('')}</div>
        <span class="vw">${I('eye', 14)} ${fmt(p.views || 0)} • ${ago(p.time || Date.now())}</span>
      </div>
      <div class="chn-acts">
        <button onclick="grpBm('${c.id}','${p.id}')" class="${bm ? 'on' : ''}">${I('bookmark', 17)} ${bm ? 'सेव्ह केलं' : 'सेव्ह'}</button>
        <button onclick="grpShare('${c.id}','${p.id}')">${I('share', 17)} शेअर</button>
        ${c.mine ? `<button onclick="grpDelPost('${c.id}','${p.id}')">${I('trash', 17)} काढा</button>` : ''}
      </div></div>`;
  }
  const timers = {};
  function quizBody(c, p) {
    const answered = p.selected != null;
    const total = (p.votes || []).reduce((a, b) => a + b, 0) || 1;
    const tm = p.timer && !answered;
    const started = timers[p.id];
    let opts = '';
    if (tm && !started) opts = `<button class="chn-start" onclick="grpStartQuiz('${c.id}','${p.id}')">${I('clock', 16)} क्विझ सुरू करा • ${MR(p.timer)} सेकंद</button>`;
    else opts = `<div class="chn-opts">${p.options.map((o, i) => {
      let cls = ''; if (answered) { if (i === p.correct) cls = 'ok'; else if (i === p.selected) cls = 'bad'; }
      const pct = Math.round((p.votes[i] || 0) * 100 / total);
      return `<button class="chn-opt ${cls}" ${answered ? 'disabled' : ''} onclick="grpAnswer('${c.id}','${p.id}',${i})">${answered ? `<i style="width:${pct}%"></i>` : ''}<span>${esc(o)}</span>${answered ? `<b>${MR(pct)}%</b>` : ''}</button>`;
    }).join('')}</div>${tm && started ? `<div class="chn-timer" id="tmr_${p.id}">⏱ ${MR(Math.max(0, Math.ceil((started - Date.now()) / 1000)))} सेकंद</div>` : ''}`;
    return `<span class="chn-badge">✅ क्विझ • ${esc(p.tag || 'सराव')}${p.anon ? ' • गोपनीय' : ''}</span>
      <div class="chn-q">${esc(p.question)}</div>${opts}
      ${answered ? `<div class="chn-exp">${p.selected === p.correct ? '🎉 बरोबर! +१० गुण' : p.selected === -1 ? '⏱ वेळ संपली — योग्य उत्तर: <b>' + esc(p.options[p.correct]) + '</b>' : '❌ चुकलं — योग्य उत्तर: <b>' + esc(p.options[p.correct]) + '</b>'}${p.explanation ? '<br>' + esc(p.explanation) : ''}</div>` : ''}`;
  }
  function pollBody(c, p) {
    const voted = Array.isArray(p.mine) && p.mine.length;
    const total = p.votes.reduce((a, b) => a + b, 0) || 1;
    const pick = (p._pick || []);
    return `<span class="chn-badge poll">📊 पोल${p.multi ? ' • एकापेक्षा जास्त निवडा' : ''}${p.anon ? ' • गोपनीय मतदान' : ''}</span>
      <div class="chn-q">${esc(p.question)}</div>
      <div class="chn-poll">${p.options.map((o, i) => {
        const pct = Math.round(p.votes[i] * 100 / total);
        if (voted) return `<div class="po done ${p.mine.includes(i) ? 'me' : ''}"><i style="width:${pct}%"></i><span>${p.mine.includes(i) ? '✓ ' : ''}${esc(o)}</span><b>${MR(pct)}%</b></div>`;
        return `<button class="po ${pick.includes(i) ? 'pick' : ''}" onclick="grpPoll('${c.id}','${p.id}',${i})"><span class="rd"></span><span>${esc(o)}</span></button>`;
      }).join('')}</div>
      ${!voted && p.multi ? `<button class="chn-grad sm" onclick="grpPollSubmit('${c.id}','${p.id}')">मत द्या</button>` : ''}
      <div class="chn-mut">${MR(p.votes.reduce((a, b) => a + b, 0))} मतं${voted ? ' • तुम्ही मत दिलं' : ''}</div>`;
  }
  function until(t) { const m = Math.max(1, Math.round((t - Date.now()) / 6e4)); return m < 60 ? MR(m) + ' मिनिटे' : m < 1440 ? MR(Math.round(m / 60)) + ' तास' : MR(Math.round(m / 1440)) + ' दिवस'; }

  function feed() {
    const c = cur(); if (!c) { S.view = 'directory'; return directory(); }
    const quizzes = c.posts.filter((p) => p.type === 'quiz');
    const done = quizzes.filter((p) => p.selected != null);
    const right = done.filter((p) => p.selected === p.correct).length;
    const types = [...new Set(c.posts.map((p) => p.type))];
    const posts = S.tab === 'all' ? c.posts : c.posts.filter((p) => p.type === S.tab);
    const alertP = (c.alert && c.alert.until > Date.now()) ? c.alert : null;
    const right2 = `<button class="chn-ib" onclick="grpGo('info')" aria-label="माहिती">${I('info')}</button>${c.mine ? `<button class="chn-ib" onclick="grpGo('admin')" aria-label="अ‍ॅडमिन">${I('gear')}</button>` : ''}`;
    return `${topbar(esc(c.name) + ' ' + ver(c), `${fmt(c.followers)} सदस्य • ${catOf(c)[1]} ${esc(c.cat)}`, right2, { logo: c })}
      <div class="chn-pad">
      ${alertP ? `<div class="chn-flash">⚡ <div><b>${esc(alertP.text)}</b><small>फक्त ${until(alertP.until)} बाकी</small></div></div>` : ''}
      ${c.pinned ? `<div class="chn-pin" ${c.mine ? `onclick="grpEditPin()"` : ''}>${I('pin', 18)}<div><b>पिन केलेला संदेश:</b> ${esc(c.pinned)}</div></div>` : ''}
      ${quizzes.length ? `<div class="chn-score"><div><b>${MR(right)}/${MR(done.length)}</b> बरोबर</div><div class="bar"><i style="width:${done.length * 100 / quizzes.length}%"></i></div><div>${MR(done.length)}/${MR(quizzes.length)} सोडवले</div></div>` : ''}
      <div class="chn-chips">
        <button class="${S.tab === 'all' ? 'on' : ''}" onclick="grpTab('all')">सगळं</button>
        ${types.length > 1 ? types.map((t) => `<button class="${S.tab === t ? 'on' : ''}" onclick="grpTab('${t}')">${PT[t] ? PT[t][0] + ' ' + PT[t][1].split(' ')[0] : t}</button>`).join('') : ''}
        ${c.notes.length || c.mine ? `<button onclick="grpGo('notes')">📄 नोट्स (${MR(c.notes.length)})</button>` : ''}
        <button onclick="grpGo('community')">💬 चर्चा${c.qa.length ? ' (' + MR(c.qa.length) + ')' : ''}</button>
        ${quizzes.length ? `<button onclick="grpGo('board')">🏆 लीडरबोर्ड</button>` : ''}
      </div>
      ${posts.length ? posts.map((p) => postCard(c, p)).join('') : `<div class="chn-empty">${c.mine ? 'अजून काही पोस्ट नाही. खाली "+" दाबून पहिली पोस्ट करा.' : 'अजून काही पोस्ट नाही.'}</div>`}
      </div>
      ${c.mine ? `<button class="chn-fab" onclick="grpNewPost()" aria-label="नवीन पोस्ट">${I('plus', 26)}</button>`
        : !c.following ? `<div class="chn-bottom"><button class="chn-grad big" onclick="grpFollow(null,'${c.id}')">${c.requested ? 'विनंती पाठवली ✓' : '+ जॉईन करा'}</button></div>` : ''}`;
  }

  // ---------- ४. ग्रुप माहिती ----------
  function infoView() {
    const c = cur(); if (!c) return '';
    const lnk = `titvi.app/${c.handle}`;
    const photos = c.posts.filter((p) => p.mediaId);
    const quizzes = c.posts.filter((p) => p.type === 'quiz' || p.type === 'poll');
    const links = []; c.posts.forEach((p) => ((p.text || p.desc || '').match(/https?:\/\/[^\s]+/g) || []).forEach((u) => links.push(u)));
    let media = '';
    if (S.atab === 'media') media = photos.length ? `<div class="chn-grid3">${photos.map((p) => `<img data-media="${esc(p.mediaId)}" onclick="openMediaFull('${esc(p.mediaId)}')" alt="">`).join('')}</div>` : '<div class="chn-empty sm">अजून फोटो नाहीत</div>';
    else if (S.atab === 'files') media = c.notes.length ? c.notes.map((n) => `<div class="chn-frow" onclick="grpOpenNote('${n.id}')"><span class="fi">${n.mediaId ? 'PDF' : '📄'}</span><div><b>${esc(n.title)}</b><small>${sizeT(n.size || (n.body || '').length * 3)} • ${when(n.time || c.founded)}</small></div></div>`).join('') : '<div class="chn-empty sm">अजून फाईल्स नाहीत</div>';
    else if (S.atab === 'quiz') media = quizzes.length ? quizzes.map((p) => `<div class="chn-frow" onclick="grpGo('feed');grpTab('${p.type}')"><span class="fi">${p.type === 'quiz' ? '✅' : '📊'}</span><div><b>${esc(p.question)}</b><small>${MR(p.votes.reduce((a, b) => a + b, 0))} उत्तरे</small></div></div>`).join('') : '<div class="chn-empty sm">अजून क्विझ नाहीत</div>';
    else media = links.length ? links.map((u) => `<a class="chn-frow" href="${esc(u)}" target="_blank" rel="noopener"><span class="fi">🔗</span><div><b>${esc(u)}</b></div></a>`).join('') : '<div class="chn-empty sm">अजून लिंक्स नाहीत</div>';
    const mt = [['media', 'मीडिया', photos.length], ['files', 'फाईल्स (PDF)', c.notes.length], ['quiz', 'क्विझ', quizzes.length], ['links', 'लिंक्स', links.length]];
    const curT = mt.find((x) => x[0] === S.atab) || mt[1];
    return `${topbar('ग्रुप माहिती', '', `<button class="chn-ib" onclick="grpInfoMenu()">${I('more')}</button>`)}
      <div class="chn-pad">
        <div class="chn-hero2">${avatar(c, 96)}<h2>${esc(c.name)} ${ver(c)}</h2><small>${fmt(c.followers)} सदस्य • ${catOf(c)[1]} ${esc(c.cat)}${c.privacy === 'private' ? ' • 🔒 खाजगी' : ''}</small>
          <div class="chn-pills3">
            <button class="p1" onclick="grpMute()">${I(c.muted ? 'bell' : 'belloff', 16)} ${c.muted ? 'अनम्यूट' : 'म्यूट'}</button>
            <button class="p2" onclick="grpShareCh()">${I('share', 16)} शेअर</button>
            <button class="p3" onclick="grpCopyLink()">${I('copy', 16)} लिंक कॉपी</button>
          </div></div>
        <div class="chn-card"><div class="chn-sh"><b>ग्रुपविषयी</b>${c.mine ? `<button class="chn-ib sm" onclick="grpGo('advanced')">${I('edit', 16)}</button>` : I('info', 18)}</div>
          <div class="chn-text">${linkify(c.desc || '')}</div>
          <div class="chn-linkrow">टिटवी लिंक: <a onclick="grpCopyLink()">${esc(lnk)}</a> ${I('copy', 14)}</div>
          ${c.contact ? `<div class="chn-linkrow">संपर्क: <a href="tel:${esc(c.contact)}">${esc(c.contact)}</a></div>` : ''}
          <div class="chn-mut">स्थापना: ${new Date(c.founded).toLocaleDateString('mr-IN', { day: 'numeric', month: 'long', year: 'numeric' })} • अ‍ॅडमिन: ${c.mine ? 'तुम्ही' : esc(c.name) + ' टीम'}</div></div>
        <div class="chn-card"><div class="chn-sh"><b>साहित्य आणि मीडिया</b><small>${curT[1]} • ${MR(curT[2])}</small></div>
          <div class="chn-mtabs">${mt.map(([k, l]) => `<button class="${S.atab === k ? 'on' : ''}" onclick="grpATab('${k}')">${l}</button>`).join('')}</div>${media}</div>
        <div class="chn-card"><div class="chn-sh"><b>सेटिंग्ज</b></div>
          ${row('bell', 'नोटिफिकेशन्स', '', `<span class="chn-r">${c.muted ? 'बंद' : 'चालू'}</span>${sw(!c.muted, 'grpMute()')}`)}
          ${row('chat', 'प्रतिक्रिया (Reactions)', c.mine ? 'बदलण्यासाठी दाबा' : '', `<span class="chn-r">${(c.safe.reactions || []).join(' ') || 'बंद'}</span>${c.mine ? I('chev', 18) : ''}`, c.mine ? 'grpReactPick()' : '')}
          ${row('users', 'सदस्य यादी (Members)', '', `<span class="chn-r">${c.mine || c.safe.membersVisible === 'all' ? 'पाहा' : 'केवळ अ‍ॅडमिन पाहू शकतात'}</span>${I('chev', 18)}`, c.mine || c.safe.membersVisible === 'all' ? "grpGo('community');grpCTab('members')" : "grpToast('सदस्य यादी फक्त अ‍ॅडमिन पाहू शकतात')")}
        </div>
        <div class="chn-card">
          ${row('flag', 'तक्रार करा', '', I('chev', 18), 'grpReport()')}
          ${c.mine ? row('trash', 'ग्रुप काढून टाका', '', '', 'grpDeleteCh()', 'danger') : row('logout', c.following ? 'ग्रुप सोडा' : 'ग्रुप जॉईन करा', '', '', `grpFollow(null,'${c.id}')`, c.following ? 'danger' : '')}
        </div>
      </div>`;
  }

  // ---------- ५. अ‍ॅडमिन पॅनल ----------
  const dayKey = (t) => { const d = new Date(t || Date.now()); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  function bump(c, f) { c.stats = c.stats || {}; const k = dayKey(); c.stats[k] = c.stats[k] || {}; c.stats[k][f] = (c.stats[k][f] || 0) + 1; }
  function adminView() {
    const c = cur(); if (!c) return '';
    const views = c.posts.reduce((a, p) => a + (p.views || 0), 0);
    const answers = c.posts.filter((p) => p.type === 'quiz' || p.type === 'poll').reduce((a, p) => a + p.votes.reduce((x, y) => x + y, 0), 0);
    const days = ['रवि', 'सोम', 'मं', 'बुध', 'गुरू', 'शुक्र', 'शनि'];
    const week = []; let wk = 0, prev = 0;
    for (let i = 13; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const s = (c.stats || {})[dayKey(d)] || {}; const v = Object.values(s).reduce((a, b) => a + b, 0); if (i < 7) { week.push({ day: days[d.getDay()], val: v }); wk += v; } else prev += v; }
    const max = Math.max(1, ...week.map((w) => w.val));
    const cols = ['#93c5fd', '#d8b4fe', '#99f6e4', '#a5b4fc', '#93c5fd', '#d8b4fe', '#99f6e4'];
    const grow = prev ? Math.round((wk - prev) * 100 / prev) : (wk ? 100 : 0);
    const st = (cls, ic, l, v, g) => `<div class="chn-st ${cls}"><span class="si">${I(ic, 20)}</span><small>${l}</small><b>${v}</b><em>${g}</em></div>`;
    return `${topbar(esc(c.name) + ' ' + ver(c), 'ग्रुप अ‍ॅडमिन पॅनल', `<button class="chn-ib" onclick="grpGo('info')">${I('info')}</button><button class="chn-ib" onclick="grpGo('advanced')">${I('gear')}</button>`, { logo: c })}
      <div class="chn-pad">
        <div class="chn-h3">ग्रुप आकडेवारी (Analytics)</div>
        <div class="chn-grid2">
          ${st('s1', 'users', 'एकूण सदस्य', fmt(c.followers), `<span class="g">+${MR(Object.values(c.stats || {}).reduce((a, s) => a + (s.f || 0), 0))} नवीन</span>`)}
          ${st('s2', 'eye', 'पोस्ट व्ह्यूज', fmt(views), MR(c.posts.length) + ' पोस्ट')}
          ${st('s3', 'quiz', 'क्विझ / पोल उत्तरे', fmt(answers), 'सक्रिय सहभाग')}
          ${st('s4', 'fwd', 'शेअर्स', fmt(c.shares || 0), 'फॉरवर्ड केलेले')}
        </div>
        <div class="chn-card"><b>साप्ताहिक वाढ (Weekly Growth)</b><div class="chn-mut">व्ह्यूज, उत्तरे, शेअर्स आणि नवीन सदस्य</div>
          <div class="chn-bars">${week.map((w, i) => `<div class="col"><div class="num">${MR(w.val)}</div><div class="bar" style="height:${Math.round(w.val / max * 80) + 8}px;background:${cols[i]}"></div><div class="day">${w.day}</div></div>`).join('')}</div>
          <div class="chn-okline">${I('check', 15)} ${grow >= 0 ? 'मागच्या आठवड्यापेक्षा ' + MR(grow) + '% जास्त सक्रियता' : 'या आठवड्यात सक्रियता ' + MR(-grow) + '% कमी'}</div></div>
        <div class="chn-card"><b>द्रुत कृती (Quick Actions)</b>
          <div class="chn-qa">
            <button onclick="grpNewPost()"><span class="q1">${I('plus')}</span>नवीन पोस्ट</button>
            <button onclick="grpQuizNew()"><span class="q2">${I('quiz')}</span>क्विझ टाका</button>
            <button onclick="grpGo('community');grpCTab('members')"><span class="q3">${I('users')}</span>सदस्य व्यवस्थापन</button>
            <button onclick="grpEditPin()"><span class="q4">${I('pin')}</span>पिन संदेश</button>
            <button onclick="grpGo('advanced')"><span class="q5">${I('gear')}</span>ग्रुप सेटिंग्ज</button>
          </div></div>
        <div class="chn-card">${row('fwd', 'थेट ग्रुपवर जा', '', I('chev', 18), "grpGo('feed')")}</div>
      </div>`;
  }

  // ---------- ६. प्रगत सेटिंग्ज ----------
  function advancedView() {
    const c = cur(); if (!c) return '';
    const s = c.safe;
    const ex = { '24h': '२४ तास', '7d': '७ दिवस', never: 'कधीही नाही' };
    const fs = s.font <= 14 ? 'लहान' : s.font >= 19 ? 'मोठा' : 'मध्यम';
    return `${topbar('प्रगत सेटिंग्ज आणि साधने', esc(c.name) + ' • ग्रुप', `<button class="chn-ib" onclick="grpGo('info')">${I('info')}</button>`)}
      <div class="chn-pad">
        <div class="chn-card"><div class="chn-sh2">${I('edit', 18)} <b>ग्रुपची माहिती</b></div>
          <input class="chn-in" id="aN" value="${esc(c.name)}" maxlength="50" placeholder="नाव">
          <textarea class="chn-in" id="aD" rows="2" maxlength="300" placeholder="माहिती">${esc(c.desc)}</textarea>
          <div class="chn-row2"><select class="chn-in" id="aC" style="flex:1;margin:0">${CATS.map((x) => `<option ${c.cat === x[0] ? 'selected' : ''}>${x[0]}</option>`).join('')}</select>
            <input class="chn-in" id="aT" type="tel" style="flex:1;margin:0" value="${esc(c.contact || '')}" placeholder="संपर्क नंबर"></div>
          <div class="chn-row2"><label class="chn-btn ghost">${I('camera', 16)} लोगो बदला<input type="file" accept="image/*" hidden onchange="grpLogoPick(this,1)"></label>
            <button class="chn-btn ghost" onclick="grpTogglePrivacy()">${c.privacy === 'private' ? '🔒 खाजगी' : '🌐 सार्वजनिक'} — बदला</button></div></div>
        <div class="chn-card"><div class="chn-sh2">${I('gear', 18)} <b>अ‍ॅडमिन टूल्स</b></div>
          ${row('cal', 'शेड्यूल्ड पोस्ट', 'वेळ ठरवून पोस्ट पब्लिश करा', `<span class="chn-bdg v">${MR(c.sched.length)} तयार</span>${I('chev', 18)}`, "grpGo('sched')")}
          ${row('edit', 'ड्राफ्ट्स', 'अपूर्ण पोस्ट आणि क्विझ', `<span class="chn-bdg o">${MR(c.drafts.length)}</span>${I('chev', 18)}`, "grpGo('drafts')")}
          ${row('users', 'को-अ‍ॅडमिन आणि रोल्स', 'परवानग्या व्यवस्थापित करा', I('chev', 18), "grpGo('community');grpCTab('members')")}
          ${row('mega', 'फ्लॅश अलर्ट तयार करा', 'मर्यादित वेळेची महत्त्वाची घोषणा', (c.alert && c.alert.until > Date.now() ? '<span class="chn-bdg r">चालू</span>' : '') + I('chev', 18), 'grpAlertNew()')}
          ${row('globe', 'कॉलॅब (दुसऱ्या ग्रुपसोबत)', 'एकच घोषणा दोन ग्रुप्समध्ये', I('chev', 18), "grpGo('community');grpCTab('collab')")}
        </div>
        <div class="chn-card"><div class="chn-sh2">${I('shield', 18)} <b>सुरक्षितता आणि गोपनीयता</b></div>
          ${row('lock', 'स्क्रीनशॉट व फॉरवर्ड लॉक', 'कंटेंटचे संरक्षण करा', sw(s.lock, "grpSafe('lock')"))}
          ${row('link', 'लिंक एक्सपायरी', 'खाजगी ग्रुप लिंक मर्यादा', `<span class="chn-bdg b">${ex[s.expiry]}</span>${I('chev', 18)}`, 'grpExpiry()')}
          ${row('ucheck', 'नवीन सदस्य मंजुरी (Approval)', 'अ‍ॅडमिनच्या परवानगीने प्रवेश', sw(s.approval, "grpSafe('approval')"))}
          ${row('users', 'सदस्य यादी सर्वांना दिसावी', '', sw(s.membersVisible === 'all', "grpSafe('membersVisible')"))}
        </div>
        <div class="chn-card"><div class="chn-sh2">${I('phone', 18)} <b>मोबाइल व वाचन मोड</b></div>
          ${row('wifi', 'डेटा सेव्हर मोड', 'टॅप केल्यावरच मीडिया लोड करा', sw(s.saver, "grpSafe('saver')"))}
          ${row('book', 'लाईट रीडर मोड', 'कमी अ‍ॅनिमेशनसह जलद वाचन', sw(s.lite, "grpSafe('lite')"))}
          <div class="chn-lrow2"><span class="li">${I('aa')}</span><div class="lt"><b>फॉन्ट साईज (अक्षरांचा आकार)</b><small>लहान • मध्यम • मोठा</small></div><span class="chn-r" id="fsLbl">${fs} (${MR(s.font)}px)</span></div>
          <div class="chn-slider"><span>A-</span><input type="range" min="13" max="21" value="${s.font}" oninput="grpFont(this.value)"><span>A+</span></div>
        </div>
      </div>
      <div class="chn-bottom"><button class="chn-grad big" onclick="grpSaveAdv()">बदल सेव्ह करा</button></div>`;
  }

  function schedView(kind) {
    const c = cur(); if (!c) return '';
    const list = kind === 'drafts' ? c.drafts : c.sched;
    const nowIso = new Date(Date.now() + 36e5 - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 16);
    return `${topbar(kind === 'drafts' ? 'ड्राफ्ट्स' : 'शेड्यूल्ड पोस्ट', esc(c.name))}
      <div class="chn-pad">
        <div class="chn-card"><b>${kind === 'drafts' ? 'नवीन ड्राफ्ट' : 'नवीन शेड्यूल्ड पोस्ट'}</b>
          <textarea id="sT" class="chn-in" rows="3" placeholder="उदा. सकाळी ७ ची चालू घडामोडी पोस्ट"></textarea>
          ${kind === 'drafts' ? '' : `<input id="sW" type="datetime-local" class="chn-in" value="${nowIso}">`}
          <div class="chn-row2"><button class="chn-grad" onclick="grpSched(${kind === 'drafts'})">${kind === 'drafts' ? 'ड्राफ्ट सेव्ह' : 'शेड्यूल करा'}</button><button class="chn-btn ghost" onclick="grpQuizNew()">✅ क्विझ / पोल</button></div></div>
        ${list.length ? list.map((i) => `<div class="chn-card"><span class="chn-bdg ${kind === 'drafts' ? 'o' : 'v'}">${kind === 'drafts' ? 'ड्राफ्ट' : 'शेड्यूल्ड'}${i.post ? ' • ' + (PT[i.post.type] || ['', ''])[1] : ''}</span>
            <div class="chn-text" style="margin:8px 0">${esc(i.post ? (i.post.question || i.post.title || i.post.text) : i.text)}</div>
            ${i.at ? `<div class="chn-mut">🕒 ${new Date(i.at).toLocaleString('mr-IN', { dateStyle: 'medium', timeStyle: 'short' })}</div>` : ''}
            <div class="chn-row2"><button class="chn-btn ghost" onclick="grpSchedNow('${kind}','${i.id}')">${I('send', 15)} आत्ता पोस्ट करा</button><button class="chn-btn ghost" onclick="grpSchedDel('${kind}','${i.id}')">${I('trash', 15)} काढा</button></div></div>`).join('')
          : `<div class="chn-empty">अजून काही नाही.</div>`}
      </div>`;
  }

  // ---------- ७. क्विझ / पोल तयार करा ----------
  function quizView() {
    const z = S.quiz || (S.quiz = { mode: 'quiz', q: '', tag: '', opts: ['', '', '', ''], correct: 0, anon: true, exp: '', showExp: false, timer: 0, multi: false });
    const qz = z.mode === 'quiz';
    return `${topbar('क्विझ / पोल तयार करा', esc((cur() || {}).name || ''), `<button class="chn-grad" onclick="grpQuizPost()">${I('send', 16)} पोस्ट करा</button>`)}
      <div class="chn-pad">
        <div class="chn-seg2"><button class="${qz ? 'on g' : ''}" onclick="grpQz('mode','quiz',1)">${I('check', 16)} क्विझ</button><button class="${!qz ? 'on g' : ''}" onclick="grpQz('mode','poll',1)">${I('chart', 16)} पोल</button></div>
        <div class="chn-card"><div class="chn-sh"><b>प्रश्न लिहा (Question)</b><small id="qzCnt">${MR(z.q.length)}/१५०</small></div>
          <textarea class="chn-in" rows="2" maxlength="150" placeholder="${qz ? 'उदा. महाराष्ट्राची राजधानी कोणती?' : 'उदा. पुढची मीटिंग कधी घ्यावी?'}" oninput="grpQz('q',this.value);document.getElementById('qzCnt').textContent=MRc(this.value.length)+'/१५०'">${esc(z.q)}</textarea>
          <input class="chn-in tag" placeholder="विषय टॅग (उदा. मराठी व्याकरण)" value="${esc(z.tag)}" oninput="grpQz('tag',this.value)"></div>
        <div class="chn-card"><div class="chn-sh"><b>पर्याय जोडा (Options)</b><small>${qz ? 'बरोबर उत्तरावर टिक करा' : 'लोक यातून निवडतील'}</small></div>
          ${z.opts.map((o, i) => `<div class="chn-optin ${qz && z.correct === i ? 'ok' : ''}">
            ${qz ? `<button type="button" class="rd" onclick="grpQz('correct',${i},1)">${z.correct === i ? I('check', 14) : ''}</button>` : `<span class="num">${MR(i + 1)}</span>`}
            <input value="${esc(o)}" placeholder="पर्याय ${MR(i + 1)}" maxlength="80" oninput="grpQzOpt(${i},this.value)">
            ${qz && z.correct === i ? '<span class="chn-bdg g">बरोबर उत्तर</span>' : ''}
            ${z.opts.length > 2 ? `<button type="button" class="x" onclick="grpQzDel(${i})">${I('x', 16)}</button>` : ''}</div>`).join('')}
          ${z.opts.length < 6 ? `<button type="button" class="chn-addopt" onclick="grpQzAdd()">${I('plus', 16)} आणखी पर्याय जोडा</button>` : ''}</div>
        <div class="chn-card"><b>${qz ? 'क्विझ' : 'पोल'} सेटिंग्ज</b>
          ${row('lock', 'गोपनीय मतदान (Anonymous Vote)', 'कोणी काय निवडलं ते दिसणार नाही', sw(z.anon, "grpQz('anon',!S_gquiz().anon,1)"))}
          ${qz ? `<div class="chn-lrow2" onclick="grpQz('showExp',true,1)"><span class="li">${I('book')}</span><div class="lt"><b>स्पष्टीकरण जोडा (Add Explanation)</b><small>योग्य उत्तराचे स्पष्टीकरण किंवा संदर्भ द्या...</small></div>${z.showExp ? '' : I('plus', 20)}</div>
            ${z.showExp || z.exp ? `<textarea class="chn-in" rows="2" placeholder="उदा. 'सारखे' हा साम्यवाचक शब्द असल्याने…" oninput="grpQz('exp',this.value)">${esc(z.exp)}</textarea>` : ''}
            <div class="chn-lrow2"><span class="li">${I('clock')}</span><div class="lt"><b>टायमर सेट करा (Timer)</b><small>उत्तर देण्यासाठी वेळ</small></div></div>
            <div class="chn-chips">${[[0, 'टायमर नाही'], [15, '१५ सेकंद'], [30, '३० सेकंद'], [60, '१ मिनिट']].map(([v, l]) => `<button class="${z.timer === v ? 'on' : ''}" onclick="grpQz('timer',${v},1)">${l}</button>`).join('')}</div>`
          : row('quiz', 'मल्टिपल उत्तर पर्याय', 'एकापेक्षा जास्त पर्याय निवडता येतील', sw(z.multi, "grpQz('multi',!S_gquiz().multi,1)"))}
        </div>
      </div>
      <div class="chn-bottom"><button class="chn-btn ghost big" onclick="grpQuizDraft()">${qz ? 'क्विझ' : 'पोल'} ड्राफ्टमध्ये सेव्ह करा</button></div>`;
  }
  window.S_gquiz = () => S.quiz;

  // ---------- ८. नोट्स ----------
  function notesList() {
    const c = cur(); if (!c) return '';
    return `${topbar('नोट्स व फाईल्स', esc(c.name))}
      <div class="chn-pad">
        ${c.notes.length ? c.notes.map((n) => `<div class="chn-card chn-frow" onclick="grpOpenNote('${n.id}')"><span class="fi">${n.mediaId ? 'PDF' : '📄'}</span><div><b>${esc(n.title)}</b><small>${sizeT(n.size || (n.body || '').length * 3)} • ${n.mediaId ? 'PDF फाइल' : 'वाचा व ऐका'}</small></div>${I('chev', 18)}</div>`).join('') : '<div class="chn-empty">अजून नोट्स नाहीत.</div>'}
        ${c.mine ? `<div class="chn-row2"><button class="chn-grad" style="flex:1" onclick="grpNoteNew()">${I('edit', 16)} नोट्स लिहा</button><label class="chn-btn ghost" style="flex:1">${I('file', 16)} PDF जोडा<input type="file" accept="application/pdf,.pdf" hidden onchange="grpPdfPick(this)"></label></div>` : ''}
      </div>`;
  }
  function pagesOf(n) {
    const lines = ((n && n.body) || '').split(/\n+/).filter((l) => l.trim());
    const pages = []; let curP = [], len = 0;
    lines.forEach((l) => { if (len > 700 && /^\s*[०-९0-9]+[.)]/.test(l)) { pages.push(curP); curP = []; len = 0; } curP.push(l); len += l.length; });
    if (curP.length) pages.push(curP);
    return pages.length ? pages : [[]];
  }
  function noteHtml(lines) {
    let out = '', inList = false;
    lines.forEach((l) => {
      const t = l.trim(); const bullet = /^[-•*]\s*/.test(t); const head = /^[०-९0-9]+[.)]/.test(t);
      const s2 = t.replace(/^[-•*]\s*/, ''); const parts = s2.split(':'); const h = parts[0]; const r = parts.slice(1).join(':');
      if (bullet && !inList) { out += '<ul>'; inList = true; }
      if (!bullet && inList) { out += '</ul>'; inList = false; }
      if (head) out += `<h4>${esc(parts.length > 1 ? h : s2)}</h4>${parts.length > 1 ? `<p>${esc(r)}</p>` : ''}`;
      else if (bullet) out += `<li>${parts.length > 1 ? `<b>${esc(h)}</b><br>${esc(r.trim())}` : esc(s2)}</li>`;
      else out += `<p>${esc(s2)}</p>`;
    });
    return out + (inList ? '</ul>' : '');
  }
  const clock = (s) => MR(String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(Math.round(s % 60)).padStart(2, '0'));
  function noteView() {
    const c = cur(); const n = c && c.notes.find((x) => x.id === S.note); if (!n) return notesList();
    const pages = pagesOf(n); S.page = Math.min(S.page, pages.length - 1);
    const bm = bookmarks.some((b) => b.ch === c.id && b.note === n.id);
    const fs = S.font || c.safe.font || 16;
    const est = Math.max(1, Math.round(pages[S.page].join(' ').length / (14 * S.speed)));
    return `${topbar(esc(n.title), `${esc(c.name)} • ${sizeT(n.size || (n.body || '').length * 3)} • पृष्ठ ${MR(S.page + 1)}/${MR(pages.length)}`, `<button class="chn-ib" onclick="grpFontStep()">${I('aa')}</button><button class="chn-ib ${bm ? 'on' : ''}" onclick="grpBmNote()">${I('bookmark')}</button><button class="chn-ib" onclick="grpNoteMenu()">${I('more')}</button>`)}
      <div class="chn-pad has-audio">
        <div class="chn-ai"><span class="sp">✦</span><div><b>AI सारांश (AI Summary)</b><small>या नोट्समधील महत्त्वाचे मुद्दे एका क्लिकवर</small></div><button class="chn-grad" onclick="grpSummary()">थोडक्यात वाचा ✨</button></div>
        <div id="grpSum"></div>
        <div class="chn-paper ${c.safe.lock && !c.mine ? 'nosel' : ''}" style="font-size:${fs}px">
          <div class="pp-head">${esc(c.name)} — ${esc(catOf(c)[0])}</div>
          <div class="pp-wm">${avatar(c, 150)}</div>
          ${S.page === 0 ? `<h3><mark>${esc(n.title)}</mark></h3>` : ''}${noteHtml(pages[S.page])}
          ${pages.length > 1 ? `<div class="pp-nav"><button ${S.page === 0 ? 'disabled' : ''} onclick="grpPage(-1)">← मागील</button><span>पृष्ठ ${MR(S.page + 1)} / ${MR(pages.length)}</span><button ${S.page >= pages.length - 1 ? 'disabled' : ''} onclick="grpPage(1)">पुढील →</button></div>` : ''}
        </div>
      </div>
      <div class="chn-audio2">
        <button class="pl" onclick="grpSpeak()">${I(speaking ? 'pause' : 'play', 20)}</button>
        <div class="mid"><b>ऑडिओ स्पष्टीकरण (Audio Lecture)</b><div class="pr"><span id="auT">${clock(spokenFrac * est)} / ${clock(est)}</span><div class="trk"><i id="auBar" style="width:${spokenFrac * 100}%"></i></div></div></div>
        <button class="chn-chip2" onclick="grpSpeed()">${S.speed}x</button>
        <button class="chn-ib sm" onclick="grpMuteAudio()">${I(S.mute ? 'mute' : 'vol', 20)}</button>
        <button class="chn-chip2 lt" onclick="grpPage(1, true)">पृष्ठ ${MR(S.page + 1)} / ${MR(pages.length)}</button>
      </div>`;
  }

  // ---------- ९. माझा अभ्यास संग्रह ----------
  function studyView() {
    const fixed = mistakes.filter((m) => m.state === 'ok').length;
    const tabs = [['miss', I('check', 16) + ' चुकलेले प्रश्न (' + MR(mistakes.filter((m) => m.state !== 'ok').length) + ')'], ['notes', I('file', 16) + ' सेव्ह नोट्स'], ['bm', I('bookmark', 16) + ' बुकमार्क पोस्ट']];
    let body = '';
    if (S.stab === 'miss') {
      body = mistakes.length ? `<div class="chn-tip">💡 <div><b>चुकलेल्या प्रश्नांचा सराव करा आणि गुण सुधारा!</b><small>${MR(mistakes.length)} पैकी ${MR(fixed)} सुधारले • रिव्हिजन सुरू ठेवा</small></div></div>` + mistakes.map((m, k) => {
        const stt = m.state === 'ok' ? ['g', '✓ सुधारले'] : m.state === 'again' ? ['o', '⚠ सराव बाकी'] : ['r', '⚠ रिव्हिजन आवश्यक'];
        const retry = S.retry === k;
        return `<div class="chn-card chn-miss">
          <div class="mh"><span class="chn-bdg ${stt[0]}">${stt[1]}</span><small>${when(m.time || Date.now())}</small></div>
          <div class="chn-q">${esc(m.question)}</div><div class="chn-mut">${esc(m.tag || 'सराव')} • ${esc(m.chName || '')}</div>
          ${retry ? `<div class="chn-opts">${m.options.map((o, i) => `<button class="chn-opt" onclick="grpRetry(${k},${i})"><span>${esc(o)}</span></button>`).join('')}</div>`
            : `<div class="chn-ans bad">${I('x', 15)} तुमचे उत्तर: <s>${esc(m.picked != null && m.picked >= 0 ? m.options[m.picked] : 'वेळ संपली')}</s> (चुकले)</div>
               <div class="chn-ans ok">${I('check', 15)} योग्य उत्तर: ${esc(m.options[m.correct])}</div>`}
          ${S.exp === k && m.explanation ? `<div class="chn-exp">${esc(m.explanation)}</div>` : ''}
          <div class="chn-row2 sb">${m.explanation ? `<button class="chn-btn ghost" onclick="grpExp(${k})">${I('book', 15)} ${S.exp === k ? 'स्पष्टीकरण लपवा' : 'स्पष्टीकरण (Explanation)'}</button>` : '<span></span>'}
            ${m.state === 'ok' ? `<button class="chn-btn ghost" onclick="grpMissDel(${k})">${I('trash', 15)} काढा</button>` : `<button class="chn-grad sm" onclick="grpRetryOpen(${k})">${I('refresh', 15)} पुन्हा सोडवा</button>`}</div>
        </div>`;
      }).join('') + `<div class="chn-foot3">${MR(mistakes.length)} पैकी सर्व प्रश्नांची रिव्हिजन केल्यास गुण वाढतील</div>`
        : '<div class="chn-empty">🎉 एकही चुकलेला प्रश्न नाही!<br><small>ग्रुप्समधल्या क्विझ सोडवा — चुकलेले प्रश्न इथे आपोआप जमा होतील.</small></div>';
    } else if (S.stab === 'notes') {
      const ns = bookmarks.filter((b) => b.note).map((b) => { const c = find(b.ch); const n = c && c.notes.find((x) => x.id === b.note); return n ? [c, n] : null; }).filter(Boolean);
      body = ns.length ? ns.map(([c, n]) => `<div class="chn-card chn-frow" onclick="grpOpenNoteOf('${c.id}','${n.id}')"><span class="fi">${n.mediaId ? 'PDF' : '📄'}</span><div><b>${esc(n.title)}</b><small>${esc(c.name)}</small></div>${I('chev', 18)}</div>`).join('') : '<div class="chn-empty">नोट्स वाचताना 🔖 दाबून सेव्ह करा.</div>';
    } else {
      const ps = bookmarks.filter((b) => b.pid).map((b) => { const c = find(b.ch); const p = c && c.posts.find((x) => x.id === b.pid); return p ? [c, p] : null; }).filter(Boolean);
      body = ps.length ? ps.map(([c, p]) => `<div class="chn-mut chn-from" onclick="grpOpen('${c.id}')">${avatar(c, 22)} ${esc(c.name)}</div>${postCard(c, p)}`).join('') : '<div class="chn-empty">पोस्टखाली "सेव्ह" दाबा — ती इथे दिसेल.</div>';
    }
    return `${topbar('माझा अभ्यास संग्रह', 'टिटवी ग्रुप्स', '')}
      <div class="chn-pad"><div class="chn-chips big">${tabs.map(([k, l]) => `<button class="${S.stab === k ? 'on' : ''}" onclick="grpSTab('${k}')">${l}</button>`).join('')}</div>${body}</div>`;
  }

  // ---------- १०. लीडरबोर्ड ----------
  function myPoints() { return getJ('titvi_grp_points', { pts: 0, days: [] }); }
  function addPoints(n) { const p = myPoints(); p.pts += n; const k = dayKey(); if (!p.days.includes(k)) p.days.push(k); p.days = p.days.slice(-90); try { localStorage.setItem('titvi_grp_points', JSON.stringify(p)); } catch (e) {} }
  function streak() { const p = myPoints(); let s = 0; const d = new Date(); if (!p.days.includes(dayKey(d))) d.setDate(d.getDate() - 1); while (p.days.includes(dayKey(d))) { s++; d.setDate(d.getDate() - 1); } return s; }
  function boardView() {
    const c = cur(); if (!c) return '';
    const st = streak(); const me = myPoints(); const myPts = c.myPts || 0; const today = me.days.includes(dayKey());
    const others = [['रोहित पाटील', 1450], ['स्नेहा देशमुख', 1320], ['अमित काळे', 1240], ['प्रिया पाटील', 1110], ['सतीश साळुंखे', 1050], ['स्वाती कुलकर्णी', 980], ['सागर शिंदे', 760], ['पूजा जाधव', 540]];
    const all = others.map(([n, p]) => ({ n, p })).concat([{ n: 'तुम्ही', p: myPts, me: true }]).sort((a, b) => b.p - a.p);
    const rank = all.findIndex((x) => x.me) + 1; const need = rank > 1 ? all[rank - 2].p - myPts + 1 : 0;
    const dots = []; for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); dots.push(me.days.includes(dayKey(d))); }
    const badges = [];
    if (myPts >= 30) badges.push(['v', '🎖️ ' + (c.cat === 'शिक्षण' ? 'व्याकरण' : c.cat) + ' योद्धा']);
    if (me.pts >= 50) badges.push(['t', '⭐ क्विझ मास्टर']);
    if (st >= 3) badges.push(['y', '🏅 नियमित विद्यार्थी']);
    const [a, b, d3] = all;
    const pod = (x, n, cls) => `<div class="pd ${cls}"><div class="crown">${n === 1 ? '👑' : n === 2 ? '🥈' : '🥉'}</div><div class="pav ${x.me ? 'me' : ''}">${esc(x.n.charAt(0))}<i>${MR(n)}</i></div><b>${esc(x.n)}</b><small>${MR(x.p.toLocaleString('en-IN'))} गुण</small><div class="ped">${MR(n)}${n === 1 ? '<span>⭐</span>' : ''}</div></div>`;
    return `${topbar('लीडरबोर्ड आणि प्रगती', esc(c.name) + ' ' + ver(c), `<button class="chn-ib" onclick="grpShareBoard(${rank},${myPts})">${I('share')}</button><button class="chn-ib" onclick="grpToast('बरोबर उत्तर = १० गुण, प्रयत्न = २ गुण')">${I('trophy')}</button>`)}
      <div class="chn-pad has-sticky">
        <div class="chn-streak"><div class="top"><span class="fire">🔥</span><div><b>${MR(st)} दिवस</b><small>सलग स्ट्रीक (Daily Streak)</small></div>
          <div class="dots"><small>${today ? 'तुमची आजची क्विझ पूर्ण! 🔥' : 'आज एक क्विझ सोडवा'}</small><div>${dots.map((x, i) => `<i class="${x ? 'on' : ''} ${i === 6 ? 'last' : ''}">${x && i === 6 ? '✓' : ''}</i>`).join('')}</div></div></div>
          <div class="bd"><small>मिळवलेले बॅज (Badges)</small><div>${badges.length ? badges.map(([k, t]) => `<span class="bg ${k}">${t}</span>`).join('') : '<span class="bg">पहिली क्विझ सोडवून बॅज मिळवा</span>'}</div></div></div>
        <div class="chn-podium2">${pod(b, 2, 's')}${pod(a, 1, 'g')}${pod(d3, 3, 'b')}</div>
        <div class="chn-card chn-list">${all.slice(3).map((x, i) => `<div class="lr ${x.me ? 'me' : ''}"><span class="rk">${MR(i + 4)}</span><span class="pav sm">${esc(x.n.charAt(0))}</span><b>${esc(x.n)}</b><span>${MR(x.p.toLocaleString('en-IN'))} गुण ${i === 0 ? '🏅' : ''}</span></div>`).join('')}</div>
        <div class="chn-mut center">बाकी खेळाडू नमुना आहेत; सर्व्हर जोडल्यावर खरे सदस्य दिसतील.</div>
      </div>
      <div class="chn-myrank2"><small>तुमचा रँक: #${MR(rank)}</small><div><span class="pav me">तु</span><div class="nm"><b>तुम्ही</b><small>${esc(c.name)}</small></div><div class="pt"><b>${MR(myPts)} गुण</b><small>${rank > 1 ? 'पुढील रँकसाठी +' + MR(need) + ' गुण हवेत' : 'तुम्ही पहिले आहात! 👑'}</small></div></div></div>`;
  }

  // ---------- ११. चर्चा / सदस्य / कॉलॅब ----------
  const SAMPLE_MEMBERS = [{ id: 'm1', name: 'रोहित पाटील', role: 'को-अ‍ॅडमिन' }, { id: 'm2', name: 'स्नेहा देशमुख', role: 'मॉडरेटर' }, { id: 'm3', name: 'अमित काळे', role: 'सदस्य' }, { id: 'm4', name: 'अज्ञात युजर #49', role: 'स्पॅम संशय', blocked: true }];
  function communityView() {
    const c = cur(); if (!c) return '';
    const tabs = [['qa', '💬 शंका / चर्चा'], ['members', '👥 सदस्य']].concat(c.mine ? [['collab', '🤝 कॉलॅब']] : []).concat([['cache', '💾 ऑफलाइन']]);
    if (!tabs.some((t) => t[0] === S.ctab)) S.ctab = 'qa';
    let body = '';
    if (S.ctab === 'qa') body = `<div class="chn-card"><b>प्रश्न / शंका विचारा</b><div class="chn-row2"><input id="qaIn" class="chn-in" style="margin:0;flex:1" placeholder="${c.cat === 'शिक्षण' ? 'तुमची शंका लिहा...' : 'तुमचा प्रश्न लिहा (किंमत, वेळ, माहिती...)'}" onkeydown="if(event.key==='Enter')grpAsk()"><button class="chn-grad" onclick="grpAsk()">पाठवा</button></div></div>
      ${c.qa.length ? c.qa.map((q) => `<div class="chn-card"><div class="chn-mut">${esc(q.by || 'तुम्ही')} • ${ago(q.time)}</div><div class="chn-text" style="margin:4px 0">${esc(q.text)}</div>
        ${q.ans ? `<div class="chn-exp">✅ <b>अ‍ॅडमिन:</b> ${esc(q.ans)}</div>` : '<div class="chn-mut">⏳ अ‍ॅडमिन उत्तर प्रतीक्षेत</div>'}
        <div class="chn-row2"><button class="chn-btn ghost" onclick="grpQaUp('${q.id}')">👍 ${MR(q.up || 0)}</button>${c.mine ? `<button class="chn-btn ghost" onclick="grpQaAns('${q.id}')">✍️ ${q.ans ? 'उत्तर बदला' : 'उत्तर द्या'}</button>` : ''}<button class="chn-btn ghost" onclick="grpQaDel('${q.id}')">${I('trash', 15)}</button></div></div>`).join('') : '<div class="chn-empty">अजून कोणताही प्रश्न नाही.</div>'}`;
    else if (S.ctab === 'members') {
      c.members = c.members || JSON.parse(JSON.stringify(SAMPLE_MEMBERS));
      body = `<div class="chn-card"><div class="chn-mut">${fmt(c.followers)} सदस्य • काही सदस्य</div>${c.members.map((m) => `<div class="chn-mem"><span class="pav sm">${esc(m.name.charAt(0))}</span><div><b>${esc(m.name)}</b><small>${esc(m.role)}${m.blocked ? ' • 🚫 ब्लॉक' : ''}</small></div>
        ${c.mine ? `<button class="chn-btn ghost" onclick="grpRole('${m.id}')">भूमिका</button><button class="chn-btn ghost ${m.blocked ? '' : 'red'}" onclick="grpBlock('${m.id}')">${m.blocked ? 'अनब्लॉक' : 'ब्लॉक'}</button>` : ''}</div>`).join('')}</div>
        ${c.mine ? '<div class="chn-mut center">"भूमिका" दाबून सदस्य → मॉडरेटर → को-अ‍ॅडमिन बदला.</div>' : ''}<div class="chn-mut center">सर्व्हर जोडल्यावर खरे सदस्य दिसतील; आत्ता नमुना नावं.</div>`;
    } else if (S.ctab === 'collab') body = `<div class="chn-card"><b>संयुक्त घोषणा (Collab)</b><div class="chn-mut" style="margin-bottom:8px">दोन्ही ग्रुप्समध्ये एकच पोस्ट जाईल.</div>
        <select id="coCh" class="chn-in">${channels.filter((x) => x.id !== c.id).map((x) => `<option value="${x.id}">${esc(x.name)}</option>`).join('')}</select>
        <textarea id="coT" class="chn-in" rows="2" placeholder="उदा. रविवारी दोन्ही ग्रुपच्या सदस्यांसाठी खास ऑफर / सराव चाचणी"></textarea><button class="chn-grad big" onclick="grpCollab()">🤝 कॉलॅब पोस्ट करा</button></div>`;
    else body = `<div class="chn-card"><b>💾 ऑफलाइन पॅक</b><div class="chn-mut" style="margin:4px 0 10px">नेट नसतानाही या ग्रुपच्या पोस्ट आणि नोट्स वाचता येतात.</div>
        <div class="chn-mem"><div style="flex:1"><b>${esc(c.name)}</b><small>${MR(c.posts.length)} पोस्ट • ${MR(c.notes.length)} नोट्स • शेवटचं सिंक: ${c.synced ? when(c.synced) : 'अजून नाही'}</small></div><button class="chn-grad sm" onclick="grpSync()">सिंक करा</button></div></div>`;
    return `${topbar('चर्चा व सदस्य', esc(c.name))}<div class="chn-pad"><div class="chn-chips">${tabs.map(([k, l]) => `<button class="${S.ctab === k ? 'on' : ''}" onclick="grpCTab('${k}')">${l}</button>`).join('')}</div>${body}</div>`;
  }

  // ---------- रेंडर ----------
  const VIEWS = { directory, create: createView, feed, info: infoView, admin: adminView, advanced: advancedView, sched: () => schedView('sched'), drafts: () => schedView('drafts'), quiz: quizView, notes: notesList, note: noteView, study: studyView, board: boardView, community: communityView };
  function render(keepScroll) {
    const v = document.getElementById('mainView'); if (!v) return;
    const y = window.scrollY, vy = v.scrollTop;
    const c = cur();
    const full = S.view !== 'directory';
    v.innerHTML = `<div class="chn-wrap grp-wrap ${full ? 'full' : ''} ${c && c.safe.lite && full ? 'lite' : ''}" data-view="${S.view}">${(VIEWS[S.view] || directory)()}</div>`;
    v.querySelectorAll('button:not([class])').forEach((b) => { b.className = 'cb'; });
    document.body.classList.toggle('chn-full', full);
    if (keepScroll) { window.scrollTo(0, y); v.scrollTop = vy; } else { window.scrollTo(0, 0); v.scrollTop = 0; }
  }
  window.renderGroupsModule = () => { stopSpeak(); S.view = 'directory'; S.stack = []; render(); };

  // ---------- नेव्हिगेशन ----------
  window.grpGo = (v) => { stopSpeak(); if (S.view !== v) S.stack.push(S.view); S.view = v; render(); };
  window.grpOpen = (id) => {
    stopSpeak(); const c = find(id); if (!c) return;
    S.stack.push(S.view); S.ch = id; S.view = 'feed'; S.tab = 'all';
    c.posts.forEach((p) => { if (!p.seen) { p.views = (p.views || 0) + 1; p.seen = true; bump(c, 'v'); } }); save(); render();
  };
  window.grpBack = () => {
    stopSpeak();
    if (S.view === 'create') draftCh = null;
    if (S.view === 'quiz') S.quiz = null;
    if (S.view === 'note') S.font = 0;
    let nv = S.stack.pop() || 'directory';
    while (nv === S.view && S.stack.length) nv = S.stack.pop();
    S.view = nv === S.view ? 'directory' : nv;
    render(); return true;
  };
  window.grpSearch = (val) => { S.q = val; const v = document.getElementById('mainView'); const tmp = document.createElement('div'); tmp.innerHTML = directory(); const nl = tmp.querySelector('#grpList'); const ol = v && v.querySelector('#grpList'); if (ol && nl) ol.innerHTML = nl.innerHTML; };
  window.grpCat = (k) => { S.cat = k; render(true); };
  window.grpTab = (k) => { S.tab = k; render(true); };
  window.grpATab = (k) => { S.atab = k; render(true); };
  window.grpSTab = (k) => { S.stab = k; S.retry = null; render(true); };
  window.grpCTab = (k) => { S.ctab = k; render(true); };
  window.grpToast = toast;

  // ---------- ग्रुप तयार करणे ----------
  window.grpDraft = (k, v, re) => { draftCh = draftCh || {}; draftCh[k] = v; if (re) render(true); };
  async function pickImage(input) {
    const f = input.files && input.files[0]; input.value = '';
    if (!f || !window.TitviMedia) return null;
    const blob = await new Promise((res) => { const img = new Image(); const u = URL.createObjectURL(f); img.onload = () => { const z = 1024, cv = document.createElement('canvas'); const k = Math.min(1, z / Math.max(img.width, img.height)); cv.width = img.width * k; cv.height = img.height * k; cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height); URL.revokeObjectURL(u); cv.toBlob((b) => res(b || f), 'image/jpeg', .86); }; img.onerror = () => res(f); img.src = u; });
    return window.TitviMedia.put(blob);
  }
  window.grpLogoPick = async (input, existing) => {
    const id = await pickImage(input); if (!id) return;
    if (existing) { const c = cur(); c.logo = id; save(); toast('लोगो बदलला ✓'); } else { draftCh.logo = id; }
    render(true);
  };
  window.grpCreate = () => {
    const d = draftCh || {}; const name = (d.name || '').trim(); const desc = (d.desc || '').trim();
    if (!name) { alert('ग्रुपचे नाव लिहा'); return; }
    if (!desc) { alert('ग्रुपची माहिती लिहा'); return; }
    if (channels.some((c) => c.name.trim() === name)) { alert('या नावाचा ग्रुप आधीच आहे.'); return; }
    const handle = (name.replace(/[^a-z0-9]/gi, '').toLowerCase() || 'ch') + '_' + Math.random().toString(36).slice(2, 6);
    const c = norm({ id: 'c' + Date.now(), name, desc, cat: d.cat || 'इतर', privacy: d.privacy || 'public', logo: d.logo || null, contact: (d.contact || '').replace(/[^0-9+]/g, ''), handle, followers: 1, verified: false, following: true, mine: true, pinned: '', posts: [], notes: [], founded: Date.now() });
    channels.unshift(c); save(); draftCh = null;
    S.stack = ['directory']; S.ch = c.id; S.view = 'feed'; S.tab = 'all'; render();
    toast('🎉 ग्रुप तयार झाला!');
  };

  // ---------- फॉलो, रिअ‍ॅक्शन, बुकमार्क, शेअर ----------
  window.grpFollow = (e, id) => {
    if (e) e.stopPropagation(); const c = find(id); if (!c) return;
    if (!c.following && c.safe.approval && !c.mine) { c.requested = !c.requested; save(); toast(c.requested ? 'जॉईन विनंती पाठवली — अ‍ॅडमिन मंजूर करतील' : 'विनंती रद्द'); render(true); return; }
    if (c.following && S.view === 'info' && !confirm(`"${c.name}" ग्रुप सोडायचा?`)) return;
    c.following = !c.following; c.followers += c.following ? 1 : -1; if (c.following) bump(c, 'f');
    save(); render(true); toast(c.following ? 'जॉईन केले ✓' : 'ग्रुप सोडला');
  };
  window.grpReact = (cid, pid, e) => {
    const c = find(cid); const p = c && c.posts.find((x) => x.id === pid); if (!p) return; p.react = p.react || {};
    if (p.my) p.react[p.my] = Math.max(0, (p.react[p.my] || 0) - 1);
    p.my = p.my === e ? null : e; if (p.my) p.react[e] = (p.react[e] || 0) + 1;
    save(); render(true);
  };
  window.grpBm = (cid, pid) => {
    const i = bookmarks.findIndex((b) => b.ch === cid && b.pid === pid);
    if (i >= 0) bookmarks.splice(i, 1); else bookmarks.unshift({ ch: cid, pid, time: Date.now() });
    saveBm(); render(true); toast(i >= 0 ? 'सेव्हमधून काढलं' : 'सेव्ह केलं — "माझा संग्रह" मध्ये पाहा');
  };
  async function shareText(txt) {
    try { if (navigator.share) { await navigator.share({ text: txt }); return; } } catch (e) { return; }
    try { await navigator.clipboard.writeText(txt); toast('कॉपी झालं — कुठेही पेस्ट करा'); } catch (e) { prompt('कॉपी करा:', txt); }
  }
  window.grpShare = (cid, pid) => {
    const c = find(cid); const p = c && c.posts.find((x) => x.id === pid); if (!p) return;
    if (c.safe.lock && !c.mine) { alert('🔒 या ग्रुपने फॉरवर्ड बंद केलं आहे.'); return; }
    c.shares = (c.shares || 0) + 1; bump(c, 's'); save();
    const body = p.type === 'quiz' || p.type === 'poll' ? `${p.type === 'quiz' ? '✅' : '📊'} ${p.question}\n${p.options.map((o, i) => `${i + 1}) ${o}`).join('\n')}`
      : p.type === 'product' ? `🛍️ ${p.title} — ₹${p.price}\n${p.desc || ''}` : p.type === 'rate' ? `📈 ${p.title}\n${p.rows.map((r) => `${r[0]}: ₹${r[1]}`).join('\n')}` : p.text;
    shareText(`${body}\n— ${c.name} (टिटवी: titvi.app/${c.handle})`);
  };
  function chLink(c) { const exp = c.safe.expiry; return `https://titvi.app/${c.handle}${c.privacy === 'private' && exp !== 'never' ? '?exp=' + (Date.now() + (exp === '24h' ? 864e5 : 6048e5)) : ''}`; }
  window.grpShareCh = () => { const c = cur(); shareText(`टिटवीवर "${c.name}" ग्रुप जॉईन करा 👉 ${chLink(c)}`); };
  window.grpCopyLink = async () => { const c = cur(); try { await navigator.clipboard.writeText(chLink(c)); toast('लिंक कॉपी झाली ✓'); } catch (e) { prompt('कॉपी करा:', chLink(c)); } };
  window.grpShareBoard = (rank, pts) => { const c = cur(); shareText(`🏆 "${c.name}" ग्रुपच्या लीडरबोर्डवर माझा रँक #${rank} (${pts} गुण)! तुम्हीही टिटवीवर क्विझ सोडवा.`); };
  window.grpMute = () => { const c = cur(); c.muted = !c.muted; save(); render(true); toast(c.muted ? '🔕 म्यूट केलं' : '🔔 सूचना चालू'); };
  window.grpReport = () => { const r = prompt('काय चुकीचं आहे? (स्पॅम, फसवणूक, खोटी माहिती, अपमानास्पद…)'); if (r) toast('रिपोर्ट नोंदवला. धन्यवाद.'); };
  window.grpInfoMenu = () => { const c = cur(); const a = prompt(`निवडा:\n1 = लिंक कॉपी\n2 = शेअर\n3 = तक्रार${c.mine ? '\n4 = अ‍ॅडमिन पॅनल' : ''}`); if (a === '1') grpCopyLink(); else if (a === '2') grpShareCh(); else if (a === '3') grpReport(); else if (a === '4' && c.mine) grpGo('admin'); };
  window.grpReactPick = () => {
    const c = cur(); const all = ['👍', '❤️', '🔥', '💯', '😂', '😮', '🙏', '👏'];
    const t = prompt('कोणत्या प्रतिक्रिया चालू ठेवायच्या? (रिकामं ठेवलं तर बंद)\nउपलब्ध: ' + all.join(' '), (c.safe.reactions || []).join(' '));
    if (t == null) return; c.safe.reactions = [...new Set(t.split(/\s+/).filter((x) => all.includes(x)))].slice(0, 6); save(); render(true);
  };
  window.grpEditPin = () => { const c = cur(); const t = prompt('पिन संदेश (रिकामा = काढा):', c.pinned || ''); if (t == null) return; c.pinned = t.trim(); save(); render(true); toast('पिन संदेश जतन ✓'); };
  window.grpDelPost = (cid, pid) => { const c = find(cid); if (!c || !confirm('ही पोस्ट काढायची?')) return; c.posts = c.posts.filter((p) => p.id !== pid); save(); render(true); };
  window.grpDeleteCh = () => { const c = cur(); if (!confirm(`"${c.name}" ग्रुप कायमचा काढायचा? हे परत येणार नाही.`)) return; channels = channels.filter((x) => x !== c); save(); S.stack = []; S.view = 'directory'; S.ch = null; render(); toast('ग्रुप काढला'); };

  // ---------- क्विझ / पोल उत्तरं ----------
  function answer(c, p, i) {
    if (p.selected != null) return;
    p.selected = i; if (i >= 0) p.votes[i] = (p.votes[i] || 0) + 1;
    const pts = i === p.correct ? 10 : 2; c.myPts = (c.myPts || 0) + pts; addPoints(pts); bump(c, 'a');
    if (i !== p.correct && !mistakes.some((m) => m.id === p.id)) { mistakes.unshift({ id: p.id, ch: c.id, chName: c.name, tag: p.tag, question: p.question, options: p.options, correct: p.correct, picked: i, explanation: p.explanation || '', time: Date.now(), state: 'new' }); saveMiss(); }
    try { navigator.vibrate && navigator.vibrate(i === p.correct ? 30 : [40, 60, 40]); } catch (e) {}
    save(); render(true);
  }
  window.grpStartQuiz = (cid, pid) => {
    const c = find(cid); const p = c.posts.find((x) => x.id === pid); timers[pid] = Date.now() + p.timer * 1000; render(true);
    const h = setInterval(() => {
      const el = document.getElementById('tmr_' + pid); const left = Math.ceil((timers[pid] - Date.now()) / 1000);
      if (p.selected != null) { clearInterval(h); return; }
      if (left <= 0) { clearInterval(h); answer(c, p, -1); return; }
      if (el) el.textContent = '⏱ ' + MR(left) + ' सेकंद';
    }, 250);
  };
  window.grpAnswer = (cid, pid, i) => { const c = find(cid); const p = c && c.posts.find((x) => x.id === pid); if (p) answer(c, p, i); };
  window.grpPoll = (cid, pid, i) => {
    const c = find(cid); const p = c.posts.find((x) => x.id === pid); if (!p || (p.mine && p.mine.length)) return;
    if (p.multi) { p._pick = p._pick || []; const k = p._pick.indexOf(i); if (k >= 0) p._pick.splice(k, 1); else p._pick.push(i); render(true); return; }
    p.mine = [i]; p.votes[i]++; bump(c, 'a'); save(); render(true);
  };
  window.grpPollSubmit = (cid, pid) => { const c = find(cid); const p = c.posts.find((x) => x.id === pid); if (!p._pick || !p._pick.length) { toast('किमान एक पर्याय निवडा'); return; } p.mine = p._pick.slice(); p.mine.forEach((i) => p.votes[i]++); delete p._pick; bump(c, 'a'); save(); render(true); };

  // ---------- अभ्यास संग्रह ----------
  window.grpRetryOpen = (k) => { S.retry = k; S.exp = null; render(true); };
  window.grpRetry = (k, i) => {
    const m = mistakes[k]; if (!m) return; S.retry = null;
    if (i === m.correct) { m.state = 'ok'; addPoints(5); toast('🎉 बरोबर! हा प्रश्न सुधारला (+५ गुण)'); } else { m.state = 'again'; m.picked = i; toast('❌ पुन्हा चुकलं — स्पष्टीकरण वाचा'); }
    m.time = Date.now(); saveMiss(); render(true);
  };
  window.grpExp = (k) => { S.exp = S.exp === k ? null : k; render(true); };
  window.grpMissDel = (k) => { mistakes.splice(k, 1); saveMiss(); render(true); };

  // ---------- नवीन पोस्ट ----------
  function sheet(title, html, onOk, okText) {
    closeSheet();
    const d = document.createElement('div'); d.id = 'grpSheet'; d.className = 'chn-sheet';
    d.innerHTML = `<div class="chn-modal" onclick="event.stopPropagation()"><div class="att-handle"></div><div class="chn-mhead"><b>${title}</b><button class="chn-ib sm" onclick="grpCloseSheet()">${I('x', 18)}</button></div>${html}${onOk ? `<button class="chn-grad big" id="grpOk">${okText}</button>` : ''}</div>`;
    d.addEventListener('click', closeSheet); document.body.appendChild(d);
    if (onOk) d.querySelector('#grpOk').onclick = async () => { const r = await onOk(d); if (r !== false) closeSheet(); };
  }
  function closeSheet() { const s = document.getElementById('grpSheet'); if (s) s.remove(); }
  window.grpCloseSheet = closeSheet;
  const val = (d, id) => ((d.querySelector('#' + id) || {}).value || '').trim();
  function publish(c, post) { c.posts.unshift(Object.assign({ id: 'p' + Date.now() + Math.random().toString(36).slice(2, 5), views: 0, react: R(), time: Date.now() }, post)); save(); }

  window.grpNewPost = () => {
    const c = cur(); const pref = catOf(c)[2]; const order = [...pref, ...Object.keys(PT).filter((k) => !pref.includes(k))];
    sheet('काय पोस्ट करायचं?', `<div class="chn-ptypes">${order.map((k) => `<button onclick="grpCloseSheet();grpPostType('${k}')"><span>${PT[k][0]}</span><b>${PT[k][1]}</b><small>${PT[k][2]}</small></button>`).join('')}</div>`);
  };
  let pendingImg = null;
  window.grpPostImg = async (input) => { pendingImg = await pickImage(input); const l = document.getElementById('pImgL'); if (l) l.textContent = pendingImg ? '✓ फोटो जोडला' : 'फोटो जोडा'; };
  window.grpPostType = (k) => {
    const c = cur(); pendingImg = null;
    const imgBtn = `<label class="chn-btn ghost">${I('camera', 16)} <span id="pImgL">फोटो जोडा</span><input type="file" accept="image/*" hidden onchange="grpPostImg(this)"></label>`;
    if (k === 'quiz' || k === 'poll') { grpQuizNew(k); return; }
    if (k === 'note') { grpGo('notes'); return; }
    if (k === 'alert') { grpAlertNew(); return; }
    if (k === 'text') sheet('नवीन पोस्ट', `<textarea id="pT" class="chn-in" rows="5" placeholder="तुमच्या सदस्यांसाठी लिहा... (लिंकही टाकू शकता)"></textarea>${imgBtn}`, (d) => {
      const t = val(d, 'pT'); if (!t && !pendingImg) { alert('काहीतरी लिहा किंवा फोटो जोडा'); return false; }
      publish(c, { type: 'text', text: t, mediaId: pendingImg }); S.tab = 'all'; render(); toast('पोस्ट झाली ✓'); }, 'पोस्ट करा');
    if (k === 'product') sheet(c.cat === 'व्यवसाय' ? 'सेवा / ऑफर' : 'उत्पादन / ऑफर', `${imgBtn}
      <label class="chn-fl">नाव</label><input id="pN" class="chn-in" maxlength="60" placeholder="उदा. पैठणी साडी / सोलर बसवणे">
      <div class="chn-row2"><div style="flex:1"><label class="chn-fl">किंमत (₹)</label><input id="pP" class="chn-in" type="number" inputmode="numeric" placeholder="4500"></div><div style="flex:1"><label class="chn-fl">मूळ किंमत (ऐच्छिक)</label><input id="pM" class="chn-in" type="number" inputmode="numeric" placeholder="5500"></div></div>
      <label class="chn-fl">माहिती</label><textarea id="pD" class="chn-in" rows="2" placeholder="रंग, साईज, डिलिव्हरी..."></textarea>
      <label class="chn-fl">संपर्क नंबर</label><input id="pC" class="chn-in" type="tel" value="${esc(c.contact || '')}" placeholder="98xxxxxxxx">`, (d) => {
      const n = val(d, 'pN'), pr = val(d, 'pP'); if (!n || !pr) { alert('नाव आणि किंमत लिहा'); return false; }
      const tel = val(d, 'pC'); if (tel && !c.contact) c.contact = tel;
      publish(c, { type: 'product', title: n, price: pr, mrp: val(d, 'pM'), desc: val(d, 'pD'), contact: tel, mediaId: pendingImg }); S.tab = 'all'; render(); toast('ऑफर पोस्ट झाली ✓'); }, 'पोस्ट करा');
    if (k === 'rate') sheet('बाजारभाव / दरपत्रक', `<label class="chn-fl">शीर्षक</label><input id="rT" class="chn-in" placeholder="उदा. आजचे बाजारभाव — जळगाव">
      <label class="chn-fl">एकक</label><input id="rU" class="chn-in" value="₹/क्विंटल">
      <label class="chn-fl">दर — प्रत्येक ओळीत: वस्तू, दर, बदल</label><textarea id="rR" class="chn-in" rows="5" placeholder="कापूस, 7200, +150&#10;सोयाबीन, 4650, -40&#10;तूर, 9800, +200"></textarea>`, (d) => {
      const rows = val(d, 'rR').split('\n').map((l) => l.split(/[,，]/).map((x) => x.trim())).filter((r) => r[0] && r[1]).map((r) => [r[0], r[1].replace(/[^0-9.]/g, ''), (r[2] || '0').replace(/[^0-9.+-]/g, '')]);
      if (!val(d, 'rT') || !rows.length) { alert('शीर्षक आणि किमान एक दर लिहा (उदा. कापूस, 7200, +150)'); return false; }
      publish(c, { type: 'rate', title: val(d, 'rT'), unit: val(d, 'rU'), rows }); S.tab = 'all'; render(); toast('दरपत्रक पोस्ट झालं ✓'); }, 'पोस्ट करा');
  };
  window.grpAlertNew = () => {
    const c = cur(); const on = c.alert && c.alert.until > Date.now();
    sheet('⚡ फ्लॅश अलर्ट', `<div class="chn-mut" style="margin-bottom:8px">फीडच्या सर्वात वर ठराविक वेळेसाठी दिसेल.</div><textarea id="fT" class="chn-in" rows="3" maxlength="140" placeholder="उदा. आज संध्याकाळी ६ पर्यंत सर्व साड्यांवर २०% सूट!">${esc(on ? c.alert.text : '')}</textarea>
      <label class="chn-fl">किती वेळ दिसावा?</label><select id="fD" class="chn-in"><option value="1">१ तास</option><option value="6">६ तास</option><option value="24" selected>२४ तास</option><option value="72">३ दिवस</option></select>
      ${on ? '<button class="chn-btn ghost red" onclick="grpAlertStop()">चालू अलर्ट बंद करा</button>' : ''}`, (d) => {
      const t = val(d, 'fT'); if (!t) { alert('अलर्टचा मजकूर लिहा'); return false; }
      c.alert = { text: t, until: Date.now() + (+val(d, 'fD') || 24) * 36e5 }; save(); render(true); toast('⚡ अलर्ट चालू झाला'); }, 'अलर्ट पाठवा');
  };
  window.grpAlertStop = () => { const c = cur(); c.alert = null; save(); closeSheet(); render(true); toast('अलर्ट बंद केला'); };

  // ---------- क्विझ संपादक ----------
  window.grpQuizNew = (mode) => { S.quiz = { mode: mode === 'poll' ? 'poll' : 'quiz', q: '', tag: '', opts: mode === 'poll' ? ['', ''] : ['', '', '', ''], correct: 0, anon: true, exp: '', showExp: false, timer: 0, multi: false }; S.stack.push(S.view); S.view = 'quiz'; render(); };
  window.grpQz = (k, v, re) => { S.quiz[k] = v; if (re) render(true); };
  window.grpQzOpt = (i, v) => { S.quiz.opts[i] = v; };
  window.grpQzAdd = () => { S.quiz.opts.push(''); render(true); };
  window.grpQzDel = (i) => { const z = S.quiz; z.opts.splice(i, 1); if (z.correct >= z.opts.length) z.correct = 0; else if (z.correct > i) z.correct--; render(true); };
  function quizPost() {
    const z = S.quiz; const q = z.q.trim(); const filled = z.opts.map((o) => o.trim());
    if (!q) { alert('प्रश्न लिहा'); return null; }
    if (filled.filter(Boolean).length < 2) { alert('किमान २ पर्याय लिहा'); return null; }
    if (z.mode === 'quiz' && !filled[z.correct]) { alert('बरोबर उत्तर म्हणून टिक केलेला पर्याय रिकामा आहे'); return null; }
    const keep = filled.map((o, i) => [o, i]).filter((x) => x[0]);
    const opts = keep.map((x) => x[0]);
    if (z.mode === 'quiz') return { type: 'quiz', tag: z.tag.trim() || 'सराव', question: q, options: opts, correct: keep.findIndex((x) => x[1] === z.correct), votes: opts.map(() => 0), explanation: z.exp.trim(), timer: z.timer, anon: z.anon };
    return { type: 'poll', question: q, tag: z.tag.trim(), options: opts, votes: opts.map(() => 0), multi: z.multi, anon: z.anon };
  }
  window.grpQuizPost = () => { const p = quizPost(); if (!p) return; publish(cur(), p); S.quiz = null; S.stack = S.stack.filter((v) => v !== 'quiz' && v !== 'feed'); S.view = 'feed'; S.tab = 'all'; render(); toast(p.type === 'quiz' ? 'क्विझ पोस्ट झाली ✓' : 'पोल पोस्ट झाला ✓'); };
  window.grpQuizDraft = () => { const p = quizPost(); if (!p) return; cur().drafts.unshift({ id: 'd' + Date.now(), post: p }); save(); grpBack(); toast('ड्राफ्टमध्ये सेव्ह झालं ✓'); };

  // ---------- शेड्यूल / ड्राफ्ट ----------
  window.grpSched = (draft) => {
    const c = cur(); const v = document.getElementById('mainView'); const t = (v.querySelector('#sT').value || '').trim();
    if (!t) { alert('कृपया मजकूर लिहा.'); return; }
    if (draft) { c.drafts.unshift({ id: 'd' + Date.now(), text: t }); save(); render(true); toast('ड्राफ्ट सेव्ह झाला ✓'); return; }
    const at = new Date(v.querySelector('#sW').value).getTime();
    if (!at || at <= Date.now()) { alert('पुढची वेळ निवडा.'); return; }
    c.sched.unshift({ id: 's' + Date.now(), text: t, at }); c.sched.sort((a, b) => a.at - b.at); save(); render(true); toast('शेड्यूल झाली ✓');
  };
  window.grpSchedNow = (kind, id) => { const c = cur(); const k = kind === 'drafts' ? 'drafts' : 'sched'; const it = c[k].find((x) => x.id === id); if (!it) return; publish(c, it.post || { type: 'text', text: it.text }); c[k] = c[k].filter((x) => x !== it); save(); render(true); toast('पोस्ट झाली ✓'); };
  window.grpSchedDel = (kind, id) => { const c = cur(); const k = kind === 'drafts' ? 'drafts' : 'sched'; c[k] = c[k].filter((x) => x.id !== id); save(); render(true); };
  function deliver() {
    let ch = false;
    channels.forEach((c) => (c.sched || []).slice().forEach((it) => { if (it.at <= Date.now()) { c.posts.unshift({ id: 'p' + Date.now() + Math.random().toString(36).slice(2, 5), type: 'text', text: it.text, views: 0, react: R(), time: it.at }); c.sched = c.sched.filter((x) => x !== it); ch = true; } }));
    if (ch) { save(); const typing = document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName); if (document.querySelector('#mainView .grp-wrap') && !typing) render(true); }
  }
  deliver(); setInterval(deliver, 30000);

  // ---------- प्रगत सेटिंग्ज कृती ----------
  window.grpSafe = (k) => { const s = cur().safe; if (k === 'membersVisible') s.membersVisible = s.membersVisible === 'all' ? 'admin' : 'all'; else s[k] = !s[k]; save(); render(true); };
  window.grpExpiry = () => { const s = cur().safe; s.expiry = s.expiry === '24h' ? '7d' : s.expiry === '7d' ? 'never' : '24h'; save(); render(true); };
  window.grpFont = (v) => { const s = cur().safe; s.font = +v; const l = document.getElementById('fsLbl'); if (l) l.textContent = (v <= 14 ? 'लहान' : v >= 19 ? 'मोठा' : 'मध्यम') + ' (' + MR(v) + 'px)'; save(); };
  window.grpTogglePrivacy = () => { const c = cur(); c.privacy = c.privacy === 'private' ? 'public' : 'private'; save(); render(true); };
  window.grpSaveAdv = () => {
    const c = cur(); const v = document.getElementById('mainView');
    const n = v.querySelector('#aN').value.trim(); if (!n) { alert('नाव रिकामं ठेवू नका'); return; }
    c.name = n; c.desc = v.querySelector('#aD').value.trim() || c.desc; c.cat = v.querySelector('#aC').value; c.contact = v.querySelector('#aT').value.replace(/[^0-9+]/g, '');
    save(); toast('बदल सेव्ह झाले ✓'); grpBack();
  };

  // ---------- चर्चा कृती ----------
  window.grpAsk = () => { const c = cur(); const inp = document.getElementById('qaIn'); const t = (inp && inp.value || '').trim(); if (!t) return; c.qa.unshift({ id: 'a' + Date.now(), text: t, time: Date.now(), up: 0 }); save(); render(true); };
  window.grpQaUp = (id) => { const q = cur().qa.find((x) => x.id === id); if (!q) return; q.upd = !q.upd; q.up = (q.up || 0) + (q.upd ? 1 : -1); save(); render(true); };
  window.grpQaAns = (id) => { const q = cur().qa.find((x) => x.id === id); if (!q) return; const a = prompt('उत्तर लिहा:', q.ans || ''); if (a == null) return; q.ans = a.trim(); save(); render(true); };
  window.grpQaDel = (id) => { const c = cur(); c.qa = c.qa.filter((x) => x.id !== id); save(); render(true); };
  window.grpBlock = (id) => { const m = (cur().members || []).find((x) => x.id === id); if (!m) return; m.blocked = !m.blocked; save(); render(true); };
  window.grpRole = (id) => { const m = (cur().members || []).find((x) => x.id === id); if (!m) return; const r = ['सदस्य', 'मॉडरेटर', 'को-अ‍ॅडमिन']; m.role = r[(r.indexOf(m.role) + 1) % r.length]; save(); render(true); toast(m.name + ' → ' + m.role); };
  window.grpCollab = () => {
    const c = cur(); const v = document.getElementById('mainView'); const o = find(v.querySelector('#coCh').value); const t = (v.querySelector('#coT').value || '').trim();
    if (!o || !t) { alert('ग्रुप निवडा आणि घोषणा लिहा.'); return; }
    [c, o].forEach((x) => publish(x, { type: 'text', text: `🤝 ${c.name} × ${o.name}\n📌 ${t}` })); render(true); toast('दोन्ही ग्रुप्समध्ये पोस्ट झाली ✓');
  };
  window.grpSync = () => { const c = cur(); c.synced = Date.now(); save(); render(true); toast('ऑफलाइन पॅक अपडेट झाला ✓'); };

  // ---------- नोट्स कृती ----------
  window.grpOpenNote = (nid) => {
    const c = cur(); const n = c.notes.find((x) => x.id === nid); if (!n) return;
    if (n.mediaId) { window.libReturn = () => render(true); if (window.libOpenMedia) window.libOpenMedia(n.mediaId, n.title + '.pdf', n.mime || 'application/pdf'); return; }
    stopSpeak(); S.stack.push(S.view); S.note = nid; S.page = 0; S.view = 'note'; render();
  };
  window.grpOpenNoteOf = (cid, nid) => { S.ch = cid; grpOpenNote(nid); };
  window.grpNoteNew = () => sheet('नवीन नोट्स', `<label class="chn-fl">शीर्षक</label><input id="nT" class="chn-in" placeholder="उदा. प्रकरण १: संधी / आजची बाजार माहिती">
    <label class="chn-fl">मजकूर</label><textarea id="nB" class="chn-in" rows="8" placeholder="टीप: '१. शीर्षक: माहिती' अशी ओळ = नवीन भाग; '- ' ने सुरू = मुद्दा"></textarea>`, (d) => {
    const t = val(d, 'nT'), b = val(d, 'nB'); if (!t || !b) { alert('शीर्षक आणि मजकूर लिहा'); return false; }
    const c = cur(); c.notes.unshift({ id: 'n' + Date.now(), title: t, body: b, time: Date.now(), size: b.length * 3 }); save(); render(true); toast('नोट्स जतन ✓'); }, 'जतन करा');
  window.grpPdfPick = async (input) => {
    const f = input.files && input.files[0]; input.value = ''; if (!f) return;
    if (f.size > 25 * 1048576) { alert('PDF २५ MB पेक्षा लहान हवी.'); return; }
    const id = await window.TitviMedia.put(f); const c = cur();
    c.notes.unshift({ id: 'n' + Date.now(), title: f.name.replace(/\.pdf$/i, ''), mediaId: id, mime: f.type || 'application/pdf', size: f.size, time: Date.now() }); save(); render(true); toast('PDF जोडली ✓');
  };
  window.grpBmNote = () => { const c = cur(); const i = bookmarks.findIndex((b) => b.ch === c.id && b.note === S.note); if (i >= 0) bookmarks.splice(i, 1); else bookmarks.unshift({ ch: c.id, note: S.note, time: Date.now() }); saveBm(); render(true); toast(i >= 0 ? 'बुकमार्क काढला' : '🔖 सेव्ह केलं — "माझा संग्रह" मध्ये'); };
  window.grpNoteMenu = () => { const c = cur(); const n = c.notes.find((x) => x.id === S.note); const a = prompt(`निवडा:\n1 = शेअर करा${c.mine ? '\n2 = नोट्स काढा' : ''}`); if (a === '1') { if (c.safe.lock && !c.mine) { alert('🔒 फॉरवर्ड बंद आहे.'); return; } shareText(`📄 ${n.title}\n\n${n.body}\n— ${c.name} (टिटवी)`); } else if (a === '2' && c.mine && confirm('या नोट्स काढायच्या?')) { c.notes = c.notes.filter((x) => x !== n); save(); grpBack(); } };
  window.grpFontStep = () => { const c = cur(); const f = S.font || c.safe.font || 16; S.font = f >= 21 ? 14 : f + 2; render(true); };
  window.grpPage = (d, wrap) => { const n = cur().notes.find((x) => x.id === S.note); const L = pagesOf(n).length; let p = S.page + d; if (wrap && p >= L) p = 0; if (p < 0 || p >= L || p === S.page) return; stopSpeak(); S.page = p; render(); };
  window.grpSummary = () => {
    const c = cur(); const n = c.notes.find((x) => x.id === S.note); const box = document.getElementById('grpSum'); if (!n || !box) return;
    if (box.innerHTML) { box.innerHTML = ''; return; }
    const pts = (n.body || '').split(/\n+/).map((l) => l.trim().replace(/^[-•*]\s*/, '')).filter(Boolean).map((l) => { const parts = l.split(':'); const first = (parts.slice(1).join(':') || parts[0]).split(/[.।]/)[0].trim(); return parts.length > 1 ? `<li><b>${esc(parts[0].replace(/^[०-९0-9]+[.)]\s*/, ''))}:</b> ${esc(first)}</li>` : `<li>${esc(first)}</li>`; });
    box.innerHTML = `<div class="chn-card chn-sum"><b>✨ महत्त्वाचे मुद्दे</b><ul>${pts.join('')}</ul></div>`;
  };
  let speaking = false, spokenFrac = 0;
  function stopSpeak() { try { if (speaking) speechSynthesis.cancel(); } catch (e) {} speaking = false; spokenFrac = 0; }
  window.grpSpeak = () => {
    if (speaking) { stopSpeak(); render(true); return; }
    const c = cur(); const n = c.notes.find((x) => x.id === S.note); if (!n) return;
    if (!('speechSynthesis' in window)) { alert('या फोनमध्ये वाचून दाखवण्याची सोय नाही.'); return; }
    const text = (S.page === 0 ? n.title + '. ' : '') + pagesOf(n)[S.page].map((l) => l.replace(/^[-•*]\s*/, '')).join('. ');
    const u = new SpeechSynthesisUtterance(text);
    const vs = speechSynthesis.getVoices(); const v = vs.find((x) => /^mr/i.test(x.lang)) || vs.find((x) => /^hi/i.test(x.lang));
    if (v) u.voice = v; u.lang = v ? v.lang : 'mr-IN'; u.rate = S.speed; u.volume = S.mute ? 0 : 1;
    u.onboundary = (e) => { spokenFrac = Math.min(1, e.charIndex / text.length); const b = document.getElementById('auBar'); if (b) b.style.width = spokenFrac * 100 + '%'; };
    u.onend = u.onerror = () => { speaking = false; spokenFrac = 0; if (S.view === 'note') render(true); };
    speaking = true; speechSynthesis.speak(u); render(true);
  };
  window.grpSpeed = () => { S.speed = S.speed === 1 ? 1.5 : S.speed === 1.5 ? 2 : 1; if (speaking) { stopSpeak(); grpSpeak(); } else render(true); };
  window.grpMuteAudio = () => { S.mute = !S.mute; if (speaking) { stopSpeak(); grpSpeak(); } else render(true); };

  // ---------- बॅक बटण ----------
  window.grpHandleBack = () => {
    if (document.getElementById('grpSheet')) { closeSheet(); return true; }
    const w = document.querySelector('#mainView .grp-wrap');
    if (w && w.dataset.view !== 'directory') return grpBack();
    return false;
  };
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-tab]')) { stopSpeak(); document.body.classList.remove('chn-full'); }
  }, true);
})();

;
/* ===== status.js ===== */
// टिटवी स्टेटस v2 — होम • नवीन स्टेटस • निवड • एडिटर (फोटो/व्हिडिओ/मजकूर/बाजारभाव) • स्टिकर्स • व्हॉईस • AI • कॅप्शन व प्रायव्हसी • अपलोड • व्ह्यूअर • सेटिंग्ज • आठवणी
(function () {
  const KEY = 'titvi_status_v2', SET_KEY = 'titvi_status_set_v1', MEM_KEY = 'titvi_status_mem_v1', DRAFT_KEY = 'titvi_status_drafts_v1', SEEN_KEY = 'titvi_status_seen_v1', PPL_KEY = 'titvi_status_people_v1';
  const DAY = 864e5;
  const IMG = './img/st/';
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MR = (n) => String(n).replace(/\d/g, (d) => '०१२३४५६७८९'[d]);
  const getJ = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const setJ = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { toast('फोनमध्ये जागा कमी आहे'); return false; } };
  const toast = (m) => (window.titviToast ? window.titviToast(m) : alert(m));
  const ago = (t) => { const m = Math.max(1, Math.round((Date.now() - t) / 6e4)); return m < 60 ? MR(m) + ' मि.पूर्वी' : MR(Math.round(m / 60)) + ' तासांपूर्वी'; };
  const left = (t) => { const h = Math.max(0, Math.ceil((t + DAY - Date.now()) / 36e5)); return MR(h) + ' तास शिल्लक'; };

  // ---------- आयकॉन ----------
  const P = {
    back: '<path d="M19 12H5M11 18l-6-6 6-6"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>', plus: '<path d="M12 5v14M5 12h14"/>',
    cam: '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>',
    mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/>', img: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 9"/>',
    vid: '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="M16 10l6-3v10l-6-3z"/>', trend: '<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>', chev: '<path d="M9 6l6 6-6 6"/>',
    brush: '<path d="M18.4 2.6a2 2 0 0 1 2.9 2.9L11 15.8 8.2 13z"/><path d="M8 14c-2.5 0-4 1.6-4 4 0 1.4-.6 2.3-2 3 4 1 8-.5 8-4.6z"/>',
    smile: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14s1.3 2 3.5 2 3.5-2 3.5-2M9 9.5h.01M15 9.5h.01"/>', music: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
    spark: '<path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8zM19 14l.9 2.6 2.6.9-2.6.9L19 21l-.9-2.6-2.6-.9 2.6-.9z" fill="currentColor" stroke="none"/>',
    down: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>', undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>', check: '<path d="M5 12l5 5L20 7"/>',
    send: '<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>', arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>', more: '<circle cx="12" cy="5" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="19" r="1.6" fill="currentColor"/>',
    share: '<path d="M15 5l6 6-6 6"/><path d="M21 11H9a6 6 0 0 0-6 6v2"/>', bookmark: '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>', trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15"/>',
    play: '<path d="M7 4l13 8-13 8z" fill="currentColor" stroke="none"/>', pause: '<path d="M7 4h3v16H7zM14 4h3v16h-3z" fill="currentColor" stroke="none"/>', scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12"/>',
    vol: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6"/>', star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
    home: '<path d="M3 10.5L12 3l9 7.5M5 9v11h14V9"/>', users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5M16 4.2a3.5 3.5 0 0 1 0 6.6M18 14.6c2 .7 3.2 2.6 3.6 5.4"/>',
    bag: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>', globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    heart: '<path d="M12 21s-7.5-4.6-9.5-9.3C1.2 8.4 3.3 5 6.6 5c2 0 3.4 1.1 4.1 2.3h2.6C14 6.1 15.4 5 17.4 5c3.3 0 5.4 3.4 4.1 6.7C19.5 16.4 12 21 12 21z"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>', gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 15.5-6.3L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.3L3 16M3 21v-5h5"/>', copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>'
  };
  const I = (k, s, extra) => `<svg viewBox="0 0 24 24" width="${s || 20}" height="${s || 20}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra || ''}>${P[k] || ''}</svg>`;

  // ---------- सेटिंग्ज व लोक ----------
  const DEF_SET = { aud: 'fam', hide: [], autoDel: true, archive: true, noReply: false, ssAlert: true, preload: true, dataLimit: false, snooze: {}, muted: [], fav: ['आई'] };
  let SET = Object.assign({}, DEF_SET, getJ(SET_KEY, {}));
  const saveSet = () => setJ(SET_KEY, SET);
  const PEOPLE = getJ(PPL_KEY, null) || [
    { n: 'आई', a: 'av_aai.jpg', g: 'fam' }, { n: 'बाबा', a: 'av_baba.jpg', g: 'fam' }, { n: 'प्रिया', a: 'av_priya.jpg', g: 'fam' }, { n: 'आरव', a: 'av_aarav.jpg', g: 'fam' }, { n: 'दादा', a: 'av_dada.jpg', g: 'fam' },
    { n: 'रोहित पाटील', a: 'av_rohit.jpg', g: 'fr' }, { n: 'स्नेहा देशमुख', a: 'av_sneha.jpg', g: 'fr' }, { n: 'सागर पाटील', a: 'av_sagar.jpg', g: 'fr' }, { n: 'प्रियांका देशमुख', a: 'av_priyanka.jpg', g: 'fr' },
    { n: 'अमोल जाधव', a: 'av_amol.jpg', g: 'work' }, { n: 'कृषी सल्ला गट', a: '', g: 'work', icon: 1 }
  ];
  const person = (n) => PEOPLE.find((p) => p.n === n) || { n, a: '', g: 'fr' };
  const ME = { n: 'तुम्ही', a: 'av_nikhil.jpg' };
  const myPic = () => { const i = document.querySelector('.avatar-ring img'); return (i && i.src) || IMG + ME.a; };
  const avatar = (n, size, ring) => {
    const p = n === ME.n ? ME : person(n); const z = size || 48;
    const inner = n === ME.n ? `<img src="${myPic()}" alt="">` : p.a ? `<img src="${IMG + p.a}" alt="">` : p.icon ? `<span class="st-avi">${I('trend', z * 0.45)}</span>` : `<span class="st-avl">${esc(n.charAt(0))}</span>`;
    return `<span class="st-av" style="width:${z}px;height:${z}px;${ring ? 'background:' + ring : ''}">${inner}</span>`;
  };

  // ---------- नमुना स्टेटस ----------
  const H = 36e5, now = Date.now();
  const W = (a, b) => `linear-gradient(160deg,${a},${b})`;
  const SAMPLE = [
    { id: 's1', author: 'रोहित पाटील', time: now - 2 * H, kind: 'text', bg: W('#fff4e3', '#efe7ff'), font: 'bold', dark: true, tag: 'सुविचार',
      layers: [{ t: 'text', text: 'यश मिळवण्यासाठी कोणत्याही ‘शॉर्टकट’ची गरज नसते, नियमित सराव आणि जिद्द हेच यशाचे खरे रहस्य आहे! 🎯📚', x: 50, y: 34, size: 24, color: '#24124a', font: 'bold' },
        { t: 'poll', q: 'आजची मराठी व्याकरण क्विझ सोडवली का?', opts: ['हो', 'नाही'], votes: [100, 28], x: 50, y: 70 }], views: 142, reacts: { '👍': 9, '❤️': 6, '👏': 4 } },
    { id: 's2', author: 'आई', time: now - 15 * 6e4, kind: 'photo', img: IMG + 'family.jpg', layers: [{ t: 'text', text: 'आजची छोटीशी पार्टी! 🎂', x: 50, y: 18, size: 26, color: '#ffffff', font: 'bold', shadow: 1 }], views: 24, reacts: { '❤️': 12, '😍': 5 } },
    { id: 's3', author: 'आई', time: now - 10 * 6e4, kind: 'photo', img: IMG + 'park.jpg', layers: [{ t: 'loc', text: 'पुणे', x: 26, y: 86 }], views: 18, reacts: { '❤️': 8 } },
    { id: 's4', author: 'कृषी सल्ला गट', time: now - 3 * H, kind: 'voice', bg: W('#14532d', '#065f46'), voice: { src: '', dur: 42, caption: 'आजचा हवामान व बाजारभाव अपडेट — कापूस ७२०० रुपये क्विंटल, पावसाची शक्यता कमी.' }, views: 850, reacts: { '🙏': 30, '👍': 22 } },
    { id: 's5', author: 'स्नेहा देशमुख', time: now - 5 * H, kind: 'text', bg: W('#eefcf7', '#fdf2f8'), font: 'bold', dark: true, tag: 'पोल',
      layers: [{ t: 'text', text: 'रविवारची मराठी व्याकरण सराव चाचणी घ्यायची का? 📝', x: 50, y: 32, size: 25, color: '#1d2433', font: 'bold' }, { t: 'poll', q: 'तुमचं मत?', opts: ['हो', 'नाही'], votes: [301, 49], x: 50, y: 64 }], views: 1200, reacts: { '❤️': 40, '💯': 12 } },
    { id: 's6', author: 'सागर पाटील', time: now - 6 * H, kind: 'photo', img: IMG + 'sunrise.jpg', layers: [{ t: 'text', text: 'शेतातलं सकाळचं दृश्य 🌾', x: 50, y: 22, size: 26, color: '#fff8e1', font: 'bold', shadow: 1 }, { t: 'sticker', text: 'मस्त शेतकरी!', style: 'green', x: 30, y: 74, size: 30 }], views: 96, reacts: { '🔥': 10 } },
    { id: 's7', author: 'प्रियांका देशमुख', time: now - 8 * H, kind: 'photo', img: IMG + 'rain.jpg', layers: [{ t: 'text', text: 'पावसाळी गाव… ☔💙', x: 50, y: 20, size: 26, color: '#ffffff', font: 'pretty', shadow: 1 }], views: 77, reacts: { '😍': 7 } },
    { id: 's8', author: 'अमोल जाधव', time: now - 9 * H, kind: 'rate', bg: W('#ecfdf5', '#f0f9ff'), rate: { title: 'आजचे बाजारभाव — येवला', unit: '₹/क्विंटल', rows: [['कांदा', '2150', '+80'], ['मका', '2100', '-20'], ['सोयाबीन', '4650', '+40']] }, views: 310, reacts: { '👍': 25 } },
    { id: 's9', author: 'प्रिया', time: now - 11 * H, kind: 'text', bg: W('#1e1b4b', '#4338ca'), font: 'bold', layers: [{ t: 'count', label: 'पोलीस भरती लेखी परीक्षा', date: now + 18 * DAY, x: 50, y: 40 }, { t: 'ask', q: 'मला अभ्यासाबद्दल काहीही विचारा!', x: 50, y: 70, answers: [] }], views: 54, reacts: {} },
    { id: 's10', author: 'दादा', time: now - 13 * H, kind: 'photo', img: IMG + 'temple.jpg', once: true, blur: true, layers: [{ t: 'text', text: 'देवदर्शन 🙏', x: 50, y: 18, size: 28, color: '#fff', font: 'bold', shadow: 1 }], views: 33, reacts: {} }
  ];
  function loadItems() {
    let d = getJ(KEY, null);
    if (!Array.isArray(d)) d = SAMPLE.map((s) => Object.assign({}, s));
    // नमुने ताजे ठेवा (जुने झाले तर वेळ पुढे सरकवा) — फक्त नमुना स्टेटससाठी
    d.forEach((s) => { if (!s.mine && /^s\d+$/.test(s.id) && Date.now() - s.time > DAY * 0.95) { const o = SAMPLE.find((x) => x.id === s.id); if (o) s.time = Date.now() - (now - o.time); } });
    return d;
  }
  let items = loadItems();
  const save = () => setJ(KEY, items);
  let seen = getJ(SEEN_KEY, []);
  const markSeen = (id) => { if (!seen.includes(id)) { seen.push(id); seen = seen.slice(-400); setJ(SEEN_KEY, seen); } };

  // २४ तासांनंतर: माझे → आठवणीत; बाकीचे काढा
  function expire() {
    const nowT = Date.now(); const mem = getJ(MEM_KEY, []); let ch = false;
    items = items.filter((s) => {
      const t = s.schedAt || s.time;
      if (s.schedAt && s.schedAt > nowT) return true;
      if (SET.autoDel && nowT - t > DAY) { if (s.mine && SET.archive) mem.unshift(Object.assign({}, s, { archivedAt: nowT })); ch = true; return false; }
      return true;
    });
    if (ch) { setJ(MEM_KEY, mem.slice(0, 200)); save(); }
  }
  expire();
  const live = () => items.filter((s) => !s.schedAt || s.schedAt <= Date.now());

  // ---------- स्थिती ----------
  const S = { view: 'home', chip: 'all', q: '', sheet: null, ed: null, vw: null, share: null, stack: [] };

  // ---------- सामग्री रेंडर (एडिटर व व्ह्यूअर दोन्हीत) ----------
  const FONTS = { bold: "'Mukta',sans-serif", pretty: "'Tiro Devanagari Marathi',serif", hand: "'Kalam','Mukta',sans-serif", neon: "'Mukta',sans-serif", classic: "'Noto Sans Devanagari',sans-serif" };
  const STK = { green: ['#15803d', '#fff'], orange: ['#ea580c', '#fff'], purple: ['#7c3aed', '#fff'], amber: ['#d97706', '#fff'], dark: ['#111827', '#fde047'], pink: ['#e11d48', '#fff'], blue: ['#1d4ed8', '#fff'] };
  function layerHtml(L, i, edit, st) {
    const pos = `left:${L.x}%;top:${L.y}%;`;
    const sel = edit && S.ed && S.ed.sel === i ? ' sel' : '';
    const common = `class="st-l st-l-${L.t}${sel}" data-i="${i}" style="${pos}"`;
    if (L.t === 'text') {
      const f = FONTS[L.font] || FONTS.bold; const neon = L.font === 'neon';
      const sh = L.shadow ? 'text-shadow:0 2px 10px rgba(0,0,0,.5);' : '';
      const box = L.box ? `background:${L.box};padding:6px 12px;border-radius:12px;` : '';
      return `<div ${common}><div class="st-txt" style="font-family:${f};font-size:${L.size || 26}px;color:${L.color || '#fff'};${sh}${box}${neon ? `text-shadow:0 0 6px ${L.color},0 0 16px ${L.color};` : ''}">${esc(L.text).replace(/\n/g, '<br>')}</div></div>`;
    }
    if (L.t === 'sticker') { const c = STK[L.style] || null; return `<div ${common}><div class="st-stk" style="font-size:${L.size || 30}px;${c ? `color:${c[1]};-webkit-text-stroke:1.2px ${c[0]};text-shadow:3px 3px 0 ${c[0]}` : ''}">${esc(L.text)}</div></div>`; }
    if (L.t === 'emoji') return `<div ${common}><div style="font-size:${L.size || 44}px">${esc(L.text)}</div></div>`;
    if (L.t === 'loc') return `<div ${common}><div class="st-chipL">${I('pin', 15)} ${esc(L.text)}</div></div>`;
    if (L.t === 'count') { const d = Math.max(0, Math.ceil((L.date - Date.now()) / DAY)); return `<div ${common}><div class="st-count"><small>${esc(L.label)}</small><b>${MR(d)}</b><span>दिवस बाकी</span></div></div>`; }
    if (L.t === 'link') return `<div ${common}><a class="st-link" href="${esc(L.url)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${I('globe', 16)} <span>${esc(L.title || L.url)}</span></a></div>`;
    if (L.t === 'weather') return `<div ${common}><div class="st-weather"><b>${esc(L.temp)}°</b><div><span>${esc(L.desc)}</span><small>${esc(L.city)}</small></div></div></div>`;
    if (L.t === 'poll') {
      const tot = (L.votes || [0, 0]).reduce((a, b) => a + b, 0) || 1; const voted = L.mine != null || (st && st.mine && !edit);
      return `<div ${common}><div class="st-poll"><b>${esc(L.q)}</b>${L.opts.map((o, k) => voted
        ? `<div class="po done ${L.mine === k ? 'me' : ''}"><i style="width:${Math.round((L.votes[k] || 0) * 100 / tot)}%"></i><span>${esc(o)}</span><em>${MR(Math.round((L.votes[k] || 0) * 100 / tot))}%</em></div>`
        : `<button class="po" ${edit ? '' : `onclick="event.stopPropagation();stVote(${i},${k})"`}>${esc(o)}</button>`).join('')}${voted ? `<small>${MR(tot === 1 && !L.votes[0] && !L.votes[1] ? 0 : tot)} मतं</small>` : ''}</div></div>`;
    }
    if (L.t === 'quiz') {
      const done = L.mine != null;
      return `<div ${common}><div class="st-poll quiz"><b>❓ ${esc(L.q)}</b>${L.opts.map((o, k) => `<button class="po ${done ? (k === L.correct ? 'ok' : k === L.mine ? 'bad' : '') : ''}" ${edit || done ? '' : `onclick="event.stopPropagation();stQuiz(${i},${k})"`}>${esc(o)}</button>`).join('')}</div></div>`;
    }
    if (L.t === 'ask') return `<div ${common}><div class="st-ask"><b>${esc(L.q)}</b>${edit ? '<span>इथे उत्तर लिहा…</span>' : st && st.mine ? `<span>${MR((L.answers || []).length)} उत्तरे आली</span>` : `<button onclick="event.stopPropagation();stAsk(${i})">उत्तर लिहा…</button>`}</div></div>`;
    return '';
  }
  const FILTERS = { none: 'none', gold: 'saturate(1.2) sepia(.18) contrast(1.05)', fresh: 'saturate(1.5) brightness(1.05)', cool: 'hue-rotate(-12deg) brightness(1.08)', bw: 'grayscale(1)', fade: 'contrast(.85) brightness(1.12) saturate(.7)', drama: 'contrast(1.35) brightness(.92)' };
  const FNAME = { none: 'मूळ', gold: 'सोनेरी', fresh: 'ताजे', cool: 'थंड', bw: 'काळा-पांढरा', fade: 'फिकट', drama: 'नाट्यमय' };
  function strokesSvg(strokes) {
    if (!strokes || !strokes.length) return '';
    return `<svg class="st-draw" viewBox="0 0 100 100" preserveAspectRatio="none">${strokes.map((s) => `<polyline points="${s.p.map((q) => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' ')}" fill="none" stroke="${s.c}" stroke-width="${s.w / 4}" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" style="stroke-width:${s.w}px"/>`).join('')}</svg>`;
  }
  function mediaSrc(st) { return st.img || ''; }
  function stageHtml(st, edit) {
    let bg = '';
    if (st.kind === 'photo') bg = st.mediaId ? `<img class="st-bgimg" data-media="${esc(st.mediaId)}" style="filter:${FILTERS[st.filter || 'none']}" alt="">` : `<img class="st-bgimg" src="${esc(mediaSrc(st))}" style="filter:${FILTERS[st.filter || 'none']}" alt="">`;
    if (st.kind === 'video') bg = `<video class="st-bgimg" id="stVid" playsinline ${edit ? 'muted' : ''} data-mid="${esc(st.mediaId || '')}" style="filter:${FILTERS[st.filter || 'none']}"></video>`;
    let center = '';
    if (st.kind === 'voice') {
      const bars = [10, 18, 28, 16, 36, 24, 44, 30, 20, 40, 52, 34, 26, 46, 20, 32, 50, 38, 22, 36, 48, 28, 18, 40, 24, 34];
      center = `<div class="st-voice"><button class="st-vplay" onclick="event.stopPropagation();stVoicePlay()" aria-label="ऐका">${I('play', 28)}</button><div class="st-vwave">${bars.map((b) => `<i style="height:${b}px"></i>`).join('')}</div><b>${MR(Math.floor((st.voice.dur || 0) / 60))}:${MR(String(Math.round((st.voice.dur || 0) % 60)).padStart(2, '0'))}</b>${st.voice.caption ? `<p>${esc(st.voice.caption)}</p>` : ''}</div>`;
    }
    if (st.kind === 'rate' && st.rate) {
      center = `<div class="st-rate"><div class="rh"><b>${esc(st.rate.title)}</b><small>${esc(st.rate.unit || '')}</small></div>${st.rate.rows.map(([n, v, c]) => { const d = +c || 0; return `<div class="rr"><span>${esc(n)}</span><b>₹${Number(v).toLocaleString('en-IN')}</b><i class="${d > 0 ? 'up' : d < 0 ? 'dn' : ''}">${d > 0 ? '▲ ' + d : d < 0 ? '▼ ' + Math.abs(d) : '—'}</i></div>`; }).join('')}<small class="rf">${new Date(st.time || Date.now()).toLocaleDateString('mr-IN', { day: 'numeric', month: 'long' })} • टिटवी</small></div>`;
    }
    return `<div class="st-stage ${st.dark ? 'darktext' : ''}" id="stStage" style="background:${st.bg || '#111'}">${bg}${center}${strokesSvg(st.strokes)}${(st.layers || []).map((L, i) => layerHtml(L, i, edit, st)).join('')}${st.music ? `<div class="st-musicchip">${I('music', 14)} ${esc(st.music.name)}</div>` : ''}</div>`;
  }

  // ---------- १. होम ----------
  function cardPreview(st) {
    if (st.kind === 'photo') return `<div class="st-cprev photo ${st.blur || SET.dataLimit ? 'blur' : ''}">${st.mediaId ? `<img data-media="${esc(st.mediaId)}" alt="">` : `<img src="${esc(st.img)}" alt="" loading="lazy">`}${(st.layers || []).find((l) => l.t === 'text') ? `<span>${esc(st.layers.find((l) => l.t === 'text').text)}</span>` : ''}${st.once ? '<em>एकदाच पाहता येईल</em>' : ''}</div>`;
    if (st.kind === 'video') return `<div class="st-cprev photo"><div class="st-vidph">${I('play', 26)}</div><span>${esc(st.caption || 'व्हिडिओ स्टेटस')}</span></div>`;
    if (st.kind === 'voice') { const bars = [8, 14, 10, 20, 16, 24, 12, 18, 22, 10, 16, 26, 14, 20, 12, 8, 18, 24, 16, 10, 22, 14, 18, 12, 20, 26, 10, 16, 22, 12]; return `<div class="st-cprev voice"><div class="t">${esc((st.voice.caption || 'व्हॉईस स्टेटस').slice(0, 60))}</div><div class="w"><span class="pb">${I('play', 12)}</span>${bars.map((b, k) => `<i style="height:${b}px;${k > 10 ? 'opacity:.45' : ''}"></i>`).join('')}<small>${MR(Math.floor(st.voice.dur / 60))}:${MR(String(Math.round(st.voice.dur % 60)).padStart(2, '0'))}</small></div></div>`; }
    if (st.kind === 'rate') return `<div class="st-cprev rate"><b>${esc(st.rate.title)}</b>${st.rate.rows.slice(0, 3).map((r) => `<div><span>${esc(r[0])}</span><b>₹${esc(r[1])}</b></div>`).join('')}</div>`;
    const poll = (st.layers || []).find((l) => l.t === 'poll'); const txt = (st.layers || []).find((l) => l.t === 'text'); const cnt = (st.layers || []).find((l) => l.t === 'count');
    let h = `<div class="st-cprev text" style="background:${st.dark ? st.bg : 'linear-gradient(90deg,#fff7e6,#fdf0f7)'}">`;
    if (txt) h += `<div class="t" style="${st.dark ? '' : ''}">${esc(txt.text)}</div>`;
    if (cnt) h += `<div class="t">⏳ ${esc(cnt.label)} — ${MR(Math.max(0, Math.ceil((cnt.date - Date.now()) / DAY)))} दिवस बाकी</div>`;
    if (poll) { const tot = poll.votes.reduce((a, b) => a + b, 0) || 1; h += poll.opts.map((o, k) => `<div class="pr"><span>${esc(o)} (${MR(Math.round(poll.votes[k] * 100 / tot))}%)</span><div><i style="width:${Math.round(poll.votes[k] * 100 / tot)}%"></i></div></div>`).join(''); }
    return h + '</div>';
  }
  function homeView() {
    const L = live().filter((s) => !s.mine);
    const snoozed = (n) => SET.snooze[n] && SET.snooze[n] > Date.now();
    const muted = (n) => SET.muted.includes(n) || snoozed(n);
    let list = L;
    if (S.chip === 'fam' || S.chip === 'fr' || S.chip === 'work') list = L.filter((s) => person(s.author).g === S.chip);
    if (S.chip === 'fav') list = L.filter((s) => SET.fav.includes(s.author));
    if (S.chip === 'mute') list = L.filter((s) => muted(s.author)); else list = list.filter((s) => !muted(s.author));
    if (S.q) list = list.filter((s) => s.author.includes(S.q) || JSON.stringify(s.layers || '').includes(S.q) || (s.caption || '').includes(S.q));
    const byA = {}; list.forEach((s) => { (byA[s.author] = byA[s.author] || []).push(s); });
    const authors = Object.keys(byA).map((a) => { const arr = byA[a].sort((x, y) => x.time - y.time); return { a, arr, last: arr[arr.length - 1], unseen: arr.filter((s) => !seen.includes(s.id)).length }; }).sort((x, y) => (y.unseen > 0) - (x.unseen > 0) || y.last.time - x.last.time);
    const mine = live().filter((s) => s.mine).sort((a, b) => a.time - b.time);
    const sched = items.filter((s) => s.mine && s.schedAt && s.schedAt > Date.now());
    const mem = getJ(MEM_KEY, []); const yr = mem.find((m) => { const d = new Date(m.time), t = new Date(); return d.getDate() === t.getDate() && d.getMonth() === t.getMonth() && d.getFullYear() < t.getFullYear(); });
    const drafts = getJ(DRAFT_KEY, []);
    const chips = [['all', 'सगळे', ''], ['fam', 'कुटुंब', I('home', 15, 'style="color:#e11d48"')], ['fr', 'मित्र', I('users', 15, 'style="color:#2563eb"')], ['work', 'काम', I('bag', 15, 'style="color:#b45309"')], ['fav', 'फेव्हरेट्स', I('star', 15, 'style="color:#f59e0b;fill:#f59e0b"')], ['mute', 'म्यूट/स्नूझ', '']];
    const ring = (n, total) => { if (!total) return 'linear-gradient(135deg,#8b3dff,#ec4899)'; if (total === 1) return n ? 'linear-gradient(135deg,#8b3dff,#ec4899)' : '#d0d5dd'; const seg = 360 / total; let g = []; for (let k = 0; k < total; k++) { const c = k < total - n ? '#d0d5dd' : ['#8b3dff', '#a855f7', '#ec4899', '#f59e0b'][k % 4]; g.push(`${c} ${k * seg + 4}deg ${(k + 1) * seg - 4}deg, transparent ${(k + 1) * seg - 4}deg ${(k + 1) * seg + 4}deg`); } return `conic-gradient(${g.join(',')})`; };
    const CHIP_L = { all: 'सगळे मित्र', fam: 'कुटुंब', fr: 'मित्र', work: 'काम', fav: 'फेव्हरेट्स', mute: 'म्यूट / स्नूझ' };
    const snip = (st) => { const t = (st.layers || []).find((l) => l.t === 'text'); if (t) return t.text; if (st.caption) return st.caption; if (st.kind === 'voice') return '🎙️ ' + (st.voice.caption || 'व्हॉईस स्टेटस'); if (st.kind === 'rate') return '📈 ' + st.rate.title; if (st.kind === 'video') return '🎬 व्हिडिओ'; const c = (st.layers || []).find((l) => l.t === 'count'); if (c) return '⏳ ' + c.label; const pl = (st.layers || []).find((l) => l.t === 'poll'); if (pl) return '📊 ' + pl.q; return '📷 फोटो'; };
    const thumb = (st) => st.kind === 'photo' ? `<span class="st-rthumb ${st.blur || SET.dataLimit ? 'blur' : ''}">${st.mediaId ? `<img data-media="${esc(st.mediaId)}" alt="">` : `<img src="${esc(st.img)}" alt="" loading="lazy">`}</span>` : '';
    const shown = S.showAll ? authors : authors.slice(0, 6);
    return `<div class="st-top st-top2">
        <div class="st-ttl"><b>स्टेटस</b><i></i></div>
        <button class="st-fpill" onclick="stFilterSheet()">${I('users', 16)} ${CHIP_L[S.chip]} ▾</button>
        <span style="flex:1"></span>
        <button class="st-ib round" onclick="stSearch()" aria-label="शोधा">${I('search', 20)}</button>
        <button class="st-ib round" onclick="stGo('settings')" aria-label="स्टेटस सेटिंग्ज">${I('more', 20)}</button>
      </div>
      ${S.searching ? `<div class="st-searchw">${I('search', 17)}<input id="stQ" placeholder="नाव किंवा मजकूर शोधा…" value="${esc(S.q)}" oninput="stQ(this.value)"><button onclick="stSearch(0)" aria-label="बंद">${I('x', 16)}</button></div>` : ''}
      <div class="st-mycard2" onclick="${mine.length ? "stOpenAuthor('" + ME.n + "')" : 'stNew()'}">
        <span class="st-myav2 ${mine.length ? 'has' : ''}" ${mine.length ? `style="background:${ring(0, mine.length)}"` : ''}><img src="${myPic()}" alt=""><i>${I('plus', 11)}</i></span>
        <div class="st-myt"><b>माझा स्टेटस</b><small>${mine.length ? MR(mine.length) + ' स्टेटस • ' + ago(mine[mine.length - 1].time) + ' • ' + MR(mine.reduce((a, s) => a + (s.views || 0), 0)) + ' व्ह्यूज' : 'टॅप करून फोटो / व्हिडिओ टाका'}</small></div>
        <button class="st-plus" onclick="event.stopPropagation();stNew()" aria-label="नवीन स्टेटस">${I('plus', 24)}</button>
      </div>
      ${sched.length || drafts.length ? `<div class="st-minirow">${sched.length ? `<button onclick="stGo('sched')">${I('cal', 15)} ${MR(sched.length)} शेड्यूल्ड</button>` : ''}${drafts.length ? `<button onclick="stGo('drafts')">${I('bookmark', 15)} ${MR(drafts.length)} ड्राफ्ट्स</button>` : ''}<button onclick="stGo('memories')">${I('heart', 15)} आठवणी</button></div>` : ''}
      ${yr ? `<div class="st-memcard" onclick="stViewMemory('${yr.id}')"><span>🕰️</span><div><b>मागच्या वर्षी आज</b><small>तुमचा स्टेटस पुन्हा पाहा आणि शेअर करा</small></div>${I('chev', 18)}</div>` : ''}
      <div class="st-sec2"><b>${S.chip === 'mute' ? 'म्यूट / स्नूझ केलेले' : 'अलीकडील अपडेट्स'}<i></i></b>${authors.length > 6 ? `<button onclick="stShowAll()">${S.showAll ? 'कमी पहा' : 'सर्व पहा'} ${I('chev', 16)}</button>` : ''}</div>
      ${authors.length ? `<div class="st-rlist">${shown.map(({ a, arr, last, unseen }) => `<div class="st-row2 ${unseen ? 'new' : 'seen'}" onclick="stOpenAuthor('${esc(a)}')">
          ${avatar(a, 62, ring(unseen, arr.length))}
          <div class="st-rt"><b>${esc(a)}${SET.fav.includes(a) ? ' ' + I('star', 14, 'style="color:#f59e0b;fill:#f59e0b;display:inline;vertical-align:-1px"') : ''}</b><small>${esc(snip(last).slice(0, 48))}</small></div>
          <div class="st-rm"><small>${ago(last.time)}</small>${unseen ? '<i></i>' : ''}</div>
          <button class="st-ib sm" onclick="event.stopPropagation();stAuthorMenu('${esc(a)}')" aria-label="पर्याय">${I('more', 18)}</button>
        </div>`).join('')}</div>` : `<div class="st-empty">${S.chip === 'mute' ? 'कोणालाही म्यूट केलेलं नाही.' : S.q ? 'काही सापडलं नाही.' : 'अजून कोणाचा स्टेटस नाही.'}</div>`}
      <button class="st-morebtn" onclick="${authors.length > 6 && !S.showAll ? 'stShowAll()' : "openTab('chats')"}">${I('users', 18)} ${authors.length > 6 && !S.showAll ? 'आणखी मित्र पहा' : 'मित्रांना टिटवीवर बोलवा'} ${I('arrow', 17)}</button>
      <div style="height:24px"></div>`;
  }

  // ---------- २. नवीन स्टेटस (शीट) ----------
  function newSheet() {
    const drafts = getJ(DRAFT_KEY, []);
    const row = (fn, bg, c, ic, t, s) => `<button class="st-opt" onclick="stCloseSheet();${fn}"><span style="background:${bg};color:${c}">${ic}</span><div><b>${t}</b><small>${s}</small></div>${I('chev', 18)}</button>`;
    return `<div class="st-sheet" onclick="stCloseSheet()"><div class="st-sheetbox" onclick="event.stopPropagation()"><div class="st-handle"></div>
      <div class="st-sh"><div><b>नवीन स्टेटस</b><small>कोणता स्टेटस टाकायचा आहे?</small></div><button class="st-x" onclick="stCloseSheet()" aria-label="बंद">${I('x', 18)}</button></div>
      ${row("stPick('image')", '#e0ecff', '#2563eb', I('img', 25), 'फोटो', 'गॅलरीतून फोटो निवडा • एकावेळी १० पर्यंत')}
      ${row("stPick('camera')", '#f3e8ff', '#7c3aed', I('cam', 25), 'कॅमेरा', 'आत्ता फोटो काढा')}
      ${row("stPick('video')", '#fde4f1', '#e11d48', I('vid', 25), 'व्हिडिओ', 'गॅलरीतून व्हिडिओ, ३० सेकंदांपर्यंत ट्रिम')}
      ${row("stGo('voice')", '#dcfce7', '#16a34a', I('mic', 25), 'व्हॉईस', 'आवाज रेकॉर्ड करा, मराठी कॅप्शनसह')}
      ${row("stTextNew()", '#fef3c7', '#92400e', '<b style="font-family:Mukta,sans-serif;font-size:22px">“अ”</b>', 'मजकूर / सुविचार', 'विचार, सुविचार, शुभेच्छा, पोल, क्विझ')}
      ${row("stTemplates()", '#ede9fe', '#6d28d9', I('trend', 25), 'टेम्प्लेट्स', 'बाजारभाव, सण शुभेच्छा, हवामान, काउंटडाउन')}
      ${drafts.length ? `<button class="st-linkbtn" onclick="stCloseSheet();stGo('drafts')">${I('bookmark', 15)} ${MR(drafts.length)} ड्राफ्ट्स पूर्ण करा</button>` : ''}
      <div class="st-note">स्टेटस २४ तासांनी आपोआप जाईल • तुम्ही कधीही काढू शकता</div></div></div>`;
  }
  const QUOTES = ['मेहनतीला पर्याय नाही, सातत्य असेल तर यश नक्की!', 'प्रयत्नांती परमेश्वर.', 'जिथे इच्छा, तिथे मार्ग.', 'आजचा दिवस तुमचा आहे — मनापासून जगा!', 'छोटे छोटे प्रयत्न मोठे यश घडवतात.', 'वाचाल तर वाचाल.', 'हसत राहा, पुढे चालत राहा.', 'शिस्त हीच यशाची पहिली पायरी.', 'स्वप्नं मोठी ठेवा आणि मेहनत त्याहून मोठी.', 'चांगले विचार, चांगले दिवस.'];
  const FESTS = [['दीपावलीच्या हार्दिक शुभेच्छा! 🪔', '#7c2d12', '#ea580c'], ['गणपती बाप्पा मोरया! 🙏', '#9a3412', '#f59e0b'], ['गुढीपाडव्याच्या शुभेच्छा! 🚩', '#be185d', '#f97316'], ['मकर संक्रांतीच्या शुभेच्छा! तिळगूळ घ्या, गोड बोला 🪁', '#0e7490', '#f59e0b'], ['होळीच्या रंगीत शुभेच्छा! 🎨', '#7e22ce', '#ec4899'], ['दसऱ्याच्या हार्दिक शुभेच्छा! 🌼', '#b45309', '#facc15'], ['शिवजयंतीच्या शुभेच्छा! जय शिवराय 🚩', '#9a3412', '#dc2626'], ['नववर्षाच्या हार्दिक शुभेच्छा! 🎉', '#1e1b4b', '#7c3aed']];
  function templatesSheet() {
    return `<div class="st-sheet" onclick="stCloseSheet()"><div class="st-sheetbox" onclick="event.stopPropagation()"><div class="st-handle"></div>
      <div class="st-sh"><div><b>टेम्प्लेट्स</b><small>एक निवडा, मग बदला</small></div><button class="st-x" onclick="stCloseSheet()" aria-label="बंद">${I('x', 18)}</button></div>
      <div class="st-tgrid">
        <button onclick="stCloseSheet();stTplQuote()" style="background:linear-gradient(160deg,#fef3c7,#fcd34d);color:#78350f"><small>सुविचार</small><b style="font-family:'Tiro Devanagari Marathi',serif">“प्रयत्नांती परमेश्वर.”</b><span>${MR(QUOTES.length)} सुविचार</span></button>
        <button onclick="stCloseSheet();stTplFest()" style="background:linear-gradient(160deg,#9a3412,#c2410c);color:#fff"><small>सण-उत्सव</small><b>दीपावलीच्या शुभेच्छा!</b><span>${MR(FESTS.length)} सण</span></button>
        <button onclick="stCloseSheet();stTplRate()" style="background:#fff;color:#065f46;border:1px solid #d1fae5"><small>बाजारभाव कार्ड</small><b>कापूस ₹७,२००</b><span>दर बदलून पोस्ट करा</span></button>
        <button onclick="stCloseSheet();stTplCount()" style="background:linear-gradient(160deg,#1e1b4b,#4338ca);color:#fff"><small>परीक्षा काउंटडाउन</small><b style="font-size:26px">१८ दिवस</b><span>तारीख निवडा</span></button>
        <button onclick="stCloseSheet();stTplWeather()" style="background:linear-gradient(160deg,#0ea5e9,#1d4ed8);color:#fff"><small>आजचं हवामान</small><b>☀️ ३०°</b><span>तुमच्या ठिकाणचं</span></button>
        <button onclick="stCloseSheet();stTplAsk()" style="background:linear-gradient(160deg,#fdf2f8,#ede9fe);color:#5b21b6"><small>प्रश्न विचारा</small><b>मला काहीही विचारा!</b><span>मित्र उत्तर लिहितील</span></button>
      </div></div></div>`;
  }

  // ---------- ३. निवड (फोटो/व्हिडिओ) ----------
  let pickedQueue = [];
  window.stPick = (kind) => {
    const inp = document.createElement('input'); inp.type = 'file';
    inp.accept = kind === 'video' ? 'video/*' : 'image/*'; if (kind === 'camera') inp.capture = 'environment'; if (kind === 'image') inp.multiple = true;
    inp.onchange = async () => {
      const fs = [...(inp.files || [])].slice(0, 10); if (!fs.length) return;
      if (kind === 'video') {
        const f = fs[0]; if (f.size > 60 * 1048576) { alert('व्हिडिओ ६० MB पेक्षा लहान हवा.'); return; }
        toast('व्हिडिओ तयार होत आहे…'); const id = await window.TitviMedia.put(f); const url = URL.createObjectURL(f);
        const dur = await new Promise((r) => { const v = document.createElement('video'); v.preload = 'metadata'; v.onloadedmetadata = () => r(v.duration || 30); v.onerror = () => r(30); v.src = url; });
        startEditor({ kind: 'video', mediaId: id, localUrl: url, trim: [0, Math.min(30, dur)], dur, speed: 1, volOrig: 1, layers: [], strokes: [] }); return;
      }
      toast('फोटो तयार होत आहेत…');
      pickedQueue = [];
      for (const f of fs) { const blob = await shrink(f); const id = await window.TitviMedia.put(blob); pickedQueue.push({ kind: 'photo', mediaId: id, localUrl: URL.createObjectURL(blob), filter: 'none', layers: [], strokes: [] }); }
      if (pickedQueue.length > 1) { S.stack.push(S.view); S.view = 'picked'; render(); } else startEditor(pickedQueue[0], []);
    };
    inp.click();
  };
  function shrink(f) {
    const max = SET.dataLimit ? 720 : 1280, q = SET.dataLimit ? 0.62 : 0.84;
    return new Promise((res) => { const img = new Image(); const u = URL.createObjectURL(f); img.onload = () => { const k = Math.min(1, max / Math.max(img.width, img.height)); const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(u); c.toBlob((b) => res(b || f), 'image/jpeg', q); }; img.onerror = () => res(f); img.src = u; });
  }
  function pickedView() {
    return `<div class="st-lt">
      <div class="st-top"><button class="st-ib" onclick="stBack()" aria-label="मागे">${I('back', 23)}</button><div class="st-tt"><b>फोटो निवडले</b><small>${MR(pickedQueue.length)} फोटो • प्रत्येक वेगळा स्टेटस होईल</small></div><button class="st-newbtn" onclick="stEditPicked(0)">पुढे ${I('arrow', 16)}</button></div>
      <div class="st-pgrid">${pickedQueue.map((p, k) => `<div class="st-pg"><img src="${p.localUrl}" alt=""><span class="n">${MR(k + 1)}</span><button onclick="stPickRemove(${k})" aria-label="काढा">${I('x', 12)}</button></div>`).join('')}<button class="st-pg add" onclick="stPick('image')">${I('plus', 28)}<span>आणखी</span></button></div>
      <div class="st-bottom"><button class="st-grad big" onclick="stEditPicked(0)">एडिट करायला पुढे</button></div></div>`;
  }
  window.stPickRemove = (k) => { pickedQueue.splice(k, 1); if (!pickedQueue.length) { stBack(); return; } render(); };
  window.stEditPicked = (k) => startEditor(pickedQueue[k], pickedQueue);

  // ---------- ४. एडिटर ----------
  const COLORS = ['#ffffff', '#facc15', '#f97316', '#ec4899', '#a855f7', '#3b82f6', '#22c55e', '#111827'];
  const TBG = [W('#fff4e3', '#efe7ff'), W('#8b3dff', '#ec4899'), W('#f59e0b', '#dc2626'), W('#14b8a6', '#0f766e'), W('#60a5fa', '#4338ca'), W('#1e1b4b', '#4338ca'), W('#111827', '#374151'), W('#fecdd3', '#c4b5fd')];
  function startEditor(base, queue) {
    S.ed = Object.assign({ mode: 'move', sel: null, color: '#ffffff', brush: 6, tool: null, queue: queue || [], qi: queue ? Math.max(0, queue.indexOf(base)) : 0 }, { st: base });
    if (S.view !== 'editor') S.stack.push(S.view);
    S.view = 'editor'; render();
  }
  window.stTextNew = (text, bg, extra) => {
    const dark = !bg || bg === TBG[0] || bg === TBG[7];
    startEditor({ kind: 'text', bg: bg || TBG[0], dark, font: 'bold', layers: [{ t: 'text', text: text || 'तुमचा विचार इथे लिहा…', x: 50, y: 38, size: 30, color: dark ? '#24124a' : '#ffffff', font: 'bold', placeholder: !text }].concat(extra || []), strokes: [] });
    if (!text) setTimeout(() => stEditText(0), 120);
  };
  // टिटवी म्युझिकमधून गाण्यासह नवीन स्टेटस (गाण्याची क्लिप)
  window.stNewWithSong = (m, title, art) => {
    const bg = 'linear-gradient(160deg,#4a1d6e,#be185d 70%,#f97316)';
    startEditor({ kind: 'text', bg, dark: false, font: 'bold', layers: [{ t: 'text', text: title || m.name || 'आवडतं गाणं', x: 50, y: 40, size: 30, color: '#ffffff', font: 'bold' }], strokes: [], music: m });
  };
  function editorView() {
    const E = S.ed, st = E.st; const isText = st.kind === 'text' || st.kind === 'rate' || st.kind === 'voice';
    const L = E.sel != null ? st.layers[E.sel] : null;
    const tools = `<div class="st-etools">
      <button class="st-eb" onclick="stEdClose()" aria-label="बंद">${I('x', 20)}</button><span style="flex:1"></span>
      ${st.strokes && st.strokes.length ? `<button class="st-eb" onclick="stUndo()" aria-label="पूर्ववत">${I('undo', 19)}</button>` : ''}
      <button class="st-eb" onclick="stAddText()" aria-label="मजकूर"><b style="font-family:Mukta,sans-serif;font-size:17px">Aa</b></button>
      <button class="st-eb ${E.mode === 'draw' ? 'on' : ''}" onclick="stDraw()" aria-label="ब्रश">${I('brush', 19)}</button>
      <button class="st-eb" onclick="stStickers()" aria-label="स्टिकर्स">${I('smile', 20)}</button>
      <button class="st-eb" onclick="stMusic()" aria-label="म्युझिक">${I('music', 19)}</button>
      <button class="st-eb ai" onclick="stAI()" aria-label="AI टूल्स">${I('spark', 19)}</button>
      <button class="st-eb" onclick="stSaveDraft()" aria-label="ड्राफ्ट सेव्ह">${I('down', 19)}</button></div>`;
    let bottom = '';
    if (E.mode === 'draw') bottom = `<div class="st-colors">${COLORS.map((c) => `<button class="${E.color === c ? 'on' : ''}" style="background:${c}" onclick="stColor('${c}')" aria-label="रंग"></button>`).join('')}</div>
      <div class="st-slider"><span style="width:6px;height:6px"></span><input type="range" min="2" max="24" value="${E.brush}" oninput="stBrush(this.value)" aria-label="ब्रश साईज"><span style="width:16px;height:16px"></span><small>ब्रश ${MR(E.brush)}px</small></div>
      <button class="st-done" onclick="stDraw()">${I('check', 16)} ड्रॉइंग झालं</button>`;
    else if (L && L.t === 'text') bottom = `<div class="st-fonts">${[['bold', 'ठळक'], ['pretty', 'सुंदर'], ['hand', 'हाताक्षरी'], ['neon', 'निऑन'], ['classic', 'क्लासिक']].map(([k, l]) => `<button class="${L.font === k ? 'on' : ''}" style="font-family:${FONTS[k]}" onclick="stLayerSet('font','${k}')">${l}</button>`).join('')}</div>
      <div class="st-colors">${COLORS.map((c) => `<button class="${L.color === c ? 'on' : ''}" style="background:${c}" onclick="stLayerSet('color','${c}')" aria-label="रंग"></button>`).join('')}</div>
      <div class="st-row"><button class="st-pill ${L.shadow ? 'on' : ''}" onclick="stLayerSet('shadow',${L.shadow ? 0 : 1})">सावली</button><button class="st-pill ${L.box ? 'on' : ''}" onclick="stLayerSet('box','${L.box ? '' : 'rgba(255,255,255,.88)'}')">हायलाइट बॉक्स</button>
        <div class="st-mini"><small>आकार</small><input type="range" min="14" max="56" value="${L.size || 26}" oninput="stLayerSet('size',+this.value,1)" aria-label="अक्षरांचा आकार"></div>
        <button class="st-pill" onclick="stEditText(${E.sel})">बदला</button><button class="st-pill red" onclick="stDelLayer()">${I('trash', 14)}</button></div>`;
    else if (L) bottom = `<div class="st-row"><span class="st-hint">ओढून हलवा</span><div class="st-mini"><small>आकार</small><input type="range" min="0.6" max="1.8" step="0.05" value="${L.scale || 1}" oninput="stLayerSet('scale',+this.value,1)" aria-label="आकार"></div>${['poll', 'quiz', 'ask', 'count', 'loc', 'link'].includes(L.t) ? `<button class="st-pill" onclick="stEditSticker(${E.sel})">बदला</button>` : ''}<button class="st-pill red" onclick="stDelLayer()">${I('trash', 14)} काढा</button><button class="st-pill" onclick="stSel(null)">${I('check', 14)}</button></div>`;
    else {
      if (st.kind === 'photo') bottom = `<div class="st-filters">${Object.keys(FILTERS).map((k) => `<button class="${(st.filter || 'none') === k ? 'on' : ''}" onclick="stFilter('${k}')"><img src="${st.localUrl || st.img || ''}" ${!st.localUrl && st.mediaId ? `data-media="${esc(st.mediaId)}"` : ''} style="filter:${FILTERS[k]}" alt=""><span>${FNAME[k]}</span></button>`).join('')}</div>`;
      if (st.kind === 'video') bottom = videoTools(st);
      if (st.kind === 'text') bottom = `<div class="st-bgs">${TBG.map((g) => `<button class="${st.bg === g ? 'on' : ''}" style="background:${g}" onclick="stBg('${g}')" aria-label="पार्श्वभूमी"></button>`).join('')}<button class="st-bgimgb" onclick="stAI('bg')">${I('spark', 16)}</button></div>`;
      if (st.kind === 'rate') bottom = `<button class="st-done" onclick="stTplRate(1)">${I('trend', 16)} दर बदला</button>`;
      if (st.kind === 'voice') bottom = `<div class="st-bgs">${TBG.slice(1).map((g) => `<button class="${st.bg === g ? 'on' : ''}" style="background:${g}" onclick="stBg('${g}')" aria-label="पार्श्वभूमी"></button>`).join('')}</div>`;
    }
    const queue = E.queue.length > 1 ? `<div class="st-qstrip">${E.queue.map((q, k) => `<button class="${k === E.qi ? 'on' : ''}" onclick="stQueueGo(${k})"><img src="${q.localUrl}" alt=""></button>`).join('')}</div>` : '';
    return `<div class="st-editor">${tools}${queue}
      <div class="st-canvaswrap ${isText ? 'card' : ''}">${stageHtml(st, true)}<svg class="st-drawlive" id="stDrawSvg" viewBox="0 0 100 100" preserveAspectRatio="none" style="pointer-events:${E.mode === 'draw' ? 'auto' : 'none'}"></svg><span class="st-badge24">टिटवी स्टेटस • २४ तास</span></div>
      <div class="st-ebottom">${bottom}
        <div class="st-row end"><button class="st-aud" onclick="stShareGo()">${I('lock', 15)} ${AUD[SET.aud][0]} ▾</button><button class="st-post" onclick="stShareGo()"><img src="${myPic()}" alt="">${E.queue.length > 1 ? 'सर्व ' + MR(E.queue.length) + ' पुढे' : 'स्टेटस पोस्ट करा'} ${I('arrow', 17)}</button></div></div></div>`;
  }
  function videoTools(st) {
    const d = st.dur || 30; const s = st.trim[0], e = st.trim[1];
    return `<div class="st-trim"><div class="th"><b>${I('scissors', 15)} ट्रिम</b><span>${MR(Math.round(e - s))} सेकंद (${MR(s.toFixed(0))} – ${MR(e.toFixed(0))})</span></div>
      <label>सुरुवात<input type="range" min="0" max="${Math.max(0, d - 1).toFixed(1)}" step="0.5" value="${s}" oninput="stTrim(0,+this.value)"></label>
      <label>शेवट<input type="range" min="1" max="${d.toFixed(1)}" step="0.5" value="${e}" oninput="stTrim(1,+this.value)"></label>
      <div class="st-row">${[0.5, 1, 1.5, 2].map((v) => `<button class="st-pill ${st.speed === v ? 'on' : ''}" onclick="stSpeed(${v})">${MR(v)}x</button>`).join('')}<button class="st-pill ${st.volOrig ? 'on' : ''}" onclick="stVolOrig()">${I('vol', 14)} मूळ आवाज</button></div></div>`;
  }
  const AUD = { all: ['सर्व संपर्क', 'तुमचे सगळे टिटवी संपर्क', 'globe'], fam: ['कुटुंब व मित्र', 'कुटुंब आणि मित्रांना', 'home'], work: ['फक्त काम', 'ऑफिस व व्यवसायाचे संपर्क', 'bag'], close: ['जवळचे वर्तुळ', 'तुमच्या फेव्हरेट्सना', 'heart'] };

  // एडिटर कृती
  const ED = () => S.ed && S.ed.st;
  window.stEdClose = () => {
    const st = ED(); const dirty = st && ((st.layers || []).some((l) => !l.placeholder) || (st.strokes || []).length || st.kind !== 'text');
    if (dirty && !confirm('हा स्टेटस सोडायचा? (ड्राफ्ट सेव्ह करायचा असेल तर ⬇ दाबा)')) return;
    stopMedia(); S.ed = null; pickedQueue = []; S.view = 'home'; S.stack = []; render();
  };
  window.stAddText = () => { const st = ED(); st.layers.push({ t: 'text', text: 'नवीन मजकूर', x: 50, y: 50, size: 28, color: st.dark ? '#24124a' : '#ffffff', font: 'bold', shadow: st.kind === 'photo' ? 1 : 0 }); S.ed.sel = st.layers.length - 1; S.ed.mode = 'move'; render(); stEditText(S.ed.sel); };
  window.stEditText = (i) => {
    const L = ED().layers[i]; if (!L) return;
    sheet('मजकूर लिहा', `<textarea id="stTxtIn" class="st-in" rows="4" maxlength="300" placeholder="तुमचा विचार…">${L.placeholder ? '' : esc(L.text)}</textarea><div class="st-row"><button class="st-pill" onclick="stQuoteFill()">${I('spark', 14)} सुविचार सुचवा</button><button class="st-pill" onclick="stDictate('stTxtIn')">${I('mic', 14)} बोलून लिहा</button></div>`, (d) => {
      const v = d.querySelector('#stTxtIn').value.trim(); if (!v) { stDelLayerI(i); return; } L.text = v; delete L.placeholder; S.ed.sel = i; render();
    }, 'झालं');
    setTimeout(() => document.getElementById('stTxtIn')?.focus(), 80);
  };
  window.stQuoteFill = () => { const t = document.getElementById('stTxtIn'); if (t) t.value = QUOTES[Math.floor(Math.random() * QUOTES.length)]; };
  window.stDictate = (id) => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { toast('या फोनमध्ये बोलून लिहिण्याची सोय नाही — Google कीबोर्डवरील 🎤 वापरा'); document.getElementById(id)?.focus(); return; }
    const r = new SR(); r.lang = 'mr-IN'; r.interimResults = false; r.onresult = (e) => { const t = document.getElementById(id); if (t) t.value = (t.value + ' ' + e.results[0][0].transcript).trim(); }; r.onerror = () => toast('आवाज ओळखता आला नाही'); r.start(); toast('बोला…');
  };
  window.stLayerSet = (k, v, noRender) => { const L = ED().layers[S.ed.sel]; if (!L) return; L[k] = v; if (noRender) { const el = document.querySelector(`#stStage .st-l[data-i="${S.ed.sel}"]`); if (el) { const tmp = document.createElement('div'); tmp.innerHTML = layerHtml(L, S.ed.sel, true, ED()); const n = tmp.firstChild; el.replaceWith(n); applyScale(n, L); } } else render(); };
  function applyScale(el, L) { if (el && L.scale) el.style.transform = `translate(-50%,-50%) scale(${L.scale})`; }
  window.stDelLayer = () => stDelLayerI(S.ed.sel);
  function stDelLayerI(i) { ED().layers.splice(i, 1); S.ed.sel = null; render(); }
  window.stSel = (i) => { S.ed.sel = i; render(); };
  window.stDraw = () => { S.ed.mode = S.ed.mode === 'draw' ? 'move' : 'draw'; S.ed.sel = null; render(); };
  window.stColor = (c) => { S.ed.color = c; render(); };
  window.stBrush = (v) => { S.ed.brush = +v; const s = document.querySelector('.st-slider small'); if (s) s.textContent = 'ब्रश ' + MR(v) + 'px'; };
  window.stUndo = () => { ED().strokes.pop(); render(); };
  window.stFilter = (k) => { ED().filter = k; render(); };
  window.stBg = (g) => { const st = ED(); st.bg = g; st.dark = g === TBG[0] || g === TBG[7]; st.layers.forEach((l) => { if (l.t === 'text' && (l.color === '#24124a' || l.color === '#ffffff')) l.color = st.dark ? '#24124a' : '#ffffff'; }); render(); };
  window.stTrim = (k, v) => { const st = ED(); st.trim[k] = v; if (st.trim[1] - st.trim[0] > 30) { if (k === 0) st.trim[1] = st.trim[0] + 30; else st.trim[0] = st.trim[1] - 30; } if (st.trim[1] <= st.trim[0]) st.trim[k === 0 ? 1 : 0] = k === 0 ? v + 1 : Math.max(0, v - 1); const sp = document.querySelector('.st-trim .th span'); if (sp) sp.textContent = `${MR(Math.round(st.trim[1] - st.trim[0]))} सेकंद (${MR(st.trim[0].toFixed(0))} – ${MR(st.trim[1].toFixed(0))})`; const v2 = document.getElementById('stVid'); if (v2) v2.currentTime = st.trim[0]; };
  window.stSpeed = (v) => { ED().speed = v; render(); };
  window.stVolOrig = () => { ED().volOrig = ED().volOrig ? 0 : 1; render(); };
  window.stQueueGo = (k) => { const E = S.ed; E.qi = k; E.st = E.queue[k]; E.sel = null; render(); };
  window.stSaveDraft = () => {
    const st = ED(); const d = getJ(DRAFT_KEY, []);
    const copy = Object.assign({}, st); delete copy.localUrl; copy.draftAt = Date.now(); copy.id = 'd' + Date.now();
    d.unshift(copy); if (setJ(DRAFT_KEY, d.slice(0, 20))) toast('ड्राफ्ट सेव्ह झाला ✓ — "नवीन स्टेटस" मध्ये मिळेल');
  };

  // ओढणे (drag) आणि ड्रॉइंग
  function bindStage() {
    const stage = document.getElementById('stStage'); if (!stage || S.view !== 'editor') return;
    const E = S.ed, st = E.st;
    stage.querySelectorAll('.st-l').forEach((el) => applyScale(el, st.layers[+el.dataset.i]));
    let drag = null;
    stage.onpointerdown = (e) => {
      if (E.mode === 'draw') return;
      const el = e.target.closest('.st-l'); if (!el) { if (E.sel != null) { E.sel = null; render(); } return; }
      const i = +el.dataset.i; const r = stage.getBoundingClientRect();
      drag = { i, el, r, sx: e.clientX, sy: e.clientY, x0: st.layers[i].x, y0: st.layers[i].y, moved: false };
      el.setPointerCapture && el.setPointerCapture(e.pointerId); e.preventDefault();
    };
    stage.onpointermove = (e) => {
      if (!drag) return; const dx = (e.clientX - drag.sx) / drag.r.width * 100, dy = (e.clientY - drag.sy) / drag.r.height * 100;
      if (Math.abs(dx) + Math.abs(dy) > 0.8) drag.moved = true;
      const L = st.layers[drag.i]; L.x = Math.max(4, Math.min(96, drag.x0 + dx)); L.y = Math.max(4, Math.min(96, drag.y0 + dy));
      drag.el.style.left = L.x + '%'; drag.el.style.top = L.y + '%';
    };
    stage.onpointerup = () => {
      if (!drag) return; const d = drag; drag = null;
      if (!d.moved) { if (E.sel === d.i && st.layers[d.i].t === 'text') stEditText(d.i); else { E.sel = d.i; render(); } }
      else if (E.sel !== d.i) { E.sel = d.i; render(); }
    };
    const svg = document.getElementById('stDrawSvg'); if (!svg) return;
    let cur = null, poly = null;
    svg.onpointerdown = (e) => { if (E.mode !== 'draw') return; const r = svg.getBoundingClientRect(); cur = { c: E.color, w: E.brush, p: [[(e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100]] }; poly = document.createElementNS('http://www.w3.org/2000/svg', 'polyline'); poly.setAttribute('fill', 'none'); poly.setAttribute('stroke', cur.c); poly.setAttribute('stroke-linecap', 'round'); poly.setAttribute('stroke-linejoin', 'round'); poly.setAttribute('vector-effect', 'non-scaling-stroke'); poly.style.strokeWidth = cur.w + 'px'; svg.appendChild(poly); svg.setPointerCapture && svg.setPointerCapture(e.pointerId); e.preventDefault(); };
    svg.onpointermove = (e) => { if (!cur) return; const r = svg.getBoundingClientRect(); cur.p.push([(e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100]); poly.setAttribute('points', cur.p.map((q) => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' ')); };
    svg.onpointerup = () => { if (!cur) return; if (cur.p.length > 1) { st.strokes = st.strokes || []; st.strokes.push(cur); } cur = null; render(); };
  }

  // ---------- ५. स्टिकर्स ----------
  const TEXT_STK = [['मस्त शेतकरी!', 'green'], ['जय महाराष्ट्र!', 'orange'], ['अभ्यास कट्टा', 'purple'], ['सुप्रभात! ☀️', 'amber'], ['लय भारी! 😎', 'dark'], ['मस्त वाटलं! ❤️', 'pink'], ['सराव सुरू! 🎯', 'blue'], ['मराठी कट्टा', 'orange'], ['शुभ रात्री 🌙', 'blue'], ['जिद्द! 🔥', 'orange'], ['आपला माणूस', 'pink'], ['गावाकडची मजा', 'green']];
  const EMO = ['😍', '😂', '🔥', '🙏', '👍', '❤️', '🎉', '🌾', '🚩', '☀️', '🌧️', '📚', '🎯', '🏏', '🪔', '🌼', '😎', '🥳', '💪', '🐦'];
  window.stStickers = (tab) => {
    S.ed.sel = null; S.ed.mode = 'move'; const t = tab || 'stk';
    const tabs = [['stk', 'स्टिकर्स'], ['poll', 'पोल'], ['quiz', 'क्विझ'], ['ask', 'प्रश्न'], ['loc', 'ठिकाण'], ['count', 'काउंटडाउन'], ['link', 'लिंक'], ['time', 'वेळ']];
    let body = '';
    if (t === 'stk') body = `<div class="st-stkgrid">${TEXT_STK.map(([s, c]) => `<button onclick="stAddLayer({t:'sticker',text:'${s}',style:'${c}',size:28})"><span class="st-stk" style="font-size:19px;color:${STK[c][1]};-webkit-text-stroke:.8px ${STK[c][0]};text-shadow:2px 2px 0 ${STK[c][0]}">${s}</span></button>`).join('')}</div><div class="st-emogrid">${EMO.map((e) => `<button onclick="stAddLayer({t:'emoji',text:'${e}',size:48})">${e}</button>`).join('')}</div>`;
    else if (t === 'poll') body = `<input id="kQ" class="st-in" placeholder="प्रश्न (उदा. रविवारी ट्रेक करूया?)" maxlength="80"><div class="st-row"><input id="kA" class="st-in" placeholder="हो" maxlength="24" style="flex:1"><input id="kB" class="st-in" placeholder="नाही" maxlength="24" style="flex:1"></div><button class="st-grad big" onclick="stMakePoll()">पोल जोडा</button>`;
    else if (t === 'quiz') body = `<input id="kQ" class="st-in" placeholder="प्रश्न (उदा. महाराष्ट्राची राजधानी?)" maxlength="80">${[0, 1, 2].map((k) => `<label class="st-qopt"><input type="radio" name="kC" value="${k}" ${k === 0 ? 'checked' : ''}><input id="kO${k}" class="st-in" placeholder="पर्याय ${MR(k + 1)}${k === 0 ? ' (बरोबर असल्यास टिक)' : ''}" maxlength="30"></label>`).join('')}<button class="st-grad big" onclick="stMakeQuiz()">क्विझ जोडा</button>`;
    else if (t === 'ask') body = `<input id="kQ" class="st-in" value="मला काहीही विचारा!" maxlength="60"><div class="st-note">मित्र उत्तर लिहितील; ती इनसाइट्समध्ये दिसतील आणि तुम्ही पुन्हा स्टेटसवर टाकू शकता.</div><button class="st-grad big" onclick="stAddLayer({t:'ask',q:document.getElementById('kQ').value||'मला काहीही विचारा!',answers:[]})">प्रश्न स्टिकर जोडा</button>`;
    else if (t === 'loc') body = `<input id="kL" class="st-in" placeholder="ठिकाण (उदा. येवला, नाशिक)" maxlength="40"><div class="st-row"><button class="st-pill" onclick="stGeo()">${I('pin', 14)} आत्ताचं ठिकाण</button></div><button class="st-grad big" onclick="stAddLayer({t:'loc',text:document.getElementById('kL').value||'माझं गाव'})">ठिकाण जोडा</button>`;
    else if (t === 'count') body = `<input id="kL" class="st-in" placeholder="कशाचं? (उदा. पोलीस भरती परीक्षा)" maxlength="40"><input id="kD" class="st-in" type="date"><button class="st-grad big" onclick="stMakeCount()">काउंटडाउन जोडा</button>`;
    else if (t === 'link') body = `<input id="kU" class="st-in" placeholder="https://…" inputmode="url"><input id="kT" class="st-in" placeholder="नाव (उदा. नवीन रील पाहा)" maxlength="40"><button class="st-grad big" onclick="stMakeLink()">लिंक जोडा</button>`;
    else if (t === 'time') body = `<button class="st-grad big" onclick="stAddLayer({t:'sticker',text:'${new Date().toLocaleTimeString('mr-IN', { hour: '2-digit', minute: '2-digit' })}',style:'dark',size:34})">आत्ताची वेळ जोडा</button><button class="st-grad big" style="margin-top:8px" onclick="stAddLayer({t:'sticker',text:'${new Date().toLocaleDateString('mr-IN', { weekday: 'long', day: 'numeric', month: 'long' })}',style:'purple',size:22})">आजची तारीख जोडा</button>`;
    sheet('स्टेटसमध्ये जोडा', `<div class="st-tabs">${tabs.map(([k, l]) => `<button class="${t === k ? 'on' : ''}" onclick="stStickers('${k}')">${l}</button>`).join('')}</div>${body}`);
  };
  window.stAddLayer = (L) => { closeSheet(); const st = ED(); const used = st.layers.map((l) => l.y); let y = 66; for (const c of [66, 84, 22, 50, 12, 92]) { if (!used.some((u) => Math.abs(u - c) < 12)) { y = c; break; } } st.layers.push(Object.assign({ x: 50, y }, L)); S.ed.sel = st.layers.length - 1; render(); };
  const val = (id) => ((document.getElementById(id) || {}).value || '').trim();
  window.stMakePoll = () => { const q = val('kQ'); if (!q) { alert('प्रश्न लिहा'); return; } stAddLayer({ t: 'poll', q, opts: [val('kA') || 'हो', val('kB') || 'नाही'], votes: [0, 0] }); };
  window.stMakeQuiz = () => { const q = val('kQ'); const o = [0, 1, 2].map((k) => val('kO' + k)); const c = +(document.querySelector('input[name="kC"]:checked') || {}).value || 0; if (!q || o.filter(Boolean).length < 2 || !o[c]) { alert('प्रश्न, किमान २ पर्याय आणि बरोबर पर्याय निवडा'); return; } const keep = o.map((x, k) => [x, k]).filter((x) => x[0]); stAddLayer({ t: 'quiz', q, opts: keep.map((x) => x[0]), correct: keep.findIndex((x) => x[1] === c) }); };
  window.stMakeCount = () => { const d = val('kD'); if (!d) { alert('तारीख निवडा'); return; } stAddLayer({ t: 'count', label: val('kL') || 'मोठा दिवस', date: new Date(d + 'T09:00').getTime() }); };
  window.stMakeLink = () => { let u = val('kU'); if (!u) { alert('लिंक लिहा'); return; } if (!/^https?:\/\//.test(u)) u = 'https://' + u; stAddLayer({ t: 'link', url: u, title: val('kT') }); };
  window.stGeo = () => {
    if (!navigator.geolocation) { toast('ठिकाण मिळालं नाही'); return; }
    navigator.geolocation.getCurrentPosition(async (p) => {
      const el = document.getElementById('kL'); const ll = p.coords.latitude.toFixed(3) + ', ' + p.coords.longitude.toFixed(3);
      try { const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&accept-language=mr&zoom=10&lat=${p.coords.latitude}&lon=${p.coords.longitude}`); const j = await r.json(); const a = j.address || {}; if (el) el.value = [a.village || a.town || a.city || a.county, a.state_district || a.state].filter(Boolean).join(', ') || ll; } catch (e) { if (el) el.value = ll; }
    }, () => toast('ठिकाणाची परवानगी द्या'), { timeout: 10000 });
  };
  window.stEditSticker = (i) => {
    const L = ED().layers[i];
    if (L.t === 'poll' || L.t === 'ask') { const q = prompt('प्रश्न:', L.q); if (q) { L.q = q; render(); } }
    else if (L.t === 'loc') { const q = prompt('ठिकाण:', L.text); if (q) { L.text = q; render(); } }
    else if (L.t === 'count') { const q = prompt('नाव:', L.label); if (q) { L.label = q; render(); } }
    else if (L.t === 'link') { const q = prompt('लिंक:', L.url); if (q) { L.url = q; render(); } }
    else if (L.t === 'quiz') { const q = prompt('प्रश्न:', L.q); if (q) { L.q = q; render(); } }
  };

  // ---------- म्युझिक ----------
  window.stMusic = () => {
    const st = ED(); const m = st.music;
    sheet('पार्श्वसंगीत', `${m ? `<div class="st-musicrow">${I('music', 18)} <b>${esc(m.name)}</b><button class="st-pill red" onclick="stMusicDel()">काढा</button></div>
      <label class="st-lab">गाण्याची सुरुवात: <b id="mS">${MR(m.start)}</b> सेकंद<input type="range" min="0" max="${Math.max(0, (m.dur || 60) - 15)}" value="${m.start}" oninput="stMusicSet('start',+this.value)"></label>
      <div class="st-row">${[15, 30].map((v) => `<button class="st-pill ${m.len === v ? 'on' : ''}" onclick="stMusicSet('len',${v},1)">${MR(v)} सेकंद</button>`).join('')}<button class="st-pill" onclick="stMusicPreview()">${I('play', 14)} ऐका</button></div>
      <label class="st-lab">आवाज: <b id="mV">${MR(Math.round(m.vol * 100))}%</b><input type="range" min="0.1" max="1" step="0.05" value="${m.vol}" oninput="stMusicSet('vol',+this.value)"></label>` : '<div class="st-note">फोनमधलं गाणं निवडा — स्टेटससोबत १५ किंवा ३० सेकंद वाजेल.</div>'}
      <button class="st-grad big" onclick="stMusicPick()">${I('music', 16)} ${m ? 'दुसरं गाणं निवडा' : 'गाणं निवडा'}</button>`);
  };
  window.stMusicPick = () => {
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'audio/*';
    inp.onchange = async () => { const f = inp.files && inp.files[0]; if (!f) return; if (f.size > 25 * 1048576) { alert('गाणं २५ MB पेक्षा लहान हवं'); return; } const id = await window.TitviMedia.put(f); const url = URL.createObjectURL(f); const dur = await new Promise((r) => { const a = new Audio(); a.onloadedmetadata = () => r(a.duration || 60); a.onerror = () => r(60); a.src = url; }); ED().music = { name: f.name.replace(/\.[^.]+$/, '').slice(0, 40), id, start: 0, len: 15, vol: 0.8, dur }; closeSheet(); render(); stMusic(); };
    inp.click();
  };
  window.stMusicSet = (k, v, re) => { const m = ED().music; m[k] = v; if (k === 'start') document.getElementById('mS').textContent = MR(v); if (k === 'vol') document.getElementById('mV').textContent = MR(Math.round(v * 100)) + '%'; if (re) stMusic(); };
  window.stMusicDel = () => { delete ED().music; closeSheet(); render(); };
  let prevAudio = null;
  window.stMusicPreview = async () => { const m = ED().music; if (prevAudio) { prevAudio.pause(); prevAudio = null; return; } const u = await window.TitviMedia.url(m.id); prevAudio = new Audio(u); prevAudio.volume = m.vol; prevAudio.currentTime = m.start; prevAudio.play().catch(() => {}); setTimeout(() => { if (prevAudio) { prevAudio.pause(); prevAudio = null; } }, m.len * 1000); };

  // ---------- AI टूल्स ----------
  const AIBG = [['sunrise.jpg', 'शेतावरचा सूर्योदय'], ['night.jpg', 'चांदणी रात्र'], ['rain.jpg', 'पावसाळी शेत'], ['fort.jpg', 'सह्याद्रीचा किल्ला'], ['view.jpg', 'डोंगरावरचं गाव'], ['village.jpg', 'गावची सकाळ']];
  function captionsFor(st) {
    const h = new Date().getHours(); const base = h < 11 ? ['शुभ सकाळ! नवा दिवस, नवी उमेद ☀️', 'सकाळची ताजी हवा आणि गरम चहा ☕'] : h < 17 ? ['आजचा दिवस मस्त चाललाय! 😊', 'कामात मन लावलं की वेळ कसा जातो कळत नाही'] : ['संध्याकाळचा गारवा आणि आपली माणसं ❤️', 'सूर्यास्ताचा हा सोनेरी क्षण… 🌅'];
    const byKind = { photo: ['माझं गाव, माझी ओळख 🚩', 'या क्षणाची आठवण कायम राहील ✨', 'निसर्गाच्या कुशीत 🌿'], video: ['हा क्षण नक्की पाहा! 🎬', 'आजचा छोटासा व्हिडिओ'], text: QUOTES.slice(0, 3), voice: ['माझा आवाज, माझं मत 🎙️'], rate: ['आजचे ताजे बाजारभाव — शेतकरी मित्रांनो नक्की पाहा 🌾'] };
    return base.concat(byKind[st.kind] || []);
  }
  window.stAI = (focus) => {
    const st = ED(); const caps = captionsFor(st);
    sheet('AI टूल्स', `<div class="st-aitabs"><b>${I('spark', 16)} AI बॅकग्राउंड</b><small>फोटोऐवजी तयार पार्श्वभूमी</small></div>
      <div class="st-aibg">${AIBG.map(([f, n]) => `<button onclick="stAIbg('${f}')"><img src="${IMG + f}" alt=""><span>${n}</span></button>`).join('')}</div>
      <div class="st-aitabs"><b>${I('spark', 16)} AI कॅप्शन सूचना</b><small>टॅप करा — स्टेटसवर जोडलं जाईल</small></div>
      ${caps.map((c) => `<button class="st-capt" onclick="stAICap(this.textContent)">${esc(c)}</button>`).join('')}
      ${st.kind === 'photo' ? `<div class="st-aitabs"><b>${I('spark', 16)} फोटो सुधारा</b></div><div class="st-row"><button class="st-pill" onclick="stAIfix('fresh')">ऑटो सुधारणा</button><button class="st-pill" onclick="stAIfix('gold')">सोनेरी प्रकाश</button><button class="st-pill" onclick="stAIfix('drama')">ठसठशीत</button></div>` : ''}
      <div class="st-note">टीप: हे पर्याय फोनवरच चालतात. नवीन चित्र बनवणारा खरा AI सर्व्हर जोडल्यावर येईल.</div>`);
  };
  window.stAIbg = (f) => { const st = ED(); if (st.kind === 'video') { toast('व्हिडिओवर बॅकग्राउंड बदलता येत नाही'); return; } if (st.kind === 'text' || st.kind === 'voice' || st.kind === 'rate') { st.bg = `url(${IMG + f}) center/cover`; st.dark = false; st.layers.forEach((l) => { if (l.t === 'text') { l.color = '#ffffff'; l.shadow = 1; } }); } else { st.img = IMG + f; delete st.mediaId; st.localUrl = IMG + f; } closeSheet(); render(); };
  window.stAICap = (t) => { const st = ED(); st.layers.push({ t: 'text', text: t, x: 50, y: 80, size: 22, color: st.dark ? '#24124a' : '#ffffff', font: 'bold', shadow: st.dark ? 0 : 1, box: st.kind === 'photo' ? 'rgba(0,0,0,.35)' : '' }); st.caption = st.caption || t; closeSheet(); render(); };
  window.stAIfix = (k) => { ED().filter = k; closeSheet(); render(); };

  // ---------- टेम्प्लेट्स ----------
  window.stTemplates = () => { S.sheet = 'tpl'; render(); };
  window.stTplQuote = () => stTextNew(QUOTES[Math.floor(Math.random() * QUOTES.length)], TBG[0], [{ t: 'sticker', text: 'आजचा सुविचार', style: 'purple', size: 18, x: 50, y: 14 }]);
  window.stTplFest = () => {
    sheet('सण शुभेच्छा', `<div class="st-festgrid">${FESTS.map(([t, a, b], k) => `<button style="background:linear-gradient(160deg,${a},${b})" onclick="stFestPick(${k})">${esc(t)}</button>`).join('')}</div>`);
  };
  window.stFestPick = (k) => { closeSheet(); const [t, a, b] = FESTS[k]; stTextNew(t, W(a, b), [{ t: 'emoji', text: t.match(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/u) ? t.match(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/u)[0] : '🌼', size: 70, x: 50, y: 72 }]); ED().tag = 'सण शुभेच्छा'; ED().layers[0].color = '#fff8e1'; render(); };
  window.stTplRate = (edit) => {
    const cur = edit && ED() && ED().rate;
    sheet('बाजारभाव कार्ड', `<input id="rT" class="st-in" placeholder="शीर्षक (उदा. आजचे बाजारभाव — जळगाव)" value="${esc(cur ? cur.title : 'आजचे बाजारभाव')}"><input id="rU" class="st-in" value="${esc(cur ? cur.unit : '₹/क्विंटल')}" placeholder="एकक"><label class="st-lab">प्रत्येक ओळीत: वस्तू, दर, बदल</label><textarea id="rR" class="st-in" rows="5" placeholder="कापूस, 7200, +150&#10;सोयाबीन, 4650, -40">${cur ? cur.rows.map((r) => r.join(', ')).join('\n') : 'कापूस, 7200, +150\nसोयाबीन, 4650, -40\nतूर, 9800, +200'}</textarea>`, () => {
      const rows = val('rR').split('\n').map((l) => l.split(/[,，]/).map((x) => x.trim())).filter((r) => r[0] && r[1]).map((r) => [r[0], r[1].replace(/[^0-9.]/g, ''), (r[2] || '0').replace(/[^0-9.+-]/g, '')]);
      if (!rows.length) { alert('किमान एक दर लिहा (उदा. कापूस, 7200, +150)'); return false; }
      const rate = { title: val('rT') || 'आजचे बाजारभाव', unit: val('rU'), rows };
      if (edit && ED()) { ED().rate = rate; render(); } else startEditor({ kind: 'rate', bg: W('#ecfdf5', '#f0f9ff'), dark: true, rate, tag: 'बाजारभाव', layers: [], strokes: [] });
    }, 'कार्ड तयार करा');
  };
  window.stTplCount = () => { stTextNew('परीक्षेची तयारी सुरू! 📚', TBG[5], [{ t: 'count', label: 'परीक्षा', date: Date.now() + 18 * DAY, x: 50, y: 66 }]); setTimeout(() => { S.ed.sel = 1; render(); stEditCountDate(); }, 200); };
  function stEditCountDate() { sheet('काउंटडाउन तारीख', `<input id="kL" class="st-in" value="पोलीस भरती लेखी परीक्षा"><input id="kD" class="st-in" type="date">`, () => { const d = val('kD'); const L = ED().layers.find((l) => l.t === 'count'); if (L) { L.label = val('kL') || L.label; if (d) L.date = new Date(d + 'T09:00').getTime(); } render(); }, 'झालं'); }
  window.stTplAsk = () => stTextNew('तुमचे प्रश्न पाठवा 👇', TBG[7], [{ t: 'ask', q: 'मला काहीही विचारा!', answers: [], x: 50, y: 64 }]);
  window.stTplWeather = () => {
    toast('हवामान शोधत आहे…');
    const fail = () => stTextNew('आजचं हवामान ☀️', W('#0ea5e9', '#1d4ed8'), [{ t: 'weather', temp: '—', desc: 'माहिती मिळाली नाही — इंटरनेट/ठिकाण तपासा', city: 'माझं गाव', x: 50, y: 62 }]);
    if (!navigator.geolocation) { fail(); return; }
    navigator.geolocation.getCurrentPosition(async (p) => {
      try {
        const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${p.coords.latitude}&longitude=${p.coords.longitude}&current=temperature_2m,weather_code&daily=precipitation_probability_max&timezone=auto&forecast_days=1`);
        const j = await r.json(); const c = j.current || {}; const code = c.weather_code;
        const desc = code === 0 ? 'आकाश निरभ्र ☀️' : code <= 3 ? 'अंशतः ढगाळ ⛅' : code <= 48 ? 'धुकं 🌫️' : code <= 67 ? 'पाऊस 🌧️' : code <= 77 ? 'थंडी ❄️' : code <= 82 ? 'सरी 🌦️' : 'वादळी पाऊस ⛈️';
        const rain = ((j.daily || {}).precipitation_probability_max || [null])[0];
        let city = 'माझं ठिकाण'; try { const g = await (await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&accept-language=mr&zoom=10&lat=${p.coords.latitude}&lon=${p.coords.longitude}`)).json(); const a = g.address || {}; city = a.village || a.town || a.city || a.county || city; } catch (e) {}
        stTextNew('आजचं हवामान', W('#0ea5e9', '#1d4ed8'), [{ t: 'weather', temp: Math.round(c.temperature_2m), desc: desc + (rain != null ? ' • पाऊस ' + rain + '%' : ''), city, x: 50, y: 60 }]); ED().tag = 'हवामान';
      } catch (e) { fail(); }
    }, fail, { timeout: 10000 });
  };

  // ---------- व्हॉईस ----------
  let rec = null, recChunks = [], recStart = 0, recTimer = null, recStream = null, analyser = null, voiceDraft = null;
  function voiceView() {
    const v = voiceDraft || { state: 'idle', bg: TBG[1], caption: '' };
    const secs = v.state === 'rec' ? Math.round((Date.now() - recStart) / 1000) : Math.round(v.dur || 0);
    return `<div class="st-voicev" style="background:${v.bg}">
      <div class="st-top clear"><button class="st-ib w" onclick="stVoiceClose()" aria-label="बंद">${I('x', 20)}</button><div class="st-tt c"><b>व्हॉईस स्टेटस</b><small>१ मिनिटापर्यंत रेकॉर्ड करा</small></div><span style="width:42px"></span></div>
      <div class="st-vrec"><div class="st-vstate">${v.state === 'rec' ? '<i class="dot"></i> रेकॉर्डिंग सुरू आहे' : v.state === 'done' ? '✓ रेकॉर्डिंग तयार' : 'खालचं बटण दाबून बोला'}</div>
        <div class="st-vbars" id="stVBars">${Array.from({ length: 34 }, (_, k) => `<i style="height:${v.state === 'done' ? 10 + ((k * 37) % 50) : 8}px"></i>`).join('')}</div>
        <div class="st-vtime" id="stVTime">${MR(Math.floor(secs / 60))}:${MR(String(secs % 60).padStart(2, '0'))}</div></div>
      <div class="st-vcap"><div class="h">${I('spark', 14)} कॅप्शन (मराठी)</div><textarea id="stVCap" rows="2" placeholder="तुमच्या आवाजाबद्दल थोडक्यात लिहा…" oninput="stVoiceCap(this.value)">${esc(v.caption)}</textarea><div class="st-row"><button class="st-pill" onclick="stDictate('stVCap')">${I('mic', 14)} बोलून कॅप्शन</button></div></div>
      <div class="st-vbg">${TBG.slice(1).map((g) => `<button class="${v.bg === g ? 'on' : ''}" style="background:${g}" onclick="stVoiceBg('${g}')" aria-label="पार्श्वभूमी"></button>`).join('')}</div>
      <div class="st-vbtns">
        <button class="sm" onclick="stVoiceReset()" aria-label="पुन्हा">${I('refresh', 22)}</button>
        <button class="big ${v.state === 'rec' ? 'rec' : ''}" onclick="stVoiceToggle()" aria-label="${v.state === 'rec' ? 'थांबवा' : 'रेकॉर्ड'}">${v.state === 'rec' ? '<span class="sq"></span>' : I('mic', 34)}</button>
        <button class="sm ok" onclick="stVoiceDone()" aria-label="पुढे" ${v.state === 'done' ? '' : 'disabled'}>${I('check', 22)}</button></div>
      <button class="st-linkbtn w" onclick="stVoiceFile()">किंवा फोनमधील ऑडिओ फाइल निवडा</button></div>`;
  }
  window.stVoiceCap = (t) => { voiceDraft = voiceDraft || { state: 'idle', bg: TBG[1] }; voiceDraft.caption = t; };
  window.stVoiceBg = (g) => { voiceDraft = voiceDraft || { state: 'idle', bg: TBG[1], caption: '' }; voiceDraft.bg = g; render(); };
  window.stVoiceToggle = async () => {
    voiceDraft = voiceDraft || { state: 'idle', bg: TBG[1], caption: '' };
    if (voiceDraft.state === 'rec') { stopRec(); return; }
    if (!navigator.mediaDevices || !window.MediaRecorder) { alert('या फोनमध्ये रेकॉर्डिंग चालत नाही. ऑडिओ फाइल निवडा.'); return; }
    try { recStream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
    catch (e) { alert('मायक्रोफोनची परवानगी मिळाली नाही. फोन सेटिंग्जमध्ये टिटवीला मायक्रोफोन परवानगी द्या, किंवा ऑडिओ फाइल निवडा.'); return; }
    recChunks = []; rec = new MediaRecorder(recStream); rec.ondataavailable = (e) => e.data.size && recChunks.push(e.data);
    rec.onstop = async () => { const blob = new Blob(recChunks, { type: rec.mimeType || 'audio/webm' }); recStream.getTracks().forEach((t) => t.stop()); voiceDraft.blob = blob; voiceDraft.dur = (Date.now() - recStart) / 1000; voiceDraft.state = 'done'; render(); };
    try { const ac = new (window.AudioContext || window.webkitAudioContext)(); const src = ac.createMediaStreamSource(recStream); analyser = ac.createAnalyser(); analyser.fftSize = 64; src.connect(analyser); } catch (e) { analyser = null; }
    rec.start(); recStart = Date.now(); voiceDraft.state = 'rec'; render();
    recTimer = setInterval(() => {
      const s = Math.round((Date.now() - recStart) / 1000); const t = document.getElementById('stVTime'); if (t) t.textContent = MR(Math.floor(s / 60)) + ':' + MR(String(s % 60).padStart(2, '0'));
      if (analyser) { const d = new Uint8Array(analyser.frequencyBinCount); analyser.getByteFrequencyData(d); const bars = document.querySelectorAll('#stVBars i'); bars.forEach((b, k) => { b.style.height = Math.max(6, (d[k % d.length] || 0) / 255 * 70) + 'px'; }); }
      if (s >= 60) stopRec();
    }, 120);
  };
  function stopRec() { clearInterval(recTimer); try { rec && rec.state !== 'inactive' && rec.stop(); } catch (e) {} }
  window.stVoiceReset = () => { stopRec(); voiceDraft = { state: 'idle', bg: (voiceDraft || {}).bg || TBG[1], caption: (voiceDraft || {}).caption || '' }; render(); };
  window.stVoiceClose = () => { stopRec(); if (recStream) recStream.getTracks().forEach((t) => t.stop()); voiceDraft = null; stBack(); };
  window.stVoiceFile = () => { const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'audio/*'; inp.onchange = async () => { const f = inp.files && inp.files[0]; if (!f) return; const url = URL.createObjectURL(f); const dur = await new Promise((r) => { const a = new Audio(); a.onloadedmetadata = () => r(Math.min(a.duration || 30, 60)); a.onerror = () => r(30); a.src = url; }); voiceDraft = Object.assign(voiceDraft || { bg: TBG[1], caption: '' }, { blob: f, dur, state: 'done' }); render(); }; inp.click(); };
  window.stVoiceDone = async () => { if (!voiceDraft || !voiceDraft.blob) return; const id = await window.TitviMedia.put(voiceDraft.blob); const v = voiceDraft; voiceDraft = null; S.view = S.stack.pop() || 'home'; startEditor({ kind: 'voice', bg: v.bg, voice: { id, dur: v.dur, caption: v.caption }, tag: 'व्हॉईस स्टेटस', layers: [], strokes: [] }); };

  // ---------- ६. कॅप्शन व प्रायव्हसी ----------
  window.stShareGo = () => {
    const E = S.ed; if (!E) return;
    const st = E.st; if (st.kind === 'text' && st.layers.every((l) => l.placeholder)) { alert('आधी काहीतरी लिहा'); return; }
    S.share = { caption: st.caption || '', aud: SET.aud, hide: SET.hide.slice(), sched: false, schedAt: '', once: !!st.once, blur: !!st.blur, noReply: SET.noReply };
    S.stack.push('editor'); S.view = 'share'; render();
  };
  function shareView() {
    const E = S.ed, st = E.st, sh = S.share;
    const thumb = st.kind === 'photo' ? `<img src="${st.localUrl || st.img}" style="filter:${FILTERS[st.filter || 'none']}" alt="">` : `<div class="st-thumbbg" style="background:${st.bg || '#111'}">${st.kind === 'video' ? I('play', 26) : st.kind === 'voice' ? I('mic', 26) : st.kind === 'rate' ? I('trend', 26) : '<b>अ</b>'}</div>`;
    const sw = (on, fn) => `<button class="st-sw ${on ? 'on' : ''}" onclick="${fn}" role="switch" aria-checked="${!!on}"><i></i></button>`;
    const nowIso = new Date(Date.now() + 36e5 - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 16);
    return `<div class="st-lt">
      <div class="st-top"><button class="st-ib" onclick="stBack()" aria-label="मागे">${I('back', 23)}</button><div class="st-tt"><b>कॅप्शन आणि प्रायव्हसी</b><small>शेवटची पायरी</small></div>${E.queue.length > 1 ? `<span class="st-step">${MR(E.queue.length)} फोटो</span>` : ''}</div>
      <div class="st-pad">
        <div class="st-capcard">${thumb}<div><label class="st-capin"><span class="sr">कॅप्शन</span><textarea id="stCap" maxlength="220" placeholder="कॅप्शन लिहा…" oninput="stShare('caption',this.value);document.getElementById('stCapN').textContent=MRs(this.value.length)+' / २२०'">${esc(sh.caption)}</textarea><small id="stCapN">${MR(sh.caption.length)} / २२०</small></label>
          <div class="st-row"><button class="st-pill on" onclick="stCapAI()">${I('spark', 13)} AI कॅप्शन</button><button class="st-pill" onclick="stCapTag()">#टॅग</button></div></div></div>
        <div class="st-sech"><b>कोणाला दिसेल?</b><button class="st-linkbtn" onclick="stHidePick()">ठराविक लोकांपासून लपवा${sh.hide.length ? ' (' + MR(sh.hide.length) + ')' : ''}</button></div>
        <div class="st-list">${Object.keys(AUD).map((k) => `<button class="st-audrow ${sh.aud === k ? 'on' : ''}" onclick="stShare('aud','${k}',1)"><span class="ic ${k}">${I(AUD[k][2], 21)}</span><div><b>${AUD[k][0]}</b><small>${k === 'fam' ? MR(PEOPLE.filter((p) => p.g !== 'work').length) + ' लोक' : k === 'work' ? MR(PEOPLE.filter((p) => p.g === 'work').length) + ' लोक' : k === 'close' ? MR(SET.fav.length) + ' फेव्हरेट्स' : AUD[k][1]}</small></div><span class="rd"></span></button>`).join('')}</div>
        <div class="st-list">
          <div class="st-srow">${I('cal', 20)}<div><b>नंतर पोस्ट करा</b><small>वेळ ठरवून शेड्यूल करा</small></div>${sw(sh.sched, "stShare('sched',!S_share().sched,1)")}</div>
          ${sh.sched ? `<input type="datetime-local" class="st-in" value="${sh.schedAt || nowIso}" onchange="stShare('schedAt',this.value)" style="margin:0 0 10px">` : ''}
          <div class="st-srow">${I('eye', 20)}<div><b>एकदाच पाहता येईल</b><small>पाहिल्यानंतर पुन्हा उघडणार नाही</small></div>${sw(sh.once, "stShare('once',!S_share().once,1)")}</div>
          <div class="st-srow">${I('lock', 20)}<div><b>ब्लर प्रिव्ह्यू</b><small>यादीत धूसर दिसेल</small></div>${sw(sh.blur, "stShare('blur',!S_share().blur,1)")}</div>
          <div class="st-srow">${I('x', 20)}<div><b>रिप्लाय लॉक</b><small>या स्टेटसवर रिप्लाय बंद</small></div>${sw(sh.noReply, "stShare('noReply',!S_share().noReply,1)")}</div>
        </div>
      </div>
      <div class="st-bottom"><button class="st-grad big" onclick="stPost()">${sh.sched ? 'शेड्यूल करा' : 'स्टेटस पोस्ट करा'} ${I('send', 18)}</button><small>पोस्ट केल्यानंतरही प्रायव्हसी बदलता येईल</small></div></div>`;
  }
  window.MRs = MR; window.S_share = () => S.share;
  window.stShare = (k, v, re) => { S.share[k] = v; if (re) render(); };
  window.stCapAI = () => { const c = captionsFor(S.ed.st); S.share.caption = c[Math.floor(Math.random() * c.length)]; render(); };
  window.stCapTag = () => { const t = prompt('टॅग (उदा. सह्याद्री):'); if (t) { S.share.caption = (S.share.caption + ' #' + t.replace(/\s+/g, '')).trim(); render(); } };
  window.stHidePick = () => {
    const names = PEOPLE.map((p) => p.n).concat((window.titviChatList ? window.titviChatList() : []).map((c) => c.name)).filter((n, k, a) => a.indexOf(n) === k);
    sheet('यांच्यापासून लपवा', `<div class="st-checklist">${names.map((n) => `<label><input type="checkbox" value="${esc(n)}" ${S.share.hide.includes(n) ? 'checked' : ''}> ${avatar(n, 34)} <span>${esc(n)}</span></label>`).join('')}</div>`, (d) => { S.share.hide = [...d.querySelectorAll('input:checked')].map((x) => x.value); render(); }, 'जतन करा');
  };

  // ---------- ७. अपलोड ----------
  window.stPost = async () => {
    const E = S.ed, sh = S.share; const list = E.queue.length > 1 ? E.queue : [E.st];
    const schedAt = sh.sched ? new Date(sh.schedAt || Date.now() + 36e5).getTime() : 0;
    if (sh.sched && schedAt <= Date.now()) { alert('पुढची वेळ निवडा'); return; }
    S.upload = { pct: 0, title: (list[0].layers || []).find((l) => l.t === 'text')?.text || sh.caption || 'तुमचा स्टेटस', n: list.length, thumb: list[0].localUrl || list[0].img || '', bg: list[0].bg, cancel: false };
    S.view = 'upload'; render();
    // प्रगती (फोनमध्ये जतन होत आहे)
    for (let p = 0; p <= 100; p += 5) { if (S.upload.cancel) { S.view = 'share'; render(); return; } S.upload.pct = p; const el = document.getElementById('stUpPct'); if (el) { el.textContent = MR(p) + '%'; document.getElementById('stUpRing').setAttribute('stroke-dasharray', `${(p / 100 * 591).toFixed(0)} 591`); document.getElementById('stUpBar').style.width = p + '%'; } await new Promise((r) => setTimeout(r, 40)); }
    const nowT = Date.now(); let last = null;
    list.forEach((st, k) => {
      const s = Object.assign({}, st); delete s.localUrl;
      Object.assign(s, { id: 'm' + nowT + k, author: ME.n, mine: true, time: schedAt || nowT + k, schedAt: schedAt || 0, caption: sh.caption, aud: sh.aud, hide: sh.hide, once: sh.once, blur: sh.blur, noReply: sh.noReply, views: 0, reacts: {}, replies: [], viewers: [] });
      items.push(s); last = s;
    });
    save(); stopMedia(); pickedQueue = [];
    S.ed = null; S.share = null; S.stack = [];
    if (schedAt) { S.view = 'home'; render(); toast('शेड्यूल झालं ✓ ' + new Date(schedAt).toLocaleString('mr-IN', { dateStyle: 'medium', timeStyle: 'short' })); return; }
    openViewer(ME.n, authorList(ME.n).length - 1, true);
  };
  function uploadView() {
    const u = S.upload;
    return `<div class="st-lt">
      <div class="st-top"><img src="./img/logo.png" alt="" class="st-logo"><div class="st-tt"><b>टिटवी स्टेटस</b></div></div>
      <div class="st-uph"><b>अपलोड होत आहे…</b><small>थोडा वेळ थांबा</small></div>
      <div class="st-ring"><svg width="210" height="210" viewBox="0 0 220 220" role="img" aria-label="अपलोड प्रगती"><defs><linearGradient id="stug" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8b3dff"/><stop offset="1" stop-color="#ec4899"/></linearGradient></defs><circle cx="110" cy="110" r="94" fill="none" stroke="#e9e5f5" stroke-width="18"/><circle id="stUpRing" cx="110" cy="110" r="94" fill="none" stroke="url(#stug)" stroke-width="18" stroke-linecap="round" stroke-dasharray="0 591" transform="rotate(-90 110 110)"/></svg><div><b id="stUpPct">${MR(u.pct)}%</b><small>अपलोड…</small></div></div>
      <div class="st-upcard">${u.thumb ? `<img src="${esc(u.thumb)}" alt="">` : `<span style="background:${u.bg}"></span>`}<div><b>${esc(u.title.slice(0, 40))}</b><small>${u.n > 1 ? MR(u.n) + ' स्टेटस • ' : ''}${AUD[S.share.aud][0]}</small></div><div class="bar"><i id="stUpBar"></i></div></div>
      <div class="st-upicons"><div><span class="g">${I('lock', 20)}</span>सुरक्षित</div><div><span class="b">${I('down', 20)}</span>${SET.dataLimit ? 'डेटा बचत चालू' : 'चांगली गुणवत्ता'}</div><div><span class="p">${I('eye', 20)}</span>२४ तास</div></div>
      <div class="st-bottom"><button class="st-cancel" onclick="S_upload().cancel=true">रद्द करा</button></div></div>`;
  }
  window.S_upload = () => S.upload;

  // ---------- ८. व्ह्यूअर ----------
  let vTimer = null, vMedia = null, vMusic = null;
  function stopMedia() { clearInterval(vTimer); vTimer = null; [vMedia, vMusic, prevAudio].forEach((m) => { try { m && m.pause(); } catch (e) {} }); vMedia = vMusic = prevAudio = null; }
  function authorList(a) { return live().filter((s) => s.author === a).sort((x, y) => x.time - y.time); }
  function openViewer(a, idx, justPosted) {
    const arr = authorList(a); if (!arr.length) return;
    let i = idx != null ? idx : Math.max(0, arr.findIndex((s) => !seen.includes(s.id))); if (i < 0) i = 0;
    S.vw = { a, i, t0: Date.now(), paused: false, posted: !!justPosted, elapsed: 0 };
    if (S.view !== 'viewer') S.stack.push(S.view === 'upload' ? 'home' : S.view);
    S.view = 'viewer'; render();
  }
  window.stOpenAuthor = (a) => {
    const arr = authorList(a); const st = arr.find((s) => !seen.includes(s.id)) || arr[0];
    if (st && st.once && seen.includes(st.id) && !st.mine) { toast('हा स्टेटस एकदाच पाहता येतो — तुम्ही पाहिला आहे'); return; }
    openViewer(a);
  };
  function viewerView() {
    const V = S.vw; const arr = authorList(V.a); const st = arr[V.i]; if (!st) { return homeView(); }
    const mine = st.mine;
    return `<div class="st-viewer" id="stViewer">
      <div class="st-vprog">${arr.map((s, k) => `<i><b id="stPb${k}" style="width:${k < V.i ? 100 : 0}%"></b></i>`).join('')}</div>
      <div class="st-vhead">
        <button class="st-ib w" onclick="closeStatusViewer()" aria-label="मागे">${I('back', 22)}</button>
        ${avatar(mine ? ME.n : st.author, 42, 'linear-gradient(135deg,#f59e0b,#ec4899,#8b3dff)')}
        <div class="st-tt"><b>${mine ? 'तुमचा स्टेटस' : esc(st.author)} ${mine ? '' : `<span class="st-gtag">${{ fam: 'कुटुंब', fr: 'मित्र', work: 'काम' }[person(st.author).g] || ''}</span>`}</b><small>${ago(st.time)} • ${left(st.time)}</small></div>
        <button class="st-ib w" onclick="stPauseToggle()" aria-label="थांबवा">${I(V.paused ? 'play' : 'pause', 18)}</button>
        <button class="st-ib w" onclick="stViewMenu()" aria-label="पर्याय">${I('more', 20)}</button>
      </div>
      <div class="st-vstage">${stageHtml(st, false)}<div class="st-tapl" onclick="stPrev()"></div><div class="st-tapr" onclick="stNext()"></div></div>
      ${st.caption ? `<div class="st-vcaption">${esc(st.caption)}</div>` : ''}
      ${V.posted ? `<div class="st-posted">${I('check', 18)}<div><b>तुमचा स्टेटस पोस्ट झाला!</b><small>${AUD[st.aud || 'fam'][0]}ना दिसेल • २४ तासांनी ${SET.archive ? 'आठवणीत जाईल' : 'जाईल'}</small></div></div>` : ''}
      <div class="st-vbottom">
        ${mine ? `<div class="st-row"><button class="st-insbtn" onclick="stInsights()">${I('eye', 19)} <b>${MR(st.views || 0)}</b> व्ह्यूज • इनसाइट्स ${I('chev', 16)}</button><button class="st-ib w box" onclick="stReshare()" aria-label="चॅटमध्ये शेअर">${I('share', 19)}</button><button class="st-ib w box" onclick="stDownload()" aria-label="डाउनलोड">${I('down', 19)}</button></div>`
          : `<div class="st-quick">${['❤️', '😍', '😂', '😮', '🙏', '🔥'].map((e) => `<button class="${st.myReact === e ? 'on' : ''}" onclick="stReact('${e}')">${e}</button>`).join('')}</div>
            ${st.noReply ? '<div class="st-lockmsg">🔒 या स्टेटसवर रिप्लाय बंद आहे</div>' : `<div class="st-row"><label class="st-reply"><span class="sr">रिप्लाय</span><input id="stReplyIn" placeholder="रिप्लाय लिहा…" onfocus="stPause(true)" onblur="stPause(false)" onkeydown="if(event.key==='Enter')stReply()"></label><button class="st-sendr" onclick="stReply()" aria-label="पाठवा">${I('send', 19)}</button></div>`}`}
      </div></div>`;
  }
  async function startViewer() {
    const V = S.vw; if (!V) return; const arr = authorList(V.a); const st = arr[V.i]; if (!st) return;
    stopMedia();
    if (!st.mine && !seen.includes(st.id)) { st.views = (st.views || 0) + 1; save(); }
    markSeen(st.id);
    // पुढचे ३ प्री-लोड
    if (SET.preload) arr.slice(V.i + 1, V.i + 4).forEach((s) => { if (s.img) { const im = new Image(); im.src = s.img; } });
    let dur = 5500;
    if (st.kind === 'video') {
      const v = document.getElementById('stVid'); const u = st.mediaId ? await window.TitviMedia.url(st.mediaId) : '';
      if (v && u) { v.src = u; v.currentTime = (st.trim || [0])[0]; v.playbackRate = st.speed || 1; v.muted = !st.volOrig; balance(v); v.play().catch(() => {}); vMedia = v; dur = ((st.trim || [0, 15])[1] - (st.trim || [0])[0]) / (st.speed || 1) * 1000; }
    }
    if (st.kind === 'voice') dur = Math.max(4000, (st.voice.dur || 5) * 1000 + 600);
    if (st.music) { const u = await window.TitviMedia.url(st.music.id); if (u) { vMusic = new Audio(u); vMusic.volume = st.music.vol || 0.8; vMusic.currentTime = st.music.start || 0; vMusic.play().catch(() => {}); dur = Math.max(dur, st.music.len * 1000); } }
    if (st.kind === 'voice' && st.voice.id) stVoicePlay();
    V.dur = dur; V.elapsed = 0; let lastT = Date.now();
    vTimer = setInterval(() => {
      if (S.view !== 'viewer') { stopMedia(); return; }
      const t = Date.now(); if (!V.paused) V.elapsed += t - lastT; lastT = t;
      if (vMedia && st.kind === 'video' && vMedia.currentTime >= (st.trim || [0, 999])[1]) { V.elapsed = V.dur; }
      const b = document.getElementById('stPb' + V.i); if (b) b.style.width = Math.min(100, V.elapsed / V.dur * 100) + '%';
      if (V.elapsed >= V.dur) stNext();
    }, 60);
  }
  function balance(v) { try { const ac = new (window.AudioContext || window.webkitAudioContext)(); const s = ac.createMediaElementSource(v); const c = ac.createDynamicsCompressor(); c.threshold.value = -24; c.ratio.value = 4; s.connect(c); c.connect(ac.destination); } catch (e) {} }
  window.stVoicePlay = async () => { const V = S.vw; const st = V && authorList(V.a)[V.i]; if (!st || !st.voice) return; if (!st.voice.id) { toast('हा नमुना व्हॉईस आहे — खऱ्या व्हॉईससाठी स्वतः रेकॉर्ड करा'); return; } const u = await window.TitviMedia.url(st.voice.id); if (!u) return; if (vMedia) { vMedia.pause(); } vMedia = new Audio(u); vMedia.play().catch(() => {}); };
  window.stNext = () => { const V = S.vw; const arr = authorList(V.a); if (V.i < arr.length - 1) { V.i++; V.posted = false; render(); return; }
    // पुढचा माणूस
    const authors = [...new Set(live().filter((s) => !s.mine && !SET.muted.includes(s.author)).sort((a, b) => b.time - a.time).map((s) => s.author))];
    const nextA = V.a === ME.n ? null : authors.find((a) => a !== V.a && authorList(a).some((s) => !seen.includes(s.id)));
    if (nextA) { S.vw = { a: nextA, i: Math.max(0, authorList(nextA).findIndex((s) => !seen.includes(s.id))), paused: false }; render(); } else closeStatusViewer(); };
  window.stPrev = () => { const V = S.vw; if (V.i > 0) { V.i--; V.posted = false; render(); } else { V.elapsed = 0; } };
  window.stPause = (p) => { if (S.vw) { S.vw.paused = p; if (vMedia) p ? vMedia.pause() : vMedia.play().catch(() => {}); if (vMusic) p ? vMusic.pause() : vMusic.play().catch(() => {}); } };
  window.stPauseToggle = () => { stPause(!S.vw.paused); const b = document.querySelector('.st-vhead button[aria-label="थांबवा"]'); if (b) b.innerHTML = I(S.vw.paused ? 'play' : 'pause', 18); };
  window.closeStatusViewer = () => { stopMedia(); S.vw = null; S.view = S.stack.pop() || 'home'; if (S.view === 'viewer' || S.view === 'upload' || S.view === 'share' || S.view === 'editor') S.view = 'home'; render(); };
  const curSt = () => S.vw && authorList(S.vw.a)[S.vw.i];
  window.stVote = (li, k) => { const st = curSt(); if (!st) return; const L = st.layers[li]; if (L.mine != null) return; L.mine = k; L.votes[k] = (L.votes[k] || 0) + 1; save(); render(); };
  window.stQuiz = (li, k) => { const st = curSt(); const L = st.layers[li]; if (L.mine != null) return; L.mine = k; save(); render(); toast(k === L.correct ? '🎉 बरोबर!' : '❌ चुकलं — बरोबर: ' + L.opts[L.correct]); };
  window.stAsk = (li) => { stPause(true); const st = curSt(); const L = st.layers[li]; const a = prompt(L.q); stPause(false); if (a && a.trim()) { L.answers = L.answers || []; L.answers.push({ by: ME.n, text: a.trim(), time: Date.now() }); save(); toast('उत्तर पाठवलं ✓'); } };
  window.stReact = (e) => { const st = curSt(); st.reacts = st.reacts || {}; if (st.myReact) st.reacts[st.myReact] = Math.max(0, (st.reacts[st.myReact] || 1) - 1); st.myReact = st.myReact === e ? null : e; if (st.myReact) { st.reacts[e] = (st.reacts[e] || 0) + 1; toast(e + ' पाठवलं'); } save(); render(); };
  window.stReply = () => {
    const inp = document.getElementById('stReplyIn'); const t = (inp && inp.value || '').trim(); if (!t) return; const st = curSt();
    st.replies = st.replies || []; st.replies.push({ by: ME.n, text: t, time: Date.now() }); save();
    const chat = (window.titviChatList ? window.titviChatList() : []).find((c) => c.name === st.author || c.name.split(' ')[0] === st.author.split(' ')[0]);
    if (chat && window.addChatAttachmentTo) { window.addChatAttachmentTo(chat.id, { type: 'text', text: `↪ स्टेटसवर रिप्लाय: "${((st.layers || []).find((l) => l.t === 'text') || {}).text || st.caption || 'स्टेटस'}"\n${t}` }); toast('रिप्लाय ' + st.author + ' यांच्या चॅटमध्ये गेला ✓'); }
    else toast('रिप्लाय पाठवला ✓');
    inp.value = ''; inp.blur();
  };
  window.stViewMenu = () => {
    stPause(true); const st = curSt();
    const opts = st.mine ? [['stInsights()', 'इनसाइट्स पाहा'], ['stReshare()', 'चॅट / गटात शेअर'], ['stDownload()', 'फोनमध्ये सेव्ह करा'], ['stToMemory()', 'आठवणीत ठेवा'], ['stDeleteSt()', 'स्टेटस काढा']]
      : [['stSaveLib()', 'लायब्ररीत सेव्ह करा'], ['stFav()', SET.fav.includes(st.author) ? 'फेव्हरेटमधून काढा' : 'फेव्हरेट करा'], ['stSnooze()', '२४ तास स्नूझ करा'], ['stMute()', SET.muted.includes(st.author) ? 'अनम्यूट करा' : 'म्यूट करा'], ['stReshare()', 'चॅटमध्ये शेअर'], ['stReport()', 'तक्रार करा']];
    sheet('पर्याय', `<div class="st-menu">${opts.map(([f, l]) => `<button onclick="stCloseSheet();${f}">${l}</button>`).join('')}</div>`, null, null, () => stPause(false));
  };
  window.stSaveLib = () => {
    const st = curSt(); if (!st || !window.titviSaveToLibrary) return;
    const txt = ((st.layers || []).find((l) => l.t === 'text') || {}).text || st.caption || (st.voice && st.voice.caption) || (st.rate && st.rate.title) || '';
    const poll = (st.layers || []).find((l) => l.t === 'quiz' || l.t === 'poll');
    const o = { src: 'status', who: st.author, text: txt, title: txt || st.author + ' यांचा स्टेटस' };
    if (st.kind === 'photo') Object.assign(o, { type: 'image', mediaId: st.mediaId || '', img: st.mediaId ? '' : st.img });
    else if (st.kind === 'video') Object.assign(o, { type: 'video', mediaId: st.mediaId || '' });
    else if (poll) Object.assign(o, { type: 'quiz', text: poll.q, opts: poll.opts, correct: poll.t === 'quiz' ? poll.correct : undefined });
    else if (st.kind === 'rate' && st.rate) Object.assign(o, { type: 'rate', text: st.rate.title + '\n' + st.rate.rows.map((r) => r[0] + ' ₹' + r[1]).join('\n') });
    window.titviSaveToLibrary(o); stPause(false);
  };
  window.stFav = () => { const a = curSt().author; const k = SET.fav.indexOf(a); if (k >= 0) SET.fav.splice(k, 1); else SET.fav.push(a); saveSet(); toast(k >= 0 ? 'फेव्हरेटमधून काढलं' : '⭐ फेव्हरेट केलं'); stPause(false); };
  window.stSnooze = () => { SET.snooze[curSt().author] = Date.now() + DAY; saveSet(); toast('२४ तास स्नूझ केलं'); closeStatusViewer(); };
  window.stMute = () => { const a = curSt().author; const k = SET.muted.indexOf(a); if (k >= 0) SET.muted.splice(k, 1); else SET.muted.push(a); saveSet(); toast(k >= 0 ? 'अनम्यूट केलं' : 'म्यूट केलं'); closeStatusViewer(); };
  window.stReport = () => { const r = prompt('काय चुकीचं आहे? (अश्लील, फसवणूक, खोटी माहिती…)'); if (r) toast('तक्रार नोंदवली. धन्यवाद.'); stPause(false); };
  window.stDeleteSt = () => { const st = curSt(); if (!confirm('हा स्टेटस काढायचा?')) { stPause(false); return; } items = items.filter((s) => s !== st); save(); toast('स्टेटस काढला'); if (!authorList(ME.n).length) closeStatusViewer(); else { S.vw.i = Math.max(0, S.vw.i - 1); render(); } };
  window.stToMemory = () => { const st = curSt(); const m = getJ(MEM_KEY, []); if (!m.some((x) => x.id === st.id)) { m.unshift(Object.assign({}, st, { archivedAt: Date.now() })); setJ(MEM_KEY, m.slice(0, 200)); } toast('आठवणीत ठेवलं ✓'); stPause(false); };
  window.stReshare = () => {
    const st = curSt(); const chats = window.titviChatList ? window.titviChatList() : [];
    if (!st.mine && SET.ssAlert) { /* दुसऱ्याचा स्टेटस शेअर केल्याची नोंद */ st.shared = (st.shared || 0) + 1; save(); }
    sheet('कोणाला पाठवायचा?', chats.length ? `<div class="st-menu">${chats.map((c) => `<button onclick="stCloseSheet();stShareTo('${c.id}')">${avatar(c.name, 32)} ${esc(c.name)}</button>`).join('')}</div>` : '<div class="st-note">चॅट्स सापडल्या नाहीत.</div>', null, null, () => stPause(false));
  };
  window.stShareTo = async (cid) => {
    const st = curSt(); const blob = await composeImage(st);
    if (blob && window.addChatAttachmentTo) { const id = await window.TitviMedia.put(blob); window.addChatAttachmentTo(cid, { type: 'image', mediaId: id, name: 'status.jpg', size: blob.size, text: '📷 स्टेटस' }); }
    else if (window.addChatAttachmentTo) window.addChatAttachmentTo(cid, { type: 'text', text: '📢 स्टेटस: ' + (((st.layers || []).find((l) => l.t === 'text') || {}).text || st.caption || '') });
    toast('चॅटमध्ये पाठवला ✓'); stPause(false);
  };
  window.stDownload = async () => { const st = curSt(); const blob = await composeImage(st); if (!blob) { toast('हा स्टेटस सेव्ह करता येत नाही'); return; } const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'titvi-status.jpg'; a.click(); toast('फोनमध्ये सेव्ह झालं ✓'); stPause(false); };
  window.stInsights = () => {
    stPause(true); const st = curSt(); const rx = Object.entries(st.reacts || {}).filter((x) => x[1] > 0);
    const polls = (st.layers || []).filter((l) => l.t === 'poll' || l.t === 'quiz'); const asks = (st.layers || []).filter((l) => l.t === 'ask');
    sheet('इनसाइट्स', `<div class="st-insgrid"><div class="v"><b>${MR(st.views || 0)}</b><small>व्ह्यूज</small></div><div class="r"><b>${MR(rx.reduce((a, x) => a + x[1], 0))}</b><small>रिॲक्शन्स</small></div><div class="g"><b>${MR((st.replies || []).length)}</b><small>रिप्लाय</small></div><div class="b"><b>${MR(st.shared || 0)}</b><small>री-शेअर</small></div></div>
      ${st.shared && SET.ssAlert ? `<div class="st-alert">⚠️ तुमचा स्टेटस ${MR(st.shared)} वेळा पुढे शेअर झाला</div>` : ''}
      ${rx.length ? `<div class="st-rxrow">${rx.map(([e, n]) => `<span>${e} ${MR(n)}</span>`).join('')}</div>` : ''}
      ${polls.map((L) => { const tot = (L.votes || []).reduce((a, b) => a + b, 0) || 0; return `<div class="st-inscard"><b>${L.t === 'quiz' ? '❓' : '📊'} ${esc(L.q)}</b>${L.opts.map((o, k) => `<div class="pr"><span>${esc(o)}</span><em>${L.votes ? MR(L.votes[k] || 0) + ' मतं' : k === L.correct ? '✓ बरोबर' : ''}</em></div>`).join('')}<small>${MR(tot)} एकूण मतं</small></div>`; }).join('')}
      ${asks.map((L) => `<div class="st-inscard"><b>💬 ${esc(L.q)}</b>${(L.answers || []).length ? L.answers.map((a) => `<div class="ans">"${esc(a.text)}" <button onclick="stCloseSheet();stTextNew('${esc(a.text).replace(/'/g, '')}',undefined,[{t:'sticker',text:'${esc(L.q).replace(/'/g, '')}',style:'purple',size:18,x:50,y:16}])">स्टेटसवर टाका</button></div>`).join('') : '<small>अजून उत्तरे नाहीत</small>'}</div>`).join('')}
      ${(st.replies || []).length ? `<div class="st-inscard"><b>रिप्लाय</b>${st.replies.map((r) => `<div class="ans">${esc(r.text)}</div>`).join('')}</div>` : ''}
      <div class="st-note">कोणी कोणी पाहिलं ही यादी आणि खरे व्ह्यूज सर्व्हर (Firebase) जोडल्यावर दिसतील.</div>`, null, null, () => stPause(false));
  };

  // स्टेटस → चित्र (शेअर/डाउनलोडसाठी)
  async function composeImage(st) {
    if (st.kind === 'video') return null;
    const Wd = 720, Ht = 1280; const c = document.createElement('canvas'); c.width = Wd; c.height = Ht; const x = c.getContext('2d');
    const grad = (bg) => { const m = String(bg || '').match(/#[0-9a-f]{6}/gi); const g = x.createLinearGradient(0, 0, Wd, Ht); g.addColorStop(0, (m && m[0]) || '#4c1d95'); g.addColorStop(1, (m && m[1]) || '#be185d'); return g; };
    x.fillStyle = grad(st.bg); x.fillRect(0, 0, Wd, Ht);
    const loadImg = (src) => new Promise((r) => { const im = new Image(); im.onload = () => r(im); im.onerror = () => r(null); im.src = src; });
    let src = st.img || ''; if (st.mediaId && st.kind === 'photo') src = await window.TitviMedia.url(st.mediaId);
    const bgUrl = /url\(([^)]+)\)/.exec(st.bg || ''); if (!src && bgUrl) src = bgUrl[1];
    if (src) { const im = await loadImg(src); if (im) { x.filter = FILTERS[st.filter || 'none'] === 'none' ? 'none' : FILTERS[st.filter]; const k = Math.max(Wd / im.width, Ht / im.height); x.drawImage(im, (Wd - im.width * k) / 2, (Ht - im.height * k) / 2, im.width * k, im.height * k); x.filter = 'none'; } }
    (st.strokes || []).forEach((s) => { x.strokeStyle = s.c; x.lineWidth = s.w * 2; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); s.p.forEach((q, k) => { const px = q[0] / 100 * Wd, py = q[1] / 100 * Ht; k ? x.lineTo(px, py) : x.moveTo(px, py); }); x.stroke(); });
    const wrap = (t, maxW) => { const words = String(t).split(' '); const lines = []; let l = ''; words.forEach((w) => { const tt = l ? l + ' ' + w : w; if (x.measureText(tt).width > maxW && l) { lines.push(l); l = w; } else l = tt; }); if (l) lines.push(l); return lines; };
    x.textAlign = 'center'; x.textBaseline = 'middle';
    (st.layers || []).forEach((L) => {
      const px = L.x / 100 * Wd, py = L.y / 100 * Ht;
      if (L.t === 'text' || L.t === 'sticker' || L.t === 'emoji' || L.t === 'loc') {
        const size = (L.size || 26) * 2 * (L.scale || 1); x.font = `${L.t === 'text' ? 800 : 700} ${size}px Mukta, 'Noto Sans Devanagari', sans-serif`;
        const text = L.t === 'loc' ? '📍 ' + L.text : L.text; const lines = wrap(text, Wd * 0.82);
        lines.forEach((ln, k) => { const yy = py + (k - (lines.length - 1) / 2) * size * 1.25; if (L.shadow || L.t !== 'text') { x.fillStyle = 'rgba(0,0,0,.45)'; x.fillText(ln, px + 3, yy + 3); } x.fillStyle = L.t === 'sticker' && STK[L.style] ? STK[L.style][1] : L.color || '#fff'; x.fillText(ln, px, yy); });
      } else if (L.t === 'poll' || L.t === 'quiz' || L.t === 'ask' || L.t === 'count' || L.t === 'weather') {
        const bw = Wd * 0.7, bh = L.t === 'ask' ? 150 : 190; x.fillStyle = 'rgba(255,255,255,.92)'; x.beginPath(); x.roundRect ? x.roundRect(px - bw / 2, py - bh / 2, bw, bh, 28) : x.rect(px - bw / 2, py - bh / 2, bw, bh); x.fill();
        x.fillStyle = '#1d2433'; x.font = "700 30px Mukta, sans-serif";
        const title = L.t === 'count' ? L.label : L.t === 'weather' ? `${L.city} • ${L.temp}°` : L.q; x.fillText(title.slice(0, 34), px, py - bh / 2 + 44);
        x.font = "600 28px 'Noto Sans Devanagari', sans-serif";
        const sub = L.opts ? L.opts.join('  •  ') : L.t === 'count' ? Math.max(0, Math.ceil((L.date - Date.now()) / DAY)) + ' दिवस बाकी' : L.t === 'weather' ? L.desc : 'टिटवीवर उत्तर द्या';
        x.fillText(String(sub).slice(0, 40), px, py + 20);
      }
    });
    if (st.kind === 'rate' && st.rate) { x.fillStyle = 'rgba(255,255,255,.95)'; x.fillRect(60, 300, Wd - 120, 120 + st.rate.rows.length * 80); x.fillStyle = '#065f46'; x.font = "800 38px Mukta, sans-serif"; x.fillText(st.rate.title, Wd / 2, 360); x.font = "700 34px 'Noto Sans Devanagari', sans-serif"; st.rate.rows.forEach((r, k) => { x.fillStyle = '#1d2433'; x.textAlign = 'left'; x.fillText(r[0], 100, 450 + k * 80); x.textAlign = 'right'; x.fillText('₹' + r[1] + '  ' + (+r[2] > 0 ? '▲' : +r[2] < 0 ? '▼' : '') + (r[2] || ''), Wd - 100, 450 + k * 80); x.textAlign = 'center'; }); }
    if (st.kind === 'voice') { x.fillStyle = '#fff'; x.font = "800 44px Mukta, sans-serif"; x.fillText('🎙️ व्हॉईस स्टेटस', Wd / 2, Ht / 2 - 40); x.font = "500 30px 'Noto Sans Devanagari', sans-serif"; wrap(st.voice.caption || '', Wd * 0.8).slice(0, 4).forEach((l, k) => x.fillText(l, Wd / 2, Ht / 2 + 30 + k * 42)); }
    x.font = "600 24px 'Noto Sans Devanagari', sans-serif"; x.fillStyle = 'rgba(255,255,255,.85)'; x.fillText('टिटवी स्टेटस', Wd / 2, Ht - 40);
    return new Promise((r) => c.toBlob((b) => r(b), 'image/jpeg', 0.88));
  }

  // ---------- ९. सेटिंग्ज, आठवणी, ड्राफ्ट्स, शेड्यूल ----------
  function settingsView() {
    const sw = (k) => `<button class="st-sw ${SET[k] ? 'on' : ''}" onclick="stSet('${k}')" role="switch" aria-checked="${!!SET[k]}"><i></i></button>`;
    const muted = SET.muted.concat(Object.keys(SET.snooze).filter((n) => SET.snooze[n] > Date.now()));
    return `<div class="st-lt">
      <div class="st-top"><button class="st-ib" onclick="stBack()" aria-label="मागे">${I('back', 23)}</button><div class="st-tt"><b>स्टेटस प्रायव्हसी आणि सेटिंग्ज</b><small>टिटवी स्टेटस</small></div></div>
      <div class="st-pad">
        <div class="st-list p"><div class="st-lh">${I('users', 19)} <b>कोणाला दिसेल? (डिफॉल्ट)</b></div>
          <div class="st-chips in">${Object.keys(AUD).map((k) => `<button class="${SET.aud === k ? 'on' : ''}" onclick="stSetAud('${k}')">${AUD[k][0]}</button>`).join('')}</div>
          <button class="st-srow btn" onclick="stHideDefault()">${I('x', 18)}<div><b>ठराविक व्यक्तींपासून लपवा</b><small>${SET.hide.length ? SET.hide.map(esc).join(', ') : 'कोणीही नाही'}</small></div>${I('chev', 16)}</button></div>
        <div class="st-list p"><div class="st-lh">${I('cal', 19)} <b>वेळ व संग्रह</b></div>
          <div class="st-srow"><div><b>२४ तास ऑटो-डिलीट</b><small>२४ तासांनंतर स्टेटस आपोआप जाईल</small></div>${sw('autoDel')}</div>
          <div class="st-srow"><div><b>ऑटो-आर्काइव्ह (माझ्या आठवणी)</b><small>माझे स्टेटस खाजगी संग्रहात जतन</small></div>${sw('archive')}</div>
          <button class="st-srow btn" onclick="stGo('memories')"><div><b>माझ्या आठवणी</b><small>${MR(getJ(MEM_KEY, []).length)} जुने स्टेटस</small></div>${I('chev', 16)}</button></div>
        <div class="st-list p"><div class="st-lh">${I('lock', 19)} <b>मोबाइल व सुरक्षा</b></div>
          <div class="st-srow"><div><b>रिप्लाय लॉक (डिफॉल्ट)</b><small>नवीन स्टेटसवर रिप्लाय बंद</small></div>${sw('noReply')}</div>
          <div class="st-srow"><div><b>शेअर अलर्ट</b><small>कोणी पुढे शेअर केलं तर इनसाइट्समध्ये सूचना</small></div>${sw('ssAlert')}</div>
          <div class="st-srow"><div><b>फक्त पुढचे ३ स्टेटस प्री-लोड</b><small>डेटा बचत, फोन गरम होत नाही</small></div>${sw('preload')}</div>
          <div class="st-srow"><div><b>डेटा लिमिट मोड</b><small>फोटो आपोआप लहान, धूसर हलका प्रिव्ह्यू</small></div>${sw('dataLimit')}</div>
          <div class="st-lh2">स्नूझ / म्यूट केलेले (${MR(muted.length)})</div>
          ${muted.length ? muted.map((n) => `<div class="st-srow">${avatar(n, 34)}<div><b>${esc(n)}</b><small>${SET.muted.includes(n) ? 'म्यूट' : 'स्नूझ — ' + left(SET.snooze[n] - DAY)}</small></div><button class="st-pill" onclick="stUnmute('${esc(n)}')">काढा</button></div>`).join('') : '<div class="st-note l">कोणीही नाही</div>'}
        </div>
        <div class="st-note">स्क्रीनशॉट ओळखणं आणि खरे व्ह्यूज सर्व्हर (Firebase) जोडल्यावर चालू होतील.</div>
      </div></div>`;
  }
  window.stSet = (k) => { SET[k] = !SET[k]; saveSet(); render(); };
  window.stSetAud = (k) => { SET.aud = k; saveSet(); render(); };
  window.stUnmute = (n) => { SET.muted = SET.muted.filter((x) => x !== n); delete SET.snooze[n]; saveSet(); render(); };
  window.stHideDefault = () => { const names = PEOPLE.map((p) => p.n); sheet('यांच्यापासून लपवा', `<div class="st-checklist">${names.map((n) => `<label><input type="checkbox" value="${esc(n)}" ${SET.hide.includes(n) ? 'checked' : ''}> ${avatar(n, 34)} <span>${esc(n)}</span></label>`).join('')}</div>`, (d) => { SET.hide = [...d.querySelectorAll('input:checked')].map((x) => x.value); saveSet(); render(); }, 'जतन करा'); };
  function memoriesView() {
    const mem = getJ(MEM_KEY, []);
    return `<div class="st-lt"><div class="st-top"><button class="st-ib" onclick="stBack()" aria-label="मागे">${I('back', 23)}</button><div class="st-tt"><b>माझ्या आठवणी</b><small>फक्त तुम्हाला दिसतात</small></div></div>
      <div class="st-pad">${mem.length ? `<div class="st-memgrid">${mem.map((m) => `<button onclick="stViewMemory('${m.id}')" style="background:${m.bg || '#222'}">${m.kind === 'photo' ? (m.mediaId ? `<img data-media="${esc(m.mediaId)}" alt="">` : `<img src="${esc(m.img)}" alt="">`) : `<span>${esc(((m.layers || []).find((l) => l.t === 'text') || {}).text || { voice: '🎙️', rate: '📈', video: '🎬' }[m.kind] || '')}</span>`}<small>${new Date(m.time).toLocaleDateString('mr-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</small></button>`).join('')}</div>` : '<div class="st-empty">अजून आठवणी नाहीत. तुमचे स्टेटस २४ तासांनी इथे जमा होतील.</div>'}</div></div>`;
  }
  window.stViewMemory = (id) => {
    const m = getJ(MEM_KEY, []).find((x) => x.id === id); if (!m) return;
    sheet('आठवण', `<div class="st-memview">${stageHtml(m, false)}</div><button class="st-grad big" onclick="stCloseSheet();stRepostMemory('${id}')">पुन्हा स्टेटस म्हणून टाका</button>`);
  };
  window.stRepostMemory = (id) => { const m = getJ(MEM_KEY, []).find((x) => x.id === id); if (!m) return; const st = JSON.parse(JSON.stringify(m)); ['id', 'author', 'mine', 'time', 'views', 'reacts', 'replies', 'archivedAt', 'schedAt'].forEach((k) => delete st[k]); st.layers = (st.layers || []).concat([{ t: 'sticker', text: 'आठवण 🕰️', style: 'purple', size: 20, x: 50, y: 10 }]); startEditor(st); };
  function draftsView() {
    const d = getJ(DRAFT_KEY, []);
    return `<div class="st-lt"><div class="st-top"><button class="st-ib" onclick="stBack()" aria-label="मागे">${I('back', 23)}</button><div class="st-tt"><b>ड्राफ्ट्स</b><small>अर्धवट स्टेटस</small></div></div>
      <div class="st-pad">${d.length ? d.map((x, k) => `<div class="st-draftrow"><span style="background:${x.bg || '#333'}">${x.kind === 'photo' && x.mediaId ? `<img data-media="${esc(x.mediaId)}" alt="">` : x.img ? `<img src="${esc(x.img)}" alt="">` : ''}</span><div><b>${esc((((x.layers || []).find((l) => l.t === 'text') || {}).text || { photo: 'फोटो स्टेटस', video: 'व्हिडिओ', voice: 'व्हॉईस', rate: 'बाजारभाव', text: 'मजकूर' }[x.kind]).slice(0, 40))}</b><small>${ago(x.draftAt)}</small></div><button class="st-pill on" onclick="stDraftOpen(${k})">पूर्ण करा</button><button class="st-pill red" onclick="stDraftDel(${k})">${I('trash', 14)}</button></div>`).join('') : '<div class="st-empty">ड्राफ्ट नाहीत.</div>'}</div></div>`;
  }
  window.stDraftOpen = async (k) => { const d = getJ(DRAFT_KEY, []); const x = d[k]; if (!x) return; d.splice(k, 1); setJ(DRAFT_KEY, d); if (x.mediaId && (x.kind === 'photo' || x.kind === 'video')) x.localUrl = await window.TitviMedia.url(x.mediaId); startEditor(x); };
  window.stDraftDel = (k) => { const d = getJ(DRAFT_KEY, []); d.splice(k, 1); setJ(DRAFT_KEY, d); render(); };
  function schedView() {
    const sc = items.filter((s) => s.mine && s.schedAt && s.schedAt > Date.now()).sort((a, b) => a.schedAt - b.schedAt);
    return `<div class="st-lt"><div class="st-top"><button class="st-ib" onclick="stBack()" aria-label="मागे">${I('back', 23)}</button><div class="st-tt"><b>शेड्यूल्ड स्टेटस</b><small>वेळ आल्यावर आपोआप पोस्ट होतील</small></div></div>
      <div class="st-pad">${sc.length ? sc.map((s) => `<div class="st-draftrow"><span style="background:${s.bg || '#333'}">${s.img ? `<img src="${esc(s.img)}" alt="">` : s.mediaId && s.kind === 'photo' ? `<img data-media="${esc(s.mediaId)}" alt="">` : ''}</span><div><b>${esc(((s.layers || []).find((l) => l.t === 'text') || {}).text || s.caption || 'स्टेटस')}</b><small>🕒 ${new Date(s.schedAt).toLocaleString('mr-IN', { dateStyle: 'medium', timeStyle: 'short' })}</small></div><button class="st-pill on" onclick="stSchedNow('${s.id}')">आत्ता</button><button class="st-pill red" onclick="stSchedDel('${s.id}')">${I('trash', 14)}</button></div>`).join('') : '<div class="st-empty">काहीही शेड्यूल केलेलं नाही.</div>'}</div></div>`;
  }
  window.stSchedNow = (id) => { const s = items.find((x) => x.id === id); if (s) { s.schedAt = 0; s.time = Date.now(); save(); toast('पोस्ट झाला ✓'); render(); } };
  window.stSchedDel = (id) => { items = items.filter((x) => x.id !== id); save(); render(); };

  // ---------- शीट (पत्रक) ----------
  let sheetOnClose = null;
  function sheet(title, html, onOk, okText, onClose) {
    closeSheet(); sheetOnClose = onClose || null;
    const d = document.createElement('div'); d.id = 'stSheet'; d.className = 'st-sheet';
    d.innerHTML = `<div class="st-sheetbox" onclick="event.stopPropagation()"><div class="st-handle"></div><div class="st-sh"><div><b>${title}</b></div><button class="st-x" onclick="stCloseSheet()" aria-label="बंद">${I('x', 18)}</button></div>${html}${onOk ? `<button class="st-grad big" id="stOk">${okText}</button>` : ''}</div>`;
    d.addEventListener('click', () => closeSheet()); document.body.appendChild(d);
    d.querySelectorAll('button:not([class])').forEach((b) => { b.className = 'cb'; });
    if (onOk) d.querySelector('#stOk').onclick = () => { const r = onOk(d); if (r !== false) closeSheet(true); };
  }
  function closeSheet(ok) { const s = document.getElementById('stSheet'); if (s) s.remove(); if (S.sheet) { S.sheet = null; const o = document.getElementById('stOverlay'); if (o) o.remove(); } if (sheetOnClose) { const f = sheetOnClose; sheetOnClose = null; if (!ok) f(); } }
  window.stCloseSheet = () => closeSheet();

  // ---------- रेंडर व नेव्हिगेशन ----------
  const VIEWS = { home: homeView, picked: pickedView, editor: editorView, voice: voiceView, share: shareView, upload: uploadView, viewer: viewerView, settings: settingsView, memories: memoriesView, drafts: draftsView, sched: schedView };
  function render() {
    const v = document.getElementById('mainView'); if (!v) return;
    const full = S.view !== 'home';
    const dark = ['editor', 'viewer', 'voice'].includes(S.view);
    v.innerHTML = `<div class="st-wrap ${dark ? 'dark' : ''}" data-view="${S.view}">${(VIEWS[S.view] || homeView)()}</div>`;
    v.querySelectorAll('button:not([class])').forEach((b) => { b.className = 'cb'; });
    document.body.classList.toggle('st-full', full); document.body.classList.toggle('st-home', !full);
    const ov = document.getElementById('stOverlay'); if (ov) ov.remove();
    if (S.sheet) { const d = document.createElement('div'); d.id = 'stOverlay'; d.innerHTML = S.sheet === 'tpl' ? templatesSheet() : newSheet(); document.body.appendChild(d); d.querySelectorAll('button:not([class])').forEach((b) => { b.className = 'cb'; }); }
    if (S.view === 'editor') { bindStage(); const st = S.ed.st; if (st.kind === 'video') { const vid = document.getElementById('stVid'); if (vid) { const set = (u) => { vid.src = u; vid.currentTime = st.trim[0]; vid.loop = false; vid.playbackRate = st.speed || 1; vid.muted = true; vid.play().catch(() => {}); vid.ontimeupdate = () => { if (vid.currentTime >= st.trim[1]) vid.currentTime = st.trim[0]; }; }; if (st.localUrl) set(st.localUrl); else window.TitviMedia.url(st.mediaId).then((u) => u && set(u)); } } }
    if (S.view === 'viewer') startViewer();
    v.scrollTop = 0;
  }
  window.renderStatusModule = () => { if (!['home'].includes(S.view) && S.view !== 'viewer') { /* परत आल्यावर होम */ } stopMedia(); S.view = 'home'; S.stack = []; S.ed = null; S.vw = null; expire(); render(); return true; };
  window.stGo = (v) => { if (S.view !== v) S.stack.push(S.view); S.view = v; render(); };
  window.stBack = () => { if (S.view === 'editor') { stEdClose(); return true; } if (S.view === 'upload') { S.upload.cancel = true; return true; } stopMedia(); S.view = S.stack.pop() || 'home'; render(); return true; };
  window.stNew = () => { S.sheet = 'new'; render(); };
  window.stChip = (k) => { S.chip = k; render(); };
  window.stShowAll = () => { S.showAll = !S.showAll; render(); };
  window.stFilterSheet = () => { const L = [['all', 'सगळे मित्र'], ['fam', 'कुटुंब'], ['fr', 'मित्र'], ['work', 'काम'], ['fav', 'फेव्हरेट्स'], ['mute', 'म्यूट / स्नूझ']]; sheet('कोणाचे स्टेटस?', `<div class="st-menu">${L.map(([k, l]) => `<button onclick="stCloseSheet();stChip('${k}')">${S.chip === k ? '✓ ' : ''}${l}</button>`).join('')}</div>`); };
  window.stSearch = (on) => { S.searching = on === 0 ? false : !S.searching; if (!S.searching) S.q = ''; render(); if (S.searching) setTimeout(() => document.getElementById('stQ')?.focus(), 50); };
  window.stQ = (q) => { S.q = q.trim(); const v = document.getElementById('mainView'); const tmp = document.createElement('div'); tmp.innerHTML = homeView(); v.querySelectorAll('.st-rlist,.st-empty').forEach((n) => n.remove()); let anchor = v.querySelector('.st-sec2'); tmp.querySelectorAll('.st-rlist,.st-empty').forEach((n) => { n.querySelectorAll('button:not([class])').forEach((bb) => { bb.className = 'cb'; }); anchor.after(n); anchor = n; }); };
  window.stAuthorMenu = (a) => { sheet(esc(a), `<div class="st-menu"><button onclick="stCloseSheet();stOpenAuthor('${esc(a)}')">स्टेटस पाहा</button><button onclick="stCloseSheet();stFavA('${esc(a)}')">${SET.fav.includes(a) ? 'फेव्हरेटमधून काढा' : '⭐ फेव्हरेट करा'}</button><button onclick="stCloseSheet();stSnoozeA('${esc(a)}')">२४ तास स्नूझ</button><button onclick="stCloseSheet();stMuteA('${esc(a)}')">${SET.muted.includes(a) ? 'अनम्यूट' : 'म्यूट'} करा</button></div>`); };
  window.stFavA = (a) => { const k = SET.fav.indexOf(a); k >= 0 ? SET.fav.splice(k, 1) : SET.fav.push(a); saveSet(); render(); };
  window.stSnoozeA = (a) => { SET.snooze[a] = Date.now() + DAY; saveSet(); toast('स्नूझ केलं'); render(); };
  window.stMuteA = (a) => { const k = SET.muted.indexOf(a); k >= 0 ? SET.muted.splice(k, 1) : SET.muted.push(a); saveSet(); render(); };

  // बॅक बटण
  window.stHandleBack = () => {
    if (document.getElementById('stSheet')) { closeSheet(); return true; }
    if (S.sheet) { closeSheet(); return true; }
    const w = document.querySelector('#mainView .st-wrap'); if (!w) return false;
    if (S.view === 'viewer') { closeStatusViewer(); return true; }
    if (S.view === 'voice') { stVoiceClose(); return true; }
    if (S.view !== 'home') return stBack();
    if (S.searching) { stSearch(0); return true; }
    return false;
  };
  // शेड्यूल्ड स्टेटस वेळेवर, व मुदत संपलेले काढा
  setInterval(() => { const before = live().length; expire(); if (document.querySelector('#mainView .st-wrap[data-view="home"]') && live().length !== before) render(); }, 30000);
  document.addEventListener('click', (e) => { if (e.target.closest('[data-tab]')) { stopMedia(); stopRec(); document.body.classList.remove('st-full', 'st-home'); const o = document.getElementById('stOverlay'); if (o) o.remove(); S.sheet = null; } }, true);
})();

;
/* ===== calls.js ===== */
(() => {
  const CALLS_KEY = 'titvi_calls_v1';

  const esc = (s) =>
    window.escapeHtml
      ? window.escapeHtml(String(s ?? ''))
      : String(s ?? '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  const DEFAULT_CALLS = [
    { id: 'cl1', name: 'राहुल देशमुख', type: 'audio', status: 'outgoing', time: '10:02 PM', duration: '03:18' },
    { id: 'cl2', name: 'प्रिया पाटील', type: 'video', status: 'missed', time: '08:40 PM', duration: '—' },
    { id: 'cl3', name: 'सतीश काळे', type: 'audio', status: 'incoming', time: '06:15 PM', duration: '01:45' }
  ];

  // Added: calls saved by the earlier calls.js used dir: 'out' | 'in' | 'missed' instead of status.
  const DIR_TO_STATUS = { out: 'outgoing', in: 'incoming', missed: 'missed' };
  const normalize = (c) => ({ ...c, status: c.status || DIR_TO_STATUS[c.dir] || 'outgoing' });

  let calls = loadCalls();
  let filter = 'all';
  let activeCall = null;

  function loadCalls() {
    try {
      const raw = JSON.parse(localStorage.getItem(CALLS_KEY) || 'null');
      return Array.isArray(raw) && raw.length ? raw.map(normalize) : structuredClone(DEFAULT_CALLS);
    } catch {
      return structuredClone(DEFAULT_CALLS);
    }
  }

  function saveCalls() {
    try {
      localStorage.setItem(CALLS_KEY, JSON.stringify(calls));
    } catch {
      // स्टोरेज मर्यादा आल्यास शांतपणे दुर्लक्ष
    }
  }

  // Added: real call length (mm:ss) from when the call started, instead of a fixed 00:24.
  function formatDuration(ms) {
    const total = Math.max(1, Math.round(ms / 1000));
    return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
  }

  window.setCallFilter = (mode) => {
    filter = mode;
    window.renderCallsModule();
  };

  window.startTitviCall = (type, presetName = '') => {
    const name = (presetName || prompt('कोणाशी कॉल करायचा आहे? नाव लिहा:') || '').trim();
    if (!name) return;

    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    activeCall = {
      id: 'cl_' + Date.now(),
      name,
      type: type === 'video' ? 'video' : 'audio',
      status: 'outgoing',
      time: now,
      duration: 'कनेक्ट होत आहे...',
      startedAt: Date.now(),
      muted: false
    };
    window.renderCallsModule();
  };

  // Added: call back from the log by id, so a name with ' or " can't break the onclick code.
  window.callBackTitvi = (type, id) => {
    const c = calls.find((x) => x.id === id);
    if (c) window.startTitviCall(type, c.name);
  };

  window.toggleCallMute = () => {
    if (!activeCall) return;
    activeCall.muted = !activeCall.muted;
    window.renderCallsModule();
  };

  window.endTitviCall = () => {
    if (!activeCall) return;
    calls.unshift({
      id: activeCall.id,
      name: activeCall.name,
      type: activeCall.type,
      status: 'outgoing',
      time: activeCall.time,
      duration: formatDuration(Date.now() - (activeCall.startedAt || Date.now()))
    });
    saveCalls();
    activeCall = null;
    window.renderCallsModule();
  };

  window.clearCallHistory = () => {
    calls = [];
    saveCalls();
    window.renderCallsModule();
  };

  window.renderCallsModule = () => {
    const view = document.getElementById('mainView');
    if (!view) return false;

    if (activeCall) {
      view.innerHTML = `
        <div class="shell-card" style="text-align:center;padding:28px 18px;">
          <div style="width:74px;height:74px;margin:0 auto 12px;border-radius:50%;background:linear-gradient(135deg,#22d3ee,#c084fc);display:grid;place-items:center;font-size:28px;color:#060a13;font-weight:800;">
            ${activeCall.type === 'video' ? '📹' : '📞'}
          </div>
          <h3 style="font-size:20px;margin-bottom:4px;">${esc(activeCall.name)}</h3>
          <div style="font-size:13px;color:#34d399;margin-bottom:20px;">
            ${activeCall.type === 'video' ? 'व्हिडिओ कॉल' : 'ऑडिओ कॉल'} • ${activeCall.muted ? 'Muted' : 'Active'}
          </div>
          <div style="display:flex;gap:12px;justify-content:center;">
            <button onclick="window.toggleCallMute()" style="padding:10px 16px;">${activeCall.muted ? '🎙️ Unmute' : '🔇 Mute'}</button>
            <button onclick="window.endTitviCall()" style="padding:10px 18px;background:#e11d48;color:#fff;border:none;">📵 समाप्त</button>
          </div>
        </div>
      `;
      return true;
    }

    const filtered = calls.filter((c) => (filter === 'missed' ? c.status === 'missed' : true));
    const rows = filtered.map((c) => {
      const icon = c.type === 'video' ? '📹' : '📞';
      const badge = c.status === 'missed' ? 'मिस कॉल' : c.status === 'incoming' ? 'इनकमिंग' : 'आऊटगोइंग';
      const color = c.status === 'missed' ? '#fb7185' : '#34d399';
      const safeId = esc(c.id);
      return `
        <div class="chat-row-card" style="justify-content:space-between;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <div style="width:42px;height:42px;border-radius:50%;background:rgba(30,41,59,0.95);display:grid;place-items:center;font-size:18px;">${icon}</div>
            <div style="min-width:0;">
              <div style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(c.name)}</div>
              <div style="font-size:12px;color:${color};">${badge} • ${esc(c.time)} • ${esc(c.duration)}</div>
            </div>
          </div>
          <div style="display:flex;gap:6px;">
            <button onclick="window.callBackTitvi('audio','${safeId}')" style="padding:6px 9px;font-size:12px;">📞</button>
            <button onclick="window.callBackTitvi('video','${safeId}')" style="padding:6px 9px;font-size:12px;">📹</button>
          </div>
        </div>
      `;
    }).join('');

    view.innerHTML = `
      <div class="chats-header-row">
        <h2 style="font-size:19px;">Calls <small style="color:#34d399;font-size:13px;">(${filtered.length})</small></h2>
        <div style="display:flex;gap:6px;">
          <button onclick="window.startTitviCall('audio')" style="padding:6px 10px;font-size:12px;">+ ऑडिओ</button>
          <button onclick="window.startTitviCall('video')" style="padding:6px 10px;font-size:12px;">+ व्हिडिओ</button>
        </div>
      </div>
      <div class="filter-pills" style="margin-bottom:10px;">
        <button class="pill-btn ${filter === 'all' ? 'active' : ''}" onclick="window.setCallFilter('all')">सर्व</button>
        <button class="pill-btn ${filter === 'missed' ? 'active' : ''}" onclick="window.setCallFilter('missed')">मिस कॉल</button>
        <button class="pill-btn" onclick="window.clearCallHistory()">लॉग साफ करा</button>
      </div>
      ${rows || '<div class="shell-card">कोणताही कॉल लॉग नाही.</div>'}
    `;
    return true;
  };
})();

;
/* ===== profile.js ===== */
const PROFILE_NAME_KEY = 'titvi_profile_name_v1';
const CHAT_PIN_KEY_P = 'titvi_chat_pin_v1';

// escapeHtml(), formatNow() and nameInitials() come from utils.js.

function getProfileName() {
  return localStorage.getItem(PROFILE_NAME_KEY) || 'टिटवी वापरकर्ता';
}

window.editProfileName = function editProfileName() {
  const next = (prompt('तुमचे नाव बदला:', getProfileName()) || '').trim();
  if (!next) return;
  localStorage.setItem(PROFILE_NAME_KEY, next);
  window.renderProfileModule();
};

window.changeChatPin = function changeChatPin() {
  const current = localStorage.getItem(CHAT_PIN_KEY_P) || '1234';
  const old = (prompt('सध्याचा PIN टाका:') || '').trim();
  if (old !== current) {
    alert('PIN चुकीचा आहे.');
    return;
  }
  const next = (prompt('नवीन ४-अंकी PIN टाका:') || '').trim();
  if (!/^\d{4}$/.test(next)) {
    alert('कृपया ४ अंकी PIN टाका.');
    return;
  }
  localStorage.setItem(CHAT_PIN_KEY_P, next);
  alert('PIN अपडेट झाला.');
  window.renderProfileModule();
};

window.resetTitviLocalData = function resetTitviLocalData() {
  if (!confirm('स्थानिक चॅट्स, ग्रुप्स, स्टेटस, कॉल्स आणि हब (News, Reels, Posts, Gems) डेटा रीसेट करायचा का?')) return;
  ['titvi_chats_v1', 'titvi_chats_v2', 'titvi_groups_v1', 'titvi_groups_v3', 'titvi_status_v1', 'titvi_calls_v1', 'titvi_top_hub_v1', 'titvi_games_state_v1', 'titvi_ai_messages_v1', 'titvi_posts_v2', 'titvi_video_v1'].forEach((k) => localStorage.removeItem(k));
  alert('डेटा रीसेट झाला.');
  // Reload so every module re-reads its (now default) data instead of keeping old data in memory.
  location.reload();
};

// वरचा प्रोफाइल फोटो दाबला की सेटिंग्सची मुख्य यादी उघडा
document.addEventListener('click', (e) => {
  if (e.target.closest && e.target.closest('.avatar-ring') && window.titviSettingsReset) window.titviSettingsReset();
}, true);

window.renderProfileModule = function renderProfileModule() {
  const container = document.getElementById('mainView');
  if (!container) return;
  const name = getProfileName();
  const handle = localStorage.getItem('titvi_handle_v1');
  const bio = localStorage.getItem('titvi_bio_v1');
  const inSection = !!document.querySelector('#mainView .set-sub-head') && false;

  container.innerHTML = `
    <div class="profile-hero shell-card">
      <div class="profile-hero-ava"><img src="./img/av-me.png" alt="" /></div>
      <div style="flex:1;min-width:0;">
        <div class="profile-hero-name">${escapeHtml(name)}</div>
        <div class="profile-hero-handle">${handle ? '@' + escapeHtml(handle) : '<span onclick="window.titviSetAction(\'editHandle\')">+ @यूजरनेम ठेवा</span>'}</div>
        <div class="profile-hero-bio">${escapeHtml(bio || 'माझ्याबद्दल काहीतरी लिहा...')}</div>
      </div>
      <button class="pill-btn" onclick="window.titviOpenSection('account')">बदला</button>
    </div>
    ${window.titviSettingsHTML ? window.titviSettingsHTML() : ''}
  `;
  window.titviApplyPhotos && window.titviApplyPhotos();
};

;
/* ===== posts.js ===== */
const POSTS_STORAGE_KEY = 'titvi_posts_v2';

const DEFAULT_POSTS = [
  {
    id: 'p-101',
    mode: 'note',
    author: 'सतीश काळे',
    topic: 'टिटवी',
    text: 'स्वतंत्र रचना असेल तर ॲपला स्वतःची ओळख मिळते. कॉपी न करता स्वच्छ UI ठेवणं जास्त महत्त्वाचं.',
    accent: '#22d3ee',
    likes: 24,
    saved: false,
    replies: ['अगदी बरोबर!']
  },
  {
    id: 'p-102',
    mode: 'card',
    author: 'स्नेहा सावंत',
    topic: 'अभ्यास',
    text: 'रोज सकाळी १ तास सराव आणि संध्याकाळी उजळणी — सातत्यच यश देतं.',
    accent: '#c084fc',
    likes: 41,
    saved: true,
    replies: []
  }
];

// escapeHtml(), formatNow() and nameInitials() come from utils.js.

function loadPosts() {
  try {
    const raw = localStorage.getItem(POSTS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : DEFAULT_POSTS;
    return Array.isArray(parsed) && parsed.length ? parsed : DEFAULT_POSTS;
  } catch {
    return DEFAULT_POSTS;
  }
}

function savePosts(list) {
  localStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(list));
}

let postsState = loadPosts();
let activeComposerMode = 'note';
let activePostFilter = 'all';

window.setPostComposerMode = function setPostComposerMode(mode) {
  activeComposerMode = mode === 'card' ? 'card' : 'note';
  window.renderPostsModule();
};

window.setPostFilter = function setPostFilter(filter) {
  activePostFilter = filter;
  window.renderPostsModule();
};

window.submitTitviPost = function submitTitviPost(event) {
  event.preventDefault();
  const textEl = document.getElementById('titviPostText');
  const topicEl = document.getElementById('titviPostTopic');
  const text = (textEl?.value || '').trim();
  const topic = (topicEl?.value || 'सामान्य').trim() || 'सामान्य';
  if (!text) return;

  const author = localStorage.getItem('titvi_profile_name_v1') || 'तुम्ही';
  const accents = ['#22d3ee', '#c084fc', '#34d399', '#fbbf24'];

  postsState.unshift({
    id: `p-${Date.now()}`,
    mode: activeComposerMode,
    author,
    topic,
    text,
    accent: accents[postsState.length % accents.length],
    likes: 1,
    saved: false,
    replies: []
  });

  savePosts(postsState);
  window.renderPostsModule();
};

window.likeTitviPost = function likeTitviPost(id) {
  const item = postsState.find((p) => p.id === id);
  if (!item) return;
  item.likes += 1;
  savePosts(postsState);
  window.renderPostsModule();
};

window.saveTitviPost = function saveTitviPost(id) {
  const item = postsState.find((p) => p.id === id);
  if (!item) return;
  item.saved = !item.saved;
  savePosts(postsState);
  window.renderPostsModule();
};

window.replyTitviPost = function replyTitviPost(id) {
  const item = postsState.find((p) => p.id === id);
  if (!item) return;
  const reply = (prompt('पोस्टवर प्रतिक्रिया लिहा:') || '').trim();
  if (!reply) return;
  item.replies.push(reply);
  savePosts(postsState);
  window.renderPostsModule();
};

window.renderPostsModule = function renderPostsModule() {
  const container = document.getElementById('mainView');
  if (!container) return;

  const filtered = postsState.filter((p) => {
    if (activePostFilter === 'note') return p.mode === 'note';
    if (activePostFilter === 'card') return p.mode === 'card';
    if (activePostFilter === 'saved') return p.saved;
    return true;
  });

  const cardsHtml = filtered.map((p) => {
    const isCard = p.mode === 'card';
    return `
      <div class="shell-card" style="margin-bottom:10px;border-left:3px solid ${p.accent};">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <div style="font-weight:700;font-size:13.5px;">${escapeHtml(p.author)}</div>
          <span style="font-size:10.5px;padding:2px 8px;border-radius:999px;background:rgba(255,255,255,0.08);color:${p.accent};">
            ${isCard ? 'कार्ड' : 'नोंद'} • #${escapeHtml(p.topic)}
          </span>
        </div>

        <div style="${isCard
          ? 'padding:14px;border-radius:12px;background:linear-gradient(135deg,rgba(34,211,238,0.14),rgba(192,132,252,0.16));font-size:15px;font-weight:600;line-height:1.45;margin-bottom:8px;'
          : 'font-size:13.5px;line-height:1.5;margin-bottom:8px;color:#e2e8f0;'
        }white-space:pre-wrap;word-break:break-word;">${escapeHtml(p.text)}</div>

        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button onclick="window.likeTitviPost('${p.id}')" style="padding:5px 10px;border-radius:999px;border:1px solid rgba(255,255,255,0.14);background:rgba(15,23,42,0.85);color:#fff;font-size:11.5px;cursor:pointer;">♥ ${p.likes}</button>
          <button onclick="window.replyTitviPost('${p.id}')" style="padding:5px 10px;border-radius:999px;border:1px solid rgba(255,255,255,0.14);background:rgba(15,23,42,0.85);color:#fff;font-size:11.5px;cursor:pointer;">↩ ${p.replies.length}</button>
          <button onclick="window.saveTitviPost('${p.id}')" style="padding:5px 10px;border-radius:999px;border:1px solid rgba(255,255,255,0.14);background:rgba(15,23,42,0.85);color:#fff;font-size:11.5px;cursor:pointer;">${p.saved ? '★ सेव्ह' : '☆ सेव्ह'}</button>
        </div>

        ${p.replies.length ? `<div style="margin-top:7px;font-size:11.5px;color:#94a3b8;">शेवटची प्रतिक्रिया: ${escapeHtml(p.replies[p.replies.length - 1])}</div>` : ''}
      </div>
    `;
  }).join('');

  container.innerHTML = `
    <h2 style="font-size:19px;margin-bottom:10px;">Posts (टिटवी फीड)</h2>

    <form onsubmit="window.submitTitviPost(event)" class="shell-card" style="margin-bottom:10px;">
      <div style="display:flex;gap:6px;margin-bottom:8px;">
        <button type="button" onclick="window.setPostComposerMode('note')" style="flex:1;padding:6px;border-radius:10px;border:1px solid rgba(255,255,255,0.15);background:${activeComposerMode === 'note' ? 'rgba(34,211,238,0.22)' : 'transparent'};color:#fff;font-size:12px;cursor:pointer;">✍ लहान नोंद</button>
        <button type="button" onclick="window.setPostComposerMode('card')" style="flex:1;padding:6px;border-radius:10px;border:1px solid rgba(255,255,255,0.15);background:${activeComposerMode === 'card' ? 'rgba(192,132,252,0.24)' : 'transparent'};color:#fff;font-size:12px;cursor:pointer;">🖼 व्हिज्युअल कार्ड</button>
      </div>
      <textarea id="titviPostText" rows="2" placeholder="${activeComposerMode === 'card' ? 'कार्डवर ठळक मजकूर लिहा...' : 'तुमचा विचार किंवा अपडेट लिहा...'}" style="width:100%;padding:9px 11px;border-radius:12px;border:1px solid rgba(255,255,255,0.14);background:rgba(15,23,42,0.85);color:#fff;outline:none;resize:none;margin-bottom:8px;font-family:inherit;"></textarea>
      <div style="display:flex;gap:8px;">
        <input id="titviPostTopic" placeholder="विषय (उदा. अभ्यास)" style="flex:1;min-width:0;padding:7px 10px;border-radius:10px;border:1px solid rgba(255,255,255,0.14);background:rgba(15,23,42,0.85);color:#fff;font-size:12px;outline:none;" />
        <button type="submit" style="padding:7px 14px;border-radius:10px;border:none;background:linear-gradient(135deg,#34d399,#22d3ee);color:#070b14;font-weight:700;font-size:12px;cursor:pointer;">प्रकाशित करा</button>
      </div>
    </form>

    <div style="display:flex;gap:6px;margin-bottom:10px;overflow-x:auto;">
      <button onclick="window.setPostFilter('all')" style="padding:5px 11px;border-radius:999px;border:1px solid rgba(255,255,255,0.14);background:${activePostFilter === 'all' ? 'rgba(255,255,255,0.16)' : 'transparent'};color:#fff;font-size:11.5px;cursor:pointer;">सर्व</button>
      <button onclick="window.setPostFilter('note')" style="padding:5px 11px;border-radius:999px;border:1px solid rgba(255,255,255,0.14);background:${activePostFilter === 'note' ? 'rgba(255,255,255,0.16)' : 'transparent'};color:#fff;font-size:11.5px;cursor:pointer;">नोंदी</button>
      <button onclick="window.setPostFilter('card')" style="padding:5px 11px;border-radius:999px;border:1px solid rgba(255,255,255,0.14);background:${activePostFilter === 'card' ? 'rgba(255,255,255,0.16)' : 'transparent'};color:#fff;font-size:11.5px;cursor:pointer;">कार्ड्स</button>
      <button onclick="window.setPostFilter('saved')" style="padding:5px 11px;border-radius:999px;border:1px solid rgba(255,255,255,0.14);background:${activePostFilter === 'saved' ? 'rgba(255,255,255,0.16)' : 'transparent'};color:#fff;font-size:11.5px;cursor:pointer;">सेव्ह</button>
    </div>

    ${cardsHtml || '<div class="shell-card"><p>या फिल्टरमध्ये पोस्ट नाहीत.</p></div>'}
  `;
};

;
/* ===== music.js ===== */
// टिटवी म्युझिक v2 — डिझाईननुसार (१९ स्क्रीन)
// गाणी: Audius (मोफत, कलाकारांनी दिलेली) + फोनमधली गाणी + ऑफलाइन ठेवलेली
// हा मुख्य भाग: डेटा, प्लेअर इंजिन, होम, मूड, प्लेलिस्ट, शोध, मिनी प्लेअर, चॅट कार्ड
(function () {
  const IMG = './img/mu/';
  const KEY = 'titvi_music_v2';
  const APP = 'Titvi';
  const M = (window.MU = window.MU || {});
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MR = (n) => String(n).replace(/[0-9]/g, (d) => '०१२३४५६७८९'[d]);
  const I = (n, s, st) => `<img class="mu-i" src="${IMG}${n}.webp" alt="" style="width:${s}px;height:${s}px${st ? ';' + st : ''}">`;
  const toast = (m) => (window.titviToast ? window.titviToast(m) : alert(m));
  const fmt = (sec) => { sec = Math.max(0, Math.floor(sec || 0)); return MR(`${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`); };
  const hash = (s) => { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h); };
  const COVERS = ['cv_abhang', 'cv_rain', 'cv_moon', 'cv_village', 'cv_fort', 'cv_sea', 'cv_diwali', 'cv_sunset', 'cv_love'];
  const cover = (t) => (t && t.art) || IMG + COVERS[hash((t && t.id) || 'x') % COVERS.length] + '.webp';
  const jsq = (s) => esc(String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'"));
  Object.assign(M, { esc, MR, I, IMG, toast, fmt, cover, jsq, hash });

  // ---------- श्रेणी ----------
  M.GEN = {
    abhang: { t: 'अभंग', en: 'Abhang', s: 'भक्ती • वारी', q: 'abhang', img: 'g_abhang', dark: 1 },
    lavani: { t: 'लावणी', en: 'Lavani', s: 'लोकनृत्य • ठसका', q: 'lavani', img: 'g_lavani' },
    powada: { t: 'पोवाडा', en: 'Powada', s: 'शाहिरी • शौर्य', q: 'powada', img: 'g_powada', dark: 1 },
    dance: { t: 'डान्स', en: 'Dance', s: 'बीट्स • पार्टी', q: 'dance party', img: 'g_dance' },
    lofi: { t: 'लो-फाय', en: 'LoFi', s: 'अभ्यास • शांत', q: 'lofi', img: 'g_lofi' },
    kirtan: { t: 'कीर्तन', en: 'Podcast', s: 'प्रवचन • गप्पा', q: 'kirtan', img: 'g_podcast' }
  };
  M.MOODS = {
    bhakti: { t: 'भक्ती', img: 'm_diya', q: 'devotional bhajan' }, romantic: { t: 'रोमँटिक', img: 'm_heart', q: 'romantic love' },
    dance: { t: 'डान्स / पार्टी', img: 'g_dance', crop: 1, q: 'dance party' }, calm: { t: 'शांत / ध्यान', img: 'm_lotus', q: 'meditation calm' },
    utsav: { t: 'उत्सव / सण', img: 'm_kandil', q: 'festival dhol' }, sad: { t: 'भावपूर्ण', img: 'm_rain', q: 'sad emotional' }
  };
  M.INST = {
    flute: { t: 'बासरी', img: 'm_flute', q: 'flute' }, tabla: { t: 'तबला', img: 'm_tabla', q: 'tabla' }, dholki: { t: 'ढोलकी', img: 'g_lavani', crop: 1, q: 'dholki' },
    veena: { t: 'वीणा', img: 'g_abhang', crop: 1, q: 'veena' }, tutari: { t: 'तुतारी', img: 'm_tutari', q: 'shehnai' }, harmonium: { t: 'हार्मोनियम', img: 'g_harmonium', crop: 1, q: 'harmonium' }
  };
  M.TIMES = { morning: { t: 'सकाळ', s: 'भूपाळी • भक्ती', img: 'm_morning', q: 'morning bhajan', name: 'सकाळची प्रसन्न गाणी' }, noon: { t: 'दुपार', s: 'उत्साही गाणी', img: 'm_noon', q: 'upbeat', name: 'दुपारची उत्साही गाणी' }, night: { t: 'रात्र', s: 'शांत • लो-फाय', img: 'm_night', q: 'lofi calm', name: 'संध्याकाळची शांत गाणी' } };
  M.FEST = { ganpati: { t: 'गणेशोत्सव', s: 'आरती • ढोल-ताशा', img: 'm_modak', q: 'ganpati aarti', m: [7, 8] }, diwali: { t: 'दिवाळी', s: 'पहाट गाणी', img: 'm_kandil', q: 'diwali', m: [9, 10] }, wari: { t: 'आषाढी वारी', s: 'अभंग • भजन', img: 'm_flag', q: 'vitthal abhang', m: [5, 6] } };
  M.LANGS = { mr: { t: 'मराठी', img: 'lang_mr', q: 'marathi' }, hi: { t: 'हिंदी', img: 'lang_hi', q: 'hindi' }, en: { t: 'English', img: 'lang_en', q: 'english pop' } };
  M.WORK = { study: { t: 'अभ्यास', img: 'x_phones', q: 'study lofi' }, farm: { t: 'शेतीकाम', img: 'm_tractor', q: 'folk' }, travel: { t: 'प्रवास', img: 'm_wheel', q: 'road trip' }, sleep: { t: 'झोप', img: 'm_sleep', q: 'sleep music' } };
  M.EQP = { flat: [0, 0, 0, 0, 0], vocal: [-2, -1, 4, 5, 2], bass: [8, 5, 0, -1, 0], lofi: [3, 2, 0, -3, -6], bhajan: [3, 1, 3, 2, 1], car: [5, 2, 0, 2, 4], night: [-2, 0, 1, 0, -3] };
  const timeKey = () => { const h = new Date().getHours(); return h >= 4 && h < 11 ? 'morning' : h >= 11 && h < 17 ? 'noon' : 'night'; };
  M.timeKey = timeKey;

  // ---------- डेटा ----------
  const DEFPL = [
    { id: 'p_morning', name: 'सकाळची साथ', ill: 'm_morning', col: 'gold', note: 'भूपाळी, भक्ती', tracks: [] },
    { id: 'p_travel', name: 'प्रवास प्लेलिस्ट', ill: 'm_wheel', col: 'sky', note: 'गाडीत', tracks: [] },
    { id: 'p_study', name: 'अभ्यासासाठी', ill: 'x_phones', col: 'indigo', note: 'लो-फाय', tracks: [] },
    { id: 'p_farm', name: 'शेतीकाम स्पेशल', ill: 'm_tractor', col: 'green', note: 'लोकगीतं', tracks: [] }
  ];
  const DEFSET = { speed: 1, vol: 1, xf: true, xfSec: 5, norm: true, sleepFade: true, qlock: false, repeat: 'all', shuffle: false, custom: [0, 0, 0, 0, 0], quality: 'normal', qualityWifi: 'high', wifiOnly: true, autoOff: true, autoMood: true, resume: true, heat: true, limitMB: 1000, karaoke: false, clipFade: true, drive: 'car', fontPx: 16 };
  function load() {
    let d = {};
    try { d = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { d = {}; }
    d.liked = d.liked || {}; d.recent = d.recent || []; d.playlists = d.playlists || JSON.parse(JSON.stringify(DEFPL));
    d.offline = d.offline || {}; d.recordings = d.recordings || []; d.stats = d.stats || {}; d.searches = d.searches || [];
    d.lyrEdit = d.lyrEdit || {}; d.data = d.data || { m: '', sec: 0, saved: 0 }; d.reports = d.reports || [];
    d.set = Object.assign({}, DEFSET, d.set || {});
    return d;
  }
  const D = load(); M.D = D;
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) { D.recent = D.recent.slice(0, 20); try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e2) {} }
  }
  M.save = save;
  const settingsGet = (k, d) => { try { const s = window.titviSettings && window.titviSettings(); return s && s[k] != null ? s[k] : d; } catch (e) { return d; } };
  M.eqName = () => { const e = settingsGet('eq', D.set.eq || 'flat'); return M.EQP[e] || e === 'custom' ? e : 'flat'; };
  M.setEq = (name) => { D.set.eq = name; save(); if (window.titviSetting) { try { window.titviSetting('eq', name); } catch (e) {} } applyAudio(); };

  // ---------- Audius ----------
  let host = '';
  try { host = sessionStorage.getItem('titvi_au_host') || ''; } catch (e) {}
  async function getHost() {
    if (host) return host;
    const r = await fetch('https://api.audius.co', { cache: 'no-store' });
    const j = await r.json(); const list = (j && j.data) || [];
    host = list[Math.floor(Math.random() * list.length)] || 'https://discoveryprovider.audius.co';
    try { sessionStorage.setItem('titvi_au_host', host); } catch (e) {}
    return host;
  }
  async function au(path, params) {
    let h = await getHost();
    const q = new URLSearchParams(Object.assign({ app_name: APP }, params || {}));
    let r;
    try { r = await fetch(`${h}/v1/${path}?${q}`); } catch (e) { host = ''; h = await getHost(); r = await fetch(`${h}/v1/${path}?${q}`); }
    if (!r.ok) { host = ''; throw new Error('HTTP ' + r.status); }
    const j = await r.json(); return (j && j.data) || [];
  }
  const lowData = () => D.set.quality === 'low' || M.batteryLow;
  const mapT = (g) => (t) => ({ id: 'a_' + t.id, aid: t.id, title: t.title, artist: (t.user && t.user.name) || '', art: (t.artwork && (lowData() ? t.artwork['150x150'] : (t.artwork['480x480'] || t.artwork['150x150']))) || '', dur: t.duration || 0, g: g || '' });
  const CACHE = {};
  M.fetchQ = async (q, g) => {
    const k = 'q:' + q;
    if (CACHE[k] && Date.now() - CACHE[k].at < 600000) return CACHE[k].v;
    const v = (await au('tracks/search', { query: q })).filter((t) => t.is_streamable !== false).slice(0, 40).map(mapT(g));
    CACHE[k] = { at: Date.now(), v }; return v;
  };
  M.fetchTrend = async () => {
    if (CACHE.trend && Date.now() - CACHE.trend.at < 600000) return CACHE.trend.v;
    const v = (await au('tracks/trending', { limit: 40 })).filter((t) => t.is_streamable !== false).slice(0, 40).map(mapT('trend'));
    CACHE.trend = { at: Date.now(), v }; return v;
  };
  M.fetchPlaylists = (q) => au('playlists/search', { query: q }).then((l) => l.slice(0, 6)).catch(() => []);
  M.fetchUsers = (q) => au('users/search', { query: q }).then((l) => l.slice(0, 6)).catch(() => []);
  M.streamUrl = async (aid) => `${await getHost()}/v1/tracks/${encodeURIComponent(aid)}/stream?app_name=${APP}`;
  // असिंक्रोनस डेटा: आत्ता असेल ते द्या, नसेल तर आणून पुन्हा रेंडर
  const PEND = {}; M.ERR = {};
  M.need = (key, fn) => {
    if (CACHE['n:' + key]) return CACHE['n:' + key].v;
    if (!PEND[key]) {
      PEND[key] = fn().then((v) => { CACHE['n:' + key] = { v }; delete M.ERR[key]; }).catch(() => { M.ERR[key] = 1; CACHE['n:' + key] = { v: [] }; }).then(() => { delete PEND[key]; render(); });
    }
    return null;
  };
  M.retry = (key) => { delete CACHE['n:' + key]; delete M.ERR[key]; render(); };

  // ---------- फोनमधली गाणी (IndexedDB) ----------
  const DB = 'titvi_music_v1';
  M.LOC = [];
  function db() {
    return new Promise((res, rej) => {
      const r = indexedDB.open(DB, 1);
      r.onupgradeneeded = () => r.result.createObjectStore('songs', { keyPath: 'id' });
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
    });
  }
  M.loadLocal = async () => {
    try {
      const d = await db();
      const all = await new Promise((res, rej) => { const q = d.transaction('songs').objectStore('songs').getAll(); q.onsuccess = () => res(q.result || []); q.onerror = () => rej(q.error); });
      M.LOC = all.sort((a, b) => (a.title || '').localeCompare(b.title || '', 'mr')).map((s) => ({ id: s.id, title: s.title, artist: s.artist || '', album: s.album || '', folder: s.folder || 'इतर', dur: s.dur || 0, size: s.size || (s.blob && s.blob.size) || 0, kind: 'loc', added: s.added, mime: s.mime || (s.blob && s.blob.type) || '' }));
    } catch (e) { M.LOC = []; }
    M.locLoaded = true; return M.LOC;
  };
  M.localBlob = async (id) => {
    try { const d = await db(); return await new Promise((res) => { const q = d.transaction('songs').objectStore('songs').get(id); q.onsuccess = () => res(q.result ? q.result.blob : null); q.onerror = () => res(null); }); } catch (e) { return null; }
  };
  // ID3v2 मधून नाव/गायक/अल्बम (MP3)
  async function id3(file) {
    try {
      const b = new Uint8Array(await file.slice(0, 65536).arrayBuffer());
      if (b[0] !== 0x49 || b[1] !== 0x44 || b[2] !== 0x33) return {};
      const v = b[3]; const size = ((b[6] & 127) << 21) | ((b[7] & 127) << 14) | ((b[8] & 127) << 7) | (b[9] & 127);
      let p = 10; const out = {}; const end = Math.min(10 + size, b.length);
      while (p + 10 < end) {
        const id = String.fromCharCode(b[p], b[p + 1], b[p + 2], b[p + 3]);
        if (!/^[A-Z0-9]{4}$/.test(id)) break;
        const fs = v === 4 ? ((b[p + 4] & 127) << 21) | ((b[p + 5] & 127) << 14) | ((b[p + 6] & 127) << 7) | (b[p + 7] & 127) : (b[p + 4] << 24) | (b[p + 5] << 16) | (b[p + 6] << 8) | b[p + 7];
        if (fs <= 0 || p + 10 + fs > end) break;
        if (id === 'TIT2' || id === 'TPE1' || id === 'TALB') {
          const enc = b[p + 10]; const data = b.subarray(p + 11, p + 10 + fs);
          let txt = '';
          try { txt = new TextDecoder(enc === 1 ? 'utf-16' : enc === 2 ? 'utf-16be' : enc === 3 ? 'utf-8' : 'latin1').decode(data); } catch (e) {}
          txt = txt.replace(/\u0000/g, '').trim();
          if (txt) out[{ TIT2: 'title', TPE1: 'artist', TALB: 'album' }[id]] = txt.slice(0, 80);
        }
        p += 10 + fs;
      }
      return out;
    } catch (e) { return {}; }
  }
  const durOf = (f) => new Promise((r) => { const a = new Audio(); const u = URL.createObjectURL(f); a.preload = 'metadata'; a.onloadedmetadata = () => { r(a.duration || 0); URL.revokeObjectURL(u); }; a.onerror = () => { r(0); URL.revokeObjectURL(u); }; a.src = u; setTimeout(() => r(0), 4000); });
  M.addFiles = async (input) => {
    const files = Array.from(input.files || []).filter((f) => (f.type || '').startsWith('audio/') || /\.(mp3|m4a|aac|wav|ogg|opus|flac|amr|3gp)$/i.test(f.name));
    input.value = '';
    if (!files.length) { toast('गाण्याची फाइल सापडली नाही'); return; }
    toast(MR(files.length) + ' गाणी जोडत आहे…');
    const have = new Set(M.LOC.map((x) => x.title + '|' + x.size));
    let n = 0;
    try {
      const d = await db();
      for (let i = 0; i < files.length; i++) {
        const f = files[i]; const tag = await id3(f); const title = tag.title || f.name.replace(/\.[^.]+$/, '');
        if (have.has(title + '|' + f.size)) continue;
        const rel = f.webkitRelativePath || ''; const folder = rel.includes('/') ? rel.split('/').slice(-2, -1)[0] : 'डाउनलोड';
        const rec = { id: 'l_' + Date.now() + '_' + i, title, artist: tag.artist || '', album: tag.album || '', folder, blob: f, size: f.size, mime: f.type, added: Date.now() + i, dur: await durOf(f) };
        await new Promise((res) => { const tx = d.transaction('songs', 'readwrite'); tx.objectStore('songs').put(rec); tx.oncomplete = res; tx.onerror = res; });
        n++;
      }
    } catch (e) { toast('गाणी साठवता आली नाहीत'); }
    await M.loadLocal(); toast(n ? MR(n) + ' नवीन गाणी जोडली ✓' : 'ही गाणी आधीच आहेत'); render();
  };
  M.delLocal = async (id) => {
    if (!confirm('हे गाणं टिटवीमधून काढायचं? (फोनमधलं मूळ गाणं तसंच राहील)')) return;
    try { const d = await db(); await new Promise((res) => { const tx = d.transaction('songs', 'readwrite'); tx.objectStore('songs').delete(id); tx.oncomplete = res; tx.onerror = res; }); } catch (e) {}
    if (cur && cur.id === id) stop();
    await M.loadLocal(); render();
  };

  // ---------- ऑफलाइन ----------
  const media = () => window.TitviMedia;
  M.isOff = (t) => !!(t && D.offline[t.id]);
  M.offSize = () => Object.values(D.offline).reduce((a, o) => a + (o.size || 0), 0);
  const netType = () => (navigator.connection && navigator.connection.type) || '';
  M.download = async (t, quiet) => {
    if (!t || t.kind === 'loc' || M.isOff(t)) return true;
    if (D.set.wifiOnly && netType() === 'cellular') { if (!quiet) toast('फक्त Wi-Fi वर डाउनलोड चालू आहे'); return false; }
    if (M.offSize() / 1048576 > D.set.limitMB) { if (!quiet) toast('ऑफलाइन जागा भरली — मर्यादा वाढवा'); return false; }
    try {
      if (!quiet) toast('ऑफलाइन ठेवत आहे…');
      const r = await fetch(await M.streamUrl(t.aid)); if (!r.ok) throw 0;
      const b = await r.blob(); if (!b.size) throw 0;
      const mid = await media().put(new File([b], (t.title || 'song') + '.mp3', { type: b.type || 'audio/mpeg' }));
      D.offline[t.id] = { mid, size: b.size, at: Date.now(), t: slim(t) }; save();
      if (!quiet) toast('ऑफलाइन ठेवलं ✓'); render(); return true;
    } catch (e) { if (!quiet) toast('हे गाणं ऑफलाइन ठेवता आलं नाही'); return false; }
  };
  M.undownload = async (t) => { const o = D.offline[t.id]; if (!o) return; try { await media().del(o.mid); } catch (e) {} delete D.offline[t.id]; save(); render(); };
  M.blobFor = async (t) => {
    if (!t) return null;
    if (t.kind === 'loc' || String(t.id).startsWith('l_')) return M.localBlob(t.id);
    const o = D.offline[t.id];
    if (o) { try { return await media().get(o.mid); } catch (e) { return null; } }
    return null;
  };
  // क्लिप/स्टेटससाठी: ब्लॉब नसेल तर इंटरनेटवरून आणून पाहा
  M.blobOrFetch = async (t) => {
    const b = await M.blobFor(t); if (b) return b;
    if (!t.aid) return null;
    try { const r = await fetch(await M.streamUrl(t.aid)); if (!r.ok) return null; return await r.blob(); } catch (e) { return null; }
  };
  const slim = (t) => ({ id: t.id, aid: t.aid, title: t.title, artist: t.artist, art: t.art, dur: t.dur, g: t.g, kind: t.kind });
  M.slim = slim;

  // ---------- आवडती, अलीकडची, प्लेलिस्ट ----------
  M.isLiked = (t) => !!(t && D.liked[t.id]);
  M.like = (t) => {
    if (!t) return;
    if (D.liked[t.id]) delete D.liked[t.id]; else { D.liked[t.id] = Object.assign(slim(t), { at: Date.now() }); if (D.set.autoOff) autoOffline(); }
    save(); render(); renderMini();
  };
  M.likedList = () => Object.values(D.liked).sort((a, b) => (b.at || 0) - (a.at || 0));
  function autoOffline() {
    if (!D.set.autoOff) return;
    if (D.set.wifiOnly && netType() === 'cellular') return;
    M.likedList().slice(0, 20).filter((t) => t.aid && !M.isOff(t)).slice(0, 3).forEach((t, i) => setTimeout(() => M.download(t, true), 1500 + i * 4000));
  }
  M.autoOffline = autoOffline;
  function addRecent(t) { D.recent = [slim(t)].concat(D.recent.filter((x) => x.id !== t.id)).slice(0, 40); }
  M.pl = (id) => D.playlists.find((p) => p.id === id);
  M.newPlaylist = (t) => {
    const name = (prompt('नवीन प्लेलिस्टचं नाव', t ? t.title + ' सोबत' : 'माझी प्लेलिस्ट') || '').trim();
    if (!name) return null;
    const ills = ['m_playlist', 'm_heart', 'm_lotus', 'm_kandil', 'm_flute', 'm_tabla', 'm_boat', 'm_radio'];
    const cols = ['pink', 'violet', 'teal', 'gold', 'sky', 'indigo', 'green'];
    const p = { id: 'p_' + Date.now(), name: name.slice(0, 40), ill: ills[D.playlists.length % ills.length], col: cols[D.playlists.length % cols.length], note: '', tracks: t ? [slim(t)] : [] };
    D.playlists.push(p); save(); toast('प्लेलिस्ट बनवली ✓'); render(); return p;
  };
  M.addToPl = (pid, t) => { const p = M.pl(pid); if (!p || !t) return; if (!p.tracks.some((x) => x.id === t.id)) p.tracks.push(slim(t)); save(); M.closeSheet(); toast('"' + p.name + '" मध्ये जोडलं ✓'); render(); };
  M.removeFromPl = (pid, id) => { const p = M.pl(pid); if (!p) return; p.tracks = p.tracks.filter((x) => x.id !== id); save(); render(); };
  M.delPl = (pid) => { const p = M.pl(pid); if (!p || !confirm('"' + p.name + '" प्लेलिस्ट काढायची?')) return; D.playlists = D.playlists.filter((x) => x.id !== pid); save(); M.closeSheet(); if (S.view === 'list') back(); else render(); };
  M.renamePl = (pid) => { const p = M.pl(pid); if (!p) return; const n = (prompt('नवीन नाव', p.name) || '').trim(); if (n) { p.name = n.slice(0, 40); save(); M.closeSheet(); render(); } };

  // ---------- आकडेवारी (माझं संगीत वर्ष) ----------
  let acc = 0, lastTick = 0;
  function flushStat() {
    if (!cur || acc < 3) { acc = 0; return; }
    const sec = acc; acc = 0; const now = new Date(); const y = now.getFullYear();
    const st = D.stats[y] = D.stats[y] || { sec: 0, mon: Array(12).fill(0), songs: {}, artists: {}, genres: {}, hours: Array(24).fill(0), days: {} };
    st.sec += sec; st.mon[now.getMonth()] += sec; st.hours[now.getHours()] += sec;
    const dk = now.toISOString().slice(0, 10); st.days[dk] = (st.days[dk] || 0) + sec;
    const s = st.songs[cur.id] = st.songs[cur.id] || { t: cur.title, a: cur.artist, art: cur.art || '', sec: 0, n: 0 };
    s.sec += sec; if (sec > 25) s.n++;
    if (cur.artist) st.artists[cur.artist] = (st.artists[cur.artist] || 0) + sec;
    const g = cur.g || (cur.kind === 'loc' ? 'phone' : 'other'); st.genres[g] = (st.genres[g] || 0) + sec;
    const keys = Object.keys(st.songs); if (keys.length > 400) keys.sort((a, b) => st.songs[a].sec - st.songs[b].sec).slice(0, 100).forEach((k) => delete st.songs[k]);
    const mk = now.toISOString().slice(0, 7);
    if (D.data.m !== mk) D.data = { m: mk, sec: 0, saved: 0 };
    if (el === A) D.data.sec += sec; else if (D.offline[cur.id]) D.data.saved += sec;
    save();
  }
  M.kbps = () => { const q = netType() === 'wifi' ? D.set.qualityWifi : D.set.quality; return q === 'low' ? 64 : q === 'high' ? 320 : 128; };

  // ---------- प्लेअर इंजिन ----------
  const A = new Audio(); A.preload = 'none';     // इंटरनेट गाणी
  const L = new Audio();                          // फोनमधली / ऑफलाइन (EQ सह)
  let el = A, cur = null, curUrl = '', G = null, userPaused = false, sysPaused = false;
  const Q = { list: [], idx: -1 };
  M.Q = Q;
  M.cur = () => cur; M.el = () => el; M.playing = () => !!cur && !el.paused;
  M.canEq = () => el === L;
  function graph() {
    if (G) return G;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const src = ctx.createMediaElementSource(L);
      const dry = ctx.createGain(); const kara = ctx.createGain(); kara.gain.value = 0;
      src.connect(dry);
      const split = ctx.createChannelSplitter(2); const inv = ctx.createGain(); inv.gain.value = -1; const mono = ctx.createGain();
      src.connect(split); split.connect(mono, 0); split.connect(inv, 1); inv.connect(mono); mono.connect(kara);
      const fr = [60, 230, 910, 3600, 14000];
      const bands = fr.map((f, i) => { const b = ctx.createBiquadFilter(); b.type = i === 0 ? 'lowshelf' : i === 4 ? 'highshelf' : 'peaking'; b.frequency.value = f; b.Q.value = 1; return b; });
      dry.connect(bands[0]); kara.connect(bands[0]);
      for (let i = 0; i < 4; i++) bands[i].connect(bands[i + 1]);
      const comp = ctx.createDynamicsCompressor(); bands[4].connect(comp); comp.connect(ctx.destination);
      G = { ctx, dry, kara, bands, comp };
    } catch (e) { G = null; }
    return G;
  }
  function applyAudio() {
    el.playbackRate = D.set.speed || 1;
    if (!G) return;
    const n = M.eqName(); const g = n === 'custom' ? D.set.custom : M.EQP[n] || M.EQP.flat;
    G.bands.forEach((b, i) => { b.gain.value = g[i] || 0; });
    G.comp.threshold.value = D.set.norm ? -24 : 0; G.comp.ratio.value = D.set.norm ? 4 : 1;
    G.dry.gain.value = D.set.karaoke ? 0.15 : 1; G.kara.gain.value = D.set.karaoke ? 1 : 0;
  }
  M.applyAudio = applyAudio;
  let fadeT = null, fadingOut = false;
  function fadeTo(v, ms, done) {
    clearInterval(fadeT); const from = el.volume; const t0 = Date.now();
    fadeT = setInterval(() => { const k = Math.min(1, (Date.now() - t0) / ms); try { el.volume = Math.max(0, Math.min(1, from + (v - from) * k)); } catch (e) {} if (k >= 1) { clearInterval(fadeT); done && done(); } }, 60);
  }
  const baseVol = () => (M.sleepVol != null ? M.sleepVol : 1) * (D.set.vol == null ? 1 : D.set.vol);
  M.applyVol = () => { clearInterval(fadeT); try { el.volume = baseVol(); } catch (e) {} };
  async function play(t, list, at) {
    if (!t) return;
    flushStat(); clearInterval(fadeT); fadingOut = false;
    if (list) { Q.list = list.map(slim); Q.idx = Q.list.findIndex((x) => x.id === t.id); if (Q.idx < 0) { Q.list.unshift(slim(t)); Q.idx = 0; } }
    else { const i = Q.list.findIndex((x) => x.id === t.id); if (i >= 0) Q.idx = i; else { Q.list.splice(Q.idx + 1, 0, slim(t)); Q.idx++; } }
    cur = slim(t); M.lyr = null;
    const blob = await M.blobFor(t);
    const next = blob ? L : A;
    if (next !== el) el.pause();
    el = next;
    if (curUrl) { URL.revokeObjectURL(curUrl); curUrl = ''; }
    try {
      if (blob) { graph(); applyAudio(); if (G && G.ctx.state === 'suspended') G.ctx.resume(); curUrl = URL.createObjectURL(blob); el.src = curUrl; }
      else if (t.aid) { el.src = await M.streamUrl(t.aid); }
      else { toast('हे गाणं या फोनवर उपलब्ध नाही'); return; }
    } catch (e) { toast('इंटरनेट चालू आहे का ते पाहा'); return; }
    applyAudio();
    el.volume = D.set.xf ? 0 : baseVol();
    if (at) { const s = () => { try { el.currentTime = at; } catch (e) {} el.removeEventListener('loadedmetadata', s); }; el.addEventListener('loadedmetadata', s); }
    userPaused = false;
    el.play().then(() => { if (D.set.xf) fadeTo(baseVol(), 1400); }).catch(() => { el.volume = baseVol(); toast('हे गाणं वाजवता आलं नाही — दुसरं निवडा'); render(); });
    addRecent(t); save(); session(); render(); renderMini();
    if (M.onTrack) M.onTrack(t);
  }
  M.play = play;
  M.playList = (list, i, shuffle) => { if (!list || !list.length) return; if (shuffle) { D.set.shuffle = true; save(); i = Math.floor(Math.random() * list.length); } play(list[i || 0], list); };
  M.toggle = () => {
    if (!cur) return;
    if (el.paused) { userPaused = false; if (G && G.ctx.state === 'suspended') G.ctx.resume(); el.volume = baseVol(); el.play().catch(() => toast('वाजवता आलं नाही')); }
    else { userPaused = true; el.pause(); }
  };
  function stop() { el.pause(); flushStat(); cur = null; Q.list = []; Q.idx = -1; renderMini(); render(); session(); }
  M.stop = stop;
  M.next = (dir = 1, auto) => {
    if (!cur || !Q.list.length) return;
    if (auto && D.set.repeat === 'one') { el.currentTime = 0; el.play().catch(() => {}); return; }
    if (auto && M.sleep && M.sleep.mode === 'song') { M.sleepEnd(); return; }
    let i;
    if (D.set.shuffle && Q.list.length > 2) { do { i = Math.floor(Math.random() * Q.list.length); } while (i === Q.idx); }
    else i = Q.idx + dir;
    if (i >= Q.list.length) { if (auto && (D.set.repeat === 'off' || (M.sleep && M.sleep.mode === 'list'))) { if (M.sleep && M.sleep.mode === 'list') M.sleepEnd(); else { el.pause(); render(); renderMini(); } return; } i = 0; }
    if (i < 0) { if (el.currentTime > 4) { el.currentTime = 0; return; } i = Q.list.length - 1; }
    play(Q.list[i]);
  };
  M.seekTo = (sec) => { try { el.currentTime = Math.max(0, Math.min(sec, (el.duration || cur.dur || 0) - 0.5)); } catch (e) {} };
  M.seekPct = (ev, box) => { const r = box.getBoundingClientRect(); const k = Math.max(0, Math.min(1, ((ev.touches ? ev.touches[0].clientX : ev.clientX) - r.left) / r.width)); M.seekTo(k * (el.duration || (cur && cur.dur) || 0)); };
  M.playNext = (t) => { if (D.set.qlock) { toast('रांग लॉक आहे — आधी लॉक काढा'); return; } if (!cur) { play(t, [t]); return; } Q.list = Q.list.filter((x, i) => x.id !== t.id || i === Q.idx); Q.idx = Q.list.findIndex((x) => x.id === cur.id); Q.list.splice(Q.idx + 1, 0, slim(t)); M.closeSheet(); toast('पुढे वाजेल ✓'); render(); };
  M.addQueue = (t) => { if (D.set.qlock) { toast('रांग लॉक आहे'); return; } if (!cur) { play(t, [t]); return; } if (!Q.list.some((x) => x.id === t.id)) Q.list.push(slim(t)); M.closeSheet(); toast('रांगेत जोडलं ✓'); render(); };
  let ticking = false;
  [A, L].forEach((a) => {
    a.addEventListener('ended', () => { if (a === el) { flushStat(); M.next(1, true); } });
    a.addEventListener('play', () => { if (a === el) { sysPaused = false; lastTick = Date.now(); renderMini(); updUi(true); } });
    a.addEventListener('pause', () => { if (a !== el) return; if (!userPaused && cur && !a.ended) sysPaused = true; flushStat(); renderMini(); updUi(true); });
    a.addEventListener('timeupdate', () => {
      if (a !== el || !cur) return;
      const now = Date.now(); if (!a.paused && lastTick) acc += Math.min(2, (now - lastTick) / 1000); lastTick = now;
      if (acc > 30) flushStat();
      const d = a.duration || cur.dur || 0;
      if (D.set.xf && d > 20 && !fadingOut && d - a.currentTime < D.set.xfSec && D.set.repeat !== 'one') { fadingOut = true; fadeTo(0, Math.max(800, (d - a.currentTime) * 1000 - 200)); }
      if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; updUi(); }); }
    });
    a.addEventListener('loadedmetadata', () => { if (a === el && cur && a.duration && isFinite(a.duration)) { cur.dur = a.duration; updUi(true); } });
  });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && D.set.resume && sysPaused && cur && el.paused) { sysPaused = false; el.play().catch(() => {}); } });
  try { navigator.getBattery && navigator.getBattery().then((b) => { const f = () => { M.batteryLow = D.set.heat && b.level < 0.2 && !b.charging; }; f(); b.addEventListener('levelchange', f); b.addEventListener('chargingchange', f); }); } catch (e) {}
  // वेळ/प्रगती यांचे छोटे अपडेट (पूर्ण रेंडर न करता)
  function updUi(btns) {
    if (!cur) return;
    const d = el.duration || cur.dur || 0; const k = d ? Math.min(1, el.currentTime / d) : 0;
    document.querySelectorAll('[data-mu-prog]').forEach((b) => { b.style.width = (k * 100).toFixed(2) + '%'; });
    document.querySelectorAll('[data-mu-knob]').forEach((b) => { b.style.left = (k * 100).toFixed(2) + '%'; });
    document.querySelectorAll('[data-mu-t]').forEach((b) => { b.textContent = fmt(el.currentTime); });
    document.querySelectorAll('[data-mu-rem]').forEach((b) => { b.textContent = '-' + fmt(Math.max(0, d - el.currentTime)); });
    document.querySelectorAll('[data-mu-wave] i').forEach((b, i, all) => { b.classList.toggle('on', i / all.length <= k); });
    if (btns) document.querySelectorAll('[data-mu-pp]').forEach((b) => { const w = b.dataset.muPp; b.innerHTML = I(el.paused ? (w === 'w' ? 'b_playw' : 'b_play') : (w === 'w' ? 'b_pausew' : 'b_pause'), +b.dataset.s || 48); b.setAttribute('aria-label', el.paused ? 'वाजवा' : 'थांबवा'); });
    if (M.onTick) M.onTick(el.currentTime);
  }
  M.updUi = updUi;
  function session() {
    const ms = navigator.mediaSession; if (!ms) return;
    try {
      if (!cur) { ms.metadata = null; return; }
      const art = cover(cur); const abs = art.startsWith('http') ? art : new URL(art, document.baseURI).href;
      ms.metadata = new window.MediaMetadata({ title: cur.title, artist: cur.artist || 'टिटवी म्युझिक', album: 'टिटवी म्युझिक', artwork: [{ src: abs, sizes: '480x480', type: 'image/webp' }] });
      ms.setActionHandler('play', () => M.toggle()); ms.setActionHandler('pause', () => M.toggle());
      ms.setActionHandler('previoustrack', () => M.next(-1)); ms.setActionHandler('nexttrack', () => M.next(1));
      try { ms.setActionHandler('seekto', (e) => M.seekTo(e.seekTime)); } catch (e) {}
    } catch (e) {}
  }

  // ---------- दृश्य व्यवस्था ----------
  const S = { view: 'home', stack: [], arg: null };
  M.S = S;
  const V = (M.V = M.V || {});
  function render(force) {
    const v = document.getElementById('mainView'); if (!v) return;
    const w = v.querySelector('.mu-wrap');
    if (!force && !w) return;
    const st = w ? v.scrollTop : 0;
    const fn = V[S.view] || V.home;
    let html = '';
    try { html = fn(S.arg); } catch (e) { console.error(e); html = `<div class="mu-pg"><div class="mu-empty">${I('b_close', 48)}<b>काहीतरी चुकलं</b><small>${esc(e.message || '')}</small><button class="mu-btn" onclick="MU.go('home')">होमवर जा</button></div></div>`; }
    v.innerHTML = `<div class="mu-wrap" data-view="${S.view}">${html}</div>`;
    v.querySelectorAll('button:not([class])').forEach((b) => { b.className = 'cb'; });
    if (!force) v.scrollTop = st;
    document.body.classList.add('mu-full');
    if (M.after && M.after[S.view]) M.after[S.view](S.arg);
    updUi(true);
  }
  M.render = render;
  M.go = (view, arg) => { const v = document.getElementById('mainView'); S.stack.push([S.view, S.arg, v ? v.scrollTop : 0]); S.view = view; S.arg = arg == null ? null : arg; M.closeSheet(true); render(true); if (v) v.scrollTop = 0; };
  function back() {
    if (!S.stack.length) return false;
    const [vw, arg, st] = S.stack.pop(); S.view = vw; S.arg = arg; render(true);
    const v = document.getElementById('mainView'); if (v) v.scrollTop = st || 0; return true;
  }
  M.back = back;
  M.home = () => { S.stack = []; S.view = 'home'; S.arg = null; render(true); };
  window.muHandleBack = () => {
    if (document.getElementById('muSheet')) { M.closeSheet(); return true; }
    if (document.getElementById('muOverlay')) { document.getElementById('muOverlay').remove(); if (M.onOverlayClose) M.onOverlayClose(); return true; }
    const v = document.querySelector('#mainView .mu-wrap'); if (!v) return false;
    if (S.view !== 'home') { if (!back()) M.home(); return true; }
    return false;
  };
  // खालची शीट
  M.sheet = (title, body, sub) => {
    M.closeSheet(true);
    const d = document.createElement('div'); d.id = 'muSheet'; d.className = 'mu-sheet';
    d.innerHTML = `<div class="mu-sbox" role="dialog" aria-label="${esc(title)}"><div class="mu-handle"></div><div class="mu-sh"><b>${esc(title)}</b><button class="mu-x" onclick="MU.closeSheet()" aria-label="बंद करा">${I('b_close', 30)}</button></div>${sub ? `<small class="mu-ssub">${sub}</small>` : ''}${body}</div>`;
    d.addEventListener('click', (e) => { if (e.target === d) M.closeSheet(); });
    document.body.appendChild(d);
    d.querySelectorAll('button:not([class])').forEach((b) => { b.className = 'cb'; });
  };
  M.closeSheet = () => { const s = document.getElementById('muSheet'); if (s) s.remove(); };
  M.head = (title, sub, ill, right, backTo) => `<div class="mu-top"><button class="mu-back" onclick="MU.back()||MU.home()" aria-label="मागे">${I('b_back', 22)}</button>${ill ? I(ill, 38) : ''}<div class="mu-tt"><h1>${title}</h1>${sub ? `<small>${sub}</small>` : ''}</div>${right || ''}</div>`;
  M.sec = (ill, title, extra) => `<div class="mu-sec">${I(ill, 28)}<b>${title}</b>${extra || ''}</div>`;
  M.all = (onclick, label) => `<button class="mu-all" onclick="${onclick}">${label || 'सर्व पहा'}${I('b_chev', 14)}</button>`;
  M.sw = (on, onclick, label) => `<button class="mu-sw ${on ? 'on' : ''}" role="switch" aria-checked="${on ? 'true' : 'false'}" aria-label="${esc(label || '')}" onclick="${onclick}"><i></i></button>`;
  M.toggleSet = (k) => { D.set[k] = !D.set[k]; save(); applyAudio(); render(); };
  M.empty = (ill, t, s, btn) => `<div class="mu-empty">${I(ill, 64)}<b>${t}</b>${s ? `<small>${s}</small>` : ''}${btn || ''}</div>`;
  M.loading = () => `<div class="mu-load"><span class="mu-spin"></span>गाणी आणत आहे…</div>`;
  M.err = (key) => `<div class="mu-empty sm">${I('cloud', 48)}<b>इंटरनेटवरून गाणी आणता आली नाहीत</b><small>नेट चालू आहे का ते पाहा</small><button class="mu-btn" onclick="MU.retry('${key}')">${I('b_repeat', 20)}पुन्हा प्रयत्न</button></div>`;

  // गाण्याची ओळ (यादीत)
  const TR = {}; // id → track (onclick साठी)
  M.reg = (t) => { TR[t.id] = t; return t.id; };
  M.t = (id) => TR[id] || (cur && cur.id === id ? cur : null) || Q.list.find((x) => x.id === id) || D.liked[id] || (D.offline[id] && D.offline[id].t) || M.LOC.find((x) => x.id === id) || D.recent.find((x) => x.id === id);
  M.LISTS = {};
  M.regList = (key, list) => { M.LISTS[key] = list; list.forEach(M.reg); return key; };
  M.row = (t, listKey, opts) => {
    opts = opts || {}; M.reg(t);
    const on = cur && cur.id === t.id; const pl = on && !el.paused;
    const right = opts.right != null ? opts.right : (on ? `<button class="mu-ib" data-mu-pp="w" data-s="44" onclick="event.stopPropagation();MU.toggle()" aria-label="${pl ? 'थांबवा' : 'वाजवा'}">${I(pl ? 'b_pausew' : 'b_playw', 44)}</button>${I('b_wave', 22)}`
      : `${t.dur && !opts.noDur ? `<span class="mu-dur">${fmt(t.dur)}</span>` : ''}${M.isOff(t) && !opts.noOff ? `<span class="mu-offb">${I('b_download', 14)}ऑफलाइन</span>` : ''}<button class="mu-ib" onclick="event.stopPropagation();MU.like(MU.t('${jsq(t.id)}'))" aria-label="आवडलं">${I(M.isLiked(t) ? 'b_heart' : 'b_heartoff', 24)}</button>`);
    return `<div class="mu-row ${on ? 'on' : ''} ${opts.cls || ''}" onclick="MU.playFrom('${jsq(listKey || '')}','${jsq(t.id)}')"><img class="mu-cv" src="${esc(cover(t))}" alt="" loading="lazy"><div class="mu-rt"><b>${opts.mark ? opts.mark(t.title) : esc(t.title)}</b><small>${esc(opts.sub ? opts.sub(t) : [t.artist, M.gName(t.g)].filter(Boolean).join(' • ') || 'टिटवी म्युझिक')}</small></div>${right}<button class="mu-ib sm" onclick="event.stopPropagation();MU.menu('${jsq(t.id)}','${jsq(listKey || '')}')" aria-label="पर्याय">${I('b_more', 24)}</button></div>`;
  };
  M.gName = (g) => (M.GEN[g] && M.GEN[g].t) || (M.MOODS[g] && M.MOODS[g].t) || (g === 'phone' ? 'फोनमधील' : '');
  M.playFrom = (key, id) => { const list = M.LISTS[key] || [M.t(id)].filter(Boolean); const t = list.find((x) => x.id === id) || M.t(id); if (!t) return; if (cur && cur.id === id) { M.go('player'); return; } play(t, list); };
  M.menu = (id, key) => {
    const t = M.t(id); if (!t) return;
    const pl = S.view === 'list' && S.arg && S.arg.k === 'pl' ? M.pl(S.arg.id) : null;
    const item = (ill, label, fn, cls) => `<button class="mu-mi ${cls || ''}" onclick="${fn}">${I(ill, 32)}<span>${label}</span></button>`;
    M.sheet(t.title, `<div class="mu-menu">
      ${item('b_next', 'पुढे वाजवा', `MU.playNext(MU.t('${jsq(id)}'))`)}
      ${item('m_queue', 'रांगेत जोडा', `MU.addQueue(MU.t('${jsq(id)}'))`)}
      ${item('m_playlist', 'प्लेलिस्टमध्ये जोडा', `MU.plPick('${jsq(id)}')`)}
      ${item(M.isLiked(t) ? 'b_heart' : 'b_heartoff', M.isLiked(t) ? 'आवडलेल्यांतून काढा' : 'आवडलं', `MU.like(MU.t('${jsq(id)}'));MU.closeSheet()`)}
      ${t.kind === 'loc' ? '' : M.isOff(t) ? item('b_trash', 'ऑफलाइन काढा', `MU.undownload(MU.t('${jsq(id)}'));MU.closeSheet()`) : item('b_download', 'ऑफलाइन ठेवा', `MU.closeSheet();MU.download(MU.t('${jsq(id)}'))`)}
      ${item('m_trim', 'क्लिप — स्टेटस / रिंगटोन', `MU.closeSheet();MU.openTrim('${jsq(id)}')`)}
      ${item('chat', 'चॅटमध्ये पाठवा', `MU.shareTo('${jsq(id)}',0)`)}
      ${item('m_lyrics', 'लिरिक्स पाहा', `MU.closeSheet();MU.play(MU.t('${jsq(id)}'));MU.go('lyrics')`)}
      ${pl ? item('b_close', 'या प्लेलिस्टमधून काढा', `MU.removeFromPl('${pl.id}','${jsq(id)}');MU.closeSheet()`) : ''}
      ${t.kind === 'loc' ? item('b_trash', 'टिटवीमधून काढा', `MU.closeSheet();MU.delLocal('${jsq(id)}')`, 'red') : ''}
    </div>`, esc(t.artist || ''));
  };
  M.plPick = (id) => {
    const t = M.t(id);
    M.sheet('प्लेलिस्टमध्ये जोडा', `<div class="mu-menu">${D.playlists.map((p) => `<button class="mu-mi" onclick="MU.addToPl('${p.id}',MU.t('${jsq(id)}'))"><span class="mu-plic c-${p.col}">${I(p.ill, 30)}</span><span>${esc(p.name)}<small>${MR(p.tracks.length)} गाणी</small></span></button>`).join('')}
      <button class="mu-mi" onclick="MU.closeSheet();MU.newPlaylist(MU.t('${jsq(id)}'))">${I('b_plus', 32)}<span>नवीन प्लेलिस्ट</span></button></div>`, esc((t && t.title) || ''));
  };
  // चॅटमध्ये पाठवा
  M.shareTo = (id, at, extra) => {
    const t = M.t(id) || cur; if (!t) return;
    const chats = (window.titviChatList && window.titviChatList()) || [];
    if (!chats.length) { toast('आधी एखादी चॅट सुरू करा'); return; }
    M.sheet('कोणाला पाठवायचं?', `<div class="mu-menu">${chats.slice(0, 30).map((c) => `<button class="mu-mi" onclick="MU.sendSong('${jsq(c.id)}','${jsq(t.id)}',${+at || 0},${extra ? `'${jsq(extra)}'` : 'null'})"><span class="mu-av">${esc((c.name || '?').slice(0, 2))}</span><span>${esc(c.name)}</span></button>`).join('')}</div>`, esc(t.title) + (at ? ' • ' + fmt(at) + ' पासून' : ''));
  };
  M.sendSong = (chatId, id, at, extra) => {
    const t = M.t(id) || cur; if (!t || !window.addChatAttachmentTo) return;
    const together = extra === 'together';
    const msg = { type: 'song', song: slim(t), at: at || 0, ts: Date.now(), text: together ? 'एकत्र ऐकूया? 🎧' : (extra || '') };
    if (together) msg.together = 1;
    window.addChatAttachmentTo(chatId, msg);
    M.closeSheet(); toast('पाठवलं ✓');
  };
  M.cardHtml = (m) => {
    const t = m.song || {}; const at = +m.at || 0;
    const data = esc(encodeURIComponent(JSON.stringify({ t, at, ts: m.ts || 0, tg: m.together ? 1 : 0 })));
    return `<div class="mu-chatcard ${m.together ? 'tg' : ''}" data-song="${data}" onclick="event.stopPropagation();MU.playSharedEl(this)">
      <img src="${esc(cover(t))}" alt=""><span class="mu-ccshade"></span>
      <span class="mu-cct"><b>${esc(t.title || 'गाणं')}</b><small>${esc(t.artist || 'टिटवी म्युझिक')}</small></span>
      ${m.together ? `<span class="mu-ccchip">${I('m_groupl', 16)}सामील व्हा</span>` : at ? `<span class="mu-ccchip">${I('b_clock', 16)}${fmt(at)} पासून ऐका</span>` : `<span class="mu-ccchip">${I('b_note', 16)}टिटवी म्युझिक</span>`}
      <span class="mu-ccplay">${I('b_playw', 40)}</span></div>`;
  };
  M.playSharedEl = (node) => {
    try {
      const o = JSON.parse(decodeURIComponent(node.dataset.song || ''));
      const t = o.t; if (!t || !t.id) return;
      if (t.kind === 'loc' && !M.LOC.some((x) => x.id === t.id)) { toast('हे गाणं फक्त पाठवणाऱ्याच्या फोनमध्ये आहे'); return; }
      let at = +o.at || 0;
      if (o.tg && o.ts) at += Math.max(0, (Date.now() - o.ts) / 1000);
      if (t.dur && at > t.dur - 5) at = 0;
      if (window.openTab) window.openTab('music');
      setTimeout(() => { play(t, [t], at); M.go('player'); }, 60);
    } catch (e) { toast('गाणं उघडता आलं नाही'); }
  };
  // चॅटमध्ये गाण्याचं कार्ड दाखवा
  const oldMedia = window.titviMsgMedia; const oldPrev = window.titviMsgPreview;
  window.titviMsgMedia = (m) => (m && m.type === 'song' ? M.cardHtml(m) : oldMedia ? oldMedia(m) : '');
  window.titviMsgPreview = (m) => (m && m.type === 'song' ? '🎵 ' + ((m.song && m.song.title) || 'गाणं') : oldPrev ? oldPrev(m) : (m && m.text) || '');

  // ---------- मिनी प्लेअर ----------
  M.miniHtml = () => {
    if (!cur) return '';
    const d = el.duration || cur.dur || 0;
    return `<div class="mu-mini" onclick="MU.go('player')"><div class="mu-minirow"><img src="${esc(cover(cur))}" alt=""><span class="mu-minit"><b>${esc(cur.title)}</b><small>${esc(cur.artist || 'टिटवी म्युझिक')}</small></span>
      <button class="mu-ib" onclick="event.stopPropagation();MU.like(MU.cur())" aria-label="आवडलं">${I(M.isLiked(cur) ? 'b_heart' : 'b_heartoff', 24)}</button>
      <button class="mu-ib" data-mu-pp="c" data-s="48" onclick="event.stopPropagation();MU.toggle()" aria-label="${el.paused ? 'वाजवा' : 'थांबवा'}">${I(el.paused ? 'b_play' : 'b_pause', 48)}</button>
      <button class="mu-ib" onclick="event.stopPropagation();MU.next(1)" aria-label="पुढचं गाणं">${I('b_next', 24)}</button></div>
      <i class="mu-minibar"><i data-mu-prog style="width:${d ? (el.currentTime / d) * 100 : 0}%"></i></i></div>`;
  };
  function renderMini() {
    let n = document.getElementById('miniMusic');
    if (!cur) { if (n) n.remove(); document.body.classList.remove('has-mini-music'); return; }
    if (!n) { n = document.createElement('div'); n.id = 'miniMusic'; document.body.appendChild(n); }
    n.className = 'mu-gmini';
    document.body.classList.add('has-mini-music');
    n.innerHTML = `<div class="mu-minirow"><img src="${esc(cover(cur))}" alt="" onclick="MU.openPlayer()"><span class="mu-minit" onclick="MU.openPlayer()"><small class="mu-brand">${I('b_note', 13)}टिटवी म्युझिक</small><b>${esc(cur.title)}</b></span>
      <button class="mu-ib" data-mu-pp="w" data-s="42" onclick="MU.toggle()" aria-label="${el.paused ? 'वाजवा' : 'थांबवा'}">${I(el.paused ? 'b_playw' : 'b_pausew', 42)}</button>
      <button class="mu-ib" onclick="MU.next(1)" aria-label="पुढचं गाणं">${I('b_next', 22)}</button>
      <button class="mu-ib" onclick="MU.stop()" aria-label="बंद करा">${I('b_close', 24)}</button></div><i class="mu-minibar"><i data-mu-prog></i></i>`;
    updUi();
  }
  M.renderMini = renderMini;
  M.openPlayer = () => { if (window.openTab) window.openTab('music'); setTimeout(() => M.go('player'), 30); };

  // ---------- होम ----------
  const greet = () => { const h = new Date().getHours(); return h >= 4 && h < 12 ? ['m_morning', 'सुप्रभात!'] : h >= 12 && h < 17 ? ['m_noon', 'शुभ दुपार!'] : h >= 17 && h < 21 ? ['m_night', 'शुभ संध्याकाळ!'] : ['m_night', 'शुभ रात्री!']; };
  M.openCat = (kind, key) => {
    const map = { gen: M.GEN, mood: M.MOODS, inst: M.INST, time: M.TIMES, fest: M.FEST, lang: M.LANGS, work: M.WORK };
    const c = (map[kind] || {})[key]; if (!c) return;
    M.go('list', { k: 'q', q: c.q, t: c.name || c.t, s: c.s || c.en || '', img: c.img, g: kind === 'gen' || kind === 'mood' ? key : '' });
  };
  M.playCat = async (kind, key) => {
    const map = { gen: M.GEN, mood: M.MOODS, time: M.TIMES, fest: M.FEST, work: M.WORK };
    const c = (map[kind] || {})[key]; if (!c) return;
    toast('गाणी आणत आहे…');
    try { const l = await M.fetchQ(c.q, kind === 'gen' || kind === 'mood' ? key : ''); if (l.length) play(l[0], l); else toast('गाणी सापडली नाहीत'); } catch (e) { toast('इंटरनेट चालू आहे का ते पाहा'); }
  };
  V.home = () => {
    const [gi, gt] = greet(); const tk = timeKey(); const T = M.TIMES[tk];
    const trend = M.need('trend', M.fetchTrend);
    const m = new Date().getMonth();
    const fest = Object.entries(M.FEST).sort((a, b) => (b[1].m.includes(m) ? 1 : 0) - (a[1].m.includes(m) ? 1 : 0));
    const recent = D.recent.slice(0, 4);
    const picks = recent.length >= 3 ? recent : (trend || []).slice(3, 7);
    const gCard = (k) => { const g = M.GEN[k]; return `<button class="mu-g g-${k} ${g.dark ? 'dk' : ''}" onclick="MU.openCat('gen','${k}')"><img src="${IMG}${g.img}.webp" alt=""><span class="mu-gt"><b>${g.t}</b><small>${g.en}</small></span><span class="mu-gs">${g.s}</span><span class="mu-garr">${I('b_chev', 15)}</span></button>`; };
    return `<div class="mu-pg mu-home">
      <div class="mu-top"><button class="mu-back" onclick="openTab('chats')" aria-label="टिटवी होम">${I('b_back', 22)}</button><img class="mu-logo" src="./img/logo.png" alt="टिटवी" onerror="this.style.display='none'"><div class="mu-tt"><h1>टिटवी <span class="mu-grad">म्युझिक</span></h1><small>तुमचा आवाज, तुमची शैली</small></div>
        <button class="mu-wb" onclick="MU.go('drive')" aria-label="ड्रायव्हिंग / शेती मोड">${I('m_wheel', 28)}</button><button class="mu-wb" onclick="MU.go('library')" aria-label="माझं संगीत">${I('x_phones', 32)}</button></div>
      <div class="mu-hello"><span>${I(gi, 22)}${gt}</span><h2>आज कोणता <span class="mu-grad">मूड</span> आहे?</h2><p>तुमच्या वेळेनुसार आणि आवडीनुसार निवडलेली गाणी</p></div>
      <div class="mu-srow"><button class="mu-sbar" onclick="MU.go('search')">${I('b_search', 26)}<span>गाणं, गायक किंवा ओळ शोधा…</span><span class="mu-smic" onclick="event.stopPropagation();MU.go('search',{voice:1})">${I('mic', 28)}</span></button><button class="mu-filt" onclick="MU.go('moods')" aria-label="मूड व शैली">${I('m_eq', 36)}</button></div>
      ${D.set.autoMood ? `<div class="mu-auto"><span>${I(T.img, 66)}</span><div><em>आपोआप • वेळेनुसार</em><b>${T.name}</b><small>${T.s}</small></div><button class="mu-ib" onclick="MU.playCat('time','${tk}')" aria-label="${T.name} वाजवा">${I('b_play', 58)}</button></div>` : ''}
      ${M.sec('m_kandil', 'गाण्यांचे प्रकार', M.all("MU.go('moods')"))}
      <div class="mu-ggrid">${Object.keys(M.GEN).map(gCard).join('')}</div>
      ${M.sec('flame', 'आता ट्रेंडिंग', M.all("MU.go('list',{k:'trend'})"))}
      ${trend == null ? M.loading() : M.ERR.trend ? M.err('trend') : `<div class="mu-trend">${M.regList('trend', trend) && trend.slice(0, 3).map((t, i) => `<button class="mu-tc ${i ? '' : 'big'}" onclick="MU.playFrom('trend','${jsq(t.id)}')"><img src="${esc(cover(t))}" alt=""><span class="mu-tshade"></span>${i ? '' : `<span class="mu-tbadge">${I('flame', 16)}#१ ट्रेंडिंग</span>`}<span class="mu-tt2"><b>${esc(t.title)}</b><small>${esc(t.artist)}</small></span>${i ? '' : `<span class="mu-tplay">${I('b_playw', 52)}</span>`}</button>`).join('')}</div><div class="mu-dots"><i class="on"></i><i></i><i></i><i></i></div>`}
      ${M.sec('cal', 'सणांचं संगीत <span class="mu-new">नवीन</span>', M.all("MU.go('moods')", 'सर्व'))}
      <div class="mu-fest">${fest.map(([k, f]) => `<button class="mu-fc f-${k}" onclick="MU.openCat('fest','${k}')">${I(f.img, 58)}<b>${f.t}</b><small>${f.s}</small></button>`).join('')}</div>
      <div class="mu-hint">सण जवळ आला की त्याची प्लेलिस्ट आपोआप वर येते</div>
      ${picks.length ? M.sec('m_lotus', recent.length >= 3 ? 'अलीकडे ऐकलेली' : 'तुमच्यासाठी निवडलेली', M.all(recent.length >= 3 ? "MU.go('list',{k:'recent'})" : "MU.go('list',{k:'trend'})")) + `<div class="mu-list">${M.regList('picks', picks) && picks.map((t) => M.row(t, 'picks')).join('')}</div>` : ''}
      ${M.sec('m_lyrics', 'भाषेनुसार')}
      <div class="mu-lang">${Object.entries(M.LANGS).map(([k, l]) => `<button onclick="MU.openCat('lang','${k}')">${I(l.img, 52)}<b>${l.t}</b></button>`).join('')}<button onclick="MU.go('search')">${I('lang_more', 52)}<b>इतर भाषा</b></button></div>
      ${M.miniHtml()}
    </div>`;
  };

  // ---------- मूड व शैली ----------
  S.mood = 'bhakti'; S.inst = {};
  M.pickMood = (k) => { S.mood = S.mood === k ? '' : k; render(); };
  M.pickInst = (k) => { S.inst[k] = !S.inst[k]; render(); };
  M.moodGo = () => {
    const parts = []; const names = [];
    if (S.mood) { parts.push(M.MOODS[S.mood].q); names.push(M.MOODS[S.mood].t); }
    Object.keys(S.inst).filter((k) => S.inst[k]).forEach((k) => { parts.push(M.INST[k].q); names.push(M.INST[k].t); });
    if (!parts.length) { toast('मूड किंवा वाद्य निवडा'); return; }
    M.go('list', { k: 'q', q: parts.join(' '), t: names.join(' + '), s: 'मूड व वाद्यानुसार', img: S.mood ? M.MOODS[S.mood].img : M.INST[Object.keys(S.inst).find((k) => S.inst[k])].img, g: S.mood || '' });
  };
  V.moods = () => {
    const tk = timeKey();
    const inst = Object.keys(S.inst).filter((k) => S.inst[k]);
    const label = [S.mood ? M.MOODS[S.mood].t : ''].concat(inst.map((k) => M.INST[k].t)).filter(Boolean).join(' + ');
    return `<div class="mu-pg">
      ${M.head('मूड व शैली', 'मूड + वाद्य निवडा, गाणी तयार', 'm_lotus', `<button class="mu-gb" onclick="MU.go('search')" aria-label="शोधा">${I('b_search', 26)}</button>`)}
      <div class="mu-lab">मूड निवडा</div>
      <div class="mu-moods">${Object.entries(M.MOODS).map(([k, m]) => `<button class="mu-mood md-${k} ${S.mood === k ? 'on' : ''}" aria-pressed="${S.mood === k}" onclick="MU.pickMood('${k}')">${m.crop ? `<img class="crop" src="${IMG}${m.img}.webp" alt="">` : I(m.img, 58)}<b>${m.t}</b>${S.mood === k ? `<span class="mu-ck">${I('b_check', 26)}</span>` : ''}</button>`).join('')}</div>
      <div class="mu-lab row"><b>वाद्यानुसार</b><small>एक किंवा जास्त निवडा</small></div>
      <div class="mu-inst">${Object.entries(M.INST).map(([k, m]) => `<button class="${S.inst[k] ? 'on' : ''}" aria-pressed="${!!S.inst[k]}" onclick="MU.pickInst('${k}')"><span class="${m.crop ? 'crop' : ''}">${m.crop ? `<img src="${IMG}${m.img}.webp" alt="">` : I(m.img, 44)}</span><small>${m.t}</small></button>`).join('')}</div>
      <div class="mu-lab row"><b>ऑटो-मूड (वेळेनुसार)</b>${M.sw(D.set.autoMood, "MU.toggleSet('autoMood')", 'ऑटो-मूड')}</div>
      <div class="mu-times">${Object.entries(M.TIMES).map(([k, t]) => `<button class="${k === tk ? 'on' : ''}" onclick="MU.openCat('time','${k}')">${I(t.img, 46)}<b>${t.t}</b><small>${t.s}</small>${k === tk ? '<em>आता</em>' : ''}</button>`).join('')}</div>
      <div class="mu-lab">कामानुसार</div>
      <div class="mu-chips wrap">${Object.entries(M.WORK).map(([k, w]) => `<button class="mu-chip img" onclick="MU.openCat('work','${k}')">${I(w.img, 30)}${w.t}</button>`).join('')}</div>
      <div class="mu-lab">सणांचं संगीत</div>
      <div class="mu-chips wrap">${Object.entries(M.FEST).map(([k, f]) => `<button class="mu-chip img" onclick="MU.openCat('fest','${k}')">${I(f.img, 30)}${f.t}</button>`).join('')}</div>
      <div class="mu-fixbot"><button class="mu-cta" onclick="MU.moodGo()">${I('b_playw', 36)}${label ? esc(label) + ' • गाणी ऐका' : 'मूड किंवा वाद्य निवडा'}</button></div>
    </div>`;
  };

  // ---------- प्लेलिस्ट / यादी ----------
  S.sort = 'pop';
  const listData = (a) => {
    if (!a) return [];
    if (a.k === 'trend') return M.need('trend', M.fetchTrend);
    if (a.k === 'q') return M.need('q:' + a.q, () => M.fetchQ(a.q, a.g));
    if (a.k === 'pl') { const p = M.pl(a.id); return p ? p.tracks : []; }
    if (a.k === 'liked') return M.likedList();
    if (a.k === 'recent') return D.recent;
    if (a.k === 'offline') return Object.values(D.offline).sort((x, y) => y.at - x.at).map((o) => o.t);
    if (a.k === 'local') return M.LOC;
    return [];
  };
  M.listData = listData;
  const listMeta = (a) => {
    if (a.k === 'trend') return { t: 'ट्रेंडिंग', t2: 'आताची गाणी', s: 'टॉप गाणी • नवीन • सदाबहार', hero: 'hero_stage' };
    if (a.k === 'pl') { const p = M.pl(a.id) || {}; return { t: p.name || 'प्लेलिस्ट', t2: '', s: p.note || 'माझी प्लेलिस्ट', ill: p.ill, col: p.col }; }
    if (a.k === 'liked') return { t: 'आवडती गाणी', s: 'तुम्ही हृदय दिलेली गाणी', ill: 'b_heart', col: 'pink' };
    if (a.k === 'recent') return { t: 'अलीकडे ऐकलेली', s: 'शेवटची ४० गाणी', ill: 'b_clock', col: 'sky' };
    if (a.k === 'offline') return { t: 'ऑफलाइन गाणी', s: 'इंटरनेटशिवाय वाजतात', ill: 'm_offline', col: 'green' };
    if (a.k === 'local') return { t: 'फोनमधील गाणी', s: 'तुमच्या फोनमधून जोडलेली', ill: 'm_phone', col: 'violet' };
    const isG = M.GEN[a.g];
    return { t: a.t, t2: '', s: a.s, ill: a.img, crop: /^g_/.test(a.img || ''), hero: isG ? '' : '' };
  };
  M.sortCycle = () => { S.sort = { pop: 'name', name: 'len', len: 'pop' }[S.sort]; render(); };
  M.plAction = (what) => {
    const a = S.arg; const l = (listData(a) || []).slice(); if (!l.length) { toast('यादीत गाणी नाहीत'); return; }
    if (what === 'play') M.playList(sorted(l), 0);
    if (what === 'shuffle') M.playList(l, 0, true);
    if (what === 'save') {
      if (a.k === 'pl') { M.renamePl(a.id); return; }
      const m = listMeta(a); const p = { id: 'p_' + Date.now(), name: (m.t + (m.t2 ? ' ' + m.t2 : '')).slice(0, 40), ill: 'm_playlist', col: 'pink', note: m.s || '', tracks: l.slice(0, 60).map(slim) };
      D.playlists.push(p); save(); toast('माझ्या प्लेलिस्टमध्ये जतन केली ✓');
    }
    if (what === 'dl') { const todo = l.filter((t) => t.aid && !M.isOff(t)).slice(0, 25); if (!todo.length) { toast('सगळी गाणी आधीच ऑफलाइन आहेत'); return; } toast(MR(todo.length) + ' गाणी ऑफलाइन ठेवत आहे…'); todo.forEach((t, i) => setTimeout(() => M.download(t, true).then(() => { if (i === todo.length - 1) { toast('ऑफलाइन ठेवली ✓'); render(); } }), i * 2500)); }
  };
  const sorted = (l) => S.sort === 'name' ? l.slice().sort((a, b) => (a.title || '').localeCompare(b.title || '')) : S.sort === 'len' ? l.slice().sort((a, b) => (a.dur || 0) - (b.dur || 0)) : l;
  V.list = (a) => {
    a = a || { k: 'trend' };
    const raw = listData(a); const m = listMeta(a);
    const key = 'L:' + JSON.stringify(a);
    const l = raw ? sorted(raw) : null;
    const total = (l || []).reduce((s, t) => s + (t.dur || 0), 0);
    const heroImg = m.hero ? `<img class="mu-heroimg" src="${IMG}${m.hero}.webp" alt="">` : m.crop ? `<img class="mu-heroimg crop" src="${IMG}${m.ill}.webp" alt="">` : `<span class="mu-heroill c-${m.col || 'violet'}">${I(m.ill || 'm_playlist', 150)}</span>`;
    const isPl = a.k === 'pl';
    return `<div class="mu-pg mu-plpg">
      <div class="mu-hero">${heroImg}<span class="mu-heroshade"></span></div>
      <div class="mu-top over"><button class="mu-back" onclick="MU.back()||MU.home()" aria-label="मागे">${I('b_back', 22)}</button><span style="flex:1"></span><span class="mu-pillbtns"><button class="mu-ib" onclick="MU.go('search')" aria-label="शोधा">${I('b_search', 26)}</button><button class="mu-ib" onclick="MU.plMenu()" aria-label="पर्याय">${I('b_more', 26)}</button></span></div>
      <div class="mu-plhead"><span class="mu-plbadge">${I('flame', 16)}${isPl ? 'माझी प्लेलिस्ट' : 'प्लेलिस्ट'}</span><h1>${esc(m.t)}</h1>${m.t2 ? `<div class="mu-plh2">${esc(m.t2)}</div>` : ''}<p>${esc(m.s || '')}</p>
        <div class="mu-plmeta">${I('b_note', 20)}${l ? MR(l.length) + ' गाणी' : '…'}${total ? ` • ${I('b_clock', 20)}${MR(Math.floor(total / 3600) ? Math.floor(total / 3600) + ' ता. ' : '')}${MR(Math.round((total % 3600) / 60))} मि.` : ''}</div></div>
      <div class="mu-plbtns"><button class="mu-playall" onclick="MU.plAction('play')">${I('b_playw', 36)}सर्व वाजवा</button><button class="mu-cb" onclick="MU.plAction('save')" aria-label="${isPl ? 'नाव बदला' : 'माझ्या प्लेलिस्टमध्ये जतन'}">${I(isPl ? 'b_edit' : 'b_heartoff', 28)}</button><button class="mu-cb" onclick="MU.plAction('dl')" aria-label="ऑफलाइन ठेवा">${I('b_download', 32)}</button><button class="mu-cb" onclick="MU.plAction('shuffle')" aria-label="मिसळून वाजवा">${I('b_shuffle', 28)}</button></div>
      ${M.sec('flame', 'या प्लेलिस्टमधील गाणी', `<button class="mu-sortb" onclick="MU.sortCycle()">${I('b_star', 18)}${{ pop: 'लोकप्रिय', name: 'नावानुसार', len: 'लांबीनुसार' }[S.sort]}</button>`)}
      ${l == null ? M.loading() : M.ERR['q:' + a.q] || (a.k === 'trend' && M.ERR.trend) ? M.err(a.k === 'trend' ? 'trend' : 'q:' + a.q) : !l.length ? M.empty(m.ill || 'm_playlist', isPl ? 'प्लेलिस्ट रिकामी आहे' : 'गाणी सापडली नाहीत', isPl ? 'गाण्याच्या ⋯ मेनूतून “प्लेलिस्टमध्ये जोडा” निवडा' : 'दुसरा मूड किंवा शब्द वापरून पाहा', `<button class="mu-btn" onclick="MU.go('search')">${I('b_search', 22)}गाणी शोधा</button>`) : `<div class="mu-cards">${M.regList(key, l) && l.map((t) => M.row(t, key, { cls: 'card' })).join('')}</div>`}
      ${M.miniHtml()}
    </div>`;
  };
  M.plMenu = () => {
    const a = S.arg || {}; const isPl = a.k === 'pl';
    const item = (ill, label, fn, cls) => `<button class="mu-mi ${cls || ''}" onclick="${fn}">${I(ill, 32)}<span>${label}</span></button>`;
    M.sheet('प्लेलिस्ट', `<div class="mu-menu">${item('b_playw', 'सर्व वाजवा', "MU.closeSheet();MU.plAction('play')")}${item('b_shuffle', 'मिसळून वाजवा', "MU.closeSheet();MU.plAction('shuffle')")}${item('b_download', 'सगळी ऑफलाइन ठेवा', "MU.closeSheet();MU.plAction('dl')")}
      ${isPl ? item('b_edit', 'नाव बदला', `MU.renamePl('${a.id}')`) + item('b_trash', 'प्लेलिस्ट काढा', `MU.delPl('${a.id}')`, 'red') : item('m_playlist', 'माझ्या प्लेलिस्टमध्ये जतन', "MU.closeSheet();MU.plAction('save')")}</div>`);
  };

  // ---------- शोध ----------
  S.sq = ''; S.smode = 'name'; S.ssrc = 'all'; S.sres = null;
  let sT = null, sSeq = 0;
  M.sInput = (v) => { S.sq = v; clearTimeout(sT); sT = setTimeout(() => M.sRun(), 450); };
  M.sMode = (m) => { S.smode = m; if (m === 'voice') { M.voice(); return; } render(); setTimeout(() => { const i = document.getElementById('muQ'); if (i) i.focus(); }, 30); if (S.sq) M.sRun(); };
  M.sSrc = (s) => { S.ssrc = s; M.sRun(true); };
  M.sClear = () => { S.sq = ''; S.sres = null; render(); setTimeout(() => { const i = document.getElementById('muQ'); if (i) i.focus(); }, 30); };
  M.sRecent = (q) => { S.sq = q; render(); M.sRun(); };
  M.sDelRecent = (q) => { D.searches = D.searches.filter((x) => x !== q); save(); render(); };
  M.sRun = async (rerender) => {
    const q = S.sq.trim(); const seq = ++sSeq;
    if (!q) { S.sres = null; paintRes(); return; }
    const low = q.toLowerCase();
    const has = (t) => ((t.title || '') + ' ' + (t.artist || '') + ' ' + (t.album || '')).toLowerCase().includes(low);
    const loc = S.ssrc === 'all' || S.ssrc === 'phone' ? M.LOC.filter(has) : [];
    const off = S.ssrc === 'all' || S.ssrc === 'offline' ? Object.values(D.offline).map((o) => o.t).filter(has) : [];
    S.sres = { q, songs: loc.concat(off), line: [], pls: [], users: [], busy: true };
    paintRes();
    if (q.length > 1 && !D.searches.includes(q)) { D.searches = [q].concat(D.searches).slice(0, 8); save(); }
    const jobs = [];
    if ((S.ssrc === 'all' || S.ssrc === 'online') && S.smode !== 'line') jobs.push(M.fetchQ(q).then((l) => { if (seq === sSeq) S.sres.songs = S.sres.songs.concat(l.filter((t) => !S.sres.songs.some((x) => x.id === t.id))); }).catch(() => { if (seq === sSeq) S.sres.err = 1; }));
    if (q.length > 3 && S.ssrc !== 'phone' && S.ssrc !== 'offline') jobs.push(fetch('https://lrclib.net/api/search?q=' + encodeURIComponent(q)).then((r) => r.json()).then((j) => { if (seq !== sSeq) return; S.sres.line = (j || []).filter((x) => x.plainLyrics && x.plainLyrics.toLowerCase().includes(low)).slice(0, 3).map((x) => { const lines = x.plainLyrics.split('\n'); const i = lines.findIndex((s) => s.toLowerCase().includes(low)); return { title: x.trackName, artist: x.artistName, line: (lines[i] || '').trim(), prev: (lines[i - 1] || '').trim() }; }); }).catch(() => {}));
    if ((S.ssrc === 'all' || S.ssrc === 'online') && S.smode === 'name') jobs.push(Promise.all([M.fetchPlaylists(q), M.fetchUsers(q)]).then(([p, u]) => { if (seq === sSeq) { S.sres.pls = p; S.sres.users = u; } }));
    await Promise.all(jobs);
    if (seq !== sSeq) return;
    S.sres.busy = false; paintRes();
  };
  M.lineFind = async (title, artist) => { S.sq = title + (artist ? ' ' + artist : ''); S.smode = 'name'; render(); M.sRun(); };
  M.openAuPl = async (id, name) => {
    toast('प्लेलिस्ट उघडत आहे…');
    try { const l = (await au('playlists/' + encodeURIComponent(id) + '/tracks', {})).filter((t) => t.is_streamable !== false).map(mapT('')); CACHE['n:q:pl_' + id] = { v: l }; M.go('list', { k: 'q', q: 'pl_' + id, t: name, s: 'Audius प्लेलिस्ट', img: 'm_playlist' }); } catch (e) { toast('प्लेलिस्ट उघडता आली नाही'); }
  };
  M.openUser = async (id, name) => {
    try { const l = (await au('users/' + encodeURIComponent(id) + '/tracks', { limit: 40 })).filter((t) => t.is_streamable !== false).map(mapT('')); CACHE['n:q:u_' + id] = { v: l }; M.go('list', { k: 'q', q: 'u_' + id, t: name, s: 'कलाकार', img: 'group' }); } catch (e) { toast('कलाकाराची गाणी आणता आली नाहीत'); }
  };
  function paintRes() {
    const box = document.getElementById('muRes'); if (!box) return;
    box.innerHTML = resHtml(); box.querySelectorAll('button:not([class])').forEach((b) => { b.className = 'cb'; });
    updUi(true);
  }
  const mark = (q) => (s) => { const i = s.toLowerCase().indexOf(q.toLowerCase()); return i < 0 ? esc(s) : esc(s.slice(0, i)) + '<mark>' + esc(s.slice(i, i + q.length)) + '</mark>' + esc(s.slice(i + q.length)); };
  function resHtml() {
    const R = S.sres;
    if (!R) {
      return `${D.searches.length ? M.sec('b_clock', 'अलीकडचे शोध') + `<div class="mu-chips wrap">${D.searches.map((q) => `<span class="mu-rchip"><button class="mu-rq" onclick="MU.sRecent('${jsq(q)}')">${esc(q)}</button><button class="mu-ib xs" onclick="MU.sDelRecent('${jsq(q)}')" aria-label="${esc(q)} काढा">${I('b_close', 20)}</button></span>`).join('')}</div>` : ''}
        ${M.sec('b_star', 'लोकप्रिय शोध')}<div class="mu-chips wrap">${['लावणी', 'अभंग', 'लो-फाय अभ्यास', 'कोळीगीत', 'गणपती आरती', 'पावसाची गाणी'].map((q) => `<button class="mu-chip" onclick="MU.sRecent('${q}')">${q}</button>`).join('')}</div>
        <div class="mu-voicetip">${I('mic', 46)}<span><b>बोलून सांगा</b><small>“पावसाची गाणी लाव” किंवा “अभंग वाजव”</small></span><span class="mu-new">नवीन</span></div>`;
    }
    const mk = mark(R.q);
    let h = '';
    if (R.songs.length) h += M.sec('b_note', 'गाणी') + `<div class="mu-list">${M.regList('srch', R.songs) && R.songs.slice(0, 20).map((t) => M.row(t, 'srch', { mark: mk })).join('')}</div>`;
    if (R.line.length) h += M.sec('m_lyrics', 'ओळीत सापडलं') + R.line.map((x) => `<button class="mu-linehit" onclick="MU.lineFind('${jsq(x.title)}','${jsq(x.artist)}')">${I('m_lyrics', 40)}<span><span class="q">“${x.prev ? esc(x.prev) + ' ' : ''}${mk(x.line)}…”</span><small>${esc(x.title)} • ${esc(x.artist)}</small></span>${I('b_chev', 18)}</button>`).join('');
    if (R.pls.length || R.users.length) h += M.sec('b_star', 'प्लेलिस्ट व कलाकार') + `<div class="mu-hscroll">${R.pls.map((p) => `<button class="mu-hcard" onclick="MU.openAuPl('${jsq(p.id)}','${jsq(p.playlist_name)}')">${p.artwork && p.artwork['150x150'] ? `<img src="${esc(p.artwork['150x150'])}" alt="">` : `<span class="mu-hill c-pink">${I('m_playlist', 60)}</span>`}<b>${esc(p.playlist_name)}</b><small>प्लेलिस्ट • ${MR(p.track_count || 0)} गाणी</small></button>`).join('')}${R.users.map((u) => `<button class="mu-hcard" onclick="MU.openUser('${jsq(u.id)}','${jsq(u.name)}')">${u.profile_picture && u.profile_picture['150x150'] ? `<img class="round" src="${esc(u.profile_picture['150x150'])}" alt="">` : `<span class="mu-hill c-green">${I('group', 60)}</span>`}<b>${esc(u.name)}</b><small>कलाकार • ${MR(u.track_count || 0)} गाणी</small></button>`).join('')}</div>`;
    if (R.busy) h += M.loading();
    else if (!h) h = R.err ? M.err('srch') : M.empty('b_search', `"${esc(R.q)}" सापडलं नाही`, 'दुसरा शब्द किंवा इंग्रजी नाव वापरून पाहा');
    return h;
  }
  V.search = (a) => {
    if (a && a.voice) { S.arg = null; setTimeout(() => M.voice(), 200); }
    const srcB = (k, ill, t) => `<button class="mu-src ${S.ssrc === k ? 'on' : ''}" aria-pressed="${S.ssrc === k}" onclick="MU.sSrc('${k}')">${I(ill, 20)}${t}</button>`;
    const modeB = (k, ill, t) => `<button class="mu-chip img ${S.smode === k ? 'on' : ''}" aria-pressed="${S.smode === k}" onclick="MU.sMode('${k}')">${I(ill, 24)}${t}</button>`;
    return `<div class="mu-pg">
      <div class="mu-top"><button class="mu-back" onclick="MU.back()||MU.home()" aria-label="मागे">${I('b_back', 22)}</button>
        <label class="mu-sfield">${I('b_search', 24)}<span class="sr">गाणं शोधा</span><input id="muQ" class="mu-in0" value="${esc(S.sq)}" placeholder="${S.smode === 'line' ? 'गाण्याची एखादी ओळ लिहा…' : 'गाणं, गायक, अल्बम…'}" oninput="MU.sInput(this.value)" onkeydown="if(event.key==='Enter'){this.blur();MU.sRun()}" autocomplete="off">${S.sq ? `<button class="mu-ib xs" onclick="MU.sClear()" aria-label="शोध पुसा">${I('b_close', 24)}</button>` : ''}</label>
        <button class="mu-wb" onclick="MU.voice()" aria-label="बोलून शोधा">${I('mic', 32)}</button></div>
      <div class="mu-chips">${modeB('name', 'b_note', 'नाव / गायक')}${modeB('line', 'm_lyrics', 'ओळ लिहून')}${modeB('voice', 'mic', 'बोलून')}</div>
      <div class="mu-chips">${srcB('all', 'b_star', 'सर्व')}${srcB('online', 'b_globe', 'ऑनलाइन')}${srcB('phone', 'm_phone', 'फोनमधील')}${srcB('offline', 'b_download', 'ऑफलाइन')}</div>
      <div id="muRes">${resHtml()}</div>
      ${M.miniHtml()}
    </div>`;
  };
  M.after = M.after || {};
  M.after.search = () => { const i = document.getElementById('muQ'); if (i && !S.sq && !document.getElementById('muVoice')) setTimeout(() => i.focus(), 80); };
  // बोलून शोध / आदेश
  M.voice = (onText) => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { toast('या फोनवर बोलून शोध उपलब्ध नाही — लिहून शोधा'); if (S.smode === 'voice') { S.smode = 'name'; render(); } return; }
    const r = new SR(); r.lang = 'mr-IN'; r.interimResults = false; r.maxAlternatives = 1;
    const o = document.createElement('div'); o.id = 'muVoice'; o.className = 'mu-voice'; o.innerHTML = `<div>${I('mic', 90)}<b>ऐकत आहे…</b><small>गाण्याचं नाव किंवा “पुढचं गाणं” सांगा</small><button class="mu-btn" onclick="this.closest('.mu-voice').remove()">${I('b_close', 22)}थांबा</button></div>`;
    document.body.appendChild(o);
    r.onresult = (e) => { const txt = ((e.results[0] || [])[0] || {}).transcript || ''; o.remove(); if (onText) onText(txt); else M.voiceCmd(txt); };
    r.onerror = () => { o.remove(); toast('आवाज ऐकू आला नाही — पुन्हा प्रयत्न करा'); };
    r.onend = () => { setTimeout(() => o.remove(), 300); };
    try { r.start(); } catch (e) { o.remove(); toast('मायक्रोफोन सुरू झाला नाही'); }
  };
  M.voiceCmd = (txt) => {
    const t = (txt || '').trim(); if (!t) return;
    if (/पुढ|next/i.test(t)) { M.next(1); toast('पुढचं गाणं'); return; }
    if (/मागच|previous|back/i.test(t)) { M.next(-1); return; }
    if (/थांब|बंद|pause|stop/i.test(t)) { if (M.playing()) M.toggle(); return; }
    if (/^(वाजव|सुरू|play)$/i.test(t)) { if (!M.playing()) M.toggle(); return; }
    const q = t.replace(/(लाव|वाजव|सुरू कर|play|गाणी|गाणं)/gi, '').trim() || t;
    S.sq = q; S.smode = 'name'; if (S.view !== 'search') M.go('search'); else render();
    M.sRun().then(() => { const r = S.sres; if (r && r.songs.length && /लाव|वाजव|play/i.test(t)) play(r.songs[0], r.songs); });
  };

  // ---------- सुरुवात ----------
  window.renderMusicModule = function () {
    S.view = 'home'; S.arg = null; S.stack = [];
    render(true);
    if (!M.locLoaded) M.loadLocal().then(() => render());
    return true;
  };
  document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('[data-tab]')) { document.body.classList.remove('mu-full'); M.closeSheet(); setTimeout(renderMini, 0); } }, true);
  // जुन्या फंक्शन्सची सुसंगतता
  window.musicToggle = M.toggle; window.musicNext = M.next; window.musicClose = stop;
  window.titviApplyEq = applyAudio;
  M.loadLocal();
})();

;
/* ===== music-views.js ===== */
// टिटवी म्युझिक — प्लेअर व साधनं: प्लेअर, लिरिक्स, रांग, EQ, स्लीप टायमर, क्लिप, आवाज जोडा, एकत्र ऐका
(function () {
  const M = window.MU; if (!M) return;
  const { esc, MR, I, IMG, toast, fmt, cover, jsq, hash, D, S, V } = M;
  M.after = M.after || {};
  const cur = () => M.cur();
  const noSong = () => `<div class="mu-pg">${M.head('आता वाजत आहे', '', 'b_note')}${M.empty('b_note', 'आत्ता काहीही वाजत नाही', 'होममधून एखादं गाणं निवडा', `<button class="mu-btn" onclick="MU.home()">${I('b_note', 22)}गाणी पाहा</button>`)}</div>`;

  // ---------- लिरिक्स ----------
  const LKEY = 'titvi_mu_lyr';
  const lcache = () => { try { return JSON.parse(localStorage.getItem(LKEY) || '{}') || {}; } catch (e) { return {}; } };
  const lsave = (c) => { const k = Object.keys(c); if (k.length > 30) k.sort((a, b) => (c[a].at || 0) - (c[b].at || 0)).slice(0, k.length - 30).forEach((x) => delete c[x]); try { localStorage.setItem(LKEY, JSON.stringify(c)); } catch (e) {} };
  const parseLrc = (s) => (s || '').split('\n').map((l) => { const m = l.match(/^\[(\d+):(\d+(?:\.\d+)?)\](.*)$/); return m ? { t: +m[1] * 60 + +m[2], x: m[3].trim() } : null; }).filter((x) => x && x.x);
  M.getLyr = async (t) => {
    if (!t) return null;
    if (M.lyr && M.lyr.id === t.id && M.lyr.state !== 'loading') return M.lyr;
    const ed = D.lyrEdit[t.id];
    if (ed) { M.lyr = { id: t.id, lines: ed.split('\n').filter((x) => x.trim()).map((x) => ({ t: -1, x: x.trim() })), synced: false, state: 'ok', mine: 1 }; return M.lyr; }
    const c = lcache();
    if (c[t.id]) { const o = c[t.id]; M.lyr = { id: t.id, lines: o.s ? parseLrc(o.s) : (o.p || '').split('\n').filter((x) => x.trim()).map((x) => ({ t: -1, x: x.trim() })), synced: !!o.s, state: o.s || o.p ? 'ok' : 'none' }; return M.lyr; }
    M.lyr = { id: t.id, lines: [], state: 'loading' };
    try {
      const clean = (t.title || '').replace(/\(.*?\)|\[.*?\]|official|video|lyrics?/gi, '').trim();
      const q = new URLSearchParams({ track_name: clean }); if (t.artist) q.set('artist_name', t.artist);
      let hit = null;
      try { const r = await fetch('https://lrclib.net/api/get?' + q + (t.dur ? '&duration=' + Math.round(t.dur) : '')); if (r.ok) hit = await r.json(); } catch (e) {}
      if (!hit || (!hit.syncedLyrics && !hit.plainLyrics)) { const r = await fetch('https://lrclib.net/api/search?' + new URLSearchParams({ q: clean + ' ' + (t.artist || '') })); const j = await r.json(); hit = (j || []).find((x) => x.syncedLyrics) || (j || []).find((x) => x.plainLyrics) || null; }
      const o = { s: (hit && hit.syncedLyrics) || '', p: (hit && hit.plainLyrics) || '', at: Date.now() };
      c[t.id] = o; lsave(c);
      M.lyr = { id: t.id, lines: o.s ? parseLrc(o.s) : o.p.split('\n').filter((x) => x.trim()).map((x) => ({ t: -1, x: x.trim() })), synced: !!o.s, state: o.s || o.p ? 'ok' : 'none' };
    } catch (e) { M.lyr = { id: t.id, lines: [], state: 'err' }; }
    return M.lyr;
  };
  const lyrIdx = (sec) => { const L = M.lyr; if (!L || !L.synced) return -1; let i = -1; for (let k = 0; k < L.lines.length; k++) { if (L.lines[k].t <= sec + 0.3) i = k; else break; } return i; };
  let lastLy = -2;
  M.onTick = (sec) => {
    const L = M.lyr; if (!L || L.state !== 'ok' || !cur() || L.id !== cur().id) return;
    const i = lyrIdx(sec); if (i === lastLy) return; lastLy = i;
    const c = document.getElementById('muLyCard');
    if (c) { const ln = (k) => (L.lines[k] ? esc(L.lines[k].x) : ''); c.querySelector('.p').innerHTML = ln(i - 1) || '&nbsp;'; c.querySelector('.c').innerHTML = ln(Math.max(0, i)) || '&nbsp;'; c.querySelector('.n').innerHTML = ln(Math.max(0, i) + 1) || '&nbsp;'; }
    document.querySelectorAll('[data-ly]').forEach((n) => { const on = +n.dataset.ly === i; n.classList.toggle('on', on); if (on && S.view === 'lyrics' && !M.lyScrollHold) n.scrollIntoView({ block: 'center', behavior: 'smooth' }); });
  };
  M.onTrack = () => { lastLy = -2; M.lyr = null; };
  const lyrThen = () => { const t = cur(); if (!t) return; M.getLyr(t).then(() => { lastLy = -2; if (S.view === 'player' || S.view === 'lyrics') M.render(); }); };

  // ---------- प्लेअर ----------
  const waveBars = (t, n) => { let h = hash(t.id || 'x'); const out = []; for (let i = 0; i < n; i++) { h = (h * 1103515245 + 12345) & 0x7fffffff; const v = 0.25 + ((h % 1000) / 1000) * 0.75; const env = Math.sin((i / n) * Math.PI) * 0.5 + 0.5; out.push(Math.round(10 + v * env * 34)); } return out; };
  const spd = (v) => MR(String(+(+v || 1).toFixed(2)));
  M.spd = spd;
  const repLabel = { off: 'एकदाच', all: 'सगळी पुन्हा', one: 'हेच पुन्हा' };
  M.cycleRepeat = () => { D.set.repeat = { off: 'all', all: 'one', one: 'off' }[D.set.repeat]; M.save(); toast(repLabel[D.set.repeat]); M.render(); };
  M.toggleShuffle = () => { D.set.shuffle = !D.set.shuffle; M.save(); toast(D.set.shuffle ? 'मिसळून वाजवा — चालू' : 'मिसळून वाजवा — बंद'); M.render(); };
  V.player = () => {
    const t = cur(); if (!t) return noSong();
    const el = M.el(); const d = el.duration || t.dur || 0; const k = d ? el.currentTime / d : 0;
    const L = M.lyr && M.lyr.id === t.id ? M.lyr : null;
    const li = L ? Math.max(0, lyrIdx(el.currentTime)) : 0;
    const ln = (i) => (L && L.lines[i] ? esc(L.lines[i].x) : '');
    const lyCard = !L || L.state === 'loading' ? '<span class="n">लिरिक्स शोधत आहे…</span>' : L.state !== 'ok' ? '<span class="n">या गाण्याचे लिरिक्स सापडले नाहीत — जोडा</span>' : `<span class="p">${ln(li - 1) || '&nbsp;'}</span><span class="c">${ln(li) || '&nbsp;'}</span><span class="n">${ln(li + 1) || '&nbsp;'}</span>`;
    const sl = M.sleep ? Math.max(0, Math.round((M.sleep.endAt - Date.now()) / 60000)) : 0;
    const from = M.Q.list.length > 1 ? `रांगेत ${MR(M.Q.idx + 1)} / ${MR(M.Q.list.length)}` : 'टिटवी म्युझिक';
    return `<div class="mu-pg sunset mu-player">
      <div class="mu-top"><button class="mu-back" onclick="MU.back()||MU.home()" aria-label="मागे">${I('b_back', 22)}</button><div class="mu-ptitle"><small>${from}</small><b>आता वाजत आहे</b></div><span class="mu-pillbtns"><button class="mu-ib" onclick="MU.like(MU.cur())" aria-label="आवडलं">${I(M.isLiked(t) ? 'b_heart' : 'b_heartoff', 26)}</button><button class="mu-ib" onclick="MU.menu('${jsq(t.id)}')" aria-label="पर्याय">${I('b_more', 26)}</button></span></div>
      <div class="mu-art"><span class="mu-artglow"></span><img src="${esc(cover(t))}" alt="">${M.isOff(t) || t.kind === 'loc' ? `<span class="mu-artbadge">${I('b_check', 18)}${t.kind === 'loc' ? 'फोनमधील' : 'ऑफलाइन'}</span>` : ''}</div>
      <div class="mu-ptrow"><div><h1>${esc(t.title)}</h1><small>${esc(t.artist || 'टिटवी म्युझिक')}</small></div><button class="mu-round" onclick="MU.plPick('${jsq(t.id)}')" aria-label="प्लेलिस्टमध्ये जोडा">${I('bmk', 32)}</button></div>
      <div class="mu-prog" onclick="MU.seekPct(event,this)"><i class="fill" data-mu-prog style="width:${(k * 100).toFixed(1)}%"></i><i class="knob" data-mu-knob style="left:${(k * 100).toFixed(1)}%"></i></div>
      <div class="mu-times2"><span data-mu-t>${fmt(el.currentTime)}</span><span data-mu-rem>-${fmt(Math.max(0, d - el.currentTime))}</span></div>
      <div class="mu-wave" data-mu-wave onclick="MU.seekPct(event,this)" aria-hidden="true">${waveBars(t, 44).map((h, i) => `<i class="${i / 44 <= k ? 'on' : ''}" style="height:${h}px"></i>`).join('')}</div>
      <div class="mu-ctl"><button class="mu-ib ${D.set.shuffle ? 'act' : ''}" onclick="MU.toggleShuffle()" aria-label="मिसळून वाजवा">${I('b_shuffle', 34)}</button><button class="mu-ib" onclick="MU.next(-1)" aria-label="मागचं गाणं">${I('b_prev', 32)}</button><button class="mu-ib big" data-mu-pp="c" data-s="88" onclick="MU.toggle()" aria-label="${el.paused ? 'वाजवा' : 'थांबवा'}">${I(el.paused ? 'b_play' : 'b_pause', 88)}</button><button class="mu-ib" onclick="MU.next(1)" aria-label="पुढचं गाणं">${I('b_next', 32)}</button><button class="mu-ib ${D.set.repeat !== 'off' ? 'act' : ''}" onclick="MU.cycleRepeat()" aria-label="पुन्हा वाजवा: ${repLabel[D.set.repeat]}">${I('b_repeat', 34)}${D.set.repeat === 'one' ? '<em>१</em>' : ''}</button></div>
      <div class="mu-pills"><button onclick="MU.go('lyrics')">${I('m_lyrics', 28)}लिरिक्स</button><button onclick="MU.go('eq')">${I('m_eq', 28)}EQ</button><button onclick="MU.go('eq')">${I('b_clock', 28)}वेग ${spd(D.set.speed)}x</button><button class="${M.sleep ? 'act' : ''}" onclick="MU.go('sleep')">${I('m_sleep', 28)}${M.sleep ? MR(sl) + ' मि.' : 'टायमर'}</button></div>
      <button class="mu-lycard" id="muLyCard" onclick="MU.go('lyrics')"><span class="h"><em>${I('b_wave', 16)}लिरिक्स</em>${L && L.synced ? '<em class="live"><i></i>लाईव्ह</em>' : ''}</span>${lyCard}</button>
      <div class="mu-pbar"><button onclick="MU.go('queue')">${I('m_queue', 30)}रांग</button><button onclick="MU.openTrim()">${I('m_trim', 30)}क्लिप</button><button onclick="MU.go('together')">${I('m_groupl', 30)}एकत्र</button><button onclick="MU.shareTo(MU.cur().id, Math.floor(MU.el().currentTime))">${I('b_share', 30)}शेअर</button><button onclick="MU.go('quality')">${I('m_gauge', 30)}गुणवत्ता</button></div>
    </div>`;
  };
  M.after.player = () => { const t = cur(); if (t && (!M.lyr || M.lyr.id !== t.id)) lyrThen(); };

  // ---------- लिरिक्स व अर्थ ----------
  S.lytab = 'lyr';
  const MEAN = {};
  const DV = { 'क': 'k', 'ख': 'kh', 'ग': 'g', 'घ': 'gh', 'ङ': 'n', 'च': 'ch', 'छ': 'chh', 'ज': 'j', 'झ': 'jh', 'ञ': 'n', 'ट': 't', 'ठ': 'th', 'ड': 'd', 'ढ': 'dh', 'ण': 'n', 'त': 't', 'थ': 'th', 'द': 'd', 'ध': 'dh', 'न': 'n', 'प': 'p', 'फ': 'ph', 'ब': 'b', 'भ': 'bh', 'म': 'm', 'य': 'y', 'र': 'r', 'ल': 'l', 'व': 'v', 'श': 'sh', 'ष': 'sh', 'स': 's', 'ह': 'h', 'ळ': 'l' };
  const VW = { 'अ': 'a', 'आ': 'ā', 'इ': 'i', 'ई': 'ī', 'उ': 'u', 'ऊ': 'ū', 'ए': 'e', 'ऐ': 'ai', 'ओ': 'o', 'औ': 'au', 'ऋ': 'ru', 'ॲ': 'a', 'ऑ': 'o' };
  const MT = { 'ा': 'ā', 'ि': 'i', 'ी': 'ī', 'ु': 'u', 'ू': 'ū', 'े': 'e', 'ै': 'ai', 'ो': 'o', 'ौ': 'au', 'ृ': 'ru', 'ॅ': 'e', 'ॉ': 'o' };
  M.roman = (s) => {
    let o = ''; const ch = Array.from(s || '');
    for (let i = 0; i < ch.length; i++) {
      const c = ch[i], n = ch[i + 1];
      if (DV[c]) { o += DV[c]; if (n && MT[n]) { o += MT[n]; i++; } else if (n === '्') { i++; } else if (n && (DV[n] || n === 'ं' || n === 'ँ' || n === 'ः')) { o += 'a'; } else if (n && /[\u0900-\u097F]/.test(n) && !/[।॥]/.test(n)) { o += 'a'; } }
      else if (VW[c]) o += VW[c];
      else if (c === 'ं' || c === 'ँ') o += 'n'; else if (c === 'ः') o += 'h';
      else if (/[०-९]/.test(c)) o += '०१२३४५६७८९'.indexOf(c); else if (c === '।' || c === '॥') o += c === '।' ? '|' : '||';
      else if (c !== '़') o += c;
    }
    return o;
  };
  const aiEndpoint = () => { try { return localStorage.getItem('titvi_ai_endpoint_key_v1') || ''; } catch (e) { return ''; } };
  M.loadMeaning = async () => {
    const t = cur(); const L = M.lyr; if (!t || !L || L.state !== 'ok') return;
    if (MEAN[t.id]) return;
    const ep = aiEndpoint();
    if (!ep) { MEAN[t.id] = { none: 1 }; M.render(); return; }
    MEAN[t.id] = { busy: 1 }; M.render();
    try {
      const text = L.lines.slice(0, 24).map((x) => x.x).join('\n');
      const r = await fetch(ep, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt: `खालील गाण्याच्या ओळींचा सोपा अर्थ ४-५ वाक्यांत, साध्या मराठीत सांगा. शेवटी कठीण शब्दांचे अर्थ "शब्द — अर्थ" असे ३ ओळींत द्या.\nगाणं: ${t.title}\n${text}` }) });
      const j = await r.json(); const out = (j.reply || j.text || j.output || '').trim();
      MEAN[t.id] = out ? { text: out } : { err: 1 };
    } catch (e) { MEAN[t.id] = { err: 1 }; }
    M.render();
  };
  M.lyTab = (k) => { S.lytab = k; M.render(); if (k === 'mean') M.loadMeaning(); };
  M.lyFontSheet = () => M.sheet('अक्षरांचा आकार', `<div class="mu-row2"><button class="mu-btn ghost" onclick="MU.lyFont(-2)">अ− लहान</button><button class="mu-btn" onclick="MU.lyFont(2)">अ+ मोठी</button></div>`);
  M.lyFont = (d) => { D.set.fontPx = Math.max(13, Math.min(26, (D.set.fontPx || 16) + d)); M.save(); M.render(); };
  M.lyEdit = () => {
    const t = cur(); if (!t) return;
    const curText = D.lyrEdit[t.id] || (M.lyr && M.lyr.lines ? M.lyr.lines.map((x) => x.x).join('\n') : '');
    M.sheet('लिरिक्स दुरुस्त करा', `<textarea id="muLyEd" class="mu-in" rows="10" placeholder="प्रत्येक ओळ नवीन ओळीवर लिहा">${esc(curText)}</textarea>
      <div class="mu-row2"><button class="mu-btn ghost" onclick="MU.lyEditSave(true)">${I('b_trash', 22)}मूळ लिरिक्स</button><button class="mu-btn" onclick="MU.lyEditSave()">${I('b_check', 22)}जतन करा</button></div>`, 'तुमची दुरुस्ती या फोनवर जतन होते');
  };
  M.lyEditSave = (reset) => {
    const t = cur(); if (!t) return;
    if (reset) delete D.lyrEdit[t.id]; else { const v = (document.getElementById('muLyEd') || {}).value || ''; if (v.trim()) D.lyrEdit[t.id] = v.slice(0, 8000); }
    M.save(); M.closeSheet(); M.lyr = null; delete MEAN[t.id]; lyrThen(); toast('जतन केलं ✓');
  };
  M.lyShareLine = () => {
    const t = cur(); if (!t) return;
    const L = M.lyr; const i = lyrIdx(M.el().currentTime);
    const at = L && L.synced && i >= 0 ? Math.floor(L.lines[i].t) : Math.floor(M.el().currentTime);
    M.shareTo(t.id, at, L && i >= 0 ? '“' + L.lines[i].x + '”' : '');
  };
  M.toggleKaraoke = () => { if (!M.canEq()) { toast('कराओके फोनमधील व ऑफलाइन गाण्यांवर चालतं'); return; } D.set.karaoke = !D.set.karaoke; M.save(); M.applyAudio(); M.render(); };
  V.lyrics = () => {
    const t = cur(); if (!t) return noSong();
    const L = M.lyr && M.lyr.id === t.id ? M.lyr : null;
    const i = L ? lyrIdx(M.el().currentTime) : -1;
    const fp = D.set.fontPx || 16;
    let body;
    if (!L || L.state === 'loading') body = M.loading().replace('गाणी आणत आहे…', 'लिरिक्स शोधत आहे…');
    else if (L.state !== 'ok') body = M.empty('m_lyrics', L.state === 'err' ? 'लिरिक्स आणता आले नाहीत' : 'या गाण्याचे लिरिक्स सापडले नाहीत', L.state === 'err' ? 'इंटरनेट चालू आहे का ते पाहा' : 'तुम्हाला माहीत असतील तर स्वतः जोडा', `<button class="mu-btn" onclick="MU.lyEdit()">${I('b_edit', 22)}लिरिक्स जोडा</button>`);
    else if (S.lytab === 'mean') {
      const m = MEAN[t.id];
      body = `<div class="mu-mean">${I('m_diya', 34)}<b>सोपा अर्थ</b><span class="mu-aib">${I('ai', 16)}टिटवी AI</span>
        <p>${!m || m.busy ? 'अर्थ तयार करत आहे…' : m.none ? 'सोपा अर्थ पाहण्यासाठी टिटवी AI सर्व्हर जोडा (सेटिंग्ज → टिटवी AI). लिरिक्स व Roman उच्चार इंटरनेटशिवायही दिसतात.' : m.err ? 'अर्थ आणता आला नाही. नंतर पुन्हा प्रयत्न करा.' : esc(m.text).replace(/\n/g, '<br>')}</p>${m && m.err ? `<button class="mu-btn ghost" onclick="MU.lyMeanRetry()">${I('b_repeat', 20)}पुन्हा</button>` : ''}</div>`;
    } else {
      const lines = L.lines.slice(0, 200);
      body = `<div class="mu-lyr" style="font-size:${fp}px">${L.synced ? '' : '<small class="mu-lynote">वेळेनुसार नसलेले लिरिक्स</small>'}<span class="mu-lyart" style="background-image:url('${esc(cover(t))}')"></span>${lines.map((x, k) => `<button class="mu-ly ${k === i ? 'on' : ''}" data-ly="${k}" onclick="${x.t >= 0 ? `MU.seekTo(${x.t})` : ''}">${x.t >= 0 ? `<em>${fmt(x.t)}</em>` : ''}<span>${esc(S.lytab === 'rom' ? M.roman(x.x) : x.x)}</span></button>`).join('')}</div>`;
    }
    return `<div class="mu-pg">
      ${M.head('लिरिक्स व अर्थ', esc(t.title) + (t.artist ? ' • ' + esc(t.artist) : ''), 'm_lyrics', `<button class="mu-gb" onclick="MU.lyFontSheet()" aria-label="अक्षरांचा आकार">${I('b_gear', 26)}</button>`)}
      <div class="mu-seg"><button class="${S.lytab === 'lyr' ? 'on' : ''}" onclick="MU.lyTab('lyr')">${I('m_lyrics', 24)}लिरिक्स</button><button class="${S.lytab === 'mean' ? 'on' : ''}" onclick="MU.lyTab('mean')">${I('m_lotus', 24)}सोपा अर्थ</button><button class="${S.lytab === 'rom' ? 'on' : ''}" onclick="MU.lyTab('rom')">${I('lang_en', 22)}Roman</button></div>
      ${body}
      <div class="mu-acts3"><button class="hl" onclick="MU.toggle()">${I(M.el().paused ? 'b_playw' : 'b_pausew', 34)}${M.el().paused ? 'ऐका' : 'थांबवा'}</button><button onclick="MU.lyShareLine()">${I('b_share', 34)}ओळ शेअर</button><button onclick="MU.openTrim()">${I('m_trim', 34)}स्टेटसवर</button></div>
      <div class="mu-card row">${I('m_duet', 46)}<span class="t"><b>कराओके मोड <span class="mu-new">नवीन</span></b><small>${M.canEq() ? 'गायकाचा आवाज कमी करा आणि स्वतः गा' : 'फोनमधील व ऑफलाइन गाण्यांवर चालतं'}</small></span>${M.sw(D.set.karaoke && M.canEq(), 'MU.toggleKaraoke()', 'कराओके मोड')}</div>
      <button class="mu-card row" onclick="MU.lyEdit()">${I('b_edit', 42)}<span class="t"><b>लिरिक्स चुकलं? दुरुस्त करा</b><small>तुमची दुरुस्ती या फोनवर जतन होते</small></span>${I('b_chev', 18)}</button>
      <div class="mu-src2">लिरिक्स: LRCLIB (मोफत) • अर्थ: टिटवी AI</div>
    </div>`;
  };
  M.lyMeanRetry = () => { const t = cur(); if (t) delete MEAN[t.id]; M.loadMeaning(); };
  M.after.lyrics = () => { const t = cur(); if (!t) return; if (!M.lyr || M.lyr.id !== t.id) lyrThen(); else if (S.lytab === 'mean') M.loadMeaning(); const on = document.querySelector('.mu-ly.on'); if (on) on.scrollIntoView({ block: 'center' }); };

  // ---------- रांग ----------
  M.qMove = (i) => { if (D.set.qlock) { toast('रांग लॉक आहे'); return; } const Q = M.Q; if (i <= Q.idx + 1) return; const [x] = Q.list.splice(i, 1); Q.list.splice(i - 1, 0, x); M.render(); };
  M.qDel = (i) => { if (D.set.qlock) { toast('रांग लॉक आहे'); return; } const Q = M.Q; Q.list.splice(i, 1); if (i < Q.idx) Q.idx--; M.render(); };
  M.qClear = () => { if (D.set.qlock) { toast('रांग लॉक आहे'); return; } const Q = M.Q; if (!cur()) return; Q.list = [Q.list[Q.idx]]; Q.idx = 0; toast('रांग साफ केली'); M.render(); };
  M.qShuffle = () => { if (D.set.qlock) { toast('रांग लॉक आहे'); return; } const Q = M.Q; const rest = Q.list.slice(Q.idx + 1); for (let i = rest.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [rest[i], rest[j]] = [rest[j], rest[i]]; } Q.list = Q.list.slice(0, Q.idx + 1).concat(rest); M.render(); };
  M.qSave = () => { const Q = M.Q; if (!Q.list.length) return; const name = (prompt('प्लेलिस्टचं नाव', 'माझी रांग') || '').trim(); if (!name) return; D.playlists.push({ id: 'p_' + Date.now(), name: name.slice(0, 40), ill: 'm_queue', col: 'sky', note: 'रांगेतून', tracks: Q.list.map(M.slim) }); M.save(); toast('प्लेलिस्ट बनवली ✓'); };
  M.qPlayAt = (i) => { const t = M.Q.list[i]; if (t) M.play(t); };
  V.queue = () => {
    const t = cur(); const Q = M.Q;
    if (!t) return noSong();
    const up = Q.list.map((x, i) => [x, i]).filter(([, i]) => i > Q.idx);
    const total = up.reduce((s, [x]) => s + (x.dur || 0), 0);
    const sugg = (D.room && D.room.sugg) || [];
    return `<div class="mu-pg">
      ${M.head('पुढील रांग', MR(up.length + 1) + ' गाणी • ' + MR(Math.round(total / 60)) + ' मि.', 'm_queue', `<button class="mu-gb" onclick="MU.qClear()" aria-label="रांग साफ करा">${I('b_trash', 26)}</button>`)}
      <div class="mu-nowcard"><img src="${esc(cover(t))}" alt=""><span><em>आता वाजत आहे</em><b>${esc(t.title)}</b><small>${esc(t.artist || '')}</small></span>${I('b_wave', 26)}<button class="mu-ib" data-mu-pp="w" data-s="46" onclick="MU.toggle()" aria-label="थांबवा/वाजवा">${I(M.el().paused ? 'b_playw' : 'b_pausew', 46)}</button></div>
      <div class="mu-card row lock">${I('lock', 44)}<span class="t"><b>रांग लॉक</b><small>चुकून कोणी रांग बदलू नये म्हणून</small></span>${M.sw(D.set.qlock, "MU.toggleSet('qlock')", 'रांग लॉक')}</div>
      <div class="mu-lab row">${I('b_next', 22)}<b>पुढे वाजणार</b><small>${D.set.qlock ? 'लॉक आहे' : 'हात दाबा = वर हलवा'}</small></div>
      ${up.length ? `<div class="mu-cards">${up.slice(0, 60).map(([x, i]) => `<div class="mu-row card"><button class="mu-ib xs rot" onclick="MU.qMove(${i})" aria-label="वर हलवा">${I('b_more', 22)}</button><img class="mu-cv sm" src="${esc(cover(x))}" alt="" onclick="MU.qPlayAt(${i})"><div class="mu-rt" onclick="MU.qPlayAt(${i})"><b>${esc(x.title)}</b><small>${esc(x.artist || '')}${x.dur ? ' • ' + fmt(x.dur) : ''}</small></div><button class="mu-ib" onclick="MU.qDel(${i})" aria-label="रांगेतून काढा">${I('b_close', 24)}</button></div>`).join('')}</div>` : M.empty('m_queue', 'पुढे काहीच नाही', 'गाण्याच्या ⋯ मेनूतून “पुढे वाजवा” निवडा')}
      ${sugg.length ? M.sec('group', 'मित्रांनी सुचवलेलं') + `<div class="mu-cards">${sugg.slice(0, 4).map((s, k) => `<div class="mu-row card green"><img class="mu-cv sm" src="${esc(cover(s.t))}" alt=""><div class="mu-rt"><b>${esc(s.t.title)}</b><small>${esc(s.by)} • ${MR(s.votes)} मतं</small></div><button class="mu-ib" onclick="MU.addQueue(MU.reg(MU.D.room.sugg[${k}].t) && MU.D.room.sugg[${k}].t)" aria-label="रांगेत जोडा">${I('b_plus', 32)}</button></div>`).join('')}</div>` : ''}
      <div class="mu-fixbot three"><button class="hl" onclick="MU.go('search')">${I('b_plus', 30)}गाणं जोडा</button><button onclick="MU.qShuffle()">${I('b_shuffle', 30)}मिसळा</button><button onclick="MU.qSave()">${I('m_playlist', 30)}प्लेलिस्ट बनवा</button></div>
    </div>`;
  };

  // ---------- EQ व वेग ----------
  const PRESETS = [['vocal', 'व्होकल', 'm_duet', 'pk'], ['bass', 'बास बूस्ट', 'm_speaker', 'cy'], ['lofi', 'लो-फाय', 'x_phones', 'in'], ['bhajan', 'भजन / कीर्तन', 'm_tabla', 'or'], ['car', 'गाडीत', 'm_wheel', 'sl'], ['night', 'रात्री हळू', 'm_night', 'vi']];
  M.setSpeed = (v) => { D.set.speed = Math.max(0.5, Math.min(2, +v || 1)); M.save(); M.applyAudio(); const b = document.getElementById('muSpd'); if (b) b.textContent = spd(D.set.speed) + 'x'; };
  M.setSpeedR = (v) => { M.setSpeed(v); M.render(); };
  M.eqCustom = (i, v) => { D.set.custom[i] = +v; M.setEq('custom'); M.save(); };
  M.eqReset = () => { D.set.custom = [0, 0, 0, 0, 0]; M.setEq('flat'); M.render(); };
  M.eqPick = (k) => { M.setEq(M.eqName() === k ? 'flat' : k); M.render(); };
  V.eq = () => {
    const e = M.eqName(); const sp = D.set.speed || 1;
    const name = (PRESETS.find((p) => p[0] === e) || [0, e === 'custom' ? 'कस्टम' : 'साधा'])[1];
    return `<div class="mu-pg">
      ${M.head('EQ व वेग', 'आवाज तुमच्या आवडीनुसार', 'm_eq', `<button class="mu-gb" onclick="MU.back()||MU.home()" aria-label="जतन करा">${I('b_check', 28)}</button>`)}
      <div class="mu-card"><div class="mu-ch">${I('b_clock', 28)}<b>वेग</b><b class="v" id="muSpd">${spd(sp)}x</b></div>
        <input class="mu-range" type="range" min="0.5" max="2" step="0.05" value="${sp}" oninput="MU.setSpeed(this.value)" aria-label="वेग">
        <div class="mu-segs">${[0.75, 1, 1.25, 1.5, 2].map((v) => `<button class="${Math.abs(sp - v) < 0.01 ? 'on' : ''}" onclick="MU.setSpeedR(${v})">${MR(String(v))}x</button>`).join('')}</div></div>
      ${M.canEq() || !cur() ? '' : `<div class="mu-note">${I('m_offline', 30)}<span>EQ व कराओके फोनमधील आणि ऑफलाइन गाण्यांवर लागतात. हे गाणं ⋯ मेनूतून “ऑफलाइन ठेवा”.</span></div>`}
      <div class="mu-lab">EQ प्रीसेट</div>
      <div class="mu-presets">${PRESETS.map(([k, t, ill, c]) => `<button class="pr-${c} ${e === k ? 'on' : ''}" aria-pressed="${e === k}" onclick="MU.eqPick('${k}')">${I(ill, 42)}<span>${t}</span>${e === k ? `<i>${I('b_check', 20)}</i>` : ''}</button>`).join('')}</div>
      <div class="mu-card"><div class="mu-ch">${I('b_edit', 26)}<b>कस्टम EQ</b><button class="mu-pillb" onclick="MU.eqReset()">${I('b_repeat', 18)}रीसेट</button></div>
        <div class="mu-bands">${['बास', 'खाली', 'आवाज', 'वर', 'चमक'].map((n, i) => `<label><span class="mu-vr"><input type="range" min="-12" max="12" step="1" value="${e === 'custom' ? D.set.custom[i] : (M.EQP[e] || M.EQP.flat)[i]}" oninput="MU.eqCustom(${i},this.value)" aria-label="${n}"></span><small>${n}</small></label>`).join('')}</div></div>
      <div class="mu-list">
        <div class="mu-srow2">${I('b_wave', 34)}<span class="t"><b>क्रॉस-फेड</b><small>गाणी हळूच एकमेकांत मिसळतात • ${MR(D.set.xfSec)} सेकंद</small></span>${M.sw(D.set.xf, "MU.toggleSet('xf')", 'क्रॉस-फेड')}</div>
        <div class="mu-srow2">${I('m_gauge', 34)}<span class="t"><b>आवाज सारखा ठेवा</b><small>प्रत्येक गाण्याचा आवाज एकसारखा</small></span>${M.sw(D.set.norm, "MU.toggleSet('norm')", 'आवाज सारखा')}</div>
      </div>
      <div class="mu-fixbot"><button class="mu-cta" onclick="${cur() ? "if(MU.el().paused)MU.toggle();MU.go('player')" : "MU.home()"}">${I('b_playw', 38)}${esc(name)} लावून ऐका</button></div>
    </div>`;
  };

  // ---------- स्लीप टायमर ----------
  S.slSel = 30;
  let slT = null;
  M.sleepStart = () => {
    const sel = S.slSel;
    if (sel === 'song' || sel === 'list') { M.sleep = { mode: sel, endAt: Date.now() + 3600000 * 6, total: 0 }; toast(sel === 'song' ? 'हे गाणं संपल्यावर थांबेल' : 'प्लेलिस्ट संपल्यावर थांबेल'); }
    else { M.sleep = { mode: 'min', endAt: Date.now() + sel * 60000, total: sel * 60 }; toast(MR(sel) + ' मिनिटांनी थांबेल'); }
    clearInterval(slT); slT = setInterval(sleepTick, 1000); M.render();
  };
  M.sleepEnd = () => { clearInterval(slT); slT = null; const was = M.sleep; M.sleep = null; M.sleepVol = null; if (M.playing()) M.toggle(); M.applyVol && M.applyVol(); if (was) toast('शुभ रात्री — गाणं थांबवलं'); M.render(); };
  M.sleepCancel = () => { clearInterval(slT); slT = null; M.sleep = null; M.sleepVol = null; M.applyVol && M.applyVol(); toast('टायमर बंद'); M.render(); };
  function sleepTick() {
    const s = M.sleep; if (!s) { clearInterval(slT); return; }
    if (s.mode !== 'min') return;
    const rem = (s.endAt - Date.now()) / 1000;
    if (rem <= 0) { M.sleepEnd(); return; }
    if (D.set.sleepFade && rem < 30) { M.sleepVol = Math.max(0.05, rem / 30); M.applyVol && M.applyVol(); }
    const r = document.getElementById('muRing'); if (r) { r.style.setProperty('--k', (rem / s.total * 360).toFixed(1) + 'deg'); const b = document.getElementById('muRingT'); if (b) b.textContent = fmt(rem); }
  }
  V.sleep = () => {
    const s = M.sleep; const rem = s && s.mode === 'min' ? Math.max(0, (s.endAt - Date.now()) / 1000) : 0;
    const opts = [[15, '१५ मिनिटं', 'b_clock'], [30, '३० मिनिटं', 'b_clock'], [60, '१ तास', 'b_clock'], ['song', 'हे गाणं संपल्यावर', 'b_note'], ['list', 'प्लेलिस्ट संपल्यावर', 'm_playlist']];
    const songs = M.need('q:sleep music', () => M.fetchQ('sleep music calm', ''));
    return `<div class="mu-pg">
      ${M.head('स्लीप टायमर', 'झोप लागली तरी गाणं हळूच थांबेल', 'm_sleep')}
      <div class="mu-ring" id="muRing" style="--k:${s && s.mode === 'min' ? (rem / s.total * 360).toFixed(1) : 200}deg"><span class="in">${I('m_night', 64)}<b id="muRingT">${s ? s.mode === 'min' ? fmt(rem) : s.mode === 'song' ? 'गाणं संपल्यावर' : 'यादी संपल्यावर' : typeof S.slSel === 'number' ? MR(S.slSel) + ':००' : '—'}</b><small>${s ? 'बाकी' : 'टायमर बंद आहे'}</small></span></div>
      <div class="mu-opts">${opts.map(([v, t, ill]) => { const on = S.slSel === v; return `<button class="${on ? 'on' : ''}" aria-pressed="${on}" onclick="MU.S.slSel=${typeof v === 'number' ? v : `'${v}'`};MU.render()">${I(ill, 32)}<span>${t}</span>${on ? I('b_check', 26) : '<i></i>'}</button>`; }).join('')}</div>
      <div class="mu-card row">${I('m_rain', 42)}<span class="t"><b>हळूहळू आवाज कमी</b><small>शेवटच्या ३० सेकंदांत आवाज हलका होतो</small></span>${M.sw(D.set.sleepFade, "MU.toggleSet('sleepFade')", 'फेड-आउट')}</div>
      ${M.sec('m_lotus', 'झोपेसाठी शांत गाणी')}
      ${songs == null ? M.loading() : songs.length ? `<div class="mu-mini3">${M.regList('sleepS', songs) && songs.slice(0, 3).map((t) => `<button onclick="MU.playFrom('sleepS','${jsq(t.id)}')"><img src="${esc(cover(t))}" alt=""><span>${esc(t.title)}</span></button>`).join('')}</div>` : '<div class="mu-hint">इंटरनेट असताना इथे शांत गाणी दिसतील</div>'}
      <div class="mu-fixbot two"><button onclick="MU.sleepCancel()">${I('b_close', 26)}बंद करा</button><button class="hl" onclick="MU.sleepStart()">${I('m_sleep', 34)}टायमर सुरू</button></div>
    </div>`;
  };

  // ---------- क्लिप (स्टेटस / रिंगटोन) ----------
  S.trim = null;
  M.openTrim = (id) => {
    const t = (id && M.t(id)) || cur(); if (!t) { toast('आधी गाणं निवडा'); return; }
    const d = t.dur || (cur() && cur().id === t.id ? M.el().duration : 0) || 180;
    S.trim = { id: t.id, t, start: Math.min(15, Math.max(0, d - 30)), len: 30, dur: d, peaks: null };
    M.go('trim');
    M.blobFor(t).then(async (b) => { if (!b || !S.trim || S.trim.id !== t.id) return; try { const buf = await decode(b); S.trim.buf = buf; S.trim.dur = buf.duration; S.trim.peaks = peaks(buf, 46); if (S.view === 'trim') M.render(); } catch (e) {} });
  };
  const decode = async (blob) => { const ab = await blob.arrayBuffer(); const C = window.OfflineAudioContext || window.webkitOfflineAudioContext; const ctx = new C(2, 44100, 44100); return await new Promise((res, rej) => { const p = ctx.decodeAudioData(ab, res, rej); if (p && p.then) p.then(res, rej); }); };
  const peaks = (buf, n) => { const d = buf.getChannelData(0); const step = Math.floor(d.length / n); const out = []; for (let i = 0; i < n; i++) { let m = 0; for (let j = i * step; j < (i + 1) * step; j += 64) m = Math.max(m, Math.abs(d[j] || 0)); out.push(m); } const mx = Math.max(0.01, ...out); return out.map((v) => v / mx); };
  M.trimLen = (n) => { const T = S.trim; T.len = n; T.start = Math.min(T.start, Math.max(0, T.dur - n)); M.render(); };
  M.trimStart = (v) => { const T = S.trim; T.start = Math.max(0, Math.min(+v, T.dur - T.len)); const box = document.getElementById('muTrimSel'); if (box) { box.style.left = (T.start / T.dur * 100) + '%'; } const a = document.getElementById('muTs'); if (a) a.textContent = fmt(T.start); const b = document.getElementById('muTe'); if (b) b.textContent = fmt(T.start + T.len); };
  let prevT = null;
  M.trimPreview = () => {
    const T = S.trim; if (!T) return; clearTimeout(prevT);
    const c = cur();
    if (c && c.id === T.id) { M.seekTo(T.start); if (M.el().paused) M.toggle(); } else M.play(T.t, null, T.start);
    prevT = setTimeout(() => { if (M.playing() && cur() && cur().id === T.id) M.toggle(); }, T.len * 1000 + 600);
  };
  M.trimNudge = (d) => { const T = S.trim; M.trimStart(T.start + d); const r = document.getElementById('muTrimR'); if (r) r.value = T.start; };
  const wavOf = (buf, start, len, fade) => {
    const sr = buf.sampleRate; const ch = Math.min(2, buf.numberOfChannels); const s0 = Math.floor(start * sr); const n = Math.min(Math.floor(len * sr), buf.length - s0);
    const out = new DataView(new ArrayBuffer(44 + n * ch * 2));
    const W = (o, s) => { for (let i = 0; i < s.length; i++) out.setUint8(o + i, s.charCodeAt(i)); };
    W(0, 'RIFF'); out.setUint32(4, 36 + n * ch * 2, true); W(8, 'WAVE'); W(12, 'fmt '); out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, ch, true); out.setUint32(24, sr, true); out.setUint32(28, sr * ch * 2, true); out.setUint16(32, ch * 2, true); out.setUint16(34, 16, true); W(36, 'data'); out.setUint32(40, n * ch * 2, true);
    const data = []; for (let c = 0; c < ch; c++) data.push(buf.getChannelData(c));
    const fl = Math.floor(sr * 0.6);
    for (let i = 0; i < n; i++) { const g = fade ? Math.min(1, i / fl, (n - i) / fl) : 1; for (let c = 0; c < ch; c++) { const v = Math.max(-1, Math.min(1, data[c][s0 + i] * g)); out.setInt16(44 + (i * ch + c) * 2, v < 0 ? v * 0x8000 : v * 0x7fff, true); } }
    return new Blob([out], { type: 'audio/wav' });
  };
  const needBuf = async () => {
    const T = S.trim; if (T.buf) return T.buf;
    toast('गाणं तयार करत आहे…');
    const b = await M.blobOrFetch(T.t); if (!b) throw new Error('nb');
    T.blob = b; T.buf = await decode(b); return T.buf;
  };
  const fileName = (t, ext) => ((t.title || 'clip').replace(/[^\w\u0900-\u097F -]/g, '').trim() || 'clip') + ' क्लिप.' + ext;
  M.trimOut = async (what) => {
    const T = S.trim; if (!T) return;
    if (what === 'chat') { M.shareTo(T.id, Math.floor(T.start)); return; }
    try {
      if (what === 'status') {
        const b = T.blob || (await M.blobOrFetch(T.t)); if (!b) throw new Error('nb');
        const mid = await window.TitviMedia.put(new File([b], fileName(T.t, 'mp3'), { type: b.type || 'audio/mpeg' }));
        const m = { name: (T.t.title || 'गाणं').slice(0, 40), id: mid, start: Math.floor(T.start), len: T.len > 30 ? 30 : T.len, vol: 0.8, dur: T.dur };
        if (window.openTab) window.openTab('status');
        setTimeout(() => { if (window.stNewWithSong) window.stNewWithSong(m, T.t.title, cover(T.t)); else toast('स्टेटस उघडता आला नाही'); }, 120);
        return;
      }
      const buf = await needBuf(); const wav = wavOf(buf, T.start, T.len, D.set.clipFade);
      if (what === 'ring') {
        const f = new File([wav], fileName(T.t, 'wav'), { type: 'audio/wav' });
        if (navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f], title: 'रिंगटोन' }); return; } catch (e) {} }
        const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
        toast('रिंगटोन फाइल तयार ✓ — सेटिंग्जमध्ये रिंगटोन म्हणून निवडा');
      }
      if (what === 'save') { await M.addFiles({ files: [new File([wav], fileName(T.t, 'wav'), { type: 'audio/wav' })], set value(v) {} }); toast('क्लिप “फोनमधील गाणी” मध्ये जतन ✓'); }
    } catch (e) { toast(e.message === 'nb' ? 'या गाण्याची क्लिप बनवायला आधी ते ऑफलाइन ठेवा' : 'क्लिप बनवता आली नाही'); }
  };
  V.trim = () => {
    const T = S.trim; if (!T) return noSong();
    const n = 46; const pk = T.peaks || waveBars(T.t, n).map((h) => (h - 10) / 34);
    const sel0 = T.start / T.dur, sel1 = (T.start + T.len) / T.dur;
    return `<div class="mu-pg">
      ${M.head('क्लिप बनवा', 'आवडता भाग स्टेटस किंवा रिंगटोनसाठी', 'm_trim')}
      <div class="mu-nowcard flat"><img src="${esc(cover(T.t))}" alt=""><span><b>${esc(T.t.title)}</b><small>${esc(T.t.artist || '')} • ${fmt(T.dur)}</small></span><em class="mu-selb">${MR(T.len)} से. निवडले</em></div>
      <div class="mu-tw" id="muTw"><span class="mu-tsel" id="muTrimSel" style="left:${(sel0 * 100).toFixed(2)}%;width:${((sel1 - sel0) * 100).toFixed(2)}%"><em class="a" id="muTs">${fmt(T.start)}</em><em class="b" id="muTe">${fmt(T.start + T.len)}</em><i class="h1"></i><i class="h2"></i></span>
        <span class="bars">${pk.map((v, i) => { const x = i / n; const inn = x >= sel0 - 0.01 && x <= sel1; return `<i class="${inn ? 'in' : ''}" style="height:${Math.round(12 + v * 60)}px"></i>`; }).join('')}</span></div>
      <input id="muTrimR" class="mu-range" type="range" min="0" max="${Math.max(0, T.dur - T.len).toFixed(1)}" step="0.5" value="${T.start}" oninput="MU.trimStart(this.value)" onchange="MU.render()" aria-label="क्लिपची सुरुवात">
      <div class="mu-segs pad">${[15, 30, 60].map((v) => `<button class="${T.len === v ? 'on' : ''}" onclick="MU.trimLen(${v})">${MR(v)} सेकंद</button>`).join('')}</div>
      <div class="mu-ctl sm"><button class="mu-ib" onclick="MU.trimNudge(-5)" aria-label="५ सेकंद मागे">${I('b_prev', 30)}</button><button class="mu-ib big" onclick="MU.trimPreview()" aria-label="निवडलेला भाग ऐका">${I('b_play', 70)}</button><button class="mu-ib" onclick="MU.trimNudge(5)" aria-label="५ सेकंद पुढे">${I('b_next', 30)}</button></div>
      <div class="mu-card row">${I('b_wave', 32)}<span class="t"><b>सुरुवात व शेवट हळू</b><small>क्लिप अचानक सुरू/बंद होत नाही</small></span>${M.sw(D.set.clipFade, "MU.toggleSet('clipFade')", 'फेड')}</div>
      <div class="mu-outs"><button class="hl" onclick="MU.trimOut('status')">${I('ring', 38)}स्टेटसवर लावा</button><button class="gold" onclick="MU.trimOut('ring')">${I('b_bell', 38)}रिंगटोन फाइल</button><button onclick="MU.trimOut('chat')">${I('chat', 38)}चॅटमध्ये पाठवा</button><button onclick="MU.trimOut('save')">${I('b_download', 38)}क्लिप सेव्ह</button></div>
      ${M.sec('ring', 'स्टेटसवर असं दिसेल', '<small class="mu-sx">मित्र तिथूनच ऐकू शकतील</small>')}
      <div class="mu-stprev"><img src="${esc(cover(T.t))}" alt=""><span class="sh"></span><span class="bars2"><i></i><i></i></span><span class="chip">${I('b_note', 26)}<b>${esc(T.t.title)}</b>${I('b_wave', 20)}</span></div>
    </div>`;
  };
  M.after.trim = () => {
    const box = document.getElementById('muTw'); if (!box) return;
    let drag = false;
    const mv = (ev) => { const T = S.trim; const r = box.getBoundingClientRect(); const x = ((ev.touches ? ev.touches[0].clientX : ev.clientX) - r.left) / r.width; M.trimStart(x * T.dur - T.len / 2); const R = document.getElementById('muTrimR'); if (R) R.value = T.start; };
    box.addEventListener('pointerdown', (e) => { drag = true; mv(e); box.setPointerCapture && box.setPointerCapture(e.pointerId); });
    box.addEventListener('pointermove', (e) => { if (drag) mv(e); });
    box.addEventListener('pointerup', () => { if (drag) { drag = false; M.render(); } });
  };

  // ---------- तुमचा आवाज जोडा ----------
  S.duet = { mode: 'duet', voc: 0.4, me: 0.8 };
  let rec = null, recStream = null, recT = null, recStart = 0, R = null;
  M.duetSet = (k, v) => { S.duet[k] = +v; const b = document.getElementById('muDv_' + k); if (b) b.textContent = MR(Math.round(v * 100)) + '%'; };
  M.recStart = async () => {
    const t = cur(); if (!t) { toast('आधी गाणं निवडा'); return; }
    if (!navigator.mediaDevices || !window.MediaRecorder) { toast('या फोनवर रेकॉर्डिंग चालत नाही'); return; }
    try { recStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); }
    catch (e) { toast('मायक्रोफोनची परवानगी मिळाली नाही — टिटवीचं नवीन APK लागेल'); return; }
    const chunks = []; rec = new MediaRecorder(recStream);
    rec.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
    rec.onstop = async () => {
      recStream.getTracks().forEach((x) => x.stop()); clearInterval(recT);
      const dur = (Date.now() - recStart) / 1000; const blob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' });
      if (dur < 2 || !blob.size) { toast('रेकॉर्डिंग खूप लहान होतं'); return; }
      const mid = await window.TitviMedia.put(new File([blob], (t.title || 'cover') + '.webm', { type: blob.type }));
      D.recordings.unshift({ id: 'r_' + Date.now(), song: M.slim(t), mid, dur, at: Date.now(), mode: S.duet.mode, voc: S.duet.voc, me: S.duet.me }); M.save();
      const o = document.getElementById('muOverlay'); if (o) o.remove();
      toast('रेकॉर्डिंग जतन ✓'); M.render();
    };
    M.play(t, null, 0); setTimeout(() => { try { M.el().volume = S.duet.mode === 'duet' ? S.duet.voc : S.duet.voc * 0.6; } catch (e) {} }, 1600);
    rec.start(); recStart = Date.now();
    const o = document.createElement('div'); o.id = 'muOverlay'; o.className = 'mu-voice rec';
    o.innerHTML = `<div>${I('mic', 90)}<span class="mu-recdot"></span><b id="muRecT">०:००</b><small>${esc(t.title)} सोबत रेकॉर्ड होत आहे</small><button class="mu-btn red" onclick="MU.recStop()">${I('b_check', 24)}थांबवा व जतन करा</button></div>`;
    document.body.appendChild(o);
    recT = setInterval(() => { const b = document.getElementById('muRecT'); if (b) b.textContent = fmt((Date.now() - recStart) / 1000); }, 500);
    M.onOverlayClose = () => M.recStop();
  };
  M.recStop = () => { if (rec && rec.state !== 'inactive') rec.stop(); if (M.playing()) M.toggle(); M.applyVol && M.applyVol(); M.onOverlayClose = null; };
  M.recPlay = async (id) => {
    const r = D.recordings.find((x) => x.id === id); if (!r) return;
    if (R) { R.pause(); R = null; }
    const b = await window.TitviMedia.get(r.mid); if (!b) { toast('रेकॉर्डिंग सापडलं नाही'); return; }
    R = new Audio(URL.createObjectURL(b)); R.volume = r.me || 0.8;
    if (r.mode === 'duet') { await M.play(r.song, null, 0); setTimeout(() => { try { M.el().volume = r.voc || 0.4; } catch (e) {} R.play().catch(() => {}); }, 400); }
    else { if (M.playing()) M.toggle(); R.play().catch(() => toast('वाजवता आलं नाही')); }
    R.onended = () => { if (r.mode === 'duet' && M.playing()) M.toggle(); M.applyVol && M.applyVol(); };
    toast('वाजत आहे…');
  };
  M.recMenu = (id) => {
    const r = D.recordings.find((x) => x.id === id); if (!r) return;
    M.sheet(r.song.title + ' — ' + (r.mode === 'duet' ? 'ड्युएट' : 'कव्हर'), `<div class="mu-menu"><button class="mu-mi" onclick="MU.closeSheet();MU.recPlay('${id}')">${I('b_play', 32)}<span>ऐका</span></button><button class="mu-mi" onclick="MU.recShare('${id}')">${I('chat', 32)}<span>चॅटमध्ये पाठवा</span></button><button class="mu-mi red" onclick="MU.recDel('${id}')">${I('b_trash', 32)}<span>काढा</span></button></div>`);
  };
  M.recDel = async (id) => { const r = D.recordings.find((x) => x.id === id); if (!r || !confirm('हे रेकॉर्डिंग काढायचं?')) return; try { await window.TitviMedia.del(r.mid); } catch (e) {} D.recordings = D.recordings.filter((x) => x.id !== id); M.save(); M.closeSheet(); M.render(); };
  M.recShare = (id) => {
    const r = D.recordings.find((x) => x.id === id); const chats = (window.titviChatList && window.titviChatList()) || [];
    if (!r || !chats.length) { toast('आधी एखादी चॅट सुरू करा'); return; }
    M.sheet('कोणाला पाठवायचं?', `<div class="mu-menu">${chats.slice(0, 30).map((c) => `<button class="mu-mi" onclick="MU.recSend('${jsq(c.id)}','${id}')"><span class="mu-av">${esc((c.name || '?').slice(0, 2))}</span><span>${esc(c.name)}</span></button>`).join('')}</div>`);
  };
  M.recSend = (chatId, id) => { const r = D.recordings.find((x) => x.id === id); if (!r) return; window.addChatAttachmentTo(chatId, { type: 'file', mediaId: r.mid, name: r.song.title + ' — माझा आवाज.webm', size: 0, mime: 'audio/webm', text: 'माझा आवाज 🎤 ' + r.song.title }); M.closeSheet(); toast('पाठवलं ✓'); };
  V.duet = () => {
    const t = cur(); const d = S.duet;
    return `<div class="mu-pg">
      ${M.head('तुमचा आवाज जोडा', 'गाण्यासोबत गा आणि रेकॉर्ड करा', 'm_duet')}
      <div class="mu-duethero"><span class="n1">${I('b_note', 30)}</span><span class="n2">${I('b_note', 24)}</span><span class="w1">${I('b_wave', 36)}</span><span class="w2">${I('b_wave', 30)}</span>${I('m_duet', 136)}</div>
      <div class="mu-two"><button class="${d.mode === 'cover' ? 'on' : ''}" aria-pressed="${d.mode === 'cover'}" onclick="MU.S.duet.mode='cover';MU.render()">${I('mic', 36)}<span><b>कव्हर</b><small>फक्त तुमचा आवाज</small></span></button><button class="${d.mode === 'duet' ? 'on' : ''}" aria-pressed="${d.mode === 'duet'}" onclick="MU.S.duet.mode='duet';MU.render()">${I('group', 36)}<span><b>ड्युएट</b><small>गायकासोबत गा</small></span></button></div>
      ${t ? `<div class="mu-nowcard flat"><img src="${esc(cover(t))}" alt=""><span><b>${esc(t.title)}</b><small>${esc(t.artist || '')}${t.dur ? ' • ' + fmt(t.dur) : ''}</small></span><button class="mu-pillb" onclick="MU.go('search')">${I('b_edit', 20)}बदला</button></div>` : `<button class="mu-card row" onclick="MU.go('search')">${I('b_search', 36)}<span class="t"><b>आधी गाणं निवडा</b><small>ज्या गाण्यासोबत गायचं आहे</small></span>${I('b_chev', 18)}</button>`}
      <div class="mu-card"><div class="mu-sl">${I('m_speaker', 28)}<span>गायकाचा आवाज</span><input class="mu-range" type="range" min="0" max="1" step="0.05" value="${d.voc}" oninput="MU.duetSet('voc',this.value)" aria-label="गायकाचा आवाज"><b id="muDv_voc">${MR(Math.round(d.voc * 100))}%</b></div>
        <div class="mu-sl">${I('mic', 28)}<span>तुमचा आवाज</span><input class="mu-range green" type="range" min="0" max="1" step="0.05" value="${d.me}" oninput="MU.duetSet('me',this.value)" aria-label="तुमचा आवाज"><b id="muDv_me">${MR(Math.round(d.me * 100))}%</b></div></div>
      <div class="mu-note cyan">${I('x_phones', 34)}<span>हेडफोन लावा — रेकॉर्डिंग स्वच्छ येतं</span></div>
      ${M.sec('b_star', 'माझी रेकॉर्डिंग्ज', '<small class="mu-sx">फक्त तुमच्या फोनमध्ये</small>')}
      ${D.recordings.length ? `<div class="mu-cards">${D.recordings.slice(0, 20).map((r) => `<div class="mu-row card"><button class="mu-ib" onclick="MU.recPlay('${r.id}')" aria-label="ऐका">${I('b_play', 40)}</button><div class="mu-rt"><b>${esc(r.song.title)} — ${r.mode === 'duet' ? 'ड्युएट' : 'कव्हर'}</b><small>${new Date(r.at).toLocaleDateString('mr-IN', { day: 'numeric', month: 'short' })} • ${fmt(r.dur)}</small></div>${I('b_wave', 28)}<button class="mu-ib sm" onclick="MU.recMenu('${r.id}')" aria-label="पर्याय">${I('b_more', 24)}</button></div>`).join('')}</div>` : '<div class="mu-hint">अजून रेकॉर्डिंग नाही — खालचं बटण दाबा</div>'}
      <div class="mu-fixbot rec"><button onclick="MU.go('library')">${I('b_star', 28)}माझं संगीत</button><button class="red" onclick="MU.recStart()"><span class="mic">${I('mic', 32)}</span>रेकॉर्ड सुरू करा</button></div>
    </div>`;
  };

  // ---------- मित्रांसोबत एकत्र ऐका ----------
  const room = () => (D.room = D.room || { chat: '', name: 'मित्र मंडळ', reacts: { heart: 0, flame: 0, star: 0, diya: 0 }, sugg: [], msgs: [] });
  M.roomPick = () => {
    const chats = (window.titviChatList && window.titviChatList()) || [];
    if (!chats.length) { toast('आधी एखादी चॅट / ग्रुप सुरू करा'); return; }
    M.sheet('कोणासोबत ऐकायचं?', `<div class="mu-menu">${chats.slice(0, 30).map((c) => `<button class="mu-mi" onclick="MU.roomSet('${jsq(c.id)}','${jsq(c.name)}')"><span class="mu-av">${esc((c.name || '?').slice(0, 2))}</span><span>${esc(c.name)}</span></button>`).join('')}</div>`);
  };
  M.roomSet = (id, name) => { const r = room(); r.chat = id; r.name = name; M.save(); M.closeSheet(); M.render(); };
  M.react = (k, el) => { const r = room(); r.reacts[k] = (r.reacts[k] || 0) + 1; M.save(); if (el) { const n = el.querySelector('b'); if (n) n.textContent = MR(r.reacts[k]); const f = document.createElement('span'); f.className = 'mu-float'; f.innerHTML = el.querySelector('img').outerHTML; el.appendChild(f); setTimeout(() => f.remove(), 1200); } };
  M.suggAdd = () => { const t = cur(); if (!t) { toast('आधी गाणं निवडा'); return; } const r = room(); if (r.sugg.some((s) => s.t.id === t.id)) { toast('आधीच सुचवलं आहे'); return; } r.sugg.unshift({ t: M.slim(t), by: 'तुम्ही', votes: 1 }); M.save(); M.render(); };
  M.vote = (i) => { const r = room(); const s = r.sugg[i]; if (!s) return; s.votes += s.mine ? -1 : 1; s.mine = !s.mine; r.sugg.sort((a, b) => b.votes - a.votes); M.save(); M.render(); };
  M.roomMsg = (ev) => { ev.preventDefault(); const inp = document.getElementById('muRoomIn'); const v = ((inp && inp.value) || '').trim(); if (!v) return; const r = room(); r.msgs.push({ by: 'तुम्ही', text: v.slice(0, 200) }); r.msgs = r.msgs.slice(-20); if (r.chat && window.addChatAttachmentTo) window.addChatAttachmentTo(r.chat, { text: v }); M.save(); M.render(); };
  M.roomLink = async () => {
    const t = cur(); const txt = t ? `टिटवीवर एकत्र ऐकूया 🎧 "${t.title}" — टिटवी म्युझिक उघडा` : 'टिटवीवर एकत्र गाणी ऐकूया 🎧';
    try { if (navigator.share) { await navigator.share({ text: txt }); return; } } catch (e) {}
    try { await navigator.clipboard.writeText(txt); toast('निमंत्रण कॉपी केलं ✓'); } catch (e) { toast(txt); }
  };
  M.roomInvite = () => { const t = cur(); if (!t) { toast('आधी गाणं निवडा'); return; } const r = room(); const at = Math.floor(M.el().currentTime); if (r.chat) M.sendSong(r.chat, t.id, at, 'together'); else M.shareTo(t.id, at, 'together'); };
  V.together = () => {
    const r = room(); const t = cur(); const R2 = r.reacts;
    return `<div class="mu-pg teal">
      ${M.head('मित्रांसोबत ऐका', 'एकाच वेळी, एकच गाणं', 'm_groupl', M.playing() ? '<span class="mu-live"><i></i>लाईव्ह</span>' : '')}
      <div class="mu-room"><div class="h">${I('group', 40)}<span><b>${esc(r.name)}</b><small>${r.chat ? 'निमंत्रण या चॅटमध्ये जाईल' : 'ग्रुप निवडा'}</small></span><button class="mu-pillb" onclick="MU.roomPick()">${I('b_edit', 20)}बदला</button></div>
        ${t ? `<div class="mu-roomnow"><img src="${esc(cover(t))}" alt=""><span><b>${esc(t.title)}</b><small>${I('b_check', 15)}निमंत्रणातील वेळेपासून सगळ्यांकडे वाजेल</small><i class="mu-minibar"><i data-mu-prog></i></i></span><button class="mu-ib" data-mu-pp="w" data-s="46" onclick="MU.toggle()" aria-label="थांबवा/वाजवा">${I(M.el().paused ? 'b_playw' : 'b_pausew', 46)}</button></div>` : `<button class="mu-roomnow" onclick="MU.go('search')">${I('b_search', 40)}<span><b>गाणं निवडा</b><small>मग मित्रांना बोलवा</small></span></button>`}</div>
      <div class="mu-reacts">${[['heart', 'b_heart'], ['flame', 'flame'], ['star', 'b_star'], ['diya', 'm_diya']].map(([k, ill]) => `<button onclick="MU.react('${k}',this)" aria-label="${k} प्रतिक्रिया">${I(ill, 30)}<b>${MR(R2[k] || 0)}</b></button>`).join('')}</div>
      ${M.sec('m_queue', 'ग्रुप रांग — मत द्या', `<button class="mu-all" onclick="MU.suggAdd()">${I('b_plus', 16)}हे गाणं सुचवा</button>`)}
      ${r.sugg.length ? `<div class="mu-cards">${r.sugg.slice(0, 5).map((s, i) => `<div class="mu-row card" onclick="MU.play(MU.reg(MU.D.room.sugg[${i}].t)&&MU.D.room.sugg[${i}].t)"><img class="mu-cv sm" src="${esc(cover(s.t))}" alt=""><div class="mu-rt"><b>${esc(s.t.title)}</b><small>${esc(s.by)}ने सुचवलं</small></div><button class="mu-vote ${s.mine ? 'on' : ''}" onclick="event.stopPropagation();MU.vote(${i})" aria-label="मत द्या">${I('b_star', 22)}${MR(s.votes)}</button></div>`).join('')}</div>` : '<div class="mu-hint">गाणं वाजवताना “हे गाणं सुचवा” दाबा — सगळे मिळून मत देतील</div>'}
      <div class="mu-roomchat">${r.msgs.slice(-3).map((m) => `<div><span class="mu-av sm">${esc(m.by.slice(0, 2))}</span><span><b>${esc(m.by)}:</b> ${esc(m.text)}</span></div>`).join('')}
        <form class="mu-roomin" onsubmit="MU.roomMsg(event)"><input id="muRoomIn" class="mu-in0" placeholder="ग्रुपला मेसेज लिहा…" autocomplete="off"><button class="mu-ib" type="button" onclick="MU.voice((x)=>{const i=document.getElementById('muRoomIn');if(i)i.value=x;})" aria-label="बोलून लिहा">${I('mic', 26)}</button><button class="mu-send" type="submit" aria-label="पाठवा">${I('b_share', 24)}</button></form></div>
      <div class="mu-hint sm">मित्रांच्या फोनवर लाईव्ह जोडणी टिटवी सर्व्हर जोडल्यावर सुरू होईल. आत्ता निमंत्रण कार्ड चॅटमध्ये जातं — त्यावरून मित्र त्याच वेळेपासून ऐकतात.</div>
      <div class="mu-fixbot two"><button onclick="MU.roomLink()">${I('b_link', 28)}लिंक</button><button class="hl teal" onclick="MU.roomInvite()">${I('chat', 32)}ग्रुपमध्ये बोलवा</button></div>
    </div>`;
  };
})();

;
/* ===== music-more.js ===== */
// टिटवी म्युझिक — माझं संगीत, फोनमधील गाणी, माझं संगीत वर्ष, ड्रायव्हिंग मोड, डेटा व गुणवत्ता, हक्क व परवाने
(function () {
  const M = window.MU; if (!M) return;
  const { esc, MR, I, toast, fmt, cover, jsq, D, S, V } = M;
  const fsize = (b) => (b > 1048576 * 1024 ? MR((b / 1073741824).toFixed(1)) + ' GB' : b > 1048576 ? MR((b / 1048576).toFixed(1)) + ' MB' : MR(Math.max(1, Math.round(b / 1024))) + ' KB');
  M.fsize = fsize;
  const COLS = { gold: '#fde68a, #f59e0b', sky: '#bae6fd, #0284c7', indigo: '#c7d2fe, #4f46e5', green: '#bbf7d0, #16a34a', pink: '#fbcfe8, #db2777', violet: '#ddd6fe, #7c3aed', teal: '#99f6e4, #0d9488' };
  M.COLS = COLS;

  // ---------- माझं संगीत ----------
  S.libTab = 'pl';
  V.library = () => {
    const liked = M.likedList(); const off = Object.values(D.offline);
    const rec = D.recordings.length; const today = new Date().toDateString();
    const todayN = D.recent.length;
    const tile = (cls, title, sub, ill, go, sz) => `<button class="mu-tile ${cls}" onclick="${go}"><b>${title}</b><small>${sub}</small><span>${I(ill, sz || 74)}</span></button>`;
    const plRow = (p) => { const n = p.tracks.length; const offN = p.tracks.filter((t) => M.isOff(t) || t.kind === 'loc').length; return `<div class="mu-row card" onclick="MU.go('list',{k:'pl',id:'${p.id}'})"><span class="mu-plic big" style="background:linear-gradient(150deg,${COLS[p.col] || COLS.violet})">${I(p.ill, 42)}</span><div class="mu-rt"><b>${esc(p.name)}</b><small>${MR(n)} गाणी${p.note ? ' • ' + esc(p.note) : ''}</small></div>${n && offN === n ? I('b_check', 24) : n ? `<button class="mu-ib" onclick="event.stopPropagation();MU.go('list',{k:'pl',id:'${p.id}'});setTimeout(()=>MU.plAction('dl'),200)" aria-label="ऑफलाइन ठेवा">${I('b_download', 24)}</button>` : ''}<button class="mu-ib sm" onclick="event.stopPropagation();MU.plOpts('${p.id}')" aria-label="पर्याय">${I('b_more', 24)}</button></div>`; };
    return `<div class="mu-pg">
      ${M.head('माझं संगीत', 'प्लेलिस्ट, आवडती व ऑफलाइन', 'x_phones', `<button class="mu-newb" onclick="MU.newPlaylist()">${I('b_plus', 32)}नवीन</button>`)}
      <div class="mu-tiles">${tile('t-pink', 'आवडती गाणी', MR(liked.length) + ' गाणी', 'b_heart', "MU.go('list',{k:'liked'})")}${tile('t-violet', 'फोनमधील', MR(M.LOC.length) + ' गाणी', 'm_phone', "MU.go('phone')")}${tile('t-blue', 'अलीकडे ऐकलेली', MR(todayN) + ' गाणी', 'b_clock', "MU.go('list',{k:'recent'})", 70)}${tile('t-mag', 'रेकॉर्डिंग्ज', 'माझा आवाज • ' + MR(rec), 'm_duet', "MU.go('duet')", 76)}</div>
      <div class="mu-seg"><button class="${S.libTab === 'pl' ? 'on' : ''}" onclick="MU.S.libTab='pl';MU.render()">${I('m_playlist', 26)}माझ्या प्लेलिस्ट</button><button class="${S.libTab === 'off' ? 'on' : ''}" onclick="MU.S.libTab='off';MU.render()">${I('b_download', 24)}ऑफलाइन • ${MR(off.length)}</button></div>
      ${S.libTab === 'pl' ? `<div class="mu-cards">${D.playlists.map(plRow).join('')}</div>`
        : off.length ? `<div class="mu-cards">${M.regList('offl', off.map((o) => o.t)) && off.sort((a, b) => b.at - a.at).map((o) => M.row(o.t, 'offl', { cls: 'card', sub: () => (o.t.artist || '') + ' • ' + fsize(o.size), noOff: 1 })).join('')}</div>`
        : M.empty('m_offline', 'अजून ऑफलाइन गाणी नाहीत', 'गाण्याच्या ⋯ मेनूतून “ऑफलाइन ठेवा” निवडा — इंटरनेटशिवाय वाजतील')}
      <div class="mu-card row offc">${I('m_offline', 44)}<span class="t"><b>आवडती २० गाणी ऑफलाइन</b><small>आपोआप • ${D.set.wifiOnly ? 'फक्त Wi-Fi वर' : 'मोबाईल डेटावरही'} डाउनलोड</small></span>${M.sw(D.set.autoOff, "MU.toggleSet('autoOff');MU.autoOffline()", 'आपोआप ऑफलाइन')}</div>
      <div class="mu-quick">${[['m_trophy', 'माझं संगीत वर्ष', 'wrapped'], ['m_wheel', 'ड्रायव्हिंग मोड', 'drive'], ['m_gauge', 'डेटा व गुणवत्ता', 'quality'], ['m_shield', 'हक्क व परवाने', 'rights']].map(([ill, t, v]) => `<button onclick="MU.go('${v}')">${I(ill, 40)}<span>${t}</span></button>`).join('')}</div>
      ${M.miniHtml()}
    </div>`;
  };
  M.plOpts = (id) => { const p = M.pl(id); if (!p) return; M.sheet(p.name, `<div class="mu-menu"><button class="mu-mi" onclick="MU.closeSheet();MU.playList(MU.pl('${id}').tracks,0)">${I('b_playw', 32)}<span>वाजवा</span></button><button class="mu-mi" onclick="MU.renamePl('${id}')">${I('b_edit', 32)}<span>नाव बदला</span></button><button class="mu-mi red" onclick="MU.delPl('${id}')">${I('b_trash', 32)}<span>प्लेलिस्ट काढा</span></button></div>`, MR(p.tracks.length) + ' गाणी'); };

  // ---------- फोनमधील गाणी ----------
  S.phTab = 'songs'; S.phFolder = '';
  const TILE = [['m_diya', '#fdba74, #c2410c'], ['m_heart', '#f9a8d4, #be185d'], ['mic', '#86efac, #15803d'], ['m_tabla', '#93c5fd, #1d4ed8'], ['m_tutari', '#fde68a, #d97706'], ['m_rain', '#a5b4fc, #4338ca'], ['m_flute', '#99f6e4, #0f766e'], ['m_lotus', '#fbcfe8, #db2777']];
  const tileOf = (t) => TILE[M.hash(t.id) % TILE.length];
  M.pickFiles = (folder) => { const i = document.createElement('input'); i.type = 'file'; i.accept = 'audio/*'; i.multiple = true; if (folder) { i.setAttribute('webkitdirectory', ''); i.setAttribute('directory', ''); } i.onchange = () => M.addFiles(i); i.click(); };
  V.phone = () => {
    const L = M.LOC; const total = L.reduce((s, t) => s + (t.size || 0), 0);
    const by = (k) => { const g = {}; L.forEach((t) => { const v = t[k] || (k === 'artist' ? 'माहीत नाही' : k === 'album' ? 'इतर' : 'इतर'); (g[v] = g[v] || []).push(t); }); return Object.entries(g).sort((a, b) => b[1].length - a[1].length); };
    const folders = by('folder');
    const list = S.phFolder ? L.filter((t) => (t[S.phTab === 'artists' ? 'artist' : S.phTab === 'albums' ? 'album' : 'folder'] || 'इतर') === S.phFolder || (S.phTab === 'artists' && !t.artist && S.phFolder === 'माहीत नाही')) : L;
    const chip = (k, ill, t) => `<button class="mu-chip img ${S.phTab === k ? 'on' : ''}" onclick="MU.S.phTab='${k}';MU.S.phFolder='';MU.render()">${I(ill, 24)}${t}</button>`;
    const fIll = (name, i) => (/download|डाउनलोड/i.test(name) ? 'b_download' : /record|रेकॉर्ड/i.test(name) ? 'mic' : /blue|ब्लूटूथ/i.test(name) ? 'm_speaker' : ['m_playlist', 'b_note', 'm_radio'][i % 3]);
    const groups = S.phTab === 'songs' ? null : by(S.phTab === 'folders' ? 'folder' : S.phTab === 'artists' ? 'artist' : 'album');
    const songRow = (t) => { M.reg(t); const [ill, col] = tileOf(t); const on = M.cur() && M.cur().id === t.id; return `<div class="mu-row ${on ? 'on' : ''}" onclick="MU.playFrom('phone','${jsq(t.id)}')"><span class="mu-plic big" style="background:linear-gradient(150deg,${col})">${I(ill, 34)}</span><div class="mu-rt"><b>${esc(t.title)}</b><small>${esc(t.artist ? t.artist + ' • ' : '')}${esc((t.mime.split('/')[1] || 'audio').toUpperCase().replace('MPEG', 'MP3'))} • ${fsize(t.size)}${t.dur ? ' • ' + fmt(t.dur) : ''}</small></div><button class="mu-ib" onclick="event.stopPropagation();MU.playFrom('phone','${jsq(t.id)}')" aria-label="वाजवा">${I(on && M.playing() ? 'b_pausew' : 'b_playw', 36)}</button><button class="mu-ib sm" onclick="event.stopPropagation();MU.menu('${jsq(t.id)}','phone')" aria-label="पर्याय">${I('b_more', 22)}</button></div>`; };
    M.regList('phone', list);
    return `<div class="mu-pg">
      ${M.head('फोनमधील गाणी', MR(L.length) + ' गाणी • ' + fsize(total) + ' • इंटरनेटशिवाय', 'm_phone', `<button class="mu-gb" onclick="MU.S.ssrc='phone';MU.go('search')" aria-label="फोनमधील गाणी शोधा">${I('b_search', 26)}</button>`)}
      <div class="mu-card row grad">${I('m_phone', 46)}<span class="t"><b>फोनमधली गाणी जोडा</b><small>एक-एक गाणी किंवा पूर्ण फोल्डर निवडा</small></span><button class="mu-whiteb" onclick="MU.pickFiles(true)">${I('b_repeat', 24)}फोल्डर</button></div>
      <div class="mu-chips">${chip('songs', 'b_note', 'गाणी')}${chip('folders', 'm_playlist', 'फोल्डर')}${chip('artists', 'group', 'कलाकार')}${chip('albums', 'b_star', 'अल्बम')}</div>
      ${S.phTab === 'songs' && folders.length ? `<div class="mu-folders">${folders.slice(0, 3).map(([n, l], i) => `<button onclick="MU.S.phTab='folders';MU.S.phFolder='${jsq(n)}';MU.render()">${I(fIll(n, i), 34)}<b>${esc(n)}</b><small>${MR(l.length)} फाइल्स</small></button>`).join('')}</div>` : ''}
      ${!L.length ? M.empty('m_phone', 'अजून गाणी जोडलेली नाहीत', 'खालचं “फाईल जोडा” दाबा आणि फोनमधली MP3 गाणी निवडा. ती टिटवीमध्ये सुरक्षित राहतील.', `<button class="mu-btn" onclick="MU.pickFiles()">${I('b_plus', 24)}गाणी निवडा</button>`)
        : groups && !S.phFolder ? `<div class="mu-cards">${groups.map(([n, l], i) => `<button class="mu-row card" onclick="MU.S.phFolder='${jsq(n)}';MU.render()"><span class="mu-plic big" style="background:linear-gradient(150deg,${TILE[i % TILE.length][1]})">${I(S.phTab === 'artists' ? 'group' : S.phTab === 'albums' ? 'b_star' : fIll(n, i), 34)}</span><div class="mu-rt"><b>${esc(n)}</b><small>${MR(l.length)} गाणी</small></div>${I('b_chev', 18)}</button>`).join('')}</div>`
        : `${S.phFolder ? `<div class="mu-lab row"><b>${esc(S.phFolder)}</b><button class="mu-all" onclick="MU.S.phFolder='';MU.render()">${I('b_close', 16)}सगळी</button></div>` : M.sec('b_note', 'सगळी गाणी', '<button class="mu-sortb">' + I('b_star', 18) + 'क्रम: नाव</button>')}<div class="mu-list">${list.slice(0, 200).map(songRow).join('')}</div>`}
      <div class="mu-fixbot two"><button onclick="MU.pickFiles()">${I('b_plus', 28)}फाईल जोडा</button><button class="hl" onclick="MU.playList(MU.LISTS.phone||[],0)">${I('b_playw', 36)}सगळी वाजवा</button></div>
    </div>`;
  };
  M.after.phone = () => { if (!M.locLoaded) M.loadLocal().then(() => M.render()); };

  // ---------- माझं संगीत वर्ष ----------
  V.wrapped = () => {
    const y = new Date().getFullYear(); const st = D.stats[y];
    const head = M.head('माझं संगीत वर्ष ' + MR(y), 'तुमचं वर्षभराचं संगीत, एका नजरेत', 'm_trophy');
    if (!st || st.sec < 60) return `<div class="mu-pg gold">${head}${M.empty('m_trophy', 'अजून पुरेसं संगीत ऐकलं नाही', 'गाणी ऐकत राहा — इथे तुमची वर्षभराची आकडेवारी तयार होईल', `<button class="mu-btn" onclick="MU.home()">${I('b_note', 22)}गाणी ऐका</button>`)}</div>`;
    const mins = Math.round(st.sec / 60);
    const top = Object.entries(st.songs).sort((a, b) => b[1].sec - a[1].sec)[0];
    const gTop = Object.entries(st.genres).sort((a, b) => b[1] - a[1])[0];
    const hTop = st.hours.indexOf(Math.max(...st.hours));
    const hLabel = hTop >= 4 && hTop < 12 ? 'सकाळी' : hTop < 17 ? 'दुपारी' : hTop < 21 ? 'संध्याकाळी' : 'रात्री';
    const days = Object.keys(st.days).sort(); let streak = 0, best = 0, prev = null;
    days.forEach((d) => { const t = new Date(d).getTime(); streak = prev && t - prev <= 86400000 * 1.5 ? streak + 1 : 1; best = Math.max(best, streak); prev = t; });
    const arts = Object.entries(st.artists).sort((a, b) => b[1] - a[1]).slice(0, 3);
    const mx = Math.max(1, ...st.mon); const mN = ['जा', 'फे', 'मा', 'ए', 'मे', 'जू', 'जु', 'ऑ', 'स', 'ऑ', 'नो', 'डि'];
    const gName = gTop ? M.gName(gTop[0]) || ({ trend: 'ट्रेंडिंग', other: 'इतर' })[gTop[0]] || gTop[0] : '—';
    const gImg = gTop && M.GEN[gTop[0]] ? M.GEN[gTop[0]].img : 'b_note';
    const medal = ['#fde68a, #d97706', '#e5e7eb, #9ca3af', '#fdba74, #9a3412'];
    const share = `माझं संगीत वर्ष ${y} 🎧\n${mins} मिनिटं संगीत ऐकलं!\nआवडता प्रकार: ${gName}${top ? '\nसर्वात जास्त: ' + top[1].t : ''}`;
    M._wrapText = share;
    return `<div class="mu-pg gold">${head}
      <div class="mu-wbig"><span class="tro">${I('m_trophy', 112)}</span><span class="st">${I('b_star', 26)}</span><small>या वर्षी तुम्ही ऐकलं</small><b>${MR(mins.toLocaleString('en-IN'))}</b><em>मिनिटं संगीत</em><p>म्हणजे जवळपास ${MR(Math.max(1, Math.round(mins / 1440)))} दिवस गाणीच गाणी!</p></div>
      <div class="mu-wgrid"><div class="gold">${gImg.startsWith('g_') ? `<img class="crop" src="${M.IMG}${gImg}.webp" alt="">` : I(gImg, 46)}<small>आवडता प्रकार</small><b>${esc(gName)}</b></div>
        <div class="glass">${top ? `<img class="cv" src="${esc(top[1].art || cover({ id: top[0] }))}" alt="">` : ''}<small>सर्वात जास्त ऐकलेलं</small><b>${top ? esc(top[1].t) : '—'}</b><em>${top ? MR(top[1].n) + ' वेळा' : ''}</em></div>
        <div class="indigo">${I('m_night', 46)}<small>आवडती वेळ</small><b>${hLabel} ${MR(hTop)} च्या सुमारास</b></div>
        <div class="fire">${I('flame', 46)}<small>सलग ऐकलं</small><b>${MR(best)} दिवस</b></div></div>
      ${arts.length ? M.sec('group', 'तुमचे टॉप कलाकार') + `<div class="mu-list">${arts.map(([n, s], i) => `<div class="mu-row"><span class="mu-medal" style="background:linear-gradient(150deg,${medal[i]})">${MR(i + 1)}</span><img class="mu-cv round" src="${esc(cover({ id: n }))}" alt=""><div class="mu-rt"><b>${esc(n)}</b><small>${MR(Math.round(s / 60).toLocaleString('en-IN'))} मिनिटं</small></div></div>`).join('')}</div>` : ''}
      <div class="mu-card"><div class="mu-ch">${I('b_clock', 22)}<b>महिन्यानुसार ऐकणं</b><em class="v">${['जानेवारी', 'फेब्रुवारी', 'मार्च', 'एप्रिल', 'मे', 'जून', 'जुलै', 'ऑगस्ट', 'सप्टेंबर', 'ऑक्टोबर', 'नोव्हेंबर', 'डिसेंबर'][st.mon.indexOf(mx)]} सर्वात जास्त</em></div>
        <div class="mu-bars" role="img" aria-label="महिन्यानुसार ऐकलेल्या मिनिटांचा आलेख">${st.mon.map((v, i) => `<span><i class="${v === mx ? 'top' : ''}" style="height:${Math.max(4, Math.round((v / mx) * 70))}px"></i><small>${mN[i]}</small></span>`).join('')}</div></div>
      <div class="mu-fixbot two"><button class="hl gold" onclick="MU.wrapStatus()">${I('ring', 32)}स्टेटसवर शेअर</button><button onclick="MU.wrapSend()">${I('b_share', 28)}पाठवा</button></div>
    </div>`;
  };
  M.wrapStatus = () => { if (window.openTab) window.openTab('status'); setTimeout(() => { if (window.stTextNew) window.stTextNew(M._wrapText, 'linear-gradient(160deg,#4a1d6e,#be185d)'); }, 150); };
  M.wrapSend = () => { const chats = (window.titviChatList && window.titviChatList()) || []; if (!chats.length) { toast('आधी एखादी चॅट सुरू करा'); return; } M.sheet('कोणाला पाठवायचं?', `<div class="mu-menu">${chats.slice(0, 30).map((c) => `<button class="mu-mi" onclick="window.addChatAttachmentTo('${jsq(c.id)}',{text:MU._wrapText});MU.closeSheet();MU.toast('पाठवलं ✓')"><span class="mu-av">${esc((c.name || '?').slice(0, 2))}</span><span>${esc(c.name)}</span></button>`).join('')}</div>`); };

  // ---------- ड्रायव्हिंग / शेती मोड ----------
  M.driveMode = (k) => { D.set.drive = k; M.save(); M.setEq('car'); toast(k === 'car' ? 'गाडी मोड — आवाज गाडीसाठी' : 'शेती मोड — मोठा आवाज'); M.render(); };
  M.vol = (d) => { D.set.vol = Math.max(0.1, Math.min(1, (D.set.vol == null ? 1 : D.set.vol) + d)); M.save(); M.applyVol(); toast('आवाज ' + MR(Math.round(D.set.vol * 100)) + '%'); };
  V.drive = () => {
    const t = M.cur(); const Q = M.Q; const nx = t && Q.list[Q.idx + 1];
    return `<div class="mu-pg mu-drive">
      ${M.head('ड्रायव्हिंग मोड', 'मोठी बटणं • आवाजाने चालवा', 'm_wheel')}
      <div class="mu-seg big"><button class="${D.set.drive === 'car' ? 'on or' : ''}" onclick="MU.driveMode('car')">${I('m_wheel', 32)}गाडी</button><button class="${D.set.drive === 'farm' ? 'on gr' : ''}" onclick="MU.driveMode('farm')">${I('m_tractor', 34)}शेती / ट्रॅक्टर</button></div>
      ${t ? `<div class="mu-dnow" onclick="MU.go('player')"><img src="${esc(cover(t))}" alt=""><span><em>आता वाजत आहे</em><b>${esc(t.title)}</b><small>${esc(t.artist || '')}</small></span></div>` : `<button class="mu-dnow" onclick="MU.go('search')">${I('b_search', 80)}<span><em>गाणं निवडा</em><b>शोधा किंवा बोलून सांगा</b></span></button>`}
      <div class="mu-dctl"><button onclick="MU.next(-1)" aria-label="मागचं गाणं">${I('b_prev', 56)}</button><button class="big" data-mu-pp="c" data-s="120" onclick="MU.toggle()" aria-label="थांबवा/वाजवा">${I(M.playing() ? 'b_pause' : 'b_play', 120)}</button><button onclick="MU.next(1)" aria-label="पुढचं गाणं">${I('b_next', 56)}</button></div>
      <button class="mu-dvoice" onclick="MU.voice()"><span>${I('mic', 50)}</span><span><b>बोलून सांगा</b><small>“पुढचं गाणं” • “अभंग लाव” • “थांब”</small></span></button>
      <div class="mu-d3"><button onclick="MU.vol(-0.1)">${I('m_speaker', 44)}आवाज −</button><button onclick="MU.vol(0.1)">${I('m_speaker', 44)}आवाज +</button><button class="pk" onclick="MU.like(MU.cur())">${I(t && M.isLiked(t) ? 'b_heart' : 'b_heartoff', 44)}आवडलं</button></div>
      ${nx ? `<div class="mu-nowcard flat" onclick="MU.next(1)"><img src="${esc(cover(nx))}" alt=""><span><small>पुढे वाजणार</small><b>${esc(nx.title)}</b></span>${I('b_next', 30)}</div>` : ''}
      <div class="mu-note gold">${I('m_shield', 34)}<span>गाडी चालवताना फोनकडे पाहू नका — आवाजाने सांगा</span></div>
    </div>`;
  };

  // ---------- डेटा व गुणवत्ता ----------
  S.qNet = (navigator.connection && navigator.connection.type === 'wifi') ? 'wifi' : 'mob';
  M.setQuality = (v) => { if (S.qNet === 'wifi') D.set.qualityWifi = v; else D.set.quality = v; M.save(); if (window.titviSetting) { try { window.titviSetting('musicQuality', v === 'low' ? 'low' : v === 'high' ? 'high' : 'normal'); } catch (e) {} } M.render(); };
  M.setLimit = () => { const v = parseInt(prompt('ऑफलाइन गाण्यांसाठी जास्तीत जास्त जागा (MB मध्ये)', D.set.limitMB) || '', 10); if (v >= 100) { D.set.limitMB = v; M.save(); M.render(); } };
  M.cacheSize = () => { let n = 0; try { n += (localStorage.getItem('titvi_mu_lyr') || '').length * 2; } catch (e) {} return n; };
  M.clearCache = () => { try { localStorage.removeItem('titvi_mu_lyr'); sessionStorage.removeItem('titvi_au_host'); } catch (e) {} M.lyr = null; toast('कॅशे साफ केली ✓ — ऑफलाइन गाणी सुरक्षित'); M.render(); };
  V.quality = () => {
    const mk = new Date().toISOString().slice(0, 7); const dd = D.data.m === mk ? D.data : { sec: 0, saved: 0 };
    const usedMB = (dd.sec * M.kbps()) / 8 / 1024; const savedMB = (dd.saved * 128) / 8 / 1024;
    const q = S.qNet === 'wifi' ? D.set.qualityWifi : D.set.quality;
    const opt = (v, ill, t, s) => `<button class="${q === v ? 'on' : ''}" aria-pressed="${q === v}" onclick="MU.setQuality('${v}')">${I(ill, 36)}<span><b>${t}</b><small>${s}</small></span>${q === v ? I('b_check', 26) : '<i></i>'}</button>`;
    const offB = M.offSize(); const lim = D.set.limitMB * 1048576;
    return `<div class="mu-pg">
      ${M.head('डेटा व गुणवत्ता', 'कमी डेटामध्ये चांगलं ऐका', 'm_gauge')}
      <div class="mu-card row datac">${I('m_gauge', 62)}<span class="t"><small>या महिन्यात संगीतासाठी डेटा (अंदाजे)</small><b class="big">${MR(usedMB < 10 ? usedMB.toFixed(1) : Math.round(usedMB))} MB</b><i class="mu-minibar"><i style="width:${Math.min(100, usedMB / 10)}%"></i></i><small>ऑफलाइन गाण्यांमुळे ${MR(Math.round(savedMB))} MB वाचले</small></span></div>
      <div class="mu-seg"><button class="${S.qNet === 'mob' ? 'on' : ''}" onclick="MU.S.qNet='mob';MU.render()">${I('m_phone', 26)}मोबाईल डेटा</button><button class="${S.qNet === 'wifi' ? 'on' : ''}" onclick="MU.S.qNet='wifi';MU.render()">${I('b_globe', 24)}Wi-Fi</button></div>
      <div class="mu-opts">${opt('low', 'cloud', 'लो — डेटा बचत', 'एका गाण्याला सुमारे १ MB • लहान कव्हर')}${opt('normal', 'm_gauge', 'सामान्य', 'एका गाण्याला सुमारे ३ MB')}${opt('high', 'b_star', 'उच्च', 'एका गाण्याला सुमारे ८ MB')}</div>
      <div class="mu-list">
        <div class="mu-srow2">${I('m_phone', 32)}<span class="t"><b>थांबल्यावर पुन्हा सुरू</b><small>कॉल किंवा दुसऱ्या ॲपनंतर परत आल्यावर गाणं सुरू</small></span>${M.sw(D.set.resume, "MU.toggleSet('resume')", 'पुन्हा सुरू')}</div>
        <div class="mu-srow2">${I('heat', 32)}<span class="t"><b>उष्णता / बॅटरी रक्षक</b><small>बॅटरी कमी असताना डेटा व काम कमी</small></span>${M.sw(D.set.heat, "MU.toggleSet('heat')", 'उष्णता रक्षक')}</div>
        <div class="mu-srow2">${I('b_globe', 32)}<span class="t"><b>फक्त Wi-Fi वर डाउनलोड</b><small>मोबाईल डेटा वाचतो</small></span>${M.sw(D.set.wifiOnly, "MU.toggleSet('wifiOnly')", 'फक्त Wi-Fi')}</div>
      </div>
      <div class="mu-card"><div class="mu-ch">${I('b_download', 32)}<span class="t"><b>ऑफलाइन गाण्यांची जागा</b><small>${MR(Object.keys(D.offline).length)} गाणी • ${fsize(offB)} / मर्यादा ${fsize(lim)}</small></span><button class="mu-pillb" onclick="MU.setLimit()">${I('b_edit', 20)}बदला</button></div><i class="mu-minibar big"><i style="width:${Math.min(100, (offB / lim) * 100)}%"></i></i></div>
      <div class="mu-fixbot clean">${I('clean', 42)}<span class="t"><b>कॅशे ${fsize(M.cacheSize())}</b><small>ऑफलाइन गाणी सुरक्षित राहतील</small></span><button class="red" onclick="MU.clearCache()">${I('b_trash', 26)}साफ करा</button></div>
    </div>`;
  };

  // ---------- हक्क व परवाने ----------
  M.report = () => { const t = M.cur(); const v = (prompt('काय चुकीचं दिसलं? (गाण्याचं नाव व कारण लिहा)', t ? t.title + ' — ' : '') || '').trim(); if (!v) return; D.reports.push({ text: v.slice(0, 300), at: Date.now(), song: t ? t.id : '' }); M.save(); toast('धन्यवाद — तक्रार नोंदवली ✓'); };
  M.openUrl = (u) => { try { window.open(u, '_blank'); } catch (e) { location.href = u; } };
  V.rights = () => {
    const card = (ill, bg, t, s, badge) => `<div class="mu-card row">${`<span class="mu-plic big" style="background:linear-gradient(150deg,${bg})">${I(ill, 40)}</span>`}<span class="t"><b>${t}</b><small>${s}</small></span>${badge || ''}</div>`;
    return `<div class="mu-pg">
      ${M.head('हक्क व परवाने', 'सुरक्षित व कायदेशीर संगीत', 'm_shield')}
      <div class="mu-rhero"><span>${I('m_shield', 96)}</span><b>टिटवीत फक्त परवानगी असलेलं संगीत</b><small>कलाकारांचा हक्क जपतो आणि तुम्हाला सुरक्षित ठेवतो</small></div>
      ${card('b_globe', 'rgba(56,189,248,.35), rgba(37,99,235,.25)', 'ओपन प्लॅटफॉर्मवरील गाणी', 'Audius वर कलाकारांनी स्वतः मोफत ऐकायला दिलेली', `<span class="mu-okb">${I('b_check', 16)}परवानगी</span>`)}
      ${card('m_phone', 'rgba(168,85,247,.38), rgba(236,72,153,.22)', 'फोनमधील तुमची गाणी', 'फक्त तुमच्या फोनमध्ये वाजतात, कुठेही अपलोड होत नाहीत')}
      ${card('mic', 'rgba(34,197,94,.35), rgba(13,148,136,.22)', 'तुमचं स्वतःचं संगीत', 'रेकॉर्डिंग व कव्हरचे हक्क तुमचेच')}
      ${card('m_lyrics', 'rgba(251,191,36,.35), rgba(234,88,12,.22)', 'लिरिक्स', 'LRCLIB या मोफत संग्रहातून; जुने अभंग सर्वांसाठी खुले')}
      <div class="mu-card row warn">${I('b_bell', 40)}<span class="t"><b>चुकीचं गाणं दिसलं?</b><small>आम्हाला कळवा, लगेच तपासू</small></span><button class="mu-whiteb red" onclick="MU.report()">${I('b_edit', 22)}कळवा</button></div>
      <div class="mu-card artist"><div class="mu-ch">${I('m_duet', 50)}<span class="t"><b>तुम्ही कलाकार आहात?</b><small>तुमचं गाणं Audius वर अपलोड करा — ते टिटवीमध्येही दिसेल</small></span></div>
        <div class="mu-row2"><button class="mu-btn" onclick="MU.openUrl('https://audius.co/signup')">${I('b_plus', 24)}गाणं अपलोड</button><button class="mu-btn ghost" onclick="MU.openUrl('https://audius.co/legal/terms-of-use')">${I('m_shield', 24)}नियम वाचा</button></div></div>
      <div class="mu-safe">${I('b_check', 24)}सुरक्षित व कायदेशीर वापर ही आमची प्राथमिकता</div>
    </div>`;
  };
})();

;
/* ===== library.js ===== */
// टिटवी लायब्ररी v2 — मुख्य भाग
// होम • + जोडा (PDF, स्कॅन→PDF, फोटो/व्हिडिओ, ऑडिओ, व्हॉईस नोट, नोट, लिंक, खाजगी) • शोध (आतल्या मजकुरातही)
// पुस्तक कपाट (+ मोफत पुस्तकं) • सेव्ह केलेले • फाइल्स व मीडिया • आठवणी • स्टोरेज व सुरक्षा • PIN लॉक • शेअर
// वाचक: lib-reader.js • नोट्स/फ्लॅशकार्ड्स/फोकस: lib-study.js • ऑडिओ: lib-audio.js
(function () {
  const KEY = 'titvi_lib_v2', OLD_KEY = 'titvi_library_v1', MEM_KEY = 'titvi_status_mem_v1';
  const IMG = './img/lib/';
  const DAY = 864e5;
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MR = (n) => String(n).replace(/\d/g, (d) => '०१२३४५६७८९'[d]);
  const toast = (m) => (window.titviToast ? window.titviToast(m) : alert(m));
  const fmtSize = (n) => !n ? '०' : n >= 1073741824 ? MR((n / 1073741824).toFixed(1)) + ' GB' : n >= 1048576 ? MR((n / 1048576).toFixed(1)) + ' MB' : MR(Math.max(1, Math.round(n / 1024))) + ' KB';
  const dayKey = (t) => { const d = new Date(t || Date.now()); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const ago = (t) => { const m = Math.round((Date.now() - t) / 6e4); if (m < 1) return 'आत्ताच'; if (m < 60) return MR(m) + ' मि.पूर्वी'; const h = Math.round(m / 60); if (h < 24) return MR(h) + ' तासांपूर्वी'; const d = Math.round(h / 24); return d === 1 ? 'काल' : d < 30 ? MR(d) + ' दिवसांपूर्वी' : new Date(t).toLocaleDateString('mr-IN', { day: 'numeric', month: 'short' }); };
  const uid = (p) => (p || 'i') + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

  // ---------- चित्रं व आयकॉन ----------
  const I = (k, s, extra) => `<img class="lb-ill" src="${IMG}${k}.webp" alt="" style="width:${s}px;height:${s}px;${extra || ''}">`;
  const P = {
    back: '<path d="M19 12H5M11 18l-6-6 6-6"/>', search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>', plus: '<path d="M12 5v14M5 12h14"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>',
    more: '<circle cx="12" cy="5" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="19" r="1.6" fill="currentColor"/>', chev: '<path d="M9 6l6 6-6 6"/>',
    upr: '<path d="M7 17L17 7M9 7h8v8"/>', check: '<path d="M5 12l5 5L20 7"/>', play: '<path d="M7 4l13 8-13 8z" fill="currentColor" stroke="none"/>', pause: '<path d="M7 4h3v16H7zM14 4h3v16h-3z" fill="currentColor" stroke="none"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>', trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15"/>', send: '<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>', down: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
    filter: '<path d="M4 6h16M7 12h10M10 18h4"/>', bksp: '<path d="M21 5H9l-6 7 6 7h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1zM12 9l6 6M18 9l-6 6"/>', cam: '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>',
    pin: '<path d="M12 17v5M9 3h6l-1 6 4 4H6l4-4z"/>', star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>'
  };
  const ic = (k, s, extra) => `<svg viewBox="0 0 24 24" width="${s || 20}" height="${s || 20}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra || ''}>${P[k] || ''}</svg>`;

  // ---------- डेटा ----------
  const CATS = [['साहित्य', 'मराठी साहित्य', 'ebook'], ['स्पर्धा', 'स्पर्धा परीक्षा', 'target'], ['शेती', 'शेतीविषयक', 'sprout'], ['आत्मचरित्र', 'आत्मचरित्र', 'note'], ['इतर', 'इतर', 'folder']];
  const catName = (c) => (CATS.find((x) => x[0] === c) || CATS[4])[1];
  function guessCat(t) {
    t = String(t || '').toLowerCase();
    if (/शेती|कृषी|पीक|खत|बियाणे|कापूस|सोयाबीन|बाजारभाव|agri|farm|crop/.test(t)) return 'शेती';
    if (/पोलीस|भरती|mpsc|upsc|तलाठी|सामान्य ज्ञान|व्याकरण|परीक्षा|सराव|प्रश्नपत्रिका|चालू घडामोडी|gk|exam|quiz|गणित|बुद्धिमत्ता/.test(t)) return 'स्पर्धा';
    if (/आत्मचरित्र|चरित्र|जीवन|biography|autobiography|शिवचरित्र/.test(t)) return 'आत्मचरित्र';
    if (/कादंबरी|कथा|कविता|साहित्य|novel|story|poem|श्यामची|पुराण|गोष्ट/.test(t)) return 'साहित्य';
    return 'इतर';
  }
  const isPdf = (it) => /pdf/i.test(it.mime || '') || /\.pdf$/i.test(it.name || '');
  const isTxt = (it) => /^text\//i.test(it.mime || '') || /\.txt$/i.test(it.name || '');
  const isImg = (it) => /^image\//i.test(it.mime || '');
  const isVid = (it) => /^video\//i.test(it.mime || '');
  const isAud = (it) => /^audio\//i.test(it.mime || '') || it.kind === 'audio';
  const DEF_SET = { goalMin: 30, goalCards: 15, lowRam: false, heatGuard: true, autoClean: 30, ttsRate: 1, mode: 'sepia', fontPx: 18, view: 'page', pinHash: '', pinQ: '', pinA: '', memLock: false, recent: [] };
  function load() {
    let d = null;
    try { d = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
    if (!d || typeof d !== 'object') d = {};
    d.items = d.items || []; d.notes = d.notes || []; d.cards = d.cards || []; d.log = d.log || {}; d.folders = d.folders || [];
    d.set = Object.assign({}, DEF_SET, d.set || {});
    if (!d.migrated) {
      try {
        const old = JSON.parse(localStorage.getItem(OLD_KEY) || '[]');
        old.forEach((b) => { if (b && b.mediaId && !d.items.some((x) => x.mediaId === b.mediaId)) d.items.push({ id: b.id || uid('b'), kind: 'book', title: b.title || b.name, name: b.name, mime: b.mime, size: b.size, mediaId: b.mediaId, cat: /स्पर्धा/.test(b.cat) ? 'स्पर्धा' : /कथा|कादंबरी/.test(b.cat) ? 'साहित्य' : guessCat(b.title), page: b.page || 1, pages: b.pages || 0, added: b.added || Date.now() }); });
      } catch (e) {}
      d.migrated = 1;
    }
    return d;
  }
  const D = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(D)); return true; } catch (e) { toast('फोनमध्ये जागा कमी आहे — काही जतन झालं नाही'); return false; } };
  const byId = (id) => D.items.find((x) => x.id === id);
  function logAdd(f) { const k = dayKey(); const L = D.log[k] = D.log[k] || { min: 0, pages: 0, notes: 0, cards: 0 }; Object.keys(f).forEach((x) => { L[x] = (L[x] || 0) + f[x]; }); save(); }
  function streak() { let n = 0; for (let i = 0; i < 400; i++) { const L = D.log[dayKey(Date.now() - i * DAY)]; if (L && (L.min || L.cards || L.pages)) n++; else if (i > 0) break; } return n; }

  // ---------- स्थिती ----------
  const S = { view: 'home', stack: [], q: '', qType: 'all', qTag: '', qDate: 'any', bookCat: 'all', bookSort: 'recent', fileType: 'all', fileSort: 'date', fileGrid: false, folder: '', savedSrc: 'all', memChip: 'all', unlocked: false, lockNext: '', free: { q: '', list: [], loading: false, err: '' }, est: null, pinBuf: '', pinStage: '', pinTmp: '', lockUntil: 0, wrong: 0 };

  // ---------- मीडिया ----------
  const media = () => window.TitviMedia || { put: async () => '', url: async () => '', get: async () => null, del: async () => false };
  async function hashBlob(b) {
    try { if (!crypto.subtle || b.size > 40 * 1048576) return 'n:' + (b.name || '') + ':' + b.size; const h = await crypto.subtle.digest('SHA-256', await b.arrayBuffer()); return Array.from(new Uint8Array(h)).slice(0, 12).map((x) => x.toString(16).padStart(2, '0')).join(''); } catch (e) { return 'n:' + b.size; }
  }
  function pickFiles(accept, opts) {
    return new Promise((res) => {
      const inp = document.createElement('input'); inp.type = 'file'; inp.accept = accept || ''; if (opts && opts.multiple) inp.multiple = true; if (opts && opts.capture) inp.capture = opts.capture;
      inp.onchange = () => res([...(inp.files || [])]); inp.click();
    });
  }
  // नवीन फाइल्स लायब्ररीत
  async function addFiles(files, kindHint, extra) {
    let added = 0;
    for (const f of files) {
      if (f.size > 80 * 1048576) { alert(`"${f.name}" खूप मोठी आहे (८० MB पेक्षा जास्त).`); continue; }
      if (/\.titvi\.json$/i.test(f.name)) { await importPack(f); continue; }
      const hash = await hashBlob(f);
      const dup = D.items.find((x) => x.hash === hash);
      if (dup && !confirm(`"${f.name}" आधीच लायब्ररीत आहे (${dup.title}). तरी पुन्हा जोडायची?`)) continue;
      let mediaId = '';
      try { mediaId = await media().put(f); } catch (e) { alert('फाइल जतन करता आली नाही — फोनमध्ये जागा तपासा.'); continue; }
      const title = f.name.replace(/\.[^.]+$/, '').replace(/[_]+/g, ' ');
      const m = { name: f.name, mime: f.type || '' };
      let kind = kindHint || 'file';
      if (kind === 'auto') kind = (isPdf(m) || isTxt(m) || /\.epub$/i.test(f.name)) ? 'book' : isAud(m) ? 'audio' : 'file';
      if (kind === 'book' && !(isPdf(m) || isTxt(m) || /\.epub$/i.test(f.name))) kind = isAud(m) ? 'audio' : 'file';
      const it = Object.assign({ id: uid('i'), kind, title, name: f.name, mime: f.type || '', size: f.size, mediaId, hash, cat: guessCat(title), added: Date.now(), page: 1, pages: 0 }, extra || {});
      if (kind === 'audio') it.audio = { sub: /ऑडिओबुक|audiobook|भाग|प्रकरण/i.test(title) ? 'audiobook' : /सराव|practice/i.test(title) ? 'practice' : 'lecture', pos: 0, dur: 0, marks: [], chapters: [] };
      D.items.unshift(it); added++;
    }
    save();
    if (added) { toast(`${MR(added)} जोडलं ✓ — योग्य फोल्डरमध्ये ठेवलं`); bgWork(); }
    return added;
  }

  // ---------- PDF (pdf.js) ----------
  const PDFJS = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
  function loadPdfJs() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    return new Promise((res, rej) => { const s = document.createElement('script'); s.src = PDFJS + 'pdf.min.js'; s.onload = () => { window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.js'; res(window.pdfjsLib); }; s.onerror = () => rej(new Error('pdfjs')); document.head.appendChild(s); });
  }
  async function openPdf(mediaId) { const lib = await loadPdfJs(); const b = await media().get(mediaId); if (!b) throw new Error('missing'); return lib.getDocument({ data: await b.arrayBuffer() }).promise; }
  async function makeCover(it, pdf) {
    if (it.cover || !isPdf(it)) return;
    try { const doc = pdf || await openPdf(it.mediaId); const pg = await doc.getPage(1); const vp0 = pg.getViewport({ scale: 1 }); const vp = pg.getViewport({ scale: 150 / vp0.width }); const c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height; await pg.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise; it.cover = c.toDataURL('image/jpeg', 0.7); if (!it.pages) it.pages = doc.numPages; save(); } catch (e) {}
  }
  async function extractText(it, pdf) {
    if (it.textId || !isPdf(it)) return;
    try {
      const doc = pdf || await openPdf(it.mediaId); const n = Math.min(doc.numPages, 400); const pages = [];
      for (let i = 1; i <= n; i++) {
        const tc = await (await doc.getPage(i)).getTextContent(); let lastY = null, out = '';
        tc.items.forEach((x) => { const y = x.transform ? Math.round(x.transform[5]) : 0; if (lastY !== null && Math.abs(y - lastY) > 4) out += '\n'; else if (out && !/\s$/.test(out)) out += ' '; out += x.str; lastY = y; });
        pages.push(out.replace(/[ \t]+/g, ' ').trim());
      }
      it.textId = await media().put(new Blob([JSON.stringify(pages)], { type: 'application/json' })); it.pages = it.pages || doc.numPages; TEXTS.set(it.id, pages); save();
    } catch (e) {}
  }
  const TEXTS = new Map();
  async function textOf(it) {
    if (TEXTS.has(it.id)) return TEXTS.get(it.id);
    if (it.kind === 'note' || it.kind === 'saved') { const a = [it.text || '']; TEXTS.set(it.id, a); return a; }
    if (isTxt(it) && it.mediaId) { const b = await media().get(it.mediaId); const t = b ? await b.text() : ''; const a = []; for (let i = 0; i < t.length; i += 1800) a.push(t.slice(i, i + 1800)); TEXTS.set(it.id, a); return a; }
    if (!it.textId) return null;
    try { const b = await media().get(it.textId); const a = b ? JSON.parse(await b.text()) : null; if (a) TEXTS.set(it.id, a); return a; } catch (e) { return null; }
  }
  // पार्श्वभूमीत कव्हर व मजकूर (हीट गार्ड चालू असेल तर बॅटरी पुरेशी असतानाच)
  let bgBusy = false;
  async function bgWork() {
    if (bgBusy || D.set.lowRam) return; bgBusy = true;
    try {
      if (D.set.heatGuard && navigator.getBattery) { const b = await navigator.getBattery(); if (!b.charging && b.level < 0.3) { bgBusy = false; return; } }
      for (const it of D.items.filter((x) => isPdf(x) && x.mediaId && (!x.cover || !x.textId) && x.size < 30 * 1048576).slice(0, 4)) {
        const doc = await openPdf(it.mediaId).catch(() => null); if (!doc) continue;
        await makeCover(it, doc); await extractText(it, doc); try { doc.destroy(); } catch (e) {}
      }
    } catch (e) {}
    bgBusy = false; if (S.view === 'home' || S.view === 'books') render();
  }

  // ---------- स्कॅन → PDF ----------
  function makePdf(pages) {
    const enc = new TextEncoder(); const chunks = []; let len = 0; const offs = [];
    const push = (x) => { const b = typeof x === 'string' ? enc.encode(x) : x; chunks.push(b); len += b.length; };
    const obj = (num, body) => { offs[num] = len; push(num + ' 0 obj\n' + body + '\nendobj\n'); };
    push('%PDF-1.4\n');
    const n = pages.length;
    obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
    obj(2, `<< /Type /Pages /Kids [${pages.map((_, i) => (3 + 3 * i) + ' 0 R').join(' ')}] /Count ${n} >>`);
    pages.forEach((p, i) => {
      const W = 595, H = Math.round(595 * p.h / p.w), pn = 3 + 3 * i, im = 4 + 3 * i, cn = 5 + 3 * i;
      obj(pn, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /XObject << /Im${i} ${im} 0 R >> >> /Contents ${cn} 0 R >>`);
      offs[im] = len; push(`${im} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${p.w} /Height ${p.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.bytes.length} >>\nstream\n`); push(p.bytes); push('\nendstream\nendobj\n');
      const cs = `q ${W} 0 0 ${H} 0 0 cm /Im${i} Do Q`; obj(cn, `<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`);
    });
    const xref = len, total = 3 + 3 * n;
    let x = `xref\n0 ${total}\n0000000000 65535 f \n`; for (let k = 1; k < total; k++) x += String(offs[k]).padStart(10, '0') + ' 00000 n \n';
    push(x); push(`trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
    return new Blob(chunks, { type: 'application/pdf' });
  }
  function scanImage(file, doc) {
    return new Promise((res) => { const img = new Image(); const u = URL.createObjectURL(file); img.onload = () => { const k = Math.min(1, 1600 / Math.max(img.width, img.height)); const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k); const x = c.getContext('2d'); if (doc) x.filter = 'grayscale(1) contrast(1.45) brightness(1.08)'; x.drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(u); c.toBlob(async (b) => res({ bytes: new Uint8Array(await b.arrayBuffer()), w: c.width, h: c.height, url: URL.createObjectURL(b) }), 'image/jpeg', 0.82); }; img.onerror = () => res(null); img.src = u; });
  }
  const SCAN = { pages: [], files: [], doc: true };
  async function scanAdd() { const fs = await pickFiles('image/*', { capture: 'environment' }); if (!fs.length) return; SCAN.files.push(fs[0]); const p = await scanImage(fs[0], SCAN.doc); if (p) SCAN.pages.push(p); scanSheet(); }
  function scanSheet() {
    sheet('स्कॅन → PDF', `<div class="lb-scan">${SCAN.pages.map((p, i) => `<div class="lb-scanpg"><img src="${p.url}" alt="पान ${MR(i + 1)}"><span>${MR(i + 1)}</span><button class="lb-x" onclick="TL.scanDel(${i})" aria-label="पान काढा">${ic('x', 12)}</button></div>`).join('')}<button class="lb-scanadd" onclick="TL.scanAdd()">${I('scan', 46)}<span>${SCAN.pages.length ? 'पुढचं पान' : 'पहिलं पान काढा'}</span></button></div>
      <label class="lb-check"><input type="checkbox" ${SCAN.doc ? 'checked' : ''} onchange="TL.scanDoc(this.checked)"> दस्तऐवज रंग (काळा-पांढरा, स्पष्ट अक्षरं)</label>
      <input id="lbScanName" class="lb-in" placeholder="PDF चं नाव (उदा. इतिहास नोट्स)" value="स्कॅन ${new Date().toLocaleDateString('mr-IN')}">`, async () => {
      if (!SCAN.pages.length) { alert('आधी किमान एक पान काढा'); return false; }
      const name = (document.getElementById('lbScanName').value || 'स्कॅन').trim();
      const blob = makePdf(SCAN.pages); const f = new File([blob], name + '.pdf', { type: 'application/pdf' });
      SCAN.pages.forEach((p) => URL.revokeObjectURL(p.url)); SCAN.pages = []; SCAN.files = [];
      await addFiles([f], 'file', { scanned: true }); render();
    }, 'PDF बनवा');
  }

  // ---------- चॅट/गटात आलेल्या फाइल्स ----------
  function chatFiles() {
    const out = []; const have = new Set(D.items.map((x) => x.mediaId));
    const scan = (arr, src) => (arr || []).forEach((c) => (c.messages || []).forEach((m) => { if (m.type === 'file' && m.mediaId && !have.has(m.mediaId) && !(D.dismissed || []).includes(m.mediaId)) out.push({ mediaId: m.mediaId, name: m.name || 'फाइल', size: m.size || 0, mime: m.mime || '', who: c.name || '', src }); }));
    try { scan(JSON.parse(localStorage.getItem('titvi_chats_v4') || '[]'), 'chat'); } catch (e) {}
    try { const g = JSON.parse(localStorage.getItem('titvi_groups_v3') || '[]'); (Array.isArray(g) ? g : []).forEach((c) => (c.notes || []).forEach((n) => { if (n.mediaId && !have.has(n.mediaId) && !(D.dismissed || []).includes(n.mediaId)) out.push({ mediaId: n.mediaId, name: (n.title || 'फाइल') + '.pdf', size: n.size || 0, mime: n.mime || 'application/pdf', who: c.name || '', src: 'group' }); })); } catch (e) {}
    return out.reverse();
  }
  function importChatFile(mediaId) {
    const f = chatFiles().find((x) => x.mediaId === mediaId); if (!f) return;
    const title = f.name.replace(/\.[^.]+$/, ''); const m = { name: f.name, mime: f.mime };
    const kind = isPdf(m) || isTxt(m) ? 'book' : isAud(m) ? 'audio' : 'file';
    const it = { id: uid('i'), kind, title, name: f.name, mime: f.mime, size: f.size, mediaId: f.mediaId, hash: 'm:' + f.mediaId, cat: guessCat(title), added: Date.now(), page: 1, pages: 0, src: { from: f.src, who: f.who } };
    if (kind === 'audio') it.audio = { sub: 'lecture', pos: 0, dur: 0, marks: [], chapters: [] };
    D.items.unshift(it); save(); toast('लायब्ररीत जतन केलं ✓'); bgWork();
  }

  // ---------- इतर भागांतून सेव्ह ----------
  window.titviSaveToLibrary = (o) => {
    if (!o) return;
    const it = { id: uid('s'), kind: 'saved', title: (o.title || o.text || 'सेव्ह').slice(0, 80), text: o.text || '', mediaId: o.mediaId || '', img: o.img || '', mime: o.mime || (o.mediaId || o.img ? 'image/jpeg' : ''), stype: o.type || (o.mediaId || o.img ? 'image' : 'text'), opts: o.opts, correct: o.correct, rows: o.rows, src: { from: o.src || 'chat', who: o.who || '' }, added: Date.now(), cat: guessCat(o.text || o.title) };
    D.items.unshift(it); save(); toast('लायब्ररीत सेव्ह केलं ✓');
  };

  // ---------- शीट ----------
  let sheetClose = null;
  function sheet(title, html, onOk, okText, onClose) {
    closeSheet(true); sheetClose = onClose || null;
    const d = document.createElement('div'); d.id = 'lbSheet'; d.className = 'lb-sheet';
    d.innerHTML = `<div class="lb-sbox" onclick="event.stopPropagation()"><div class="lb-handle"></div><div class="lb-sh"><b>${title}</b><button class="lb-x2" onclick="TL.closeSheet()" aria-label="बंद">${ic('x', 18)}</button></div><div class="lb-sbody">${html}</div>${onOk ? `<button class="lb-grad lb-big" id="lbOk">${okText || 'झालं'}</button>` : ''}</div>`;
    d.addEventListener('click', () => closeSheet()); document.body.appendChild(d);
    if (onOk) d.querySelector('#lbOk').onclick = async () => { const r = await onOk(d); if (r !== false) closeSheet(true); };
    return d;
  }
  function closeSheet(silent) { const s = document.getElementById('lbSheet'); if (s) s.remove(); if (sheetClose) { const f = sheetClose; sheetClose = null; if (!silent) f(); } }
  function menu(title, opts) { sheet(title, `<div class="lb-menu">${opts.map((o, i) => `<button class="lb-mi ${o.red ? 'red' : ''}" data-i="${i}">${o.ill ? I(o.ill, 26) : ''}<span>${o.label}</span></button>`).join('')}</div>`); document.querySelectorAll('#lbSheet .lb-mi').forEach((b) => { b.onclick = () => { closeSheet(true); opts[+b.dataset.i].fn(); }; }); }

  // ---------- सामायिक भाग ----------
  const head = (title, sub, ill, right) => `<div class="lb-top"><button class="lb-circ" onclick="TL.back()" aria-label="मागे">${ic('back', 21)}</button>${ill ? I(ill, 38) : ''}<div class="lb-tt"><h1>${title}</h1>${sub ? `<small>${sub}</small>` : ''}</div>${right || ''}</div>`;
  const chip = (on, label, fn, ill) => `<button class="lb-chip ${on ? 'on' : ''} ${ill ? 'wi' : ''}" onclick="${fn}">${ill ? I(ill, 22) : ''}${label}</button>`;
  const cover = (it, w, h) => it.cover ? `<img class="lb-cover" src="${it.cover}" alt="" style="width:${w}px;height:${h}px">` : `<span class="lb-cover gen c${(it.title || '').length % 5}" style="width:${w}px;height:${h}px"><b>${esc((it.title || '').slice(0, 28))}</b></span>`;
  const empty = (ill, t, s, btn) => `<div class="lb-empty">${I(ill, 84)}<b>${t}</b><small>${s}</small>${btn || ''}</div>`;
  const visible = (it) => !it.private || S.unlocked;

  // ---------- १. होम ----------
  function homeView() {
    const items = D.items.filter((x) => !x.private);
    const books = items.filter((x) => x.kind === 'book');
    const cnt = (c) => books.filter((b) => b.cat === c).length;
    const farm = items.filter((x) => x.cat === 'शेती' && (x.kind === 'book' || x.kind === 'file')).length;
    const docs = items.filter((x) => (x.kind === 'file' && !isImg(x) && !isVid(x)) || x.kind === 'note' || x.kind === 'link').length;
    const auds = items.filter((x) => x.kind === 'audio').length;
    const priv = D.items.filter((x) => x.private).length;
    const pinned = items.filter((x) => x.pinned || x.later || (x.kind === 'book' && x.opened && x.page > 1 && x.page < (x.pages || 9e9)) || (x.kind === 'audio' && x.audio && x.audio.pos > 5)).sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || (b.opened || b.added) - (a.opened || a.added)).slice(0, 10);
    const used = D.items.reduce((a, x) => a + (x.size || 0), 0);
    const due = D.cards.filter((c) => (c.due || 0) <= Date.now()).length;
    const card = (cls, ill, w, title, sub, fn, label) => `<button class="lb-fold ${cls}" onclick="${fn}" aria-label="${label || title}"><img class="lb-ill" src="${IMG}${ill}.webp" alt="" style="height:64px;width:${w}px">${''}<b>${title}</b><small>${sub}</small><span class="lb-upr">${ic('upr', 14)}</span></button>`;
    return `<div class="lb-home">
      <div class="lb-htop"><button class="lb-circ" onclick="openTab('chats')" aria-label="मागे">${ic('back', 21)}</button><img src="./img/logo.png" alt="टिटवी" class="lb-logo"><div class="lb-tt"><h1>लायब्ररी</h1><small>पुस्तके, फाइल्स आणि ऑडिओ</small></div>
        <button class="lb-circ" onclick="TL.offlineInfo()" aria-label="ऑफलाइन उपलब्ध">${I('cloud', 28)}<i class="lb-okdot ${navigator.onLine ? '' : 'off'}">${ic('check', 8)}</i></button>
        <button class="lb-grad lb-add" onclick="TL.addSheet()">${ic('plus', 16)}जोडा</button></div>
      <div class="lb-search" onclick="TL.go('search')"><span class="lb-sico">${ic('search', 18)}</span><span class="lb-sph">नाव, टॅग, तारीख किंवा आतला मजकूर…</span><button class="lb-micb" onclick="event.stopPropagation();TL.voiceSearch()" aria-label="बोलून शोधा">${I('mic', 26)}</button></div>
      <div class="lb-chips">${chip(true, 'पुस्तके', "TL.go('books')", 'ebook')}${chip(false, 'सेव्ह केलेले', "TL.go('saved')", 'bmk')}${chip(false, 'फाइल्स', "TL.go('files')", 'folder')}${chip(false, 'ऑडिओ', "TL.go('audio')", 'music')}${chip(false, 'आठवणी', "TL.openMemories()", 'photo')}</div>
      <div class="lb-sec">${ic('pin', 17, 'style="color:#7c3aed"')}<b>पिन केलेले व नंतर वाचा</b><button class="lb-link" onclick="TL.go('books')">सर्व पहा ›</button></div>
      ${pinned.length ? `<div class="lb-pinrow">${pinned.map((x) => `<button class="lb-pin" onclick="TL.open('${x.id}')">${x.kind === 'audio' ? `<span class="lb-pinaud">${I('music', 40)}</span>` : cover(x, 46, 66)}<span class="lb-pint"><b>${esc(x.title)}</b>${x.kind === 'audio' ? `<small>${x.audio.dur ? MR(Math.max(0, Math.round((x.audio.dur - x.audio.pos) / 60))) + ' मि. उरले' : 'ऐकायचं बाकी'}</small>` : x.pages ? `<small>${MR(Math.round((x.page / x.pages) * 100))}% वाचले</small><i class="lb-bar"><i style="width:${Math.round((x.page / x.pages) * 100)}%"></i></i>` : `<small>${x.later ? 'नंतर वाचा' : 'नवीन'}</small>`}${x.later ? '<em>नंतर</em>' : x.pinned ? '<em class="p">पिन</em>' : ''}</span></button>`).join('')}</div>`
        : `<button class="lb-pinempty" onclick="TL.addSheet()">${I('ebook', 44)}<span><b>पहिलं पुस्तक जोडा</b><small>फोनमधली PDF, नोट्स किंवा ऑडिओ — इंटरनेटशिवाय वाचा</small></span></button>`}
      <div class="lb-sec">${I('folder', 20)}<b>स्मार्ट ऑटो-फोल्डर्स</b><small>आपोआप वर्गीकरण</small></div>
      <div class="lb-folds">
        ${card('f1', 'x_books', 88, 'मराठी साहित्य', MR(cnt('साहित्य')) + ' पुस्तके • कादंबरी, कथा', "TL.books('साहित्य')")}
        ${card('f2', 'target', 64, 'स्पर्धा परीक्षा', MR(cnt('स्पर्धा')) + ' पुस्तके • चालू घडामोडी', "TL.books('स्पर्धा')")}
        ${card('f3', 'sprout', 64, 'शेतीविषयक', MR(farm) + ' मार्गदर्शिका • बाजारभाव', "TL.books('शेती')")}
        ${card('f4', 'pdf', 64, 'PDF व नोट्स', MR(docs) + ' फाइल्स • स्वतःच्या नोट्स', "TL.files('docs')")}
        ${card('f5', 'x_phones', 110, 'ऑडिओ व लेक्चर्स', MR(auds) + ' फाइल्स • व्हॉईस नोट्स', "TL.go('audio')")}
        ${card('f6', 'lock', 64, 'खाजगी फोल्डर', (priv ? MR(priv) + ' • ' : '') + 'PIN लॉक • आठवणी, कागदपत्रे', "TL.openPrivate()")}
      </div>
      <div class="lb-sec">${I('ai', 20)}<b>अभ्यास साधने</b></div>
      <div class="lb-tools">
        <button class="lb-tool" onclick="TL.go('cards')">${I('target', 40)}<b>आजचं रिविजन</b><small>${due ? MR(due) + ' कार्ड्स देय' : MR(D.cards.length) + ' फ्लॅशकार्ड्स'}</small></button>
        <button class="lb-tool" onclick="TL.go('focus')">${I('hour', 40)}<b>वाचन फोकस</b><small>${I('flame', 14, 'vertical-align:-2px')} ${MR(streak())} दिवस स्ट्रीक</small></button>
        <button class="lb-tool" onclick="TL.notes('')">${I('note', 40)}<b>माझ्या नोट्स</b><small>${MR(D.notes.filter((n) => n.type !== 'bookmark').length)} हायलाइट्स व नोट्स</small></button>
      </div>
      <div class="lb-store"><div><b>${fmtSize(used)} वापरले${S.est ? ' • ' + fmtSize(Math.max(0, S.est.quota - S.est.usage)) + ' मोकळे' : ''}</b><i class="lb-sbar">${storeBar()}</i><small>${MR(D.items.filter((x) => x.mediaId).length)} फाइल्स ऑफलाइन उपलब्ध</small></div><button class="lb-clean" onclick="TL.go('storage')">${I('clean', 34)}कॅशे साफ करा</button></div>
    </div>`;
  }
  function storeBar() {
    const s = sizes(); const tot = Math.max(1, s.books + s.audio + s.files + s.mem);
    const w = (v) => Math.max(v ? 3 : 0, Math.round(v / tot * 100));
    return `<i style="width:${w(s.books)}%;background:#7c3aed"></i><i style="width:${w(s.audio)}%;background:#0d9488"></i><i style="width:${w(s.files)}%;background:#d97706"></i><i style="width:${w(s.mem)}%;background:#e11d48"></i>`;
  }
  function sizes() {
    const s = { books: 0, audio: 0, files: 0, mem: 0 };
    D.items.forEach((x) => { const z = x.size || 0; if (x.kind === 'book') s.books += z; else if (x.kind === 'audio') s.audio += z; else s.files += z; });
    try { s.mem = JSON.parse(localStorage.getItem(MEM_KEY) || '[]').length * 180 * 1024; } catch (e) {}
    return s;
  }

  // ---------- २. + जोडा ----------
  function addSheet() {
    const cf = chatFiles();
    const tile = (ill, label, fn, isNew) => `<button class="lb-tile" onclick="TL.closeSheet(true);${fn}">${isNew ? '<em>नवीन</em>' : ''}${I(ill, 52)}<span>${label}</span></button>`;
    sheet('लायब्ररीत जोडा', `<small class="lb-ssub">पुस्तक, फाइल, ऑडिओ किंवा नोट</small>
      <div class="lb-tiles">${tile('ebook', 'PDF / ई-बुक', "TL.addKind('book')")}${tile('scan', 'स्कॅन → PDF', 'TL.scanAdd()', 1)}${tile('photo', 'फोटो / व्हिडिओ', "TL.addKind('media')")}${tile('music', 'ऑडिओ फाइल', "TL.addKind('audio')")}
        ${tile('mic', 'व्हॉईस नोट', 'TL.recordVoice()')}${tile('note', 'नोट लिहा', 'TL.noteEditor()')}${tile('link', 'लिंक सेव्ह', 'TL.linkSave()', 1)}${tile('lock', 'खाजगीत ठेवा', 'TL.addPrivate()')}</div>
      ${cf.length ? `<div class="lb-cf"><div class="h">${I('ai', 22)}<b>चॅटमधून आलेल्या फाइल्स</b><span>${MR(cf.length)} नवीन</span></div><small>गट व चॅटमध्ये आलेल्या फाइल्स सापडल्या. एक टॅप करा आणि लायब्ररीत जतन करा.</small>
        ${cf.slice(0, 3).map((f) => `<div class="lb-cfrow">${isPdf(f) ? I('pdf', 36) : isAud(f) ? I('music', 36) : I('folder', 36)}<div><b>${esc(f.name)}</b><small>${esc(f.who)} • ${fmtSize(f.size)}</small></div><button class="lb-pill on" onclick="TL.importChat('${f.mediaId}')">जतन</button></div>`).join('')}</div>` : ''}
      <div class="lb-foot">${I('folder', 22)}जोडल्यावर टिटवी स्वतः योग्य फोल्डरमध्ये ठेवेल</div>`);
  }
  async function addKind(k) {
    const acc = { book: 'application/pdf,.pdf,.epub,.txt,text/plain', media: 'image/*,video/*', audio: 'audio/*' }[k];
    const fs = await pickFiles(acc, { multiple: true }); if (!fs.length) return;
    await addFiles(fs, k === 'book' ? 'book' : k === 'audio' ? 'audio' : 'file'); render();
  }
  function noteEditor(id) {
    const it = id ? byId(id) : null;
    sheet(it ? 'नोट' : 'नवीन नोट', `<input id="lbNT" class="lb-in" placeholder="शीर्षक" value="${esc(it ? it.title : '')}"><textarea id="lbNB" class="lb-in" rows="8" placeholder="इथे लिहा…">${esc(it ? it.text : '')}</textarea><div class="lb-row"><button class="lb-pill" onclick="TL.dictate('lbNB')">${I('mic', 20)} बोलून लिहा</button></div>`, () => {
      const t = document.getElementById('lbNT').value.trim(), b = document.getElementById('lbNB').value.trim(); if (!t && !b) return false;
      if (it) { it.title = t || b.slice(0, 40); it.text = b; it.size = b.length * 2; TEXTS.delete(it.id); } else D.items.unshift({ id: uid('n'), kind: 'note', title: t || b.slice(0, 40), text: b, size: b.length * 2, cat: guessCat(t + ' ' + b), added: Date.now() });
      save(); toast('नोट जतन ✓'); render();
    }, 'जतन करा');
  }
  function linkSave() {
    sheet('लिंक सेव्ह करा', `<input id="lbLU" class="lb-in" placeholder="https://…" inputmode="url"><input id="lbLT" class="lb-in" placeholder="नाव (उदा. भरती जाहिरात)">`, () => {
      let u = document.getElementById('lbLU').value.trim(); if (!u) return false; if (!/^https?:\/\//i.test(u)) u = 'https://' + u;
      const t = document.getElementById('lbLT').value.trim() || u.replace(/^https?:\/\//, '').slice(0, 50);
      D.items.unshift({ id: uid('l'), kind: 'link', title: t, url: u, cat: guessCat(t + u), added: Date.now(), later: true }); save(); toast('लिंक सेव्ह ✓ — "नंतर वाचा" मध्ये'); render();
    }, 'सेव्ह करा');
  }
  async function addPrivate() {
    if (!D.set.pinHash) { toast('आधी PIN ठरवा'); S.lockNext = 'addPrivate'; S.pinStage = 'new1'; go('lock'); return; }
    if (!S.unlocked) { S.lockNext = 'addPrivate'; S.pinStage = 'unlock'; go('lock'); return; }
    const fs = await pickFiles('', { multiple: true }); if (!fs.length) return; await addFiles(fs, 'auto', { private: true }); if (S.view !== 'private') go('private'); else render();
  }
  // व्हॉईस नोट (नंतर नोट्स/पुस्तकाशी जोडता येते)
  let rec = null;
  async function recordVoice(cb) {
    if (!navigator.mediaDevices || !window.MediaRecorder) { alert('या फोनमध्ये रेकॉर्डिंग चालत नाही.'); return; }
    let stream; try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { alert('मायक्रोफोनची परवानगी मिळाली नाही. फोन सेटिंग्जमध्ये टिटवीला मायक्रोफोन परवानगी द्या.'); return; }
    const chunks = []; const r = new MediaRecorder(stream); r.ondataavailable = (e) => e.data.size && chunks.push(e.data); const t0 = Date.now(); rec = { r, stream };
    let tm = setInterval(() => { const el = document.getElementById('lbRecT'); if (el) { const s = Math.round((Date.now() - t0) / 1000); el.textContent = MR(Math.floor(s / 60)) + ':' + MR(String(s % 60).padStart(2, '0')); } if (Date.now() - t0 > 600000) stop(); }, 300);
    const stop = () => { clearInterval(tm); try { r.state !== 'inactive' && r.stop(); } catch (e) {} };
    r.onstop = async () => {
      stream.getTracks().forEach((t) => t.stop()); rec = null;
      const blob = new Blob(chunks, { type: r.mimeType || 'audio/webm' }); const dur = (Date.now() - t0) / 1000;
      if (dur < 1) { closeSheet(true); return; }
      const mediaId = await media().put(blob);
      if (cb) { closeSheet(true); cb({ mediaId, dur, size: blob.size, mime: blob.type }); return; }
      const title = (document.getElementById('lbRecN') || {}).value || ('व्हॉईस नोट ' + new Date().toLocaleString('mr-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }));
      D.items.unshift({ id: uid('v'), kind: 'audio', title, name: title + '.webm', mime: blob.type, size: blob.size, mediaId, cat: guessCat(title), added: Date.now(), audio: { sub: 'voice', pos: 0, dur, marks: [], chapters: [] } }); save(); closeSheet(true); toast('व्हॉईस नोट जतन ✓'); render();
    };
    r.start();
    sheet('रेकॉर्डिंग सुरू…', `<div class="lb-rec"><span class="lb-recdot"></span><b id="lbRecT">०:००</b></div>${cb ? '' : '<input id="lbRecN" class="lb-in" placeholder="नाव (ऐच्छिक)">'}<button class="lb-grad lb-big" onclick="TL.stopRec()">थांबवा व जतन करा</button>`, null, null, () => { stop(); });
    TL.stopRec = stop;
  }
  function dictate(id) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { toast('बोलून लिहिण्याची सोय नाही — कीबोर्डवरील 🎤 वापरा'); document.getElementById(id)?.focus(); return; }
    const r = new SR(); r.lang = 'mr-IN'; r.onresult = (e) => { const el = document.getElementById(id); if (el) { el.value = (el.value + ' ' + e.results[0][0].transcript).trim(); el.dispatchEvent(new Event('input')); } }; r.onerror = () => toast('आवाज ओळखता आला नाही'); r.start(); toast('बोला…');
  }

  // ---------- ३. शोध ----------
  let sTimer = null;
  function searchView() {
    const types = [['all', 'सगळे'], ['book', 'पुस्तकांत'], ['note', 'नोट्स'], ['audio', 'ऑडिओ'], ['file', 'फाइल्स']];
    const dates = { any: 'कधीही', today: 'आज', week: 'या आठवड्यात', month: 'या महिन्यात' };
    return `<div class="lb-pg">
      <div class="lb-top"><button class="lb-circ" onclick="TL.back()" aria-label="मागे">${ic('back', 21)}</button>
        <label class="lb-sfield"><span class="lb-sico">${ic('search', 18)}</span><span class="sr">शोधा</span><input id="lbQ" value="${esc(S.q)}" placeholder="नाव, टॅग, तारीख किंवा मजकूर…" oninput="TL.qIn(this.value)" autocomplete="off">${S.q ? `<button class="lb-x" onclick="TL.qIn('');document.getElementById('lbQ').value=''" aria-label="पुसा">${ic('x', 14)}</button>` : ''}</label>
        <button class="lb-grad lb-micc" onclick="TL.voiceSearch()" aria-label="बोलून शोधा">${ic('mic', 20)}</button></div>
      <div class="lb-chips">${types.map(([k, l]) => chip(S.qType === k, l + (S.qCounts ? ' ' + MR(S.qCounts[k] || 0) : ''), `TL.qType('${k}')`)).join('')}</div>
      <div class="lb-row pad"><button class="lb-dash" onclick="TL.qTagPick()">${I('tag', 20)}टॅग: ${S.qTag ? catName(S.qTag) : 'सगळे'} ▾</button><button class="lb-dash" onclick="TL.qDatePick()">${I('cal', 20)}तारीख: ${dates[S.qDate]} ▾</button></div>
      <div id="lbSRes">${S.q ? '<div class="lb-load">शोधत आहे…</div>' : recentHtml()}</div></div>`;
  }
  const recentHtml = () => `<div class="lb-recent">${(D.set.recent || []).length ? 'अलीकडचे शोध:' + D.set.recent.map((r) => `<button class="lb-pill" onclick="TL.qSet('${esc(r).replace(/'/g, '')}')">${esc(r)}</button>`).join('') : '<div class="lb-hint">पुस्तकाचं नाव, लेखक, टॅग (उदा. शेती), तारीख किंवा पुस्तकाच्या आतला कोणताही शब्द शोधा. एकदा उघडलेल्या PDF च्या आतलाही मजकूर सापडतो.</div>'}</div>`;
  async function runSearch() {
    const box = document.getElementById('lbSRes'); if (!box) return;
    const q = S.q.trim().toLowerCase(); if (!q) { S.qCounts = null; box.innerHTML = recentHtml(); return; }
    const now = Date.now(); const inDate = (t) => S.qDate === 'any' || (S.qDate === 'today' && dayKey(t) === dayKey()) || (S.qDate === 'week' && now - t < 7 * DAY) || (S.qDate === 'month' && now - t < 31 * DAY);
    const pool = D.items.filter((x) => visible(x) && (!S.qTag || x.cat === S.qTag) && inDate(x.added));
    const mark = (s) => esc(s).replace(new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), (m) => `<mark>${m}</mark>`);
    const snip = (t, i) => { const a = Math.max(0, i - 40); return (a ? '…' : '') + t.slice(a, i + q.length + 70).replace(/\s+/g, ' ') + '…'; };
    const inText = [];
    for (const it of pool.filter((x) => x.kind === 'book' || x.kind === 'note' || isPdf(x))) {
      const pages = await textOf(it); if (!pages) continue;
      for (let p = 0; p < pages.length && inText.length < 30; p++) { const t = pages[p] || ''; const i = t.toLowerCase().indexOf(q); if (i >= 0) inText.push({ it, p: p + 1, s: snip(t, i) }); }
    }
    const titleHit = pool.filter((x) => (x.title + ' ' + (x.name || '') + ' ' + catName(x.cat) + ' ' + (x.text || '') + ' ' + new Date(x.added).toLocaleDateString('mr-IN')).toLowerCase().includes(q));
    const notes = D.notes.filter((n) => ((n.text || '') + ' ' + (n.note || '') + ' ' + (n.q || '')).toLowerCase().includes(q) && (!byId(n.itemId) || visible(byId(n.itemId))));
    const aud = pool.filter((x) => x.kind === 'audio' && (x.title.toLowerCase().includes(q) || (x.audio.marks || []).some((m) => (m.label || '').toLowerCase().includes(q)) || (x.audio.chapters || []).some((c) => (c.title || '').toLowerCase().includes(q)) || D.notes.some((n) => n.itemId === x.id && (n.text || '').toLowerCase().includes(q))));
    const files = titleHit.filter((x) => x.kind === 'file' || x.kind === 'link' || x.kind === 'saved');
    S.qCounts = { all: inText.length + titleHit.length + notes.length + aud.length, book: inText.length + titleHit.filter((x) => x.kind === 'book').length, note: notes.length + titleHit.filter((x) => x.kind === 'note').length, audio: aud.length, file: files.length };
    document.querySelectorAll('.lb-pg .lb-chips .lb-chip').forEach((b, i) => { const k = ['all', 'book', 'note', 'audio', 'file'][i]; b.textContent = ['सगळे', 'पुस्तकांत', 'नोट्स', 'ऑडिओ', 'फाइल्स'][i] + ' ' + MR(S.qCounts[k] || 0); });
    const T = S.qType; let h = '';
    const books = titleHit.filter((x) => x.kind === 'book' || x.kind === 'note');
    if ((T === 'all' || T === 'book') && (inText.length || books.length)) h += `<div class="lb-sec">${I('ebook', 24)}<b>पुस्तकांत व नावांत</b></div><div class="lb-list">${books.map((x) => `<button class="lb-li" onclick="TL.open('${x.id}')">${cover(x, 36, 52)}<div><b>${mark(x.title)}</b><small>${catName(x.cat)} • ${ago(x.added)}</small></div></button>`).join('')}${inText.map((r) => `<button class="lb-li" onclick="TL.open('${r.it.id}',${r.p})">${cover(r.it, 36, 52)}<div><b>${esc(r.it.title)} • पान ${MR(r.p)}</b><small class="snip">${mark(r.s)}</small></div></button>`).join('')}</div>`;
    if ((T === 'all' || T === 'note') && notes.length) h += `<div class="lb-sec">${I('note', 24)}<b>तुमचे हायलाइट्स व नोट्स</b></div>${notes.slice(0, 20).map((n) => `<button class="lb-hl" onclick="TL.open('${n.itemId}',${n.page || 1})"><span>“${mark(n.text || n.q || '')}”</span>${n.note ? `<small>नोट: ${mark(n.note)}</small>` : ''}<small>${esc((byId(n.itemId) || {}).title || '')}${n.page ? ' • पान ' + MR(n.page) : ''}</small></button>`).join('')}`;
    if ((T === 'all' || T === 'audio') && aud.length) h += `<div class="lb-sec">${I('music', 24)}<b>ऑडिओ (नाव, बुकमार्क, नोट्स)</b></div><div class="lb-list">${aud.map((x) => `<button class="lb-li" onclick="TL.open('${x.id}')">${I(x.audio.sub === 'voice' ? 'mic' : 'music', 40)}<div><b>${mark(x.title)}</b><small>${MR(Math.round((x.audio.dur || 0) / 60))} मि.</small></div></button>`).join('')}</div>`;
    if ((T === 'all' || T === 'file') && files.length) h += `<div class="lb-sec">${I('folder', 24)}<b>फाइल्स, लिंक्स व सेव्ह</b></div><div class="lb-list">${files.map((x) => `<button class="lb-li" onclick="TL.open('${x.id}')">${fileIcon(x, 40)}<div><b>${mark(x.title)}</b><small>${fmtSize(x.size)} • ${ago(x.added)}</small></div></button>`).join('')}</div>`;
    box.innerHTML = h || `<div class="lb-load">“${esc(S.q)}” सापडलं नाही. PDF च्या आतला मजकूर शोधायला ते पुस्तक एकदा उघडा.</div>`;
  }
  function qIn(v) { S.q = v; clearTimeout(sTimer); sTimer = setTimeout(() => { runSearch(); if (v.trim().length > 2) { D.set.recent = [v.trim()].concat((D.set.recent || []).filter((r) => r !== v.trim())).slice(0, 6); save(); } }, 350); }
  function voiceSearch() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (S.view !== 'search') go('search');
    if (!SR) { toast('बोलून शोधण्याची सोय नाही — कीबोर्डवरील 🎤 वापरा'); setTimeout(() => document.getElementById('lbQ')?.focus(), 100); return; }
    const r = new SR(); r.lang = 'mr-IN'; r.onresult = (e) => { const v = e.results[0][0].transcript; S.q = v; const el = document.getElementById('lbQ'); if (el) el.value = v; runSearch(); }; r.onerror = () => toast('आवाज ओळखता आला नाही'); r.start(); toast('बोला…');
  }

  // ---------- ४. पुस्तक कपाट ----------
  function booksView() {
    let list = D.items.filter((x) => x.kind === 'book' && visible(x) && !x.private);
    if (S.bookCat !== 'all' && S.bookCat !== 'free') list = list.filter((x) => x.cat === S.bookCat);
    const sorts = { recent: (a, b) => (b.opened || b.added) - (a.opened || a.added), name: (a, b) => a.title.localeCompare(b.title, 'mr'), progress: (a, b) => (b.pages ? b.page / b.pages : 0) - (a.pages ? a.page / a.pages : 0) };
    list.sort(sorts[S.bookSort]);
    const all = D.items.filter((x) => x.kind === 'book' && !x.private);
    const now = all.filter((x) => x.opened).sort((a, b) => b.opened - a.opened)[0];
    const chips = chip(S.bookCat === 'all', 'सगळी', "TL.bookCat('all')") + CATS.map(([k, l, ill]) => chip(S.bookCat === k, l, `TL.bookCat('${k}')`, ill)).join('') + chip(S.bookCat === 'free', 'मोफत (इंटरनेट)', "TL.bookCat('free')", 'cloud');
    const tints = ['t1', 't2', 't3', 't4'];
    let body = '';
    if (S.bookCat === 'free') body = freeHtml();
    else {
      if (now && S.bookCat === 'all') {
        const pct = now.pages ? Math.round(now.page / now.pages * 100) : 0;
        body += `<div class="lb-sec">${I('flame', 22)}<b>आता वाचत आहात</b></div><div class="lb-now">${cover(now, 98, 150)}<div><b class="t">${esc(now.title)}</b><small>${catName(now.cat)}${now.pages ? ' • ' + MR(now.pages) + ' पानं' : ''}</small><i class="lb-bar big"><i style="width:${pct}%"></i></i><small>${MR(pct)}% • पान ${MR(now.page || 1)}${now.pages ? ' / ' + MR(now.pages) : ''}</small><span class="lb-off">${ic('check', 12)} ऑफलाइन</span><button class="lb-pbtn" onclick="TL.open('${now.id}')">पुढे वाचा ${ic('back', 15, 'style="transform:rotate(180deg)"')}</button></div></div>`;
      }
      body += `<div class="lb-sec">${I('ebook', 22)}<b>तुमचं पुस्तक कपाट</b><small>${MR(list.length)}</small></div>`;
      body += list.length ? `<div class="lb-shelf">${list.map((x, i) => { const pct = x.pages ? Math.round(x.page / x.pages * 100) : 0; return `<div class="lb-bk ${tints[i % 4]}"><button class="lb-bkm" onclick="TL.open('${x.id}')">${cover(x, 62, 94)}<span><b>${esc(x.title)}</b><small>${catName(x.cat)}${x.pinned ? ' • पिन' : ''}</small><small class="pc">${x.pages ? MR(pct) + '% वाचले' : 'नवीन'}</small><i class="lb-bar"><i style="width:${pct}%"></i></i></span></button><button class="lb-dots" onclick="TL.itemMenu('${x.id}')" aria-label="पर्याय">${ic('more', 18)}</button></div>`; }).join('')}</div>`
        : empty('ebook', S.bookCat === 'all' ? 'अजून पुस्तकं नाहीत' : catName(S.bookCat) + ' मध्ये अजून काही नाही', 'फोनमधली PDF / ई-बुक जोडा — ॲपमध्येच वाचा, हायलाइट करा, ऐका.', `<button class="lb-grad lb-pbtn" onclick="TL.addKind('book')">${ic('plus', 16)} PDF जोडा</button>`);
      body += `<button class="lb-lowram ${D.set.lowRam ? 'on' : ''}" onclick="TL.toggleSet('lowRam')">${I('heat', 40)}<span><b>लो-रॅम मोड ${D.set.lowRam ? 'चालू' : 'बंद'}</b><small>मोठी PDF पानानुसार उघडते, फोन अडकत नाही</small></span><i class="lb-sw ${D.set.lowRam ? 'on' : ''}"><i></i></i></button>`;
    }
    return `<div class="lb-pg">${head('पुस्तके', MR(all.length) + ' पुस्तके • सगळी ऑफलाइन', 'ebook', `<button class="lb-circ" onclick="TL.bookSortPick()" aria-label="क्रम">${ic('filter', 20)}</button><button class="lb-grad lb-add" onclick="TL.addKind('book')">${ic('plus', 15)}PDF</button>`)}<div class="lb-chips">${chips}</div>${body}</div>`;
  }
  function freeHtml() {
    const F = S.free;
    return `<form class="lb-sfield wide" onsubmit="event.preventDefault();TL.freeSearch(document.getElementById('lbFQ').value)"><span class="lb-sico">${ic('search', 18)}</span><span class="sr">मोफत पुस्तक शोधा</span><input id="lbFQ" value="${esc(F.q)}" placeholder="पुस्तक किंवा लेखक (इंग्रजीत)…"><button class="lb-pill on" type="submit">शोधा</button></form>
      <div class="lb-hint">Project Gutenberg ची ७०,००० पेक्षा जास्त मोफत व कायदेशीर पुस्तकं (बहुतेक इंग्रजी अभिजात). इंटरनेट लागते.</div>
      ${F.err ? `<div class="lb-load">${esc(F.err)}</div>` : ''}${F.loading ? '<div class="lb-load">पुस्तकं आणत आहे…</div>' : `<div class="lb-list">${F.list.map((b) => `<a class="lb-li" href="${esc(b.read)}" target="_blank" rel="noopener">${b.cover ? `<img class="lb-cover" src="${esc(b.cover)}" alt="" style="width:40px;height:58px" loading="lazy">` : I('ebook', 40)}<div><b>${esc(b.title)}</b><small>${esc(b.author)}${b.lang ? ' • ' + esc(b.lang) : ''}</small></div>${ic('upr', 16)}</a>`).join('')}</div>`}`;
  }
  async function freeSearch(q) {
    const F = S.free; F.q = (q || '').trim(); F.loading = true; F.err = ''; render();
    try { const j = await (await fetch('https://gutendex.com/books/?' + (F.q ? 'search=' + encodeURIComponent(F.q) : 'sort=popular'))).json(); F.list = (j.results || []).slice(0, 30).map((b) => ({ title: b.title, author: (b.authors && b.authors[0] && b.authors[0].name) || '', cover: b.formats && b.formats['image/jpeg'], read: `https://www.gutenberg.org/ebooks/${b.id}.html.images`, lang: (b.languages || []).join(', ') })); if (!F.list.length) F.err = 'सापडलं नाही. इंग्रजीत शोधा (उदा. Tagore, Gandhi).'; } catch (e) { F.err = 'इंटरनेटवरून आणता आलं नाही.'; }
    F.loading = false; render();
  }

  // ---------- आयटम मेनू ----------
  function itemMenu(id) {
    const it = byId(id); if (!it) return;
    const opts = [];
    if (it.kind !== 'saved') opts.push({ label: it.pinned ? 'पिन काढा' : 'वर पिन करा', ill: 'bmk', fn: () => { it.pinned = !it.pinned; save(); render(); } });
    opts.push({ label: it.later ? '"नंतर वाचा" मधून काढा' : 'नंतर वाचा / ऐका', ill: 'hour', fn: () => { it.later = !it.later; save(); render(); toast(it.later ? 'नंतर वाचा रांगेत ✓' : 'रांगेतून काढलं'); } });
    if (it.kind === 'book' || it.kind === 'file') opts.push({ label: 'श्रेणी बदला (' + catName(it.cat) + ')', ill: 'tag', fn: () => menu('श्रेणी', CATS.map(([k, l, ill]) => ({ label: l, ill, fn: () => { it.cat = k; save(); render(); } }))) });
    if (it.kind === 'book' && isPdf(it)) opts.push({ label: 'नोट्स व हायलाइट्स', ill: 'note', fn: () => notesOf(it.id) });
    opts.push({ label: 'नाव बदला', ill: 'note', fn: () => { const n = prompt('नवीन नाव:', it.title); if (n && n.trim()) { it.title = n.trim(); save(); render(); } } });
    if (it.kind === 'file' || it.kind === 'book') opts.push({ label: 'फोल्डरमध्ये हलवा', ill: 'folder', fn: () => folderPick(it) });
    opts.push({ label: it.private ? 'खाजगीतून बाहेर काढा' : 'खाजगी फोल्डरमध्ये हलवा', ill: 'lock', fn: () => { if (!it.private && !D.set.pinHash) { toast('आधी PIN ठरवा'); S.pinStage = 'new1'; go('lock'); return; } it.private = !it.private; save(); render(); toast(it.private ? 'खाजगीत हलवलं 🔒' : 'बाहेर काढलं'); } });
    if (it.mediaId || it.text || it.url) opts.push({ label: 'चॅटमध्ये शेअर करा', ill: 'chat', fn: () => share({ item: it }) });
    if (it.mediaId) opts.push({ label: 'फोनमध्ये सेव्ह करा', ill: 'cloud', fn: () => download(it) });
    opts.push({ label: 'लायब्ररीतून काढा', ill: 'dup', red: true, fn: () => removeItem(it) });
    menu(esc(it.title), opts);
  }
  async function removeItem(it, silent) {
    if (!silent && !confirm(`"${it.title}" काढायचं? फोनमधूनही ही प्रत जाईल.`)) return;
    D.items = D.items.filter((x) => x !== it); D.notes = D.notes.filter((n) => n.itemId !== it.id); D.cards = D.cards.filter((c) => c.itemId !== it.id);
    const sharedUse = it.mediaId && (it.src || D.items.some((x) => x.mediaId === it.mediaId));
    if (it.mediaId && !sharedUse) media().del(it.mediaId); if (it.textId) media().del(it.textId);
    TEXTS.delete(it.id); save(); if (!silent) { toast('काढलं'); render(); }
  }
  async function download(it) { const u = await media().url(it.mediaId); if (!u) { toast('फाइल सापडली नाही'); return; } const a = document.createElement('a'); a.href = u; a.download = it.name || (it.title + (isPdf(it) ? '.pdf' : '')); a.click(); toast('फोनमध्ये सेव्ह करत आहे…'); }
  function folderPick(it) {
    const opts = D.folders.map((f) => ({ label: f.name, ill: 'folder', fn: () => { it.folder = f.id; save(); render(); toast('हलवलं ✓'); } }));
    opts.push({ label: '+ नवीन फोल्डर', ill: 'folderg', fn: () => { const n = prompt('फोल्डरचं नाव:'); if (n && n.trim()) { const f = { id: uid('d'), name: n.trim() }; D.folders.push(f); it.folder = f.id; save(); render(); } } });
    if (it.folder) opts.push({ label: 'फोल्डरमधून काढा', ill: 'dup', fn: () => { it.folder = ''; save(); render(); } });
    menu('फोल्डर निवडा', opts);
  }

  // ---------- उघडा ----------
  async function open(id, page) {
    const it = byId(id); if (!it) return;
    if (it.private && !S.unlocked) { S.lockNext = 'open:' + id; S.pinStage = 'unlock'; go('lock'); return; }
    it.opened = Date.now(); save();
    if (it.kind === 'book' || (it.kind === 'file' && (isPdf(it) || isTxt(it)))) { if (/\.epub$/i.test(it.name || '')) { download(it); toast('EPUB फोनच्या ई-बुक ॲपमध्ये उघडा'); return; } if (TL.openReader) TL.openReader(it, page); return; }
    if (it.kind === 'audio') { S.audioId = it.id; if (TL.playAudio) TL.playAudio(it); go('audio'); return; }
    if (it.kind === 'note') { noteEditor(it.id); return; }
    if (it.kind === 'link') { window.open(it.url, '_blank', 'noopener'); it.later = false; save(); return; }
    if (it.kind === 'saved') { savedOpen(it); return; }
    if (isImg(it)) { if (window.openMediaFull) window.openMediaFull(it.mediaId); return; }
    if (isVid(it)) { const u = await media().url(it.mediaId); sheet(esc(it.title), `<video class="lb-video" src="${u}" controls playsinline autoplay></video>`); return; }
    download(it);
  }

  // ---------- १२. सेव्ह केलेले ----------
  function chBookmarks() {
    try {
      const bm = JSON.parse(localStorage.getItem('titvi_ch_bookmarks') || '[]'); const chs = JSON.parse(localStorage.getItem('titvi_channels_v2') || '[]');
      return bm.map((b) => { const c = (Array.isArray(chs) ? chs : []).find((x) => x.id === b.ch); if (!c) return null; const p = b.pid ? (c.posts || []).find((x) => x.id === b.pid) : null; const n = b.note ? (c.notes || []).find((x) => x.id === b.note) : null; const o = p || n; if (!o) return null; return { id: 'cb_' + (b.pid || b.note), kind: 'saved', virtual: true, title: o.title || o.text || o.q || 'पोस्ट', text: o.text || o.body || o.q || o.title || '', stype: o.type === 'quiz' || o.type === 'poll' ? 'quiz' : o.mediaId ? 'pdf' : 'text', opts: o.options, correct: o.answer != null ? o.answer : o.correct, mediaId: o.mediaId || '', mime: o.mime || '', src: { from: 'channel', who: c.name }, added: b.time || Date.now(), cat: guessCat(o.text || o.title) }; }).filter(Boolean);
    } catch (e) { return []; }
  }
  function savedView() {
    const all = D.items.filter((x) => x.kind === 'saved').concat(chBookmarks());
    const srcs = [['all', 'सगळे', ''], ['chat', 'चॅट', 'chat'], ['group', 'गट', 'group'], ['channel', 'चॅनल', 'mega'], ['reel', 'रील्स', 'clap'], ['status', 'स्टेटस', 'ring']];
    const list = all.filter((x) => S.savedSrc === 'all' || (x.src && x.src.from === S.savedSrc)).sort((a, b) => b.added - a.added);
    const tags = {}; all.forEach((x) => { const t = catName(x.cat); tags[t] = (tags[t] || 0) + 1; });
    const cols = [[], []]; list.forEach((x, i) => cols[i % 2].push(x));
    const card = (x) => {
      const src = `<span class="lb-src">${{ chat: 'चॅट', group: 'गट', channel: 'चॅनल', reel: 'रील', status: 'स्टेटस' }[x.src && x.src.from] || 'सेव्ह'}${x.src && x.src.who ? ' • ' + esc(x.src.who) : ''}</span>`;
      const tap = x.virtual ? `TL.savedOpenV('${x.id}')` : `TL.open('${x.id}')`;
      if ((x.stype === 'image' || x.stype === 'video') && (x.mediaId || x.img)) return `<button class="lb-sv img" onclick="${tap}">${x.mediaId ? `<img data-media="${esc(x.mediaId)}" alt="">` : `<img src="${esc(x.img)}" alt="">`}${x.stype === 'video' ? `<i class="lb-play">${ic('play', 14)}</i>` : ''}<span class="lb-svcap">${src}</span></button>`;
      if (x.stype === 'quiz' && x.opts) return `<button class="lb-sv" onclick="${tap}">${src}<b>${esc(x.text || x.title)}</b>${x.opts.map((o, k) => `<span class="lb-opt ${k === x.correct ? 'ok' : ''}">${esc(o)}${k === x.correct ? ' ✓' : ''}</span>`).join('')}</button>`;
      return `<button class="lb-sv ${x.stype === 'rate' ? 'rate' : ''}" onclick="${tap}">${src}<span class="lb-svt">${esc((x.text || x.title).slice(0, 220))}</span>${x.later ? '<em>नंतर वाचा</em>' : ''}</button>`;
    };
    return `<div class="lb-pg">${head('सेव्ह केलेले', 'चॅट, गट, चॅनल, रील्स व स्टेटसमधून • ' + MR(all.length), 'bmk', `<button class="lb-circ" onclick="TL.go('search')" aria-label="शोधा">${ic('search', 20)}</button>`)}
      <div class="lb-chips">${srcs.map(([k, l, ill]) => chip(S.savedSrc === k, l, `TL.savedSrc('${k}')`, ill)).join('')}</div>
      ${all.length ? `<div class="lb-tagbar">${I('ai', 22)}<span>आपोआप टॅग: <b>${Object.entries(tags).slice(0, 4).map(([t, n]) => esc(t) + ' ' + MR(n)).join(' • ')}</b></span></div>` : ''}
      ${list.length ? `<div class="lb-mason"><div>${cols[0].map(card).join('')}</div><div>${cols[1].map(card).join('')}</div></div>` : empty('bmk', 'अजून काही सेव्ह केलं नाही', 'स्टेटस पाहताना ⋮ → "लायब्ररीत सेव्ह" किंवा चॅनलमध्ये 🔖 दाबा — इथे जमा होईल.')}</div>`;
  }
  function savedOpen(x) {
    const body = (x.stype === 'image' || x.stype === 'video') && (x.mediaId || x.img) ? (x.mediaId ? `<img class="lb-video" data-media="${esc(x.mediaId)}" alt="">` : `<img class="lb-video" src="${esc(x.img)}" alt="">`) : `<p class="lb-ptext">${esc(x.text || x.title)}</p>`;
    sheet('सेव्ह', body + `<div class="lb-row">${x.virtual ? '' : `<button class="lb-pill" onclick="TL.closeSheet(true);TL.itemMenu('${x.id}')">पर्याय</button>`}<button class="lb-pill" onclick="TL.copy(${JSON.stringify(x.text || x.title).replace(/"/g, '&quot;')})">मजकूर कॉपी</button>${x.mediaId && x.stype === 'pdf' && window.libOpenMedia ? `<button class="lb-pill on" onclick="TL.closeSheet(true);window.libOpenMedia('${x.mediaId}','${esc(x.title).replace(/'/g, '')}.pdf','application/pdf')">PDF उघडा</button>` : ''}</div>`);
    hydrate();
  }

  // ---------- १३. फाइल्स व मीडिया ----------
  function filesView() {
    const all = D.items.filter((x) => (x.kind === 'file' || x.kind === 'note' || x.kind === 'link') && !x.private);
    const types = [['all', 'सगळे', ''], ['pdf', 'PDF', 'pdf'], ['img', 'फोटो', 'photo'], ['vid', 'व्हिडिओ', 'clap'], ['docs', 'कागदपत्रे', 'folderr'], ['note', 'नोट्स', 'note'], ['link', 'लिंक्स', 'link']];
    const f = { all: () => true, pdf: isPdf, img: isImg, vid: isVid, docs: (x) => x.kind === 'file' && !isImg(x) && !isVid(x), note: (x) => x.kind === 'note', link: (x) => x.kind === 'link' };
    let list = all.filter(f[S.fileType] || f.all);
    if (S.folder) list = list.filter((x) => (S.folder === '_exam' ? x.cat === 'स्पर्धा' : S.folder === '_farm' ? x.cat === 'शेती' : x.folder === S.folder));
    const sorts = { date: (a, b) => b.added - a.added, size: (a, b) => (b.size || 0) - (a.size || 0), name: (a, b) => a.title.localeCompare(b.title, 'mr') };
    list.sort(sorts[S.fileSort]);
    const dups = dupGroups(); const dupN = dups.reduce((a, g) => a + g.length - 1, 0); const dupSz = dups.reduce((a, g) => a + g.slice(1).reduce((s, x) => s + (x.size || 0), 0), 0);
    const big = D.items.filter((x) => (x.size || 0) > 50 * 1048576).length;
    const folders = [{ id: '_exam', name: 'परीक्षा पेपर्स', ill: 'folder', n: all.filter((x) => x.cat === 'स्पर्धा').length }, { id: '_farm', name: 'शेती माहिती', ill: 'folderg', n: all.filter((x) => x.cat === 'शेती').length }].concat(D.folders.map((d) => ({ id: d.id, name: d.name, ill: 'folder', n: all.filter((x) => x.folder === d.id).length })));
    const tot = all.reduce((a, x) => a + (x.size || 0), 0);
    return `<div class="lb-pg">${head('फाइल्स व मीडिया', MR(all.length) + ' फाइल्स • ' + fmtSize(tot), 'folder', `<button class="lb-circ" onclick="TL.toggleGrid()" aria-label="${S.fileGrid ? 'यादी दृश्य' : 'ग्रिड दृश्य'}">${ic(S.fileGrid ? 'list' : 'grid', 19)}</button>`)}
      <div class="lb-chips">${types.map(([k, l, ill]) => chip(S.fileType === k, l + ' ' + MR(all.filter(f[k]).length), `TL.fileType('${k}')`, ill)).join('')}</div>
      ${dupN ? `<button class="lb-warn" onclick="TL.dupSheet()"><span class="lb-badge">${I('dup', 42)}<i>${MR(dupN)}</i></span><span><b>सारख्या फाइल्स सापडल्या</b><small>एक ठेवा, दुसरी काढा • ${fmtSize(dupSz)} मोकळे</small></span><i class="lb-pill org">पहा</i></button>` : ''}
      <div class="lb-sec">${I('folder', 22)}<b>फोल्डर्स</b><button class="lb-link" onclick="TL.newFolder()">+ नवीन</button></div>
      <div class="lb-frow">${S.folder ? `<button class="lb-fc on" onclick="TL.setFolder('')">${I('dup', 40)}<b>सगळ्या फाइल्स</b><small>फिल्टर काढा</small></button>` : ''}${folders.map((d) => `<button class="lb-fc ${S.folder === d.id ? 'on' : ''}" onclick="TL.setFolder('${d.id}')">${I(d.ill, 46)}<b>${esc(d.name)}</b><small>${MR(d.n)} फाइल्स</small></button>`).join('')}<button class="lb-fc" onclick="TL.openPrivate()">${I('folderr', 46)}<b>कागदपत्रे</b><small>लॉक • ${MR(D.items.filter((x) => x.private).length)}</small></button></div>
      <div class="lb-sec">${I('hour', 22)}<b>${S.folder ? 'या फोल्डरमधील' : 'अलीकडच्या'} फाइल्स</b><button class="lb-link" onclick="TL.fileSortPick()">क्रम: ${{ date: 'तारीख', size: 'आकार', name: 'नाव' }[S.fileSort]} ▾</button></div>
      ${list.length ? (S.fileGrid ? `<div class="lb-fgrid">${list.map((x) => `<button class="lb-fg" onclick="TL.open('${x.id}')" oncontextmenu="event.preventDefault();TL.itemMenu('${x.id}')">${isImg(x) ? `<img data-media="${esc(x.mediaId)}" alt="">` : fileIcon(x, 54)}<small>${esc(x.title)}</small></button>`).join('')}</div>`
        : `<div class="lb-list">${list.map((x) => `<div class="lb-li"><button class="lb-lim" onclick="TL.open('${x.id}')">${fileIcon(x, 40)}<div><b>${esc(x.title)}</b><small>${x.src ? (x.src.from === 'group' ? 'गट: ' : 'चॅट: ') + esc(x.src.who) + ' • ' : ''}${ago(x.added)}</small></div><span class="lb-size ${(x.size || 0) > 50 * 1048576 ? 'big' : ''}">${x.kind === 'link' ? 'लिंक' : fmtSize(x.size)}</span></button><button class="lb-dots" onclick="TL.itemMenu('${x.id}')" aria-label="पर्याय">${ic('more', 18)}</button></div>`).join('')}</div>`)
        : empty('folder', 'इथे अजून फाइल्स नाहीत', 'फोटो, व्हिडिओ, PDF, नोट्स किंवा लिंक्स जोडा.', `<button class="lb-grad lb-pbtn" onclick="TL.addSheet()">${ic('plus', 16)} जोडा</button>`)}
      ${big ? `<button class="lb-bottom" onclick="TL.go('storage')">${I('heat', 30)}<span>${MR(big)} मोठ्या फाइल्स (५० MB+) फोन भरवत आहेत</span><b>तपासा ›</b></button>` : ''}</div>`;
  }
  function fileIcon(x, s) {
    if (isImg(x) && x.mediaId) return `<img class="lb-thumb" data-media="${esc(x.mediaId)}" alt="" style="width:${s}px;height:${s}px">`;
    if (x.cover) return `<img class="lb-thumb" src="${x.cover}" alt="" style="width:${s}px;height:${s}px">`;
    return I(isPdf(x) ? 'pdf' : isVid(x) ? 'clap' : isAud(x) ? 'music' : x.kind === 'note' ? 'note' : x.kind === 'link' ? 'link' : x.kind === 'saved' ? 'bmk' : 'folder', s);
  }
  function dupGroups() { const m = {}; D.items.forEach((x) => { if (!x.hash || x.hash.startsWith('m:')) return; (m[x.hash] = m[x.hash] || []).push(x); }); return Object.values(m).filter((g) => g.length > 1); }
  function dupSheet() {
    const g = dupGroups(); if (!g.length) { toast('सारख्या फाइल्स नाहीत ✓'); return; }
    sheet('सारख्या फाइल्स', g.map((grp) => `<div class="lb-dupg">${grp.map((x, i) => `<div class="lb-li">${fileIcon(x, 36)}<div><b>${esc(x.title)}</b><small>${fmtSize(x.size)} • ${ago(x.added)}${i === 0 ? ' • ठेवणार' : ''}</small></div></div>`).join('')}</div>`).join(''), async () => { for (const grp of g) for (const x of grp.slice(1)) await removeItem(x, true); save(); toast('सारख्या फाइल्स काढल्या ✓'); render(); }, 'पहिली ठेवा, बाकी काढा');
  }

  // ---------- १४. आठवणी ----------
  function mems() { try { return JSON.parse(localStorage.getItem(MEM_KEY) || '[]'); } catch (e) { return []; } }
  const memKind = (m) => m.kind === 'photo' ? 'photo' : m.kind === 'voice' ? 'voice' : m.kind === 'rate' ? 'rate' : m.kind === 'video' ? 'video' : 'text';
  const memText = (m) => ((m.layers || []).find((l) => l.t === 'text') || {}).text || m.caption || '';
  function memoriesView() {
    const all = mems().sort((a, b) => b.time - a.time);
    const chips = [['all', 'सर्व ' + MR(all.length), ''], ['text', 'सुविचार', 'note'], ['photo', 'फोटो', 'photo'], ['voice', 'व्हॉईस', 'mic'], ['rate', 'बाजारभाव', 'sprout'], ['video', 'व्हिडिओ', 'clap']];
    const list = all.filter((m) => S.memChip === 'all' || memKind(m) === S.memChip);
    const t = new Date(); const yr = all.find((m) => { const d = new Date(m.time); return d.getDate() === t.getDate() && d.getMonth() === t.getMonth() && d.getFullYear() < t.getFullYear(); });
    const groups = {}; list.forEach((m) => { const k = new Date(m.time).toLocaleDateString('mr-IN', { month: 'long', year: 'numeric' }); (groups[k] = groups[k] || []).push(m); });
    const tile = (m) => { const d = new Date(m.time).toLocaleDateString('mr-IN', { day: '2-digit', month: 'short' }); const k = memKind(m);
      const inner = k === 'photo' ? (m.mediaId ? `<img data-media="${esc(m.mediaId)}" alt="">` : m.img ? `<img src="${esc(m.img)}" alt="">` : '') : k === 'voice' ? `<span class="lb-mwave">${[14, 26, 40, 22, 34, 18, 30, 12].map((h) => `<i style="height:${h}px"></i>`).join('')}</span>` : k === 'rate' && m.rate ? `<span class="lb-mrate"><b>बाजारभाव</b>${m.rate.rows.slice(0, 3).map((r) => `${esc(r[0])} ₹${esc(r[1])}`).join('<br>')}</span>` : k === 'video' ? `<i class="lb-play">${ic('play', 14)}</i>` : `<b class="lb-mtext">${esc(memText(m).slice(0, 60))}</b>`;
      const bg = k === 'text' || k === 'voice' ? (String(m.bg || '').startsWith('url') ? '' : m.bg || '') : '';
      return `<button class="lb-mt k-${k}" style="${bg ? 'background:' + esc(bg) : ''}" onclick="TL.memOpen('${esc(m.id)}')">${inner}<span class="lb-mdate">${d}</span>${k === 'voice' ? `<span class="lb-mdur">व्हॉईस ${MR(Math.round((m.voice && m.voice.dur) || 0))} से.</span>` : ''}</button>`; };
    return `<div class="lb-pg warm">${head('माझ्या आठवणी', 'जुने स्टेटस • फक्त तुम्हाला दिसतात', 'photo', `<span class="lb-privb">${I('lock', 18)}खाजगी</span>`)}
      <div class="lb-chips">${chips.map(([k, l, ill]) => chip(S.memChip === k, l, `TL.memChip('${k}')`, ill)).join('')}</div>
      ${yr ? `<div class="lb-yr">${yr.mediaId ? `<img data-media="${esc(yr.mediaId)}" alt="">` : I('cal', 56)}<div><b>मागच्या वर्षी आज</b><small>${new Date(yr.time).toLocaleDateString('mr-IN', { day: 'numeric', month: 'short', year: 'numeric' })} • ${esc(memText(yr).slice(0, 30) || 'स्टेटस')}</small></div><button class="lb-pill" onclick="TL.memRepost('${esc(yr.id)}')">पुन्हा टाका</button></div>` : ''}
      ${Object.keys(groups).length ? Object.entries(groups).map(([k, arr]) => `<div class="lb-mhead">${I('cal', 24)}<b>${k}</b><i></i><small>${MR(arr.length)} स्टेटस</small></div><div class="lb-mgrid">${arr.map(tile).join('')}</div>`).join('')
        : empty('photo', 'अजून आठवणी नाहीत', 'तुमचे स्टेटस २४ तासांनंतर इथे खाजगीरीत्या जमा होतात (स्टेटस सेटिंग्जमध्ये "ऑटो-आर्काइव्ह" चालू ठेवा).')}
      <div class="lb-mbar"><button class="lb-pill gold" onclick="TL.memLock()">${I('lock', 24)}${D.set.memLock ? 'लॉक चालू' : 'PIN लॉक'}</button><button class="lb-grad lb-big" onclick="TL.collage()"><span class="lb-wc">${I('photo', 22)}</span>महिन्याचा कोलाज बनवा</button></div></div>`;
  }
  function memOpen(id) {
    const m = mems().find((x) => x.id === id); if (!m) return;
    const k = memKind(m);
    const body = k === 'photo' && (m.mediaId || m.img) ? (m.mediaId ? `<img class="lb-video" data-media="${esc(m.mediaId)}" alt="">` : `<img class="lb-video" src="${esc(m.img)}" alt="">`) : `<div class="lb-mview" style="background:${esc(String(m.bg || '#4c1d95').startsWith('url') ? '#4c1d95' : m.bg || '#4c1d95')}">${esc(memText(m) || (k === 'voice' ? '🎙️ व्हॉईस स्टेटस' : k === 'rate' ? (m.rate ? m.rate.title : '') : 'स्टेटस'))}</div>`;
    sheet(new Date(m.time).toLocaleDateString('mr-IN', { day: 'numeric', month: 'long', year: 'numeric' }), body + `<div class="lb-row"><button class="lb-pill on" onclick="TL.memRepost('${esc(m.id)}')">पुन्हा स्टेटस टाका</button><button class="lb-pill red" onclick="TL.memDel('${esc(m.id)}')">काढा</button></div>`);
    hydrate();
  }
  function memRepost(id) { closeSheet(true); if (window.openTab) window.openTab('status'); setTimeout(() => { if (window.stRepostMemory) window.stRepostMemory(id); }, 250); }
  function memDel(id) { if (!confirm('ही आठवण कायमची काढायची?')) return; const a = mems().filter((x) => x.id !== id); try { localStorage.setItem(MEM_KEY, JSON.stringify(a)); } catch (e) {} closeSheet(true); render(); }
  async function collage() {
    const now = new Date(); const arr = mems().filter((m) => { const d = new Date(m.time); return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear(); });
    const pool = (arr.length ? arr : mems()).slice(0, 9); if (!pool.length) { toast('कोलाजसाठी आठवणी नाहीत'); return; }
    toast('कोलाज बनत आहे…');
    const N = pool.length <= 4 ? 2 : 3, S2 = 1080, cell = S2 / N, c = document.createElement('canvas'); c.width = S2; c.height = S2 + 120; const x = c.getContext('2d');
    x.fillStyle = '#1e1b4b'; x.fillRect(0, 0, c.width, c.height);
    const load = (src) => new Promise((r) => { const im = new Image(); im.onload = () => r(im); im.onerror = () => r(null); im.src = src; });
    for (let i = 0; i < N * N; i++) {
      const m = pool[i % pool.length]; const cx = (i % N) * cell, cy = Math.floor(i / N) * cell; let src = m.img || '';
      if (m.mediaId && memKind(m) === 'photo') src = await media().url(m.mediaId);
      const im = src ? await load(src) : null;
      x.save(); x.beginPath(); x.rect(cx + 6, cy + 6, cell - 12, cell - 12); x.clip();
      if (im) { const k = Math.max(cell / im.width, cell / im.height); x.drawImage(im, cx + (cell - im.width * k) / 2, cy + (cell - im.height * k) / 2, im.width * k, im.height * k); }
      else { const g = x.createLinearGradient(cx, cy, cx + cell, cy + cell); g.addColorStop(0, '#8b3dff'); g.addColorStop(1, '#ec4899'); x.fillStyle = g; x.fillRect(cx, cy, cell, cell); x.fillStyle = '#fff'; x.font = '700 34px Mukta, sans-serif'; x.textAlign = 'center'; const t = memText(m).slice(0, 40) || 'आठवण'; x.fillText(t.slice(0, 20), cx + cell / 2, cy + cell / 2 - 10); x.fillText(t.slice(20, 40), cx + cell / 2, cy + cell / 2 + 34); }
      x.restore();
    }
    x.fillStyle = '#fff'; x.font = '800 46px Mukta, sans-serif'; x.textAlign = 'center'; x.fillText(now.toLocaleDateString('mr-IN', { month: 'long', year: 'numeric' }) + ' — माझ्या आठवणी', S2 / 2, S2 + 75);
    c.toBlob(async (b) => { if (!b) return; const f = new File([b], 'कोलाज ' + now.toLocaleDateString('mr-IN', { month: 'long', year: 'numeric' }) + '.jpg', { type: 'image/jpeg' }); await addFiles([f], 'file', { cat: 'इतर' }); const u = URL.createObjectURL(b); sheet('तुमचा कोलाज', `<img class="lb-video" src="${u}" alt="कोलाज"><div class="lb-row"><a class="lb-pill on" href="${u}" download="titvi-collage.jpg">फोनमध्ये सेव्ह</a></div><div class="lb-hint">"फाइल्स व मीडिया" मध्येही जतन केला.</div>`); }, 'image/jpeg', 0.88);
  }
  function openMemories() { if (D.set.memLock && !S.unlocked && D.set.pinHash) { S.lockNext = 'memories'; S.pinStage = 'unlock'; go('lock'); return; } go('memories'); }
  function memLock() { if (!D.set.pinHash) { S.lockNext = 'memlock'; S.pinStage = 'new1'; go('lock'); return; } D.set.memLock = !D.set.memLock; save(); render(); toast(D.set.memLock ? 'आठवणी PIN ने लॉक ✓' : 'आठवणींचा लॉक काढला'); }

  // ---------- १६. स्टोरेज व सुरक्षा ----------
  function storageView() {
    const s = sizes(); const tot = s.books + s.audio + s.files + s.mem; const fl = (v) => Math.max(v ? 8 : 0, v);
    const dupN = dupGroups().reduce((a, g) => a + g.length - 1, 0);
    const cache = D.items.filter((x) => x.textId || x.cover).length;
    const sw = (k) => `<button class="lb-sw ${D.set[k] ? 'on' : ''}" onclick="TL.toggleSet('${k}')" role="switch" aria-checked="${!!D.set[k]}" aria-label="बदला"><i></i></button>`;
    const row = (ill, t, s2, right, fn) => `<div class="lb-srow" ${fn ? `onclick="${fn}"` : ''}><span class="lb-sq">${I(ill, 40)}</span><div><b>${t}</b><small>${s2}</small></div>${right}</div>`;
    return `<div class="lb-pg">${head('स्टोरेज व सुरक्षा', 'ऑफलाइन व्यवस्थापन', 'clean')}
      <div class="lb-usage"><div class="h">${I('cloud', 30)}<b>${fmtSize(tot)} वापरले</b><small>${S.est ? 'फोनमध्ये ' + fmtSize(Math.max(0, S.est.quota - S.est.usage)) + ' मोकळे' : 'मोजत आहे…'}</small></div>
        <div class="lb-ubar"><span style="flex:${fl(s.books)};background:#7c3aed">${s.books > tot * 0.12 ? fmtSize(s.books) : ''}</span><span style="flex:${fl(s.audio)};background:#0d9488">${s.audio > tot * 0.12 ? fmtSize(s.audio) : ''}</span><span style="flex:${fl(s.files)};background:#d97706">${s.files > tot * 0.12 ? fmtSize(s.files) : ''}</span><span style="flex:${fl(s.mem)};background:#e11d48">${s.mem > tot * 0.12 ? fmtSize(s.mem) : ''}</span></div>
        <div class="lb-uleg"><span>पुस्तके</span><span>ऑडिओ</span><span>फाइल्स</span><span>आठवणी</span></div></div>
      <div class="lb-sec2">${I('clean', 22)}क्लिनर</div>
      <div class="lb-card">${row('dup', `सारख्या फाइल्स (${MR(dupN)})`, 'नाव किंवा आकार सारखा', dupN ? '<button class="lb-pill red" onclick="event.stopPropagation();TL.dupSheet()">साफ करा</button>' : '<span class="lb-ok">✓ नाहीत</span>')}
        ${row('clean', 'इमर्जन्सी कॅशे क्लीनअप', 'शोधासाठी जतन केलेला मजकूर, कव्हर्स, वेव्हफॉर्म', `<button class="lb-pill" onclick="event.stopPropagation();TL.cleanCache()">${MR(cache)} आयटम</button>`)}
        ${row('heat', 'हीट गार्ड', 'बॅटरी कमी असताना पार्श्वभूमीतलं काम थांबवा', sw('heatGuard'))}
        ${row('hour', 'जुने कॅशे आपोआप साफ', 'न उघडलेल्या पुस्तकांचा मजकूर-कॅशे', `<button class="lb-pill" onclick="event.stopPropagation();TL.autoCleanPick()">${D.set.autoClean ? MR(D.set.autoClean) + ' दिवस' : 'कधीच नाही'} ▾</button>`)}</div>
      <div class="lb-sec2">${I('lock', 22)}सुरक्षा व बॅकअप</div>
      <div class="lb-card">${row('lock', 'PIN लॉक व लपवलेला फोल्डर', D.set.pinHash ? 'PIN ठरलेला आहे • बदलण्यासाठी टॅप' : 'खाजगी कागदपत्रे व आठवणी सुरक्षित ठेवा', ic('chev', 16, 'style="color:#98a2b3"'), "TL.pinSetup()")}
        ${row('cloud', 'बॅकअप', 'हायलाइट्स, बुकमार्क, नोट्स, फ्लॅशकार्ड्स • JSON / TXT', '<button class="lb-pill blue" onclick="event.stopPropagation();TL.backup()">बॅकअप घ्या</button>')}
        ${row('folder', 'रिस्टोअर', 'आधी घेतलेला बॅकअप (JSON) परत आणा', '<button class="lb-pill" onclick="event.stopPropagation();TL.restore()">निवडा</button>')}</div>
      <button class="lb-grad lb-big lb-fixbtn" onclick="TL.refreshStore()"><span class="lb-wc">${I('clean', 24)}</span>स्टोरेज रीफ्रेश करा</button>
      <div class="lb-hint c">तुमचा डेटा फोनमध्येच राहतो • फोन वेगवान राहतो</div></div>`;
  }
  async function refreshStore() { try { if (navigator.storage && navigator.storage.estimate) S.est = await navigator.storage.estimate(); } catch (e) {} render(); toast('स्टोरेज मोजलं ✓'); }
  async function cleanCache(silentDays) {
    let n = 0;
    for (const it of D.items) {
      if (silentDays && (Date.now() - (it.opened || it.added)) < silentDays * DAY) continue;
      if (it.textId) { await media().del(it.textId); delete it.textId; n++; }
      if (!silentDays && it.cover) { delete it.cover; n++; }
      if (!silentDays && it.audio && it.audio.peaks) { delete it.audio.peaks; n++; }
    }
    TEXTS.clear(); save(); if (!silentDays) { toast(MR(n) + ' कॅशे आयटम साफ ✓'); render(); }
  }
  function backup() {
    const data = { app: 'titvi-library', v: 2, at: Date.now(), items: D.items.map((x) => { const y = Object.assign({}, x); delete y.cover; return y; }), notes: D.notes, cards: D.cards, log: D.log, folders: D.folders };
    const dl = (blob, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); };
    dl(new Blob([JSON.stringify(data)], { type: 'application/json' }), 'titvi-library-backup.json');
    const txt = D.notes.filter((n) => n.type !== 'bookmark').map((n) => `[${(byId(n.itemId) || {}).title || ''}${n.page ? ' • पान ' + n.page : ''}] ${n.text || n.q || ''}${n.note ? '\n  नोट: ' + n.note : ''}`).join('\n\n');
    setTimeout(() => dl(new Blob([txt || 'नोट्स नाहीत'], { type: 'text/plain' }), 'titvi-notes.txt'), 600);
    toast('बॅकअप फाइल्स फोनमध्ये सेव्ह होत आहेत ✓');
  }
  async function restore() {
    const fs = await pickFiles('application/json,.json'); if (!fs.length) return;
    try { const d = JSON.parse(await fs[0].text()); if (d.app !== 'titvi-library') throw 0;
      let n = 0; (d.items || []).forEach((x) => { if (!byId(x.id)) { D.items.push(x); n++; } }); (d.notes || []).forEach((x) => { if (!D.notes.some((y) => y.id === x.id)) D.notes.push(x); }); (d.cards || []).forEach((x) => { if (!D.cards.some((y) => y.id === x.id)) D.cards.push(x); }); Object.assign(D.log, d.log || {}); (d.folders || []).forEach((f) => { if (!D.folders.some((y) => y.id === f.id)) D.folders.push(f); });
      save(); render(); toast('रिस्टोअर झालं ✓ (' + MR(n) + ' नवीन)');
    } catch (e) { alert('ही टिटवी लायब्ररीची बॅकअप फाइल वाटत नाही.'); }
  }
  async function importPack(f) {
    try { const d = JSON.parse(await f.text()); if (d.app !== 'titvi-pack') throw 0;
      const it = { id: uid('p'), kind: 'note', title: 'स्टडी पॅक: ' + (d.title || ''), text: (d.notes || []).map((n) => '• ' + (n.text || '') + (n.note ? ' — ' + n.note : '')).join('\n'), cat: guessCat(d.title), added: Date.now(), size: f.size };
      D.items.unshift(it); (d.notes || []).forEach((n) => D.notes.push(Object.assign({}, n, { id: uid('n'), itemId: it.id }))); (d.cards || []).forEach((c) => D.cards.push(Object.assign({}, c, { id: uid('c'), itemId: it.id, due: Date.now(), ivl: 0 })));
      save(); toast('स्टडी पॅक आयात ✓ — ' + MR((d.cards || []).length) + ' फ्लॅशकार्ड्स');
    } catch (e) { alert('स्टडी पॅक उघडता आला नाही.'); }
  }

  // ---------- १७. PIN लॉक ----------
  async function pinHash(p) { try { const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('titvi-lib:' + p)); return Array.from(new Uint8Array(h)).map((x) => x.toString(16).padStart(2, '0')).join(''); } catch (e) { let h = 0; for (const c of 'titvi' + p) h = (h * 31 + c.charCodeAt(0)) | 0; return 'x' + h; } }
  function lockView() {
    const stage = S.pinStage || (D.set.pinHash ? 'unlock' : 'new1');
    const titles = { unlock: ['खाजगी फोल्डर', 'उघडण्यासाठी तुमचा ४ अंकी PIN टाका'], new1: ['नवीन PIN ठरवा', '४ अंक निवडा — लक्षात ठेवा'], new2: ['PIN पुन्हा टाका', 'खात्रीसाठी तोच PIN'], old: ['जुना PIN टाका', 'PIN बदलण्यासाठी'] };
    const [t, s] = titles[stage]; const locked = S.lockUntil > Date.now();
    const key = (d) => `<button class="lb-key" onclick="TL.pinKey('${d}')" ${locked ? 'disabled' : ''}>${MR(d)}</button>`;
    return `<div class="lb-pg lock"><div class="lb-top"><button class="lb-circ" onclick="TL.back()" aria-label="मागे">${ic('back', 21)}</button></div>
      <div class="lb-lockc"><div class="lb-lockic">${I('lock', 74)}</div><h1>${t}</h1><small>${locked ? 'खूप चुकीचे प्रयत्न — ' + MR(Math.ceil((S.lockUntil - Date.now()) / 1000)) + ' सेकंद थांबा' : s}</small>
      <div class="lb-dots4" role="img" aria-label="${MR(S.pinBuf.length)} अंक टाकले">${[0, 1, 2, 3].map((i) => `<i class="${i < S.pinBuf.length ? 'on' : ''}"></i>`).join('')}</div></div>
      <div class="lb-keys">${['1', '2', '3', '4', '5', '6', '7', '8', '9'].map(key).join('')}<span></span>${key('0')}<button class="lb-key bk" onclick="TL.pinDel()" aria-label="मागचा अंक पुसा">${ic('bksp', 26)}</button></div>
      <div class="lb-lockf">${stage === 'unlock' && D.set.pinQ ? '<button class="lb-link" onclick="TL.pinForgot()">PIN विसरलात? बॅकअप प्रश्नाने उघडा</button>' : ''}<small>३ चुकीच्या प्रयत्नांनंतर ३० सेकंद थांबावं लागेल</small></div></div>`;
  }
  async function pinKey(d) {
    if (S.lockUntil > Date.now() || S.pinBuf.length >= 4) return;
    S.pinBuf += d; if (navigator.vibrate) navigator.vibrate(12); render();
    if (S.pinBuf.length < 4) return;
    const p = S.pinBuf; S.pinBuf = ''; const stage = S.pinStage || (D.set.pinHash ? 'unlock' : 'new1');
    await new Promise((r) => setTimeout(r, 120));
    if (stage === 'new1') { S.pinTmp = p; S.pinStage = 'new2'; render(); return; }
    if (stage === 'new2') {
      if (p !== S.pinTmp) { toast('PIN जुळला नाही — पुन्हा ठरवा'); S.pinStage = 'new1'; render(); return; }
      D.set.pinHash = await pinHash(p); save(); S.unlocked = true;
      sheet('बॅकअप प्रश्न (PIN विसरल्यास)', `<input id="lbPQ" class="lb-in" placeholder="प्रश्न (उदा. माझ्या शाळेचं नाव?)"><input id="lbPA" class="lb-in" placeholder="उत्तर">`, async () => { const q = document.getElementById('lbPQ').value.trim(), a = document.getElementById('lbPA').value.trim().toLowerCase(); if (q && a) { D.set.pinQ = q; D.set.pinA = await pinHash('a:' + a); save(); } afterUnlock(); }, 'जतन करा', () => afterUnlock());
      toast('PIN ठरला ✓'); return;
    }
    if (stage === 'old') { if (await pinHash(p) === D.set.pinHash) { S.pinStage = 'new1'; render(); } else wrong(); return; }
    if (await pinHash(p) === D.set.pinHash) { S.unlocked = true; S.wrong = 0; afterUnlock(); } else wrong();
  }
  function wrong() { S.wrong++; if (navigator.vibrate) navigator.vibrate([60, 40, 60]); if (S.wrong >= 3) { S.lockUntil = Date.now() + 30000; S.wrong = 0; const t = setInterval(() => { if (S.view !== 'lock') { clearInterval(t); return; } render(); if (S.lockUntil <= Date.now()) clearInterval(t); }, 1000); } toast('चुकीचा PIN'); render(); }
  function afterUnlock() {
    const n = S.lockNext; S.lockNext = ''; S.pinStage = '';
    S.view = S.stack.pop() || 'home';
    if (n === 'addPrivate') { addPrivate(); return; }
    if (n === 'memories') { go('memories'); return; }
    if (n === 'memlock') { D.set.memLock = true; save(); go('memories'); toast('आठवणी PIN ने लॉक ✓'); return; }
    if (n && n.startsWith('open:')) { render(); open(n.slice(5)); return; }
    if (n === 'private' || !n) { go('private'); return; }
    render();
  }
  function pinForgot() {
    sheet(esc(D.set.pinQ), `<input id="lbFA" class="lb-in" placeholder="उत्तर">`, async () => { const a = document.getElementById('lbFA').value.trim().toLowerCase(); if (await pinHash('a:' + a) === D.set.pinA) { S.pinStage = 'new1'; S.unlocked = true; render(); toast('बरोबर — नवीन PIN ठरवा'); } else { toast('उत्तर चुकीचं'); return false; } }, 'तपासा');
  }
  function pinSetup() { S.lockNext = 'none'; S.pinStage = D.set.pinHash ? 'old' : 'new1'; go('lock'); }
  function openPrivate() { if (!D.set.pinHash) { S.lockNext = 'private'; S.pinStage = 'new1'; go('lock'); return; } if (!S.unlocked) { S.lockNext = 'private'; S.pinStage = 'unlock'; go('lock'); return; } go('private'); }
  function privateView() {
    const list = D.items.filter((x) => x.private);
    return `<div class="lb-pg">${head('खाजगी फोल्डर', 'PIN लॉक • फक्त तुम्हाला', 'lock', `<button class="lb-grad lb-add" onclick="TL.addPrivate()">${ic('plus', 15)}जोडा</button>`)}
      ${list.length ? `<div class="lb-list">${list.map((x) => `<div class="lb-li"><button class="lb-lim" onclick="TL.open('${x.id}')">${fileIcon(x, 40)}<div><b>${esc(x.title)}</b><small>${fmtSize(x.size)} • ${ago(x.added)}</small></div></button><button class="lb-dots" onclick="TL.itemMenu('${x.id}')" aria-label="पर्याय">${ic('more', 18)}</button></div>`).join('')}</div>`
        : empty('folderr', 'खाजगी फोल्डर रिकामा आहे', 'आधार, जमीन कागद, गुणपत्रिका… इथे ठेवा — PIN शिवाय कोणालाही दिसणार नाहीत.')}
      <button class="lb-pill" style="margin:14px" onclick="TL.lockNow()">${I('lock', 22)} आत्ता लॉक करा</button></div>`;
  }

  // ---------- १५. शेअर ----------
  function maskSafe(t) { return String(t || '').replace(/(\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}/g, '••••• •••••').replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, '•••@•••'); }
  function share(o) {
    const it = o.item || null; const chats = (window.titviChatList && window.titviChatList()) || [];
    const hasText = !!(o.text || (it && (it.text || it.url)));
    S.shareO = o; S.shareTo = (chats[0] || {}).id || ''; S.shareSafe = { notes: true, nums: true, page: false };
    const tgt = (id, label, inner, on) => `<button class="lb-tgt ${on ? 'on' : ''}" data-id="${id}" onclick="TL.shareTo('${id}')"><span>${inner}</span><small>${esc(label)}</small></button>`;
    const html = `<small class="lb-ssub">${esc(o.title || (it && it.title) || '')}</small>
      <div class="lb-tgts">${chats.slice(0, 8).map((c, i) => tgt(c.id, c.name, `<b>${esc(c.name.slice(0, 2))}</b>`, i === 0)).join('')}${hasText ? tgt('_status', 'माझा स्टेटस', I('ring', 52)) : ''}${tgt('_copy', 'लिंक कॉपी', I('link', 40))}</div>
      ${hasText ? `<div class="lb-safe"><div class="h">${I('lock', 40)}<div><b>शेअर-सेफ कॉपी</b><small>पाठवण्याआधी वैयक्तिक माहिती काढा</small></div><em>नवीन</em></div>
        <label class="lb-check"><input type="checkbox" checked onchange="TL.shareOpt('notes',this.checked)"> माझ्या खाजगी नोट्स लपवा</label>
        <label class="lb-check"><input type="checkbox" checked onchange="TL.shareOpt('nums',this.checked)"> फोन नंबर व ई-मेल लपवा</label>
        ${o.page && it && isPdf(it) ? '<label class="lb-check"><input type="checkbox" onchange="TL.shareOpt(\'page\',this.checked)"> पुस्तकातलं मूळ पान फोटो म्हणून जोडा</label>' : ''}</div>` : ''}
      ${it && (D.notes.some((n) => n.itemId === it.id) || D.cards.some((c) => c.itemId === it.id)) ? `<div class="lb-pack"><div class="h">${I('ebook', 40)}<div><b>स्टडी पॅक — एका क्लिकमध्ये</b><small>नोट्स, हायलाइट्स व फ्लॅशकार्ड्स एका छोट्या फाइलमध्ये</small></div></div><div class="lb-packg"><span>${MR(D.notes.filter((n) => n.itemId === it.id && n.type === 'highlight').length)} हायलाइट्स</span><span>${MR(D.notes.filter((n) => n.itemId === it.id && n.type === 'note').length)} नोट्स</span><span>${MR(D.cards.filter((c) => c.itemId === it.id).length)} फ्लॅशकार्ड्स</span><span>${MR(D.notes.filter((n) => n.itemId === it.id && n.type === 'mistake').length)} चुकलेले प्रश्न</span></div><label class="lb-check"><input type="checkbox" id="lbPackOn"> स्टडी पॅक सोबत पाठवा</label></div>` : ''}`;
    sheet('शेअर करा', html, () => doShare(), 'पाठवा');
  }
  async function doShare() {
    const o = S.shareO, it = o.item, to = S.shareTo, safe = S.shareSafe;
    let text = o.text || (it ? (it.kind === 'link' ? it.title + '\n' + it.url : it.text || '') : '');
    if (o.note && !safe.notes) text += '\nनोट: ' + o.note;
    if (safe.nums) text = maskSafe(text);
    if (o.text) text = `📖 ${o.title || (it && it.title) || ''}${o.page ? ' — पान ' + MR(o.page) : ''}\n“${text}”\n— टिटवी लायब्ररी`;
    if (to === '_copy') { copy(text || (it && it.title) || ''); return; }
    if (to === '_status') { if (window.openTab) window.openTab('status'); setTimeout(() => window.stTextNew && window.stTextNew(text.slice(0, 280)), 250); return; }
    const chat = ((window.titviChatList && window.titviChatList()) || []).find((c) => c.id === to);
    if (!chat || !window.addChatAttachmentTo) { toast('चॅट निवडा'); return false; }
    if (text) window.addChatAttachmentTo(chat.id, { text });
    if (it && it.mediaId && !o.text) window.addChatAttachmentTo(chat.id, isImg(it) ? { type: 'image', mediaId: it.mediaId, text: '' } : { type: 'file', mediaId: it.mediaId, name: it.name || it.title, size: it.size, mime: it.mime, text: it.name || it.title });
    if (safe.page && it && o.page && TL.pageImage) { const b = await TL.pageImage(it, o.page); if (b) window.addChatAttachmentTo(chat.id, { type: 'image', mediaId: await media().put(b), text: '' }); }
    if (document.getElementById('lbPackOn') && document.getElementById('lbPackOn').checked && it) {
      const pack = { app: 'titvi-pack', v: 1, title: it.title, notes: D.notes.filter((n) => n.itemId === it.id && n.type !== 'voice').map((n) => ({ type: n.type, page: n.page, text: safe.nums ? maskSafe(n.text) : n.text, note: safe.notes ? '' : n.note, q: n.q, opts: n.opts, correct: n.correct })), cards: D.cards.filter((c) => c.itemId === it.id).map((c) => ({ q: c.q, a: c.a, page: c.page })) };
      const blob = new Blob([JSON.stringify(pack)], { type: 'application/json' }); const name = it.title.slice(0, 40) + ' स्टडी पॅक.titvi.json';
      window.addChatAttachmentTo(chat.id, { type: 'file', mediaId: await media().put(blob), name, size: blob.size, mime: 'application/json', text: name });
    }
    toast(chat.name + ' यांना पाठवलं ✓');
  }
  function copy(t) { const done = () => toast('कॉपी केलं ✓ — चॅटमध्ये पेस्ट करा'); if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, () => { prompt('कॉपी करा:', t); }); else prompt('कॉपी करा:', t); }

  // ---------- रेंडर व नेव्हिगेशन ----------
  const V = { home: homeView, search: searchView, books: booksView, saved: savedView, files: filesView, memories: memoriesView, storage: storageView, lock: lockView, private: privateView };
  function hydrate() { document.querySelectorAll('img[data-media]:not([src])').forEach(async (im) => { const u = await media().url(im.dataset.media); if (u) im.src = u; }); }
  function render(force) {
    const v = document.getElementById('mainView'); if (!v) return;
    if (!force && !v.querySelector('.lb-wrap')) return;
    const fn = V[S.view] || (TL.V && TL.V[S.view]) || homeView;
    const dark = (S.view === 'audio' || S.view === 'player') && document.body.classList.contains('theme-dark');
    v.innerHTML = `<div class="lb-wrap ${dark ? 'dark' : ''}" data-view="${S.view}">${fn()}</div>`;
    v.querySelectorAll('button:not([class])').forEach((b) => { b.className = 'cb'; });
    document.body.classList.add('lib-full'); // होमवरही ॲपचा वरचा भाग लपवा — लायब्ररीचा स्वतःचा हेडर आहे
    hydrate();
    if (S.view === 'search') { const q = document.getElementById('lbQ'); if (q && !S.q) setTimeout(() => q.focus(), 60); if (S.q) runSearch(); }
    if (TL.after && TL.after[S.view]) TL.after[S.view]();
    if (!force) v.scrollTop = S.keepScroll ? v.scrollTop : 0;
  }
  function go(view) { if (S.view !== view) S.stack.push(S.view); S.view = view; render(true); document.getElementById('mainView') && (document.getElementById('mainView').scrollTop = 0); }
  function back() { if (TL.beforeBack && TL.beforeBack[S.view] && TL.beforeBack[S.view]() === false) return true; S.view = S.stack.pop() || 'home'; if (S.view === 'lock') S.view = S.stack.pop() || 'home'; render(true); return true; }
  window.libHandleBack = () => {
    if (document.getElementById('lbSheet')) { closeSheet(); return true; }
    const w = document.querySelector('#mainView .lb-wrap'); if (!w) return false;
    if (S.view !== 'home') return back();
    return false;
  };
  window.renderLibraryModule = function () {
    S.view = 'home'; S.stack = []; S.unlocked = false; render(true);
    if (!S.est && navigator.storage && navigator.storage.estimate) navigator.storage.estimate().then((e) => { S.est = e; if (S.view === 'home' || S.view === 'storage') render(); }).catch(() => {});
    setTimeout(bgWork, 2500);
    return true;
  };
  document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('[data-tab]')) { document.body.classList.remove('lib-full'); closeSheet(true); } }, true);
  // जुने कॅशे आपोआप साफ (दिवसातून एकदा)
  setTimeout(() => { if (D.set.autoClean && D.lastClean !== dayKey()) { D.lastClean = dayKey(); cleanCache(D.set.autoClean); } }, 8000);

  // ---------- सार्वजनिक ----------
  const TL = window.TL = Object.assign(window.TL || {}, {
    D, S, save, render, go, back, esc, MR, toast, I, ic, fmtSize, ago, dayKey, uid, sheet, closeSheet, menu, head, chip, cover, empty, hydrate, byId, logAdd, streak, isPdf, isTxt, isImg, isVid, isAud, catName, guessCat, CATS,
    media, openPdf, makeCover, extractText, textOf, TEXTS, addFiles, pickFiles, share, copy, dictate, recordVoice, itemMenu, open, download, removeItem, fileIcon,
    addSheet, addKind, noteEditor, linkSave, addPrivate, scanAdd, scanDel: (i) => { const p = SCAN.pages.splice(i, 1)[0]; if (p) URL.revokeObjectURL(p.url); scanSheet(); }, scanDoc: (v) => { SCAN.doc = v; },
    importChat: (id) => { importChatFile(id); addSheet(); }, offlineInfo: () => toast(`${MR(D.items.filter((x) => x.mediaId).length)} फाइल्स फोनमध्येच आहेत — इंटरनेटशिवाय उघडतात ${navigator.onLine ? '' : '(सध्या ऑफलाइन)'}`),
    voiceSearch, qIn, qSet: (v) => { S.q = v; render(); }, qType: (k) => { S.qType = k; render(); }, qTagPick: () => menu('टॅग', [{ label: 'सगळे', fn: () => { S.qTag = ''; render(); } }].concat(CATS.map(([k, l, ill]) => ({ label: l, ill, fn: () => { S.qTag = k; render(); } })))),
    qDatePick: () => menu('तारीख', [['any', 'कधीही'], ['today', 'आज'], ['week', 'या आठवड्यात'], ['month', 'या महिन्यात']].map(([k, l]) => ({ label: l, ill: 'cal', fn: () => { S.qDate = k; render(); } }))),
    books: (c) => { S.bookCat = c || 'all'; go('books'); }, bookCat: (c) => { S.bookCat = c; if (c === 'free' && !S.free.list.length && !S.free.loading) freeSearch(''); render(); }, freeSearch,
    bookSortPick: () => menu('क्रम', [['recent', 'अलीकडे उघडलेले'], ['name', 'नावानुसार'], ['progress', 'प्रगतीनुसार']].map(([k, l]) => ({ label: l, ill: 'tag', fn: () => { S.bookSort = k; render(); } }))),
    toggleSet: (k) => { D.set[k] = !D.set[k]; save(); render(); }, savedSrc: (k) => { S.savedSrc = k; render(); }, savedOpenV: (id) => { const x = chBookmarks().find((y) => y.id === id); if (x) savedOpen(x); },
    files: (t) => { S.fileType = t || 'all'; S.folder = ''; go('files'); }, fileType: (t) => { S.fileType = t; render(); }, toggleGrid: () => { S.fileGrid = !S.fileGrid; render(); }, setFolder: (f) => { S.folder = S.folder === f ? '' : f; render(); },
    fileSortPick: () => menu('क्रम', [['date', 'तारीख'], ['size', 'आकार'], ['name', 'नाव']].map(([k, l]) => ({ label: l, ill: 'tag', fn: () => { S.fileSort = k; render(); } }))), newFolder: () => { const n = prompt('फोल्डरचं नाव:'); if (n && n.trim()) { D.folders.push({ id: uid('d'), name: n.trim() }); save(); render(); } }, dupSheet,
    openMemories, memChip: (k) => { S.memChip = k; render(); }, memOpen, memRepost, memDel, collage, memLock,
    refreshStore, cleanCache: () => cleanCache(0), autoCleanPick: () => menu('जुने कॅशे साफ करा', [[7, '७ दिवसांनी'], [30, '३० दिवसांनी'], [90, '९० दिवसांनी'], [0, 'कधीच नाही']].map(([k, l]) => ({ label: l, ill: 'hour', fn: () => { D.set.autoClean = k; save(); render(); } }))), backup, restore,
    pinKey, pinDel: () => { S.pinBuf = S.pinBuf.slice(0, -1); render(); }, pinForgot, pinSetup, openPrivate, lockNow: () => { S.unlocked = false; toast('लॉक केलं 🔒'); back(); },
    shareTo: (id) => { S.shareTo = id; document.querySelectorAll('#lbSheet .lb-tgt').forEach((b) => b.classList.toggle('on', b.dataset.id === id)); }, shareOpt: (k, v) => { S.shareSafe[k] = v; },
    notes: (id) => { S.notesItem = id || ''; go('notes'); }, maskSafe, V: TL_V()
  });
  function notesOf(id) { TL.notes(id); }
  function TL_V() { return (window.TL && window.TL.V) || {}; }
})();

;
/* ===== lib-reader.js ===== */
// टिटवी लायब्ररी — वाचक: पान/मजकूर मोड, दिवस/सेपिया/रात्र/सूर्यप्रकाश/लो-रॅम, निवड टूलबार
// (अर्थ • AI सारांश • व्हॉईस नोट • हायलाइट • फ्लॅशकार्ड • संदर्भ), ऐकत वाचा, क्विक इंडेक्स, बुकमार्क, वाचन टायमर, सराव प्रश्न
(function () {
  const TL = window.TL; if (!TL) return;
  const { D, esc, MR, toast, I, ic, save, uid } = TL;
  let R = null;
  const STOP = new Set('आणि आहे आहेत होते होता होती त्या या ते हा ही हे की व किंवा म्हणजे असे असते असतो नाही पण तर मध्ये साठी एक आपण करून केले त्यांचे त्याचे त्याला यांनी त्यांनी जे जो जी काही सर्व अशी असा आता तसेच म्हणून यांच्या त्यांच्या त्याच्या याचा याची याचे the and of to is in a for on with as are was by an be this that from'.split(' '));
  const GLOSS = {
    'नाम': 'व्यक्ती, वस्तू, स्थळ किंवा भावना यांना दिलेले नाव. उदा. मुलगा, पुणे, आनंद.', 'सामान्यनाम': 'एकाच जातीतील सर्व वस्तूंना लागू पडणारे नाव. उदा. नदी, शहर, मुलगा.', 'विशेषनाम': 'एखाद्या विशिष्ट व्यक्ती, स्थळ किंवा वस्तूचे स्वतःचे नाव; नेहमी एकवचनी. उदा. गोदावरी, नाशिक.',
    'भाववाचक': 'गुण, भावना किंवा स्थिती दाखवणारे नाम. उदा. दया, सौंदर्य, गोडी.', 'सर्वनाम': 'नामाऐवजी वापरला जाणारा शब्द. उदा. मी, तू, तो, ते, हा.', 'विशेषण': 'नामाबद्दल अधिक माहिती देणारा शब्द. उदा. हुशार मुलगा.',
    'क्रियापद': 'वाक्यातील क्रिया दाखवणारा व वाक्य पूर्ण करणारा शब्द. उदा. खेळतो, वाचते.', 'क्रियाविशेषण': 'क्रिया कशी, कधी, कोठे घडते ते सांगणारा शब्द. उदा. हळू, उद्या, इथे.',
    'अव्यय': 'लिंग, वचन, विभक्तीनुसार रूप न बदलणारा शब्द.', 'संधी': 'दोन शब्द जवळ आल्यावर पहिल्याचा शेवटचा व दुसऱ्याचा पहिला वर्ण मिळून होणारा बदल. उदा. सूर्य + उदय = सूर्योदय.',
    'समास': 'दोन किंवा अधिक शब्द एकत्र येऊन बनलेला एक जोडशब्द. उदा. राजपुत्र = राजाचा पुत्र.', 'अलंकार': 'भाषेचे सौंदर्य वाढवणारी शब्दरचना. उदा. उपमा, रूपक.', 'विभक्ती': 'नाम/सर्वनामाचा वाक्यातील इतर शब्दांशी संबंध दाखवणारा प्रत्यय (प्रथमा ते संबोधन).',
    'प्रयोग': 'कर्ता, कर्म व क्रियापद यांच्यातील संबंधाचा प्रकार: कर्तरी, कर्मणी, भावे.', 'वाक्प्रचार': 'शब्दशः अर्थापेक्षा वेगळा अर्थ देणारा शब्दसमूह. उदा. कान उघडणी करणे = कडक शब्दांत समज देणे.',
    'राज्यघटना': 'देशाचा सर्वोच्च कायदा; भारताची राज्यघटना २६ जानेवारी १९५० पासून लागू.', 'संसद': 'भारताचे कायदेमंडळ: लोकसभा, राज्यसभा व राष्ट्रपती.', 'ग्रामपंचायत': 'गावपातळीवरील स्थानिक स्वराज्य संस्था; प्रमुख सरपंच.',
    'खरीप': 'पावसाळ्यात (जून-ऑक्टोबर) घेतले जाणारे पीक. उदा. सोयाबीन, कापूस, भात.', 'रब्बी': 'हिवाळ्यात घेतले जाणारे पीक. उदा. गहू, हरभरा, ज्वारी.', 'हमीभाव': 'सरकारने पिकासाठी जाहीर केलेली किमान आधारभूत किंमत (MSP).'
  };
  const sentences = (t) => String(t || '').replace(/\s+/g, ' ').split(/(?<=[।.!?॥])\s+/).map((s) => s.trim()).filter((s) => s.length > 2);
  const words = (t) => (String(t || '').match(/[\u0900-\u097F]+|[A-Za-z]+/g) || []);

  // ---------- AI ----------
  async function ai(prompt) {
    const ep = (localStorage.getItem('titvi_ai_endpoint_key_v1') || '').trim();
    if (!ep || !/^https:\/\//i.test(ep) || !navigator.onLine) return null;
    try { const r = await fetch(ep, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt }) }); if (!r.ok) return null; const j = await r.json(); return j.reply || j.text || null; } catch (e) { return null; }
  }
  function summarize(text, n) {
    const ss = sentences(text).filter((s) => s.length > 18); n = n || 3; if (ss.length <= n) return ss;
    const f = {}; words(text).forEach((w) => { const k = w.toLowerCase(); if (k.length > 2 && !STOP.has(k)) f[k] = (f[k] || 0) + 1; });
    const sc = ss.map((s, i) => { const ws = words(s); const v = ws.reduce((a, w) => a + (f[w.toLowerCase()] || 0), 0) / Math.sqrt(ws.length + 1); return { s, i, v: v + (i === 0 ? 1.5 : 0) }; });
    return sc.sort((a, b) => b.v - a.v).slice(0, n).sort((a, b) => a.i - b.i).map((x) => x.s);
  }
  function makeQuiz(text, n) {
    const ss = sentences(text).filter((s) => { const w = words(s).length; return w >= 5 && w <= 40; });
    const pool = [...new Set(words(text).filter((w) => w.length >= 4 && !STOP.has(w.toLowerCase())))];
    const out = [];
    for (const s of ss) {
      if (out.length >= (n || 10)) break;
      const cand = words(s).filter((w) => w.length >= 4 && !STOP.has(w.toLowerCase())).sort((a, b) => b.length - a.length)[0];
      if (!cand) continue;
      const others = pool.filter((w) => w !== cand).sort(() => Math.random() - 0.5).slice(0, 3);
      if (others.length < 2) continue;
      const opts = [cand].concat(others).sort(() => Math.random() - 0.5);
      out.push({ q: s.replace(cand, '_____'), opts, correct: opts.indexOf(cand) });
    }
    return out;
  }

  // ---------- उघडा ----------
  async function openReader(it, page) {
    closeReader(true);
    const txt = TL.isTxt(it);
    R = { it, pdf: null, page: Math.max(1, page || it.page || 1), pages: it.pages || 0, view: txt ? 'text' : (D.set.view || 'page'), zoom: 1, ptext: {}, sec: 0, last: Date.now(), visited: new Set(), tts: false, external: !!it.external };
    const el = document.createElement('div'); el.id = 'libReader'; el.className = 'lb-reader m-' + (D.set.mode || 'sepia'); document.body.appendChild(el);
    shell();
    try {
      if (txt) { const a = await TL.textOf(it); R.txt = a || ['']; R.pages = R.txt.length; }
      else { R.pdf = await TL.openPdf(it.mediaId); R.pages = R.pdf.numPages; if (!it.external) { it.pages = R.pages; save(); setTimeout(() => { TL.makeCover(it, R && R.pdf); TL.extractText(it, R && R.pdf); }, 1500); } }
      R.page = Math.min(R.page, R.pages || 1); shell(); draw();
    } catch (e) {
      const b = document.getElementById('lbRB'); if (b) b.innerHTML = `<div class="lb-rmsg">${I('pdf', 70)}<b>पुस्तक उघडता आलं नाही</b><small>${navigator.onLine ? 'फाइल खराब आहे किंवा फोनमधून काढली गेली.' : 'PDF वाचक पहिल्यांदा उघडताना इंटरनेट लागते. नंतर ऑफलाइन चालेल.'}</small></div>`;
    }
    R.timer = setInterval(tick, 15000);
    document.addEventListener('selectionchange', onSel);
  }
  function tick() { if (!R) return; if (document.visibilityState === 'visible' && Date.now() - R.last < 180000) R.sec += 15; const el = document.getElementById('lbRTime'); if (el) el.innerHTML = I('hour', 18) + MR(Math.floor(R.sec / 60)) + ' मि. वाचन'; }
  function closeReader(silent) {
    if (!R) { document.getElementById('libReader')?.remove(); return; }
    clearInterval(R.timer); stopTts(); document.removeEventListener('selectionchange', onSel);
    if (!R.external && (R.sec >= 30 || R.visited.size)) TL.logAdd({ min: Math.round(R.sec / 60), pages: R.visited.size });
    try { R.pdf && R.pdf.destroy(); } catch (e) {}
    const ext = R.external; R = null; document.getElementById('libReader')?.remove(); hideSel(); TL.closeSheet(true);
    if (silent) return;
    if (ext) { if (typeof window.libReturn === 'function') window.libReturn(); } else TL.render();
  }
  window.libClose = () => closeReader();
  window.libOpenMedia = (mediaId, name, mime) => {
    const it = { id: 'ext', external: true, title: (name || 'PDF').replace(/\.pdf$/i, ''), name: name || 'file.pdf', mime: mime || 'application/pdf', mediaId, page: 1 };
    if (!TL.isPdf(it)) { TL.media().url(mediaId).then((u) => { if (!u) return toast('फाइल सापडली नाही'); const a = document.createElement('a'); a.href = u; a.download = it.name; a.click(); }); return; }
    openReader(it, 1);
  };

  // ---------- रचना ----------
  const curChapter = () => { if (!R || !R.outline) return 'पान ' + MR(R ? R.page : 1); let t = ''; R.outline.forEach((o) => { if (o.page <= R.page) t = o.title; }); return t || 'पान ' + MR(R.page); };
  function shell() {
    const el = document.getElementById('libReader'); if (!el || !R) return;
    const it = R.it; const bm = isBm(); const modes = [['day', 'दिवस'], ['sepia', 'सेपिया'], ['night', 'रात्र'], ['sun', 'सूर्यप्रकाश']];
    el.className = 'lb-reader m-' + (D.set.mode || 'sepia') + (D.set.lowRam ? ' low' : '');
    el.innerHTML = `<div class="lb-rhead"><button class="lb-rb" onclick="libClose()" aria-label="मागे">${ic('back', 22)}</button><div class="lb-rt"><b>${esc(it.title)}</b><small id="lbRCh">${esc(curChapter())}</small></div>
        <button class="lb-rb" onclick="TL.rView()" aria-label="${R.view === 'page' ? 'मजकूर मोड' : 'पान मोड'}"><b class="lb-aa">${R.view === 'page' ? 'Aa' : '▤'}</b></button>
        <button class="lb-rb" onclick="TL.rIndex()" aria-label="क्विक इंडेक्स">${ic('list', 21)}</button>
        ${it.external ? '' : `<button class="lb-rb ${bm ? 'on' : ''}" id="lbRBm" onclick="TL.rBm()" aria-label="${bm ? 'बुकमार्क काढा' : 'बुकमार्क करा'}"><svg width="19" height="19" viewBox="0 0 24 24" fill="${bm ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg></button>`}
        <button class="lb-rb" onclick="TL.rMore()" aria-label="अधिक पर्याय">${ic('more', 20)}</button></div>
      <div class="lb-rbody" id="lbRB" onscroll="TL.rAct()" ontouchstart="TL.rAct()"><div class="lb-rmsg">${I('ebook', 70)}<b>पुस्तक उघडत आहे…</b></div></div>
      <div class="lb-rpanel">
        <div class="lb-rrow"><span id="lbRPg">पान ${MR(R.page)} / ${MR(R.pages || '…')} (${MR(R.pages ? Math.round(R.page / R.pages * 100) : 0)}%)</span><span class="lb-rtime" id="lbRTime">${I('hour', 18)}${MR(Math.floor(R.sec / 60))} मि. वाचन</span></div>
        <div class="lb-rrow"><input type="range" class="lb-rslide" id="lbRSl" min="1" max="${R.pages || 1}" value="${R.page}" onchange="TL.rGo(+this.value)" aria-label="पान"><button class="lb-rb sm" onclick="TL.rStep(-1)" aria-label="मागचं पान">${ic('back', 18, 'style="transform:none"')}</button><button class="lb-rb sm" onclick="TL.rStep(1)" aria-label="पुढचं पान">${ic('chev', 18)}</button></div>
        <div class="lb-rrow"><button class="lb-rpill ${R.tts ? 'on' : ''}" onclick="TL.rTts()">${I('music', 22)}${R.tts ? 'थांबवा' : 'ऐकत वाचा'}<i onclick="event.stopPropagation();TL.rRate()">${MR(D.set.ttsRate)}x</i></button><button class="lb-rsq" onclick="TL.rSize(-1)" aria-label="लहान">A−</button><button class="lb-rsq big" onclick="TL.rSize(1)" aria-label="मोठे">A+</button><small>${R.view === 'page' ? MR(Math.round(R.zoom * 100)) + '%' : MR(D.set.fontPx) + ' pt'}</small></div>
        <div class="lb-rmodes">${modes.map(([k, l]) => `<button class="lb-rm k-${k} ${D.set.mode === k ? 'on' : ''}" onclick="TL.rMode('${k}')">${l}</button>`).join('')}<button class="lb-rm ${D.set.lowRam ? 'on' : ''}" onclick="TL.rLow()">लो-रॅम</button></div>
      </div>`;
  }
  async function pageText(n) {
    if (!R) return '';
    if (R.txt) return R.txt[n - 1] || '';
    if (R.ptext[n] != null) return R.ptext[n];
    const all = TL.TEXTS.get(R.it.id); if (all && all[n - 1] != null) return (R.ptext[n] = all[n - 1]);
    try { const tc = await (await R.pdf.getPage(n)).getTextContent(); let lastY = null, out = ''; tc.items.forEach((x) => { const y = x.transform ? Math.round(x.transform[5]) : 0; if (lastY !== null && Math.abs(y - lastY) > 4) out += '\n'; else if (out && !/\s$/.test(out)) out += ' '; out += x.str; lastY = y; }); if (D.set.lowRam) R.ptext = {}; return (R.ptext[n] = out.trim()); } catch (e) { return ''; }
  }
  async function draw() {
    if (!R) return; const box = document.getElementById('lbRB'); if (!box) return;
    const n = R.page; R.visited.add(n);
    if (!R.it.external) { R.it.page = n; save(); }
    const pg = document.getElementById('lbRPg'); if (pg) pg.textContent = `पान ${MR(n)} / ${MR(R.pages)} (${MR(Math.round(n / R.pages * 100))}%)`;
    const sl = document.getElementById('lbRSl'); if (sl) { sl.max = R.pages; sl.value = n; }
    const ch = document.getElementById('lbRCh'); if (ch) ch.textContent = curChapter();
    const bmb = document.getElementById('lbRBm'); if (bmb) { const on = isBm(); bmb.classList.toggle('on', on); bmb.querySelector('svg').setAttribute('fill', on ? 'currentColor' : 'none'); }
    hideSel();
    if (R.view === 'text') {
      const t = await pageText(n);
      const hls = D.notes.filter((x) => x.itemId === R.it.id && x.page === n && x.type === 'highlight');
      let html = '';
      const paras = t ? t.split(/\n{2,}|\n(?=[\u0900-\u097F0-9A-Z])/).map((p) => p.trim()).filter(Boolean) : [];
      let si = 0;
      paras.forEach((p) => { html += '<p>' + sentences(p).map((s) => { let h = esc(s); hls.forEach((x) => { const e = esc(x.text); if (e && h.includes(e)) h = h.split(e).join(`<mark class="hl">${e}</mark>`); }); return `<span class="lb-s" data-i="${si++}">${h}</span>`; }).join(' ') + '</p>'; });
      box.innerHTML = `<div class="lb-rtext" style="font-size:${D.set.fontPx}px">${html || `<div class="lb-rmsg">${I('note', 60)}<b>या पानावर निवडता येईल असा मजकूर नाही</b><small>हे पान स्कॅन केलेलं (फोटो) असावं. "पान" मोडमध्ये वाचा.</small></div>`}</div>`;
      box.scrollTop = 0; return;
    }
    if (!R.pdf) return;
    try {
      const page = await R.pdf.getPage(n); const base = page.getViewport({ scale: 1 });
      const W = (box.clientWidth - 16) * R.zoom; const scale = W / base.width; const dpr = D.set.lowRam ? 1 : Math.min(window.devicePixelRatio || 1, 2.2);
      const vp = page.getViewport({ scale: scale * dpr }); const c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height; c.style.width = (vp.width / dpr) + 'px'; c.className = 'lb-rcanvas';
      await page.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
      if (!R || R.page !== n || R.view !== 'page') return;
      box.innerHTML = ''; const wrap = document.createElement('div'); wrap.className = 'lb-rpagew'; wrap.appendChild(c); box.appendChild(wrap); box.scrollTop = 0;
      if (D.set.lowRam) page.cleanup();
    } catch (e) {}
  }
  const isBm = () => R && D.notes.some((x) => x.itemId === R.it.id && x.type === 'bookmark' && x.page === R.page);

  // ---------- निवड टूलबार ----------
  function onSel() {
    if (!R || R.view !== 'text') return;
    const s = window.getSelection(); const t = s ? String(s).trim() : '';
    const box = document.getElementById('lbRB');
    if (!t || !box || !s.anchorNode || !box.contains(s.anchorNode)) { hideSel(); return; }
    R.sel = t.slice(0, 600);
    let bar = document.getElementById('lbSel');
    if (!bar) { bar = document.createElement('div'); bar.id = 'lbSel'; bar.className = 'lb-sel'; document.body.appendChild(bar); }
    const b = (k, ill, l) => `<button onmousedown="event.preventDefault()" onclick="TL.selDo('${k}')">${I(ill, 24)}<span>${l}</span></button>`;
    bar.innerHTML = b('mean', 'ebook', 'अर्थ') + b('ai', 'ai', 'AI सारांश') + b('voice', 'mic', 'व्हॉईस नोट') + b('hl', 'note', 'हायलाइट') + b('card', 'target', 'फ्लॅशकार्ड') + b('ref', 'link', 'संदर्भ');
    try { const r = s.getRangeAt(0).getBoundingClientRect(); const top = Math.max(70, r.top - 72); bar.style.top = top + 'px'; } catch (e) { bar.style.top = '80px'; }
  }
  function hideSel() { document.getElementById('lbSel')?.remove(); }
  function selDo(k) {
    if (!R) return; const t = R.sel || ''; hideSel(); try { window.getSelection().removeAllRanges(); } catch (e) {}
    const base = { id: uid('n'), itemId: R.it.id, page: R.page, text: t, time: Date.now() };
    if (k === 'mean') meaning(t, 'dict');
    else if (k === 'ai') meaning(t, 'ai');
    else if (k === 'hl') {
      if (R.it.external) { toast('ही फाइल आधी लायब्ररीत जतन करा'); return; }
      D.notes.push(Object.assign(base, { type: 'highlight', color: 'y' })); TL.logAdd({ notes: 1 }); save(); draw();
      TL.sheet('हायलाइट केलं ✓', `<p class="lb-quote">“${esc(t)}”</p><textarea id="lbHN" class="lb-in" rows="3" placeholder="नोट जोडा (ऐच्छिक) — उदा. परीक्षेत विचारलं"></textarea>`, () => { const v = document.getElementById('lbHN').value.trim(); if (v) { base.note = v; save(); } }, 'जतन करा');
    } else if (k === 'voice') {
      if (R.it.external) { toast('ही फाइल आधी लायब्ररीत जतन करा'); return; }
      TL.recordVoice((v) => { D.notes.push(Object.assign(base, { type: 'voice', mediaId: v.mediaId, dur: v.dur })); TL.logAdd({ notes: 1 }); save(); toast('व्हॉईस नोट या पानाशी जोडली ✓'); });
    } else if (k === 'card') cardFrom(t);
    else if (k === 'ref') TL.share({ item: R.it.external ? null : R.it, title: R.it.title, text: t, page: R.page });
  }
  function cardFrom(t, q0, a0) {
    const ws = words(t).filter((w) => w.length >= 4 && !STOP.has(w.toLowerCase())).sort((a, b) => b.length - a.length);
    const a = a0 || (ws[0] || ''); const q = q0 || (a ? t.replace(a, '_____') : t);
    TL.sheet('फ्लॅशकार्ड बनवा', `<label class="lb-lab">प्रश्न (पुढची बाजू)</label><textarea id="lbCQ" class="lb-in" rows="3">${esc(q)}</textarea><label class="lb-lab">उत्तर (मागची बाजू)</label><textarea id="lbCA" class="lb-in" rows="2">${esc(a)}</textarea>`, () => {
      const qq = document.getElementById('lbCQ').value.trim(), aa = document.getElementById('lbCA').value.trim(); if (!qq || !aa) { alert('प्रश्न व उत्तर दोन्ही लिहा'); return false; }
      D.cards.push({ id: uid('c'), itemId: R && !R.it.external ? R.it.id : '', page: R ? R.page : 0, q: qq, a: aa, due: Date.now(), ivl: 0, reps: 0, ok: 0, bad: 0, tag: R ? TL.catName(R.it.cat) : '' }); save(); toast('फ्लॅशकार्ड जोडलं ✓ — आजच्या रिविजनमध्ये');
    }, 'कार्ड जोडा');
  }

  // ---------- शब्दकोश / AI सारांश / सराव प्रश्न ----------
  async function meaning(text, tab) {
    const word = (words(text)[0] || text).trim();
    const tabs = `<div class="lb-tabs3"><button class="${tab === 'dict' ? 'on' : ''}" onclick="TL.mean(${JSON.stringify(text).replace(/"/g, '&quot;')},'dict')">${I('ebook', 20)}शब्दकोश</button><button class="${tab === 'ai' ? 'on' : ''}" onclick="TL.mean(${JSON.stringify(text).replace(/"/g, '&quot;')},'ai')">${I('ai', 20)}AI सारांश</button><button class="${tab === 'quiz' ? 'on' : ''}" onclick="TL.mean(${JSON.stringify(text).replace(/"/g, '&quot;')},'quiz')">${I('target', 20)}सराव प्रश्न</button></div>`;
    if (tab === 'dict') {
      const local = GLOSS[word] || GLOSS[word.replace(/(ाचे|ाची|ाचा|ाला|ात|ने|ांना|ांचे)$/, '')] || '';
      TL.sheet('शब्दकोश', tabs + `<div class="lb-word"><h2>${esc(word)}</h2><button class="lb-circ" onclick="TL.say(${JSON.stringify(word).replace(/"/g, '&quot;')})" aria-label="उच्चार ऐका">${ic('mic', 18)}</button></div><div id="lbDef">${local ? `<p class="lb-def">${esc(local)}</p><span class="lb-tagc">टिटवी शब्दकोश • ऑफलाइन</span>` : '<div class="lb-load">अर्थ शोधत आहे…</div>'}</div>
        <div class="lb-row"><button class="lb-pill" onclick="TL.closeSheet(true);TL.cardFrom(${JSON.stringify(text).replace(/"/g, '&quot;')},'${esc(word).replace(/'/g, '')} म्हणजे काय?',${JSON.stringify(local || '').replace(/"/g, '&quot;')})">${I('note', 22)}फ्लॅशकार्ड बनवा</button></div>`);
      if (!local) {
        let def = '';
        if (navigator.onLine) {
          try {
            if (/^[A-Za-z]+$/.test(word)) { const j = await (await fetch('https://en.wiktionary.org/api/rest_v1/page/definition/' + encodeURIComponent(word.toLowerCase()))).json(); const d = (j.en || [])[0]; if (d) def = d.partOfSpeech + ': ' + (d.definitions || []).slice(0, 2).map((x) => x.definition.replace(/<[^>]+>/g, '')).join(' • '); }
            else {
              const j = await (await fetch('https://mr.wiktionary.org/w/api.php?action=query&prop=extracts&explaintext=1&exintro=1&titles=' + encodeURIComponent(word) + '&format=json&origin=*')).json();
              const pg = Object.values((j.query || {}).pages || {})[0]; if (pg && pg.extract) def = pg.extract.slice(0, 300);
              if (!def) { const w = await (await fetch('https://mr.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(word))).json(); if (w.extract) def = w.extract.slice(0, 320); }
            }
          } catch (e) {}
        }
        const box = document.getElementById('lbDef'); if (box) box.innerHTML = def ? `<p class="lb-def">${esc(def)}</p><span class="lb-tagc">इंटरनेटवरून (विक्शनरी/विकिपीडिया)</span>` : `<p class="lb-def muted">${navigator.onLine ? 'या शब्दाचा अर्थ सापडला नाही.' : 'हा शब्द ऑफलाइन शब्दकोशात नाही — इंटरनेट चालू करून पुन्हा पाहा.'}</p>`;
      }
      return;
    }
    if (tab === 'ai') {
      TL.sheet('AI सारांश', tabs + `<div class="lb-aibox"><div class="h">${I('ai', 24)}<b>निवडलेल्या मजकुराचा सारांश</b></div><div id="lbAiOut"><div class="lb-load">सारांश बनत आहे…</div></div></div>`);
      const r = await ai('खालील मजकुराचा ३ मुद्द्यांत सोप्या मराठीत सारांश द्या:\n\n' + text);
      const box = document.getElementById('lbAiOut'); if (!box) return;
      if (r) box.innerHTML = `<div class="lb-aitext">${esc(r).replace(/\n/g, '<br>')}</div><span class="lb-tagc">AI (तुमचा सर्व्हर)</span>`;
      else { const pts = summarize(text, 3); box.innerHTML = `<ol class="lb-ol">${pts.map((p) => `<li>${esc(p)}</li>`).join('')}</ol><span class="lb-tagc">ऑफलाइन सारांश — महत्त्वाची वाक्यं निवडली. AI साठी सेटिंग्जमध्ये AI सर्व्हर जोडा.</span>`; }
      return;
    }
    const page = R ? await pageText(R.page) : text; const qs = makeQuiz((text.length > 200 ? text : page) || text, 10);
    if (!qs.length) { TL.sheet('सराव प्रश्न', tabs + '<div class="lb-load">या मजकुरातून प्रश्न बनवता आले नाहीत — थोडा मोठा परिच्छेद निवडा.</div>'); return; }
    TL.closeSheet(true); quiz(qs, R ? R.it : null, R ? R.page : 0);
  }
  function say(t) { if (!window.speechSynthesis) { toast('या फोनमध्ये आवाज नाही'); return; } const u = new SpeechSynthesisUtterance(t); const v = pickVoice(); if (v) u.voice = v; u.lang = v ? v.lang : 'mr-IN'; speechSynthesis.cancel(); speechSynthesis.speak(u); }
  function pickVoice() { const vs = (window.speechSynthesis && speechSynthesis.getVoices()) || []; return vs.find((v) => /mr/i.test(v.lang)) || vs.find((v) => /hi/i.test(v.lang)) || null; }

  // ---------- सराव प्रश्न (क्विझ) ----------
  function quiz(qs, it, page, title) {
    const Q = { qs, i: 0, score: 0, it, page };
    const step = () => {
      if (Q.i >= Q.qs.length) { TL.logAdd({ cards: Q.qs.length }); TL.sheet('सराव पूर्ण 🎉', `<div class="lb-qdone">${I('target', 90)}<b>${MR(Q.score)} / ${MR(Q.qs.length)} बरोबर</b><small>${Q.score === Q.qs.length ? 'शाबास! सगळे बरोबर.' : 'चुकलेले प्रश्न "माझ्या नोट्स → चुकलेले" मध्ये जतन झाले.'}</small></div>`, () => {}, 'झालं'); return; }
      const q = Q.qs[Q.i];
      TL.sheet(title || ('सराव प्रश्न ' + MR(Q.i + 1) + ' / ' + MR(Q.qs.length)), `<div class="lb-qq">${esc(q.q)}</div><div class="lb-qopts">${q.opts.map((o, k) => `<button class="lb-qo" data-k="${k}">${esc(o)}</button>`).join('')}</div><div id="lbQF"></div>`);
      document.querySelectorAll('#lbSheet .lb-qo').forEach((b) => b.onclick = () => {
        const k = +b.dataset.k; const ok = k === q.correct;
        document.querySelectorAll('#lbSheet .lb-qo').forEach((x) => { x.disabled = true; const kk = +x.dataset.k; if (kk === q.correct) x.classList.add('ok'); else if (kk === k) x.classList.add('bad'); });
        if (ok) Q.score++; else if (Q.it && !Q.it.external) { const ex = D.notes.find((n) => n.type === 'mistake' && n.q === q.q && n.itemId === Q.it.id); if (ex) { ex.times = (ex.times || 1) + 1; ex.mine = q.opts[k]; } else D.notes.push({ id: uid('n'), itemId: Q.it.id, page: q.page || Q.page, type: 'mistake', q: q.q, opts: q.opts, correct: q.correct, mine: q.opts[k], text: q.q, times: 1, time: Date.now() }); save(); }
        const f = document.getElementById('lbQF'); if (f) f.innerHTML = `<div class="lb-qfb ${ok ? 'ok' : 'bad'}">${ok ? '🎉 बरोबर!' : '❌ बरोबर उत्तर: ' + esc(q.opts[q.correct])}</div><button class="lb-grad lb-big" onclick="TL.quizNext()">${Q.i + 1 < Q.qs.length ? 'पुढचा प्रश्न' : 'निकाल पहा'}</button>`;
      });
    };
    TL.quizNext = () => { Q.i++; step(); };
    step();
  }
  async function quizFromPage() {
    if (!R) return; let text = '';
    for (let p = R.page; p < Math.min(R.pages, R.page + 3) + 1; p++) text += ' ' + await pageText(p);
    if (!text.trim()) { toast('या पानांवर मजकूर नाही (स्कॅन केलेली PDF)'); return; }
    toast('प्रश्न बनत आहेत…');
    let qs = null; const r = await ai('खालील मजकुरावरून मराठीत १० बहुपर्यायी प्रश्न बनवा. फक्त JSON द्या: [{"q":"प्रश्न","opts":["अ","ब","क","ड"],"correct":0}]\n\n' + text.slice(0, 6000));
    if (r) { try { const m = r.match(/\[[\s\S]*\]/); qs = m ? JSON.parse(m[0]).filter((x) => x.q && x.opts && x.opts.length >= 2) : null; } catch (e) { qs = null; } }
    if (!qs || !qs.length) qs = makeQuiz(text, 10);
    if (!qs.length) { toast('प्रश्न बनवता आले नाहीत'); return; }
    quiz(qs, R.it, R.page);
  }

  // ---------- ऐकत वाचा (TTS) ----------
  function stopTts() { if (window.speechSynthesis) speechSynthesis.cancel(); if (R) R.tts = false; document.querySelectorAll('.lb-s.reading').forEach((x) => x.classList.remove('reading')); }
  async function readPage() {
    if (!R || !R.tts) return;
    const t = await pageText(R.page); const ss = sentences(t);
    if (!ss.length) { if (R.page < R.pages) { R.page++; await draw(); return readPage(); } stopTts(); shell(); draw(); return; }
    let i = 0; const v = pickVoice();
    const next = () => {
      if (!R || !R.tts) return;
      document.querySelectorAll('.lb-s.reading').forEach((x) => x.classList.remove('reading'));
      if (i >= ss.length) { if (R.page < R.pages) { R.page++; draw().then(readPage); } else { stopTts(); shell(); draw(); } return; }
      const el = document.querySelector(`.lb-s[data-i="${i}"]`); if (el) { el.classList.add('reading'); el.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
      const u = new SpeechSynthesisUtterance(ss[i]); if (v) u.voice = v; u.lang = v ? v.lang : 'mr-IN'; u.rate = D.set.ttsRate || 1; u.onend = () => { i++; R && (R.last = Date.now()); next(); }; u.onerror = () => { i++; next(); };
      speechSynthesis.speak(u);
    };
    next();
  }

  // ---------- इंडेक्स / अधिक ----------
  async function index() {
    if (!R) return;
    if (R.pdf && !R.outline) { try { const ol = await R.pdf.getOutline(); R.outline = []; for (const o of (ol || []).slice(0, 60)) { let p = 0; try { const dest = typeof o.dest === 'string' ? await R.pdf.getDestination(o.dest) : o.dest; if (dest) p = (await R.pdf.getPageIndex(dest[0])) + 1; } catch (e) {} if (p) R.outline.push({ title: o.title, page: p }); } } catch (e) { R.outline = []; } }
    const bms = D.notes.filter((x) => x.itemId === R.it.id && x.type === 'bookmark').sort((a, b) => a.page - b.page);
    const npages = [...new Set(D.notes.filter((x) => x.itemId === R.it.id && x.type !== 'bookmark').map((x) => x.page))].sort((a, b) => a - b);
    TL.sheet('क्विक इंडेक्स', `<div class="lb-row"><input id="lbGo" class="lb-in" type="number" inputmode="numeric" min="1" max="${R.pages}" placeholder="पान नंबर (१–${MR(R.pages)})" style="flex:1;margin:0"><button class="lb-pill on" onclick="TL.rGo(+document.getElementById('lbGo').value);TL.closeSheet(true)">जा</button></div>
      ${R.outline && R.outline.length ? `<div class="lb-lab">प्रकरणे</div><div class="lb-menu">${R.outline.map((o) => `<button class="lb-mi ${o.page <= R.page ? '' : ''}" onclick="TL.closeSheet(true);TL.rGo(${o.page})"><span>${esc(o.title)}</span><small>पान ${MR(o.page)}</small></button>`).join('')}</div>` : ''}
      <div class="lb-lab">बुकमार्क्स</div>${bms.length ? `<div class="lb-menu">${bms.map((b) => `<button class="lb-mi" onclick="TL.closeSheet(true);TL.rGo(${b.page})">${I('bmk', 24)}<span>पान ${MR(b.page)}</span><small>${TL.ago(b.time)}</small></button>`).join('')}</div>` : '<div class="lb-hint">वरचं 🔖 दाबून पान बुकमार्क करा.</div>'}
      ${npages.length ? `<div class="lb-lab">नोट्स असलेली पानं</div><div class="lb-row wrap">${npages.map((p) => `<button class="lb-pill" onclick="TL.closeSheet(true);TL.rGo(${p})">${MR(p)}</button>`).join('')}</div>` : ''}`);
  }
  function more() {
    if (!R) return; const it = R.it;
    const opts = [
      { label: R.view === 'page' ? 'मजकूर मोड (निवड, हायलाइट, मोठी अक्षरं)' : 'पान मोड (मूळ PDF)', ill: 'ebook', fn: () => TL.rView() },
      { label: 'या पानांवर सराव प्रश्न', ill: 'target', fn: quizFromPage },
      { label: 'या पानाचा AI सारांश', ill: 'ai', fn: async () => meaning(await pageText(R.page) || '', 'ai') },
      { label: 'फोकस टायमर सुरू करा', ill: 'hour', fn: () => { if (TL.focusStart) TL.focusStart(25, it); } }
    ];
    if (!it.external) opts.push({ label: 'नोट्स व हायलाइट्स', ill: 'note', fn: () => { closeReader(true); TL.S.notesItem = it.id; TL.go('notes'); } }, { label: 'फ्लॅशकार्ड्स', ill: 'flame', fn: () => { closeReader(true); TL.go('cards'); } }, { label: 'मित्रांना शेअर करा', ill: 'chat', fn: () => TL.share({ item: it, page: R.page }) });
    else opts.push({ label: 'लायब्ररीत जतन करा', ill: 'bmk', fn: async () => { const b = await TL.media().get(it.mediaId); if (b) { await TL.addFiles([new File([b], it.name, { type: it.mime })], 'book'); } } });
    TL.menu(esc(it.title), opts);
  }
  async function pageImage(it, n) {
    try { const doc = R && R.it === it && R.pdf ? R.pdf : await TL.openPdf(it.mediaId); const pg = await doc.getPage(n); const v0 = pg.getViewport({ scale: 1 }); const vp = pg.getViewport({ scale: 1100 / v0.width }); const c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height; await pg.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise; return await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.85)); } catch (e) { return null; }
  }

  Object.assign(TL, {
    openReader, closeReader, pageImage, ai, summarize, makeQuiz, quiz, say, cardFrom, mean: (t, tab) => meaning(t, tab), selDo,
    rAct: () => { if (R) R.last = Date.now(); },
    rGo: (n) => { if (!R || !n) return; R.page = Math.max(1, Math.min(R.pages || 1, n)); R.last = Date.now(); draw(); if (R.tts) { speechSynthesis.cancel(); setTimeout(readPage, 200); } },
    rStep: (d) => TL.rGo((R ? R.page : 1) + d),
    rView: () => { if (!R) return; if (R.txt) { toast('हे फक्त मजकूर पुस्तक आहे'); return; } R.view = R.view === 'page' ? 'text' : 'page'; D.set.view = R.view; save(); shell(); draw(); if (R.view === 'text') toast('मजकूर निवडा → अर्थ, हायलाइट, फ्लॅशकार्ड'); },
    rMode: (m) => { D.set.mode = m; save(); const el = document.getElementById('libReader'); if (el) { el.className = 'lb-reader m-' + m + (D.set.lowRam ? ' low' : ''); el.querySelectorAll('.lb-rm').forEach((b) => b.classList.toggle('on', b.classList.contains('k-' + m))); } },
    rLow: () => { D.set.lowRam = !D.set.lowRam; save(); shell(); draw(); toast(D.set.lowRam ? 'लो-रॅम मोड चालू — कमी मेमरी' : 'लो-रॅम मोड बंद'); },
    rSize: (d) => { if (!R) return; if (R.view === 'page') { R.zoom = Math.max(1, Math.min(2.5, +(R.zoom + d * 0.25).toFixed(2))); } else D.set.fontPx = Math.max(13, Math.min(30, D.set.fontPx + d * 1)); save(); shell(); draw(); },
    rTts: () => { if (!R) return; if (!window.speechSynthesis) { toast('या फोनमध्ये वाचून दाखवण्याची सोय नाही'); return; } if (R.tts) { stopTts(); shell(); draw(); return; } R.tts = true; if (R.view === 'page' && !R.txt) { R.view = 'text'; } shell(); draw().then(readPage); if (!pickVoice()) toast('मराठी आवाज फोनमध्ये नाही — सेटिंग्ज → Text-to-speech मध्ये मराठी आवाज डाउनलोड करा'); },
    rRate: () => { const r = [0.8, 1, 1.25, 1.5]; D.set.ttsRate = r[(r.indexOf(D.set.ttsRate) + 1) % r.length]; save(); shell(); draw(); if (R && R.tts) { speechSynthesis.cancel(); setTimeout(readPage, 150); } },
    rBm: () => { if (!R) return; const i = D.notes.findIndex((x) => x.itemId === R.it.id && x.type === 'bookmark' && x.page === R.page); if (i >= 0) D.notes.splice(i, 1); else D.notes.push({ id: uid('n'), itemId: R.it.id, page: R.page, type: 'bookmark', time: Date.now() }); save(); draw(); toast(i >= 0 ? 'बुकमार्क काढला' : 'पान बुकमार्क केलं 🔖'); },
    rIndex: index, rMore: more
  });
})();

;
/* ===== lib-study.js ===== */
// टिटवी लायब्ररी — नोट्स व हायलाइट्स, चुकलेले प्रश्न, ऑटो-रिविजन फ्लॅशकार्ड्स, वाचन फोकस टायमर व स्ट्रीक
(function () {
  const TL = window.TL; if (!TL) return;
  const { D, S, esc, MR, toast, I, ic, save, uid, dayKey } = TL;
  const DAY = 864e5;

  // ---------- ७. नोट्स ----------
  function notesView() {
    const it = S.notesItem ? TL.byId(S.notesItem) : null;
    const all = D.notes.filter((n) => (!it || n.itemId === it.id) && (!TL.byId(n.itemId) || !TL.byId(n.itemId).private || S.unlocked)).sort((a, b) => b.time - a.time);
    const f = S.noteChip || 'all';
    const kinds = { all: () => true, highlight: (n) => n.type === 'highlight', note: (n) => n.type === 'highlight' && n.note, voice: (n) => n.type === 'voice', mistake: (n) => n.type === 'mistake', bookmark: (n) => n.type === 'bookmark' };
    const list = all.filter(kinds[f]);
    const cnt = (k) => all.filter(kinds[k]).length;
    const src = (n) => { const b = TL.byId(n.itemId); return (it ? '' : (b ? esc(b.title) + ' • ' : '')) + (n.page ? 'पान ' + MR(n.page) + ' • ' : '') + TL.ago(n.time); };
    const card = (n) => {
      if (n.type === 'mistake') return `<div class="lb-nc bad"><div class="h">${I('target', 20)}<b>चुकलेला प्रश्न</b><span>${src(n)}</span>${n.times > 1 ? `<em>${MR(n.times)} वेळा चुकला</em>` : ''}</div><div class="lb-nq">${esc(n.q)}</div><div class="lb-nans"><span class="bad">तुमचं: ${esc(n.mine || '—')} ✗</span><span class="ok">बरोबर: ${esc(n.opts ? n.opts[n.correct] : '')} ✓</span></div><div class="lb-row">${n.page && TL.byId(n.itemId) ? `<button class="lb-pill" onclick="TL.open('${n.itemId}',${n.page})">पान ${MR(n.page)} वर जा</button>` : ''}<button class="lb-pill on" onclick="TL.redoMistakes('${n.itemId}')">पुन्हा सराव करा</button><button class="lb-x3" onclick="TL.noteDel('${n.id}')" aria-label="काढा">${ic('x', 14)}</button></div></div>`;
      if (n.type === 'voice') return `<div class="lb-nc"><div class="h">${I('mic', 20)}<b>व्हॉईस नोट</b><span>${src(n)}</span></div><div class="lb-vrow"><button class="lb-vplay" onclick="TL.playNote('${n.id}',this)" aria-label="ऐका">${ic('play', 14)}</button><span class="lb-vw">${[8, 16, 22, 12, 20, 26, 14, 18, 10, 22, 12, 8, 16, 20].map((h) => `<i style="height:${h}px"></i>`).join('')}</span><small>${MR(Math.floor((n.dur || 0) / 60))}:${MR(String(Math.round((n.dur || 0) % 60)).padStart(2, '0'))}</small></div>${n.text ? `<div class="lb-nsub">“${esc(n.text.slice(0, 160))}”</div>` : ''}<div class="lb-row"><button class="lb-pill" onclick="TL.open('${n.itemId}',${n.page || 1})">पानावर जा</button><button class="lb-x3" onclick="TL.noteDel('${n.id}')" aria-label="काढा">${ic('x', 14)}</button></div></div>`;
      if (n.type === 'bookmark') return `<div class="lb-nc"><div class="h">${I('bmk', 20)}<b>बुकमार्क</b><span>${src(n)}</span></div><div class="lb-row"><button class="lb-pill on" onclick="TL.open('${n.itemId}',${n.page})">पान ${MR(n.page)} उघडा</button><button class="lb-x3" onclick="TL.noteDel('${n.id}')" aria-label="काढा">${ic('x', 14)}</button></div></div>`;
      if (n.type === 'anote') return `<div class="lb-nc"><div class="h">${I('music', 20)}<b>ऑडिओ नोट</b><span>${esc((TL.byId(n.itemId) || {}).title || '')} • ${TL.fmtT ? TL.fmtT(n.t) : ''}</span></div><div class="lb-nsub">${esc(n.text)}</div><div class="lb-row"><button class="lb-pill" onclick="TL.seekNote('${n.id}')">या वेळेवर ऐका</button><button class="lb-x3" onclick="TL.noteDel('${n.id}')" aria-label="काढा">${ic('x', 14)}</button></div></div>`;
      return `<div class="lb-nc"><div class="h">${I('note', 20)}<b>हायलाइट</b><span>${src(n)}</span><button class="lb-icb" onclick="TL.noteLink('${n.id}')" aria-label="परिच्छेदाची लिंक">${I('link', 22)}</button></div><div class="lb-nhl"><span>${esc(n.text)}</span></div>${n.note ? `<div class="lb-nsub">नोट: ${esc(n.note)}</div>` : ''}<div class="lb-row"><button class="lb-pill" onclick="TL.open('${n.itemId}',${n.page || 1})">पान ${MR(n.page || 1)} वर जा</button><button class="lb-pill" onclick="TL.noteEdit('${n.id}')">नोट ${n.note ? 'बदला' : 'जोडा'}</button><button class="lb-pill" onclick="TL.cardFrom(${JSON.stringify(n.text).replace(/"/g, '&quot;')})">फ्लॅशकार्ड</button><button class="lb-x3" onclick="TL.noteDel('${n.id}')" aria-label="काढा">${ic('x', 14)}</button></div></div>`;
    };
    const chips = [['all', 'सगळे', ''], ['highlight', 'हायलाइट्स', 'note'], ['note', 'नोट्स', 'pdf'], ['voice', 'व्हॉईस', 'mic'], ['mistake', 'चुकलेले', 'target'], ['bookmark', 'बुकमार्क', 'bmk']];
    return `<div class="lb-pg"><div class="lb-top"><button class="lb-circ" onclick="TL.back()" aria-label="मागे">${ic('back', 21)}</button>${it ? TL.cover(it, 30, 44) : I('note', 38)}<div class="lb-tt"><h1>माझ्या नोट्स</h1><small>${it ? esc(it.title) + ' • ' : ''}${MR(all.length)} गोष्टी</small></div><button class="lb-pill" onclick="TL.notesTxt()">${I('pdf', 22)}TXT</button></div>
      <div class="lb-chips">${chips.map(([k, l, ill]) => TL.chip(f === k, l + ' ' + MR(cnt(k)), `TL.noteChip('${k}')`, ill)).join('')}</div>
      ${list.length ? `<div class="lb-ncs">${list.slice(0, 120).map(card).join('')}</div>` : TL.empty('note', 'अजून नोट्स नाहीत', 'पुस्तक "मजकूर" मोडमध्ये उघडा, ओळ निवडा आणि हायलाइट, व्हॉईस नोट किंवा फ्लॅशकार्ड बनवा. सराव प्रश्नांतले चुकलेले इथे जमा होतात.')}
      <div class="lb-darkhint">${I('link', 30)}<span>परिच्छेदाच्या 🔗 ने लिंक कॉपी करा — चॅटमध्ये पाठवल्यावर मित्राला पुस्तक, पान व ओळ दिसते</span></div></div>`;
  }
  let noteAudio = null;
  async function playNote(id, btn) {
    const n = D.notes.find((x) => x.id === id); if (!n) return;
    if (noteAudio) { noteAudio.pause(); noteAudio = null; document.querySelectorAll('.lb-vplay.on').forEach((b) => { b.classList.remove('on'); b.innerHTML = ic('play', 14); }); if (btn && btn.dataset.on) { delete btn.dataset.on; return; } }
    const u = await TL.media().url(n.mediaId); if (!u) { toast('ऑडिओ सापडला नाही'); return; }
    noteAudio = new Audio(u); noteAudio.play().catch(() => {}); if (btn) { btn.classList.add('on'); btn.dataset.on = 1; btn.innerHTML = ic('pause', 14); }
    noteAudio.onended = () => { if (btn) { btn.classList.remove('on'); delete btn.dataset.on; btn.innerHTML = ic('play', 14); } noteAudio = null; };
  }
  function notesTxt() {
    const it = S.notesItem ? TL.byId(S.notesItem) : null;
    const list = D.notes.filter((n) => (!it || n.itemId === it.id) && n.type !== 'bookmark');
    const t = list.map((n) => `[${(TL.byId(n.itemId) || {}).title || ''}${n.page ? ' • पान ' + n.page : ''}] ${n.type === 'mistake' ? 'प्रश्न: ' + n.q + ' | बरोबर: ' + (n.opts ? n.opts[n.correct] : '') : n.text || ''}${n.note ? '\n  नोट: ' + n.note : ''}`).join('\n\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([t || 'नोट्स नाहीत'], { type: 'text/plain' })); a.download = (it ? it.title : 'titvi') + ' नोट्स.txt'; a.click(); toast('TXT फाइल सेव्ह होत आहे ✓');
  }
  function redoMistakes(itemId) {
    const ms = D.notes.filter((n) => n.type === 'mistake' && (!itemId || n.itemId === itemId));
    if (!ms.length) return;
    TL.quiz(ms.map((m) => ({ q: m.q, opts: m.opts, correct: m.correct, page: m.page })), TL.byId(itemId), 0, 'चुकलेले प्रश्न — पुन्हा');
  }

  // ---------- ८. फ्लॅशकार्ड्स ----------
  function dueCards() { const now = Date.now(); return D.cards.filter((c) => (c.due || 0) <= now).sort((a, b) => (a.reps || 0) - (b.reps || 0) || a.due - b.due); }
  function cardsView() {
    if (!S.cardT0) S.cardT0 = Date.now();
    const due = S.cardAll ? D.cards.slice() : dueCards(); const c = due[0];
    const today = (D.log[dayKey()] || {}).cards || 0; const goal = D.set.goalCards || 15; const pct = Math.min(100, Math.round(today / goal * 100));
    const again = due.filter((x) => x.bad && x.ivl === 0).length, newer = due.filter((x) => !x.reps).length, rest = due.length - again - newer;
    const ok = D.cards.reduce((a, x) => a + (x.ok || 0), 0), bad = D.cards.reduce((a, x) => a + (x.bad || 0), 0);
    const it = c && c.itemId ? TL.byId(c.itemId) : null;
    const next = D.cards.filter((x) => x.due > Date.now()).sort((a, b) => a.due - b.due)[0];
    const body = !D.cards.length ? TL.empty('target', 'अजून फ्लॅशकार्ड्स नाहीत', 'पुस्तकातली ओळ निवडा → "फ्लॅशकार्ड", किंवा खालचं बटण दाबून स्वतः कार्ड बनवा. टिटवी योग्य दिवशी पुन्हा विचारेल.', `<button class="lb-grad lb-pbtn" onclick="TL.cardFrom('')">${ic('plus', 16)} नवीन कार्ड</button>`)
      : !c ? `<div class="lb-empty">${I('flame', 84)}<b>आजचं रिविजन पूर्ण 🎉</b><small>${next ? 'पुढचं कार्ड ' + new Date(next.due).toLocaleDateString('mr-IN', { day: 'numeric', month: 'short' }) + ' ला' : ''}</small><button class="lb-pill on" onclick="TL.cardAll()">तरीही सगळ्यांचा सराव करा</button></div>`
        : `<div class="lb-fstack"><i></i><i></i><div class="lb-fcard ${S.cardFlip ? 'flip' : ''}" onclick="TL.cardFlip()"><div class="h"><span class="g">${esc(c.tag || 'व्याख्या व नियम')}</span>${it ? `<span class="o">${esc(it.title.slice(0, 22))}${c.page ? ' • पान ' + MR(c.page) : ''}</span>` : ''}</div>
          <div class="m"><span class="lb-fill">${I('ebook', 88)}</span><small>कार्ड ${MR(Math.min(today + 1, today + due.length))} • ${MR(due.length)} बाकी</small><b class="q">${esc(S.cardFlip ? c.a : c.q)}</b>${S.cardFlip ? `<small class="qa">प्रश्न: ${esc(c.q.slice(0, 90))}</small>` : ''}</div>
          <button class="lb-flipb" onclick="event.stopPropagation();TL.cardFlip()">${ic('back', 16, 'style="transform:rotate(90deg)"')}${S.cardFlip ? 'प्रश्न पहा' : 'उत्तर पहा'}</button><small class="t">कार्डवर टॅप करून उलटा</small></div></div>
        <div class="lb-hint c">उत्तर किती आठवलं? पुढचं रिविजन ठरेल</div>
        <div class="lb-grades"><button class="g1" onclick="TL.grade(0)">कठीण<small>लगेच पुन्हा</small></button><button class="g2" onclick="TL.grade(1)">ठीक<small>${MR(Math.max(3, Math.round((c.ivl || 0) * 2)))} दिवसांनी</small></button><button class="g3" onclick="TL.grade(2)">सोपे<small>${MR(Math.max(7, Math.round((c.ivl || 0) * 3)))} दिवसांनी</small></button></div>`;
    return `<div class="lb-pg"><div class="lb-top"><button class="lb-circ" onclick="TL.back()" aria-label="मागे">${ic('back', 21)}</button>${I('ai', 38)}<div class="lb-tt"><h1>आजचं रिविजन</h1><small>फ्लॅशकार्ड्स • अभ्यास सराव</small></div><span class="lb-streak">${I('flame', 20)}${MR(TL.streak())} दिवस</span><button class="lb-circ" onclick="TL.cardFrom('')" aria-label="नवीन कार्ड">${ic('plus', 20)}</button></div>
      ${D.cards.length ? `<div class="lb-goal"><div class="h"><b>आजचं ध्येय: ${MR(today)} / ${MR(goal)} कार्ड्स</b><span>${MR(pct)}%</span></div><i class="lb-bar big"><i style="width:${pct}%"></i></i><div class="lb-row"><span class="lb-mini r">पुन्हा: ${MR(again)}</span><span class="lb-mini y">आज देय: ${MR(rest)}</span><span class="lb-mini g">नवीन: ${MR(newer)}</span><button class="lb-link" onclick="TL.goalCards()">ध्येय बदला</button></div></div>` : ''}
      ${body}
      ${D.cards.length ? `<div class="lb-cfoot"><span>वेळ: ${MR(Math.round((Date.now() - S.cardT0) / 60000))} मि.</span><span>लक्षात राहिलेले: ${MR(ok + bad ? Math.round(ok / (ok + bad) * 100) : 0)}%</span>${it ? `<button class="lb-link" onclick="TL.open('${it.id}',${c.page || 1})">पुस्तकाशी जोडलेले</button>` : `<span>${MR(D.cards.length)} कार्ड्स</span>`}</div>` : ''}</div>`;
  }
  function grade(g) {
    const due = S.cardAll ? D.cards.slice() : dueCards(); const c = due[0]; if (!c) return;
    c.reps = (c.reps || 0) + 1;
    if (g === 0) { c.ivl = 0; c.bad = (c.bad || 0) + 1; c.due = Date.now() + 60000; }
    else { c.ok = (c.ok || 0) + 1; c.ivl = g === 1 ? Math.max(3, Math.round((c.ivl || 0) * 2)) : Math.max(7, Math.round((c.ivl || 0) * 3)); c.due = Date.now() + c.ivl * DAY; }
    if (S.cardAll) { D.cards.push(D.cards.splice(D.cards.indexOf(c), 1)[0]); }
    TL.logAdd({ cards: 1 }); S.cardFlip = false; save(); TL.render();
  }

  // ---------- ९. फोकस ----------
  const F = { dur: 25, end: 0, left: 25 * 60, run: false, brk: false, itemId: '', tm: null };
  function focusTick() {
    if (!F.run) return; F.left = Math.max(0, Math.round((F.end - Date.now()) / 1000));
    const t = document.getElementById('lbFT'); if (t) { t.textContent = MR(Math.floor(F.left / 60)) + ':' + MR(String(F.left % 60).padStart(2, '0')); const r = document.getElementById('lbFR'); if (r) r.setAttribute('stroke-dasharray', `${(540 * (1 - F.left / (F.dur * 60))).toFixed(0)} 540`); }
    if (F.left <= 0) {
      F.run = false; clearInterval(F.tm); if (navigator.vibrate) navigator.vibrate([200, 100, 200, 100, 300]);
      try { const ac = new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(); o.frequency.value = 880; o.connect(ac.destination); o.start(); o.stop(ac.currentTime + 0.4); } catch (e) {}
      if (!F.brk) { TL.logAdd({ min: F.dur }); toast('🎉 ' + MR(F.dur) + ' मिनिटांचं फोकस सत्र पूर्ण! ५ मिनिटं विश्रांती घ्या'); F.brk = true; F.dur = 5; F.left = 300; } else { toast('विश्रांती संपली — पुन्हा वाचूया!'); F.brk = false; F.dur = 25; F.left = 1500; }
      if (TL.S.view === 'focus') TL.render();
    }
  }
  function focusStart(min, it) { if (min) { F.dur = min; F.left = min * 60; F.brk = false; } if (it) F.itemId = it.id; F.end = Date.now() + F.left * 1000; F.run = true; clearInterval(F.tm); F.tm = setInterval(focusTick, 1000); if (TL.S.view !== 'focus') { if (document.getElementById('libReader') && TL.closeReader) TL.closeReader(true); TL.go('focus'); } else TL.render(); }
  function focusView() {
    const it = (F.itemId && TL.byId(F.itemId)) || D.items.filter((x) => x.kind === 'book' && x.opened).sort((a, b) => b.opened - a.opened)[0];
    const now = new Date(); const y = now.getFullYear(), m = now.getMonth(); const days = new Date(y, m + 1, 0).getDate();
    let cells = '', read = 0;
    for (let d = 1; d <= days; d++) { const L = D.log[dayKey(new Date(y, m, d).getTime())]; const v = L ? (L.min || 0) + (L.cards || 0) / 3 : 0; if (v > 0) read++; const lv = v === 0 ? 0 : v < 10 ? 1 : v < 25 ? 2 : 3; cells += `<i class="lv${lv} ${d === now.getDate() ? 'today' : ''} ${d > now.getDate() ? 'fut' : ''}" title="${d}"></i>`; }
    const wk = [0, 1, 2, 3, 4, 5, 6].map((i) => D.log[dayKey(Date.now() - i * DAY)] || {}); const wmin = wk.reduce((a, L) => a + (L.min || 0), 0), wpg = wk.reduce((a, L) => a + (L.pages || 0), 0), wn = wk.reduce((a, L) => a + (L.notes || 0), 0);
    const tmin = (D.log[dayKey()] || {}).min || 0; const gp = Math.min(100, Math.round(tmin / (D.set.goalMin || 30) * 100));
    const pct = 1 - F.left / (F.dur * 60);
    return `<div class="lb-pg"><div class="lb-top"><button class="lb-circ" onclick="TL.back()" aria-label="मागे">${ic('back', 21)}</button>${I('hour', 38)}<div class="lb-tt"><h1>वाचन फोकस</h1><small>टायमर, ध्येय आणि स्ट्रीक</small></div><span class="lb-streak">${I('flame', 20)}${MR(TL.streak())} दिवस</span></div>
      <div class="lb-focus">${it ? `<button class="lb-fbook" onclick="TL.open('${it.id}')">${TL.cover(it, 22, 30)}${esc(it.title.slice(0, 30))}</button>` : ''}
        <div class="lb-ring"><svg width="196" height="196" viewBox="0 0 200 200" role="img" aria-label="टायमर"><defs><linearGradient id="lbfg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a78bfa"/><stop offset="1" stop-color="#f472b6"/></linearGradient></defs><circle cx="100" cy="100" r="86" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="14"/><circle id="lbFR" cx="100" cy="100" r="86" fill="none" stroke="url(#lbfg)" stroke-width="14" stroke-linecap="round" stroke-dasharray="${(540 * pct).toFixed(0)} 540" transform="rotate(-90 100 100)"/></svg><div><b id="lbFT">${MR(Math.floor(F.left / 60))}:${MR(String(F.left % 60).padStart(2, '0'))}</b><small>${F.brk ? 'विश्रांती' : MR(F.dur) + ' मि. फोकस सत्र'}</small></div></div>
        <div class="lb-fbtns"><button class="lb-fb" onclick="TL.focusReset()" aria-label="पुन्हा सुरू">${ic('back', 20, 'style="transform:rotate(-45deg)"')}</button><button class="lb-fb big" onclick="TL.focusToggle()" aria-label="${F.run ? 'थांबवा' : 'सुरू करा'}">${ic(F.run ? 'pause' : 'play', 22)}</button><button class="lb-fb wide" onclick="TL.focusBreak()">५ मि. ब्रेक</button></div>
        <div class="lb-fdur">${[15, 25, 45].map((n) => `<button class="${F.dur === n && !F.brk ? 'on' : ''}" onclick="TL.focusDur(${n})">${MR(n)} मि.</button>`).join('')}</div>
        <small class="lb-fnote">फोन बाजूला ठेवा — वेळ संपल्यावर कंपन व आवाज येईल</small></div>
      <div class="lb-cal"><div class="h">${I('cal', 24)}<b>${now.toLocaleDateString('mr-IN', { month: 'long' })} — वाचनाचे दिवस</b><span>${MR(read)} / ${MR(now.getDate())} दिवस</span></div><div class="lb-calg">${cells}</div><div class="lb-leg">कमी<i class="lv0"></i><i class="lv1"></i><i class="lv2"></i><i class="lv3"></i>जास्त</div></div>
      <div class="lb-stats"><div>${I('hour', 34)}<b>${MR(Math.floor(wmin / 60))} ता. ${MR(wmin % 60)} मि.</b><small>या आठवड्यात</small></div><div>${I('ebook', 34)}<b>${MR(wpg)} पानं</b><small>वाचली</small></div><div>${I('note', 34)}<b>${MR(wn)} नोट्स</b><small>लिहिल्या</small></div></div>
      <div class="lb-goalb"><div><b>आजचं ध्येय: ${MR(D.set.goalMin)} मि. (${MR(tmin)} झाले)</b><i class="lb-bar"><i style="width:${gp}%"></i></i></div><button class="lb-pill" onclick="TL.goalMin()">ध्येय बदला</button></div></div>`;
  }

  TL.V.notes = notesView; TL.V.cards = cardsView; TL.V.focus = focusView;
  TL.beforeBack = TL.beforeBack || {}; TL.beforeBack.cards = () => { S.cardT0 = 0; S.cardFlip = false; S.cardAll = false; };
  Object.assign(TL, {
    noteChip: (k) => { S.noteChip = k; TL.render(); }, playNote, notesTxt, redoMistakes,
    noteDel: (id) => { if (!confirm('हे काढायचं?')) return; D.notes = D.notes.filter((n) => n.id !== id); save(); TL.render(); },
    noteEdit: (id) => { const n = D.notes.find((x) => x.id === id); if (!n) return; TL.sheet('नोट', `<p class="lb-quote">“${esc(n.text)}”</p><textarea id="lbNE" class="lb-in" rows="4">${esc(n.note || '')}</textarea>`, () => { n.note = document.getElementById('lbNE').value.trim(); save(); TL.render(); }, 'जतन करा'); },
    noteLink: (id) => { const n = D.notes.find((x) => x.id === id); if (!n) return; TL.share({ item: TL.byId(n.itemId), title: (TL.byId(n.itemId) || {}).title, text: n.text, note: n.note, page: n.page }); },
    cardFlip: () => { S.cardFlip = !S.cardFlip; TL.render(); }, grade, cardAll: () => { S.cardAll = true; TL.render(); },
    goalCards: () => { const v = parseInt(prompt('रोज किती कार्ड्स?', D.set.goalCards), 10); if (v > 0) { D.set.goalCards = v; save(); TL.render(); } },
    focusStart, focusToggle: () => { if (F.run) { F.run = false; clearInterval(F.tm); F.left = Math.max(0, Math.round((F.end - Date.now()) / 1000)); TL.render(); } else focusStart(0); },
    focusReset: () => { F.run = false; clearInterval(F.tm); F.brk = false; F.left = F.dur * 60; TL.render(); }, focusBreak: () => { F.brk = true; F.dur = 5; F.left = 300; focusStart(0); },
    focusDur: (n) => { if (F.run) return toast('आधी टायमर थांबवा'); F.dur = n; F.left = n * 60; F.brk = false; TL.render(); },
    goalMin: () => { const v = parseInt(prompt('रोज किती मिनिटं वाचायचं?', D.set.goalMin), 10); if (v > 0) { D.set.goalMin = v; save(); TL.render(); } }
  });
})();

;
/* ===== lib-audio.js ===== */
// टिटवी लायब्ररी — ऑडिओ हब: ऑडिओबुक्स, व्हॉईस नोट्स, लेक्चर्स, सराव • वेव्हफॉर्म, स्पीड, ±१०से., स्लीप टायमर,
// टाइम-स्टॅम्प बुकमार्क, आपोआप अध्याय (शांततेवरून), वेळेवर नोट (व्हॉईस-टू-नोट), लॉक स्क्रीन नियंत्रणे
(function () {
  const TL = window.TL; if (!TL) return;
  const { D, S, esc, MR, toast, I, ic, save, uid } = TL;
  const A = new Audio(); A.preload = 'metadata';
  const AU = { id: '', sleepEnd: 0, sleepCh: false, lastSave: 0 };
  const fmtT = (s) => { s = Math.max(0, Math.round(s || 0)); const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60; return (h ? MR(h) + ':' + MR(String(m).padStart(2, '0')) : MR(m)) + ':' + MR(String(x).padStart(2, '0')); };
  const cur = () => TL.byId(AU.id);
  const SUBS = [['all', 'सर्व', ''], ['audiobook', 'ऑडिओबुक्स', 'music'], ['voice', 'व्हॉईस नोट्स', 'mic'], ['lecture', 'लेक्चर्स', 'ebook'], ['practice', 'सराव', 'target']];

  async function playAudio(it, at) {
    if (!it || !it.mediaId) return;
    if (AU.id !== it.id || !A.src) { const u = await TL.media().url(it.mediaId); if (!u) { toast('ऑडिओ फाइल सापडली नाही'); return; } AU.id = it.id; A.src = u; A.currentTime = 0; await new Promise((r) => { A.onloadedmetadata = r; setTimeout(r, 1500); }); if (A.duration && isFinite(A.duration)) { it.audio.dur = A.duration; save(); } A.currentTime = at != null ? at : (it.audio.pos > 3 && it.audio.pos < (it.audio.dur || 9e9) - 3 ? it.audio.pos : 0); }
    else if (at != null) A.currentTime = at;
    A.playbackRate = it.audio.speed || 1;
    A.play().catch(() => {}); it.opened = Date.now(); save();
    try { if ('mediaSession' in navigator) { navigator.mediaSession.metadata = new MediaMetadata({ title: it.title, artist: 'टिटवी लायब्ररी', artwork: [{ src: './img/lib/music.webp', sizes: '192x192', type: 'image/webp' }] }); navigator.mediaSession.setActionHandler('play', () => A.play()); navigator.mediaSession.setActionHandler('pause', () => A.pause()); navigator.mediaSession.setActionHandler('seekbackward', () => skip(-10)); navigator.mediaSession.setActionHandler('seekforward', () => skip(10)); } } catch (e) {}
    if (!it.audio.peaks && !D.set.lowRam) setTimeout(() => peaks(it), 400);
    ui();
  }
  function skip(d) { A.currentTime = Math.max(0, Math.min((A.duration || 0) - 0.5, A.currentTime + d)); ui(); }
  A.addEventListener('timeupdate', () => {
    const it = cur(); if (!it) return;
    it.audio.pos = A.currentTime; if (Date.now() - AU.lastSave > 5000) { AU.lastSave = Date.now(); save(); }
    if (AU.sleepEnd && Date.now() >= AU.sleepEnd) { A.pause(); AU.sleepEnd = 0; toast('स्लीप टायमर — ऑडिओ थांबवला 🌙'); }
    if (AU.sleepCh) { const ch = chapters(it); const nx = ch.find((c) => c.t > (AU.chStart || 0) + 1); if (nx && A.currentTime >= nx.t) { A.pause(); AU.sleepCh = false; toast('अध्याय संपला — ऑडिओ थांबवला 🌙'); } }
    tick();
  });
  A.addEventListener('play', ui); A.addEventListener('pause', () => { const it = cur(); if (it) { it.audio.pos = A.currentTime; save(); } ui(); });
  A.addEventListener('ended', () => { const it = cur(); if (it) { it.audio.pos = 0; it.audio.done = true; save(); } ui(); });
  function tick() {
    const it = cur(); if (!it) return; const d = A.duration || it.audio.dur || 1; const p = A.currentTime / d;
    const c = document.getElementById('lbACur'); if (c) c.style.left = (p * 100) + '%';
    const t = document.getElementById('lbATime'); if (t) t.textContent = fmtT(A.currentTime);
    const pb = document.getElementById('lbAPB'); if (pb) pb.style.width = (p * 100) + '%';
    document.querySelectorAll('#lbWave i').forEach((b, i, all) => b.classList.toggle('on', i / all.length <= p));
    const nowCh = document.querySelector('.lb-chap.now'); const ch = chapters(it); let k = -1; ch.forEach((x, i) => { if (x.t <= A.currentTime + 0.5) k = i; });
    if (nowCh && +nowCh.dataset.i !== k) TL.S.view === 'player' && TL.render();
  }
  function ui() { if (TL.S.view === 'audio' || TL.S.view === 'player') { const v = document.getElementById('mainView'); const sc = v ? v.scrollTop : 0; TL.render(); if (v) v.scrollTop = sc; } }

  // वेव्हफॉर्म + आपोआप अध्याय (शांततेच्या जागा)
  async function peaks(it) {
    if (it.audio.peaks || (it.size || 0) > 25 * 1048576) return;
    try {
      const b = await TL.media().get(it.mediaId); if (!b) return;
      const AC = window.OfflineAudioContext || window.webkitOfflineAudioContext || window.AudioContext; const ac = new (window.AudioContext || window.webkitAudioContext)();
      const buf = await ac.decodeAudioData(await b.arrayBuffer()); const ch = buf.getChannelData(0); const N = 60, M = 400;
      const fine = new Float32Array(M); const step = Math.floor(ch.length / M);
      for (let i = 0; i < M; i++) { let s = 0; for (let j = i * step; j < (i + 1) * step; j += 64) s += ch[j] * ch[j]; fine[i] = Math.sqrt(s / (step / 64)); }
      const mx = Math.max(...fine) || 1; const pk = []; for (let i = 0; i < N; i++) { let m = 0; for (let j = Math.floor(i * M / N); j < Math.floor((i + 1) * M / N); j++) m = Math.max(m, fine[j]); pk.push(+(m / mx).toFixed(2)); }
      it.audio.peaks = pk; it.audio.dur = it.audio.dur || buf.duration;
      const binSec = buf.duration / M; const auto = []; let run = 0;
      for (let i = 0; i < M; i++) { if (fine[i] < mx * 0.06) run++; else { if (run * binSec >= 1.2 && i * binSec > 20 && (!auto.length || i * binSec - auto[auto.length - 1].t > 60)) auto.push({ t: Math.round(i * binSec), title: 'भाग ' + MR(auto.length + 2) }); run = 0; } }
      it.audio.auto = auto.slice(0, 14); save(); try { ac.close(); } catch (e) {} ui(); void AC;
    } catch (e) {}
  }
  function chapters(it) {
    const a = it.audio; const own = (a.chapters || []).map((c) => Object.assign({ own: 1 }, c));
    const marks = (a.marks || []).map((m) => ({ t: m.t, title: m.label || 'बुकमार्क', mark: 1 }));
    const auto = own.length ? [] : (a.auto || []);
    const all = [{ t: 0, title: 'सुरुवात' }].concat(own, auto, marks).sort((x, y) => x.t - y.t);
    return all.filter((c, i) => i === 0 || Math.abs(c.t - all[i - 1].t) > 1 || c.mark);
  }

  // ---------- १०. ऑडिओ हब ----------
  function audioView() {
    const all = D.items.filter((x) => x.kind === 'audio' && (!x.private || S.unlocked));
    const f = S.audSub || 'all'; const list = all.filter((x) => f === 'all' || x.audio.sub === f).sort((a, b) => (b.opened || b.added) - (a.opened || a.added));
    const it = cur() || list[0];
    let card = '';
    if (it) {
      const a = it.audio; const d = A.src && AU.id === it.id ? (A.duration || a.dur) : a.dur; const pos = AU.id === it.id ? A.currentTime : a.pos; const p = d ? pos / d : 0; const playing = AU.id === it.id && !A.paused;
      const pk = a.peaks || [10, 18, 26, 14, 32, 22, 40, 28, 18, 36, 48, 30, 22, 44, 18, 30, 46, 34, 20, 32, 44, 26, 16, 36, 22, 30, 14, 24, 34, 18, 28, 12, 22, 30, 16, 10].map((v) => v / 48);
      card = `<div class="lb-now dark"><div class="lb-nowh">${it.cover ? `<img class="lb-acov" src="${it.cover}" alt="">` : `<span class="lb-acov">${I(a.sub === 'voice' ? 'mic' : 'music', 64)}</span>`}<div><small class="lb-live">${playing ? 'आता सुरू आहे' : 'शेवटचं ऐकलेलं'} • ${({ audiobook: 'ऑडिओबुक', voice: 'व्हॉईस नोट', lecture: 'लेक्चर', practice: 'सराव' })[a.sub] || 'ऑडिओ'}</small><b>${esc(it.title)}</b><span class="lb-off d">${ic('check', 12)} ऑफलाइन</span></div><button class="lb-dots w" onclick="TL.itemMenu('${it.id}')" aria-label="पर्याय">${ic('more', 18)}</button></div>
        <div class="lb-wave" id="lbWave" onclick="TL.waveSeek(event,this)" role="slider" aria-label="ऑडिओ प्रगती" aria-valuenow="${Math.round(p * 100)}">${pk.map((v, i) => `<i class="${i / pk.length <= p ? 'on' : ''}" style="height:${Math.max(6, Math.round(v * 52))}px"></i>`).join('')}<span id="lbACur" style="left:${p * 100}%"></span></div>
        <div class="lb-atimes"><span id="lbATime">${fmtT(pos)}</span><span class="lb-amarks">${(a.marks || []).slice(0, 3).map((m) => `<button onclick="TL.aSeek(${m.t})">${I('bmk', 14)}${fmtT(m.t)}</button>`).join('')}</span><span>${fmtT(d)}</span></div>
        <div class="lb-actl"><button class="lb-aspd" onclick="TL.aSpeed()">${MR(a.speed || 1)}x</button><button class="lb-ab" onclick="TL.aSkip(-10)" aria-label="१० सेकंद मागे">${ic('back', 22, 'style="transform:rotate(-45deg)"')}<small>१०</small></button><button class="lb-aplay" onclick="TL.aToggle('${it.id}')" aria-label="${playing ? 'थांबवा' : 'वाजवा'}">${ic(playing ? 'pause' : 'play', 26)}</button><button class="lb-ab" onclick="TL.aSkip(10)" aria-label="१० सेकंद पुढे">${ic('back', 22, 'style="transform:rotate(225deg)"')}<small>१०</small></button><button class="lb-aspd" onclick="TL.aSleep()">🌙 ${AU.sleepEnd ? MR(Math.max(1, Math.round((AU.sleepEnd - Date.now()) / 60000))) + ' मि.' : AU.sleepCh ? 'अध्याय' : 'बंद'}</button></div>
        <div class="lb-arow"><button class="lb-ap hl" onclick="TL.aPlayer('${it.id}')">${I('ai', 20)}व्हॉईस-टू-नोट</button><button class="lb-ap" onclick="TL.aMark()">${I('bmk', 20)}बुकमार्क</button><button class="lb-ap" onclick="TL.share({item:TL.byId('${it.id}')})">${I('chat', 20)}शेअर</button></div></div>`;
    }
    return `<div class="lb-pg">${TL.head('ऑडिओ व व्हॉईस नोट्स', MR(all.length) + ' ऑडिओ • सगळे ऑफलाइन', 'music', `<button class="lb-circ dk" onclick="TL.recordVoice()" aria-label="व्हॉईस नोट रेकॉर्ड">${ic('mic', 19)}</button><button class="lb-grad lb-add" onclick="TL.addKind('audio')">${ic('plus', 15)}जोडा</button>`)}
      <div class="lb-chips">${SUBS.map(([k, l, ill]) => TL.chip(f === k, l, `TL.audSub('${k}')`, ill)).join('')}</div>
      ${card || TL.empty('music', 'अजून ऑडिओ नाही', 'लेक्चर्स, ऑडिओबुक्स किंवा स्वतःची व्हॉईस नोट जोडा. पुस्तकही "ऐकत वाचा" ने ऐकता येतं.', `<button class="lb-grad lb-pbtn" onclick="TL.addKind('audio')">${ic('plus', 16)} ऑडिओ जोडा</button>`)}
      ${list.filter((x) => x !== it).length ? `<div class="lb-sec">${I('hour', 22)}<b>पुढे ऐकायचं</b><small>स्क्रीन बंद असतानाही वाजू शकतं</small></div><div class="lb-alist">${list.filter((x) => x !== it).map((x) => `<div class="lb-ai"><span class="lb-aic">${I(x.audio.sub === 'voice' ? 'mic' : x.audio.sub === 'practice' ? 'target' : x.audio.sub === 'audiobook' ? 'music' : x.cat === 'शेती' ? 'sprout' : 'ebook', 38)}</span><button class="lb-aim" onclick="TL.open('${x.id}')"><b>${esc(x.title)}</b><small>${({ audiobook: 'ऑडिओबुक', voice: 'व्हॉईस नोट', lecture: 'लेक्चर', practice: 'सराव' })[x.audio.sub]} • ${fmtT(x.audio.dur)}${x.audio.pos > 5 && !x.audio.done ? ' • ' + fmtT(x.audio.pos) + ' पासून' : x.audio.done ? ' • ऐकलं ✓' : ''}</small></button><button class="lb-aplaysm" onclick="TL.aToggle('${x.id}')" aria-label="वाजवा">${ic('play', 13)}</button><button class="lb-dots w" onclick="TL.itemMenu('${x.id}')" aria-label="पर्याय">${ic('more', 16)}</button></div>`).join('')}</div>` : ''}</div>`;
  }

  // ---------- ११. चॅप्टर जंप व व्हॉईस-टू-नोट ----------
  function playerView() {
    const it = TL.byId(S.playerId) || cur(); if (!it) return audioView();
    const a = it.audio; const d = a.dur || A.duration || 1; const pos = AU.id === it.id ? A.currentTime : a.pos; const playing = AU.id === it.id && !A.paused;
    const ch = chapters(it); let k = -1; ch.forEach((x, i) => { if (x.t <= pos + 0.5) k = i; });
    const notes = D.notes.filter((n) => n.itemId === it.id && n.type === 'anote').sort((x, y) => x.t - y.t);
    return `<div class="lb-pg"><div class="lb-top mini"><button class="lb-circ dk" onclick="TL.back()" aria-label="मागे">${ic('back', 21)}</button><span class="lb-acov sm">${I(a.sub === 'voice' ? 'mic' : 'music', 40)}</span><div class="lb-tt"><h1>${esc(it.title)}</h1><i class="lb-bar dk"><i id="lbAPB" style="width:${pos / d * 100}%"></i></i></div><button class="lb-aplay sm" onclick="TL.aToggle('${it.id}')" aria-label="${playing ? 'थांबवा' : 'वाजवा'}">${ic(playing ? 'pause' : 'play', 18)}</button></div>
      <div class="lb-sec">${I('ebook', 24)}<b>अध्याय — टॅप करून थेट उडी</b>${a.auto && a.auto.length && !(a.chapters || []).length ? '<em class="lb-autob">आपोआप ओळखले</em>' : ''}</div>
      <div class="lb-chaps">${ch.map((c, i) => `<button class="lb-chap ${i === k ? 'now' : ''}" data-i="${i}" onclick="TL.aSeek(${c.t})"><span class="t">${fmtT(c.t)}</span><span class="n">${esc(c.title)}</span>${i === k ? '<span class="eq"><i></i><i></i><i></i></span>' : c.mark ? '<em>बुकमार्क</em>' : i < k ? ic('check', 16, 'style="color:#6ee7b7"') : ic('chev', 16, 'style="color:#8b84a8"')}</button>`).join('')}</div>
      <div class="lb-row pad"><button class="lb-pill dk" onclick="TL.aChapter()">${ic('plus', 14)} इथे अध्याय (${fmtT(pos)})</button>${(a.chapters || []).length ? '<button class="lb-pill dk" onclick="TL.aChClear()">माझे अध्याय काढा</button>' : ''}</div>
      <div class="lb-sec">${I('ai', 24)}<b>व्हॉईस-टू-नोट</b><small>ऐकलेलं → लिहिलेलं</small></div>
      <div class="lb-v2n"><small>या वेळेला नोट: <b>${fmtT(pos)}</b> • बोलून (🎤) किंवा लिहून</small><textarea id="lbV2N" class="lb-in" rows="3" placeholder="उदा. खेलरत्न पुरस्कार — ४ खेळाडू, नावं लक्षात ठेवा"></textarea>
        <div class="lb-row"><button class="lb-pill" onclick="TL.dictate('lbV2N')">${I('mic', 20)}बोलून</button><button class="lb-pill" onclick="TL.v2nCard()">${I('target', 20)}फ्लॅशकार्ड</button><button class="lb-grad lb-pbtn" onclick="TL.v2nSave()">${I('note', 20)}नोट जतन</button></div></div>
      ${notes.length ? `<div class="lb-ncs">${notes.map((n) => `<button class="lb-anote" onclick="TL.aSeek(${n.t})"><span>${fmtT(n.t)}</span><b>${esc(n.text)}</b></button>`).join('')}</div>` : ''}
      <div class="lb-darkhint ok">${ic('check', 18)}<span>नोटवर टॅप केल्यावर ऑडिओ त्याच वेळेपासून वाजेल</span></div></div>`;
  }

  TL.V.audio = audioView; TL.V.player = playerView;
  // वेव्हफॉर्म व लांबी — ऑडिओ पाहताच मागे काढा (वाजवायची वाट न पाहता)
  const pkDone = new Set();
  const scanPeaks = () => { if (D.set.lowRam) return; D.items.filter((x) => x.kind === 'audio' && x.audio && !x.audio.peaks && !pkDone.has(x.id)).slice(0, 3).forEach((x, i) => { pkDone.add(x.id); setTimeout(() => peaks(x), 300 + i * 900); }); };
  TL.after = TL.after || {}; TL.after.audio = scanPeaks; TL.after.player = scanPeaks;
  Object.assign(TL, {
    playAudio, fmtT,
    audSub: (k) => { S.audSub = k; TL.render(); },
    aToggle: (id) => { const it = TL.byId(id); if (!it) return; if (AU.id === id && A.src && !A.paused) { A.pause(); return; } playAudio(it); },
    aSkip: skip, aSeek: (t) => { const it = TL.byId(S.view === 'player' ? S.playerId : AU.id) || cur(); if (!it) return; playAudio(it, t); },
    waveSeek: (e, el) => { const r = el.getBoundingClientRect(); const p = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)); const it = cur() || TL.byId((D.items.find((x) => x.kind === 'audio') || {}).id); if (!it) return; playAudio(it, p * (A.duration || it.audio.dur || 0)); },
    aSpeed: () => { const it = cur(); if (!it) return; const r = [0.8, 1, 1.25, 1.5, 2]; it.audio.speed = r[(r.indexOf(it.audio.speed || 1) + 1) % r.length]; A.playbackRate = it.audio.speed; save(); ui(); },
    aSleep: () => TL.menu('स्लीप टायमर', [['बंद', 0], ['१५ मिनिटं', 15], ['३० मिनिटं', 30], ['४५ मिनिटं', 45], ['हा अध्याय संपल्यावर', -1]].map(([l, m]) => ({ label: l, ill: 'hour', fn: () => { AU.sleepEnd = m > 0 ? Date.now() + m * 60000 : 0; AU.sleepCh = m === -1; AU.chStart = A.currentTime; ui(); toast(m ? '🌙 स्लीप टायमर लावला' : 'स्लीप टायमर बंद'); } }))),
    aMark: () => { const it = cur(); if (!it) { toast('आधी ऑडिओ वाजवा'); return; } const l = prompt('बुकमार्कचं नाव (' + fmtT(A.currentTime) + '):', 'महत्त्वाचा मुद्दा'); if (l === null) return; it.audio.marks = it.audio.marks || []; it.audio.marks.push({ t: Math.round(A.currentTime), label: l.trim() || 'बुकमार्क' }); save(); ui(); toast('टाइम-स्टॅम्प बुकमार्क ✓'); },
    aPlayer: (id) => { S.playerId = id; const it = TL.byId(id); if (it && AU.id !== id) playAudio(it); TL.go('player'); },
    aChapter: () => { const it = TL.byId(S.playerId); if (!it) return; const t = prompt('अध्यायाचं नाव (' + fmtT(A.currentTime || it.audio.pos) + '):'); if (!t) return; it.audio.chapters = it.audio.chapters || []; it.audio.chapters.push({ t: Math.round(AU.id === it.id ? A.currentTime : it.audio.pos), title: t.trim() }); save(); TL.render(); },
    aChClear: () => { const it = TL.byId(S.playerId); if (it && confirm('तुम्ही जोडलेले अध्याय काढायचे?')) { it.audio.chapters = []; save(); TL.render(); } },
    v2nSave: () => { const it = TL.byId(S.playerId); const v = (document.getElementById('lbV2N') || {}).value || ''; if (!it || !v.trim()) { toast('आधी नोट लिहा किंवा बोला'); return; } D.notes.push({ id: uid('n'), itemId: it.id, type: 'anote', t: Math.round(AU.id === it.id ? A.currentTime : it.audio.pos), text: v.trim(), time: Date.now() }); TL.logAdd({ notes: 1 }); save(); toast('नोट जतन ✓ — या वेळेशी जोडली'); TL.render(); },
    v2nCard: () => { const v = (document.getElementById('lbV2N') || {}).value || ''; if (!v.trim()) { toast('आधी नोट लिहा'); return; } TL.cardFrom(v.trim()); },
    seekNote: (id) => { const n = D.notes.find((x) => x.id === id); const it = n && TL.byId(n.itemId); if (!it) return; S.playerId = it.id; playAudio(it, n.t); TL.go('player'); }
  });
})();

;
/* ===== channels.js ===== */
// टिटवी — चॅनेल्स (सर्व प्रकारचे: शिक्षण, व्यवसाय, बिझनेस, शेती, बातम्या…)
// यादी • चॅनल फीड • माहिती • अ‍ॅडमिन पॅनल • प्रगत सेटिंग्ज • क्विझ/पोल • नोट्स वाचक • अभ्यास संग्रह • लीडरबोर्ड • चर्चा
(function () {
  const KEY = 'titvi_channels_v2';
  const MISS_KEY = 'titvi_mistakes';
  const BM_KEY = 'titvi_ch_bookmarks';
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MR = (n) => String(n).replace(/\d/g, (d) => '०१२३४५६७८९'[d]);

  // ---------- प्रकार (कॅटेगरी) ----------
  const CATS = [
    ['शिक्षण', '📚', ['quiz', 'note', 'text', 'poll']],
    ['व्यवसाय', '💼', ['product', 'text', 'poll', 'alert']],
    ['बिझनेस', '🏪', ['product', 'alert', 'text', 'poll']],
    ['शेती', '🌾', ['rate', 'text', 'poll', 'alert']],
    ['बातम्या', '📰', ['text', 'alert', 'poll']],
    ['मनोरंजन', '🎬', ['text', 'poll', 'quiz']],
    ['तंत्रज्ञान', '💻', ['text', 'poll', 'quiz', 'note']],
    ['नोकरी', '🧑‍💼', ['text', 'alert', 'note', 'quiz']],
    ['आरोग्य', '🩺', ['text', 'note', 'poll']],
    ['क्रीडा', '🏏', ['text', 'poll', 'quiz']],
    ['खाद्य', '🍲', ['text', 'product', 'poll']],
    ['प्रवास', '✈️', ['text', 'poll']],
    ['भक्ती', '🛕', ['text', 'alert']],
    ['गाव / स्थानिक', '🏘️', ['text', 'alert', 'poll', 'rate']],
    ['सरकारी योजना', '🏛️', ['text', 'note', 'alert']],
    ['इतर', '✨', ['text', 'poll', 'quiz']]
  ];
  const catOf = (c) => CATS.find((x) => x[0] === (c && c.cat)) || CATS[CATS.length - 1];
  const PT = {
    text: ['📝', 'पोस्ट / फोटो', 'मजकूर, फोटो, लिंक'],
    quiz: ['✅', 'क्विझ / पोल', 'प्रश्न, पर्याय, टायमर'],
    poll: ['📊', 'पोल (मतदान)', 'लोकांचं मत घ्या'],
    note: ['📄', 'नोट्स / PDF', 'वाचायला नोट्स किंवा PDF'],
    product: ['🛍️', 'उत्पादन / ऑफर', 'फोटो, किंमत, संपर्क'],
    rate: ['📈', 'बाजारभाव / दरपत्रक', 'वस्तू व आजचे दर'],
    alert: ['⚡', 'फ्लॅश अलर्ट', 'ठराविक वेळेची घोषणा']
  };

  // ---------- आयकॉन ----------
  const P = {
    back: '<path d="M19 12H5M11 18l-6-6 6-6"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>', share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',
    bookmark: '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>', more: '<circle cx="12" cy="5" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="12" cy="19" r="1.3"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/><circle cx="16" cy="16" r="3"/><path d="M16 15v1.2l.8.6"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>', users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><path d="M16 4.2a3.5 3.5 0 0 1 0 6.6M18 14.6c2 .7 3.2 2.6 3.6 5.4"/>',
    mega: '<path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12"/>',
    shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>', lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
    ucheck: '<circle cx="9" cy="8" r="4"/><path d="M2 21c.9-3.8 3.7-6 7-6 1.3 0 2.5.3 3.5.9"/><path d="M15 18l2 2 4-4"/>',
    phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>', wifi: '<path d="M2 8.8a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',
    book: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>', aa: '<path d="M3 19l5-14 5 14M5 14h6M15 19v-6a3 3 0 0 1 6 0v6M15 16h6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', quiz: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8l1.5 1.5L12 7M8 14l1.5 1.5L12 13M14 8.5h3M14 14.5h3"/>',
    pin: '<path d="M15 3l6 6-3 1-4 4 1 5-2 1-4-4-5 5M9 11l-4-1 6-6 1 4"/>', eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
    fwd: '<path d="M15 5l6 6-6 6"/><path d="M21 11H9a6 6 0 0 0-6 6v2"/>', bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
    belloff: '<path d="M6 8a6 6 0 0 1 9.3-5M18 8c0 7 3 9 3 9H9M3 17s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0M3 3l18 18"/>',
    flag: '<path d="M4 22V4M4 4h12l-2 4 2 4H4"/>', logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>',
    check: '<path d="M5 12l5 5L20 7"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', play: '<path d="M7 4l13 8-13 8z" fill="currentColor"/>', pause: '<path d="M7 4h3v16H7zM14 4h3v16h-3z" fill="currentColor"/>',
    vol: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/>', mute: '<path d="M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6"/>',
    trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>', refresh: '<path d="M3 12a9 9 0 0 1 15.5-6.3L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.3L3 16M3 21v-5h5"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>', chev: '<path d="M9 6l6 6-6 6"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>', chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.4A8 8 0 1 1 21 12z"/>',
    send: '<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15"/>'
  };
  const I = (k, sz) => `<svg class="ci" viewBox="0 0 24 24" width="${sz || 22}" height="${sz || 22}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${P[k] || ''}</svg>`;

  // ---------- नमुना चॅनेल्स ----------
  const now = Date.now();
  const R = () => ({ '👍': 0, '❤️': 0, '🔥': 0, '💯': 0 });
  const DEFAULTS = [
    { id: 'titvi', name: 'टिटवी अधिकृत चॅनेल', handle: 'titvi', desc: 'नवीन फीचर्स, अपडेट्स आणि टिप्स', followers: 1200, cat: 'तंत्रज्ञान', verified: true, following: true, founded: now - 400 * 864e5,
      pinned: 'टिटवीचे नवीन अपडेट्स इथे सगळ्यात आधी येतात.', notes: [],
      posts: [{ id: 'tp1', type: 'text', text: '🎵 म्युझिक आणि 📚 लायब्ररी आता टिटवीत! वरच्या षटकोनांतून उघडा.', time: now - 864e5, views: 980, react: { '👍': 41, '❤️': 22, '🔥': 9, '💯': 3 } }] },
    { id: 'sai', name: 'साई अकॅडमी चोपडा', handle: 'sai_academy', desc: 'पोलीस भरती, स्पर्धा परीक्षा, चालू घडामोडी आणि मराठी व्याकरण विषयांचे अचूक मार्गदर्शन व सराव क्विझ.', followers: 14600, cat: 'शिक्षण', verified: true, following: true, founded: new Date('2022-12-12').getTime(),
      pinned: 'दररोज सकाळी ८ वाजता नवीन मराठी व्याकरण क्विझ पोस्ट केली जाते.',
      posts: [
        { id: 'q1', type: 'quiz', tag: 'मराठी व्याकरण', question: "'तिचे मुख चंद्रासारखे सुंदर आहे.' या वाक्यातील अलंकार ओळखा?", options: ['उत्प्रेक्षा', 'अपन्हुती', 'उपमा', 'रूपक'], correct: 2, votes: [5, 9, 82, 4], explanation: "'सारखे' हा साम्यवाचक शब्द असल्याने हा उपमा अलंकार आहे.", views: 6300, react: { '👍': 6, '❤️': 2, '🔥': 1, '💯': 0 }, time: now - 36e5 },
        { id: 'q2', type: 'quiz', tag: 'क्रियापद', question: "'आईने मुलाला पुस्तक वाचविले.' या वाक्यातील क्रियापदाचा प्रकार ओळखा.", options: ['शक्य क्रियापद', 'प्रयोजक क्रियापद', 'संयुक्त क्रियापद', 'अकर्मक क्रियापद'], correct: 1, votes: [7, 86, 6, 1], explanation: 'जेव्हा कर्ता स्वतः क्रिया न करता दुसऱ्याकडून करवून घेतो, तेव्हा प्रयोजक क्रियापद होते.', views: 5900, react: { '👍': 9, '❤️': 3, '🔥': 2, '💯': 1 }, time: now - 72e5 },
        { id: 'q3', type: 'quiz', tag: 'समास', question: "'पीतांबर' या शब्दाचा समास ओळखा.", options: ['कर्मधारय', 'बहुव्रीही', 'द्वंद्व', 'तत्पुरुष'], correct: 1, votes: [41, 48, 5, 6], explanation: 'पिवळे आहे अंबर ज्याचे तो (श्रीकृष्ण) — इतर पदाचा बोध होतो म्हणून बहुव्रीही.', views: 4100, react: R(), time: now - 9e6 },
        { id: 'pl1', type: 'poll', question: 'पुढचा सराव पेपर कोणत्या दिवशी घ्यावा?', options: ['शनिवार', 'रविवार'], votes: [120, 310], anon: true, views: 2100, react: R(), time: now - 2e7 }
      ],
      notes: [{ id: 'n1', title: 'प्रकरण ३ : अलंकार व त्यांचे प्रकार', size: 9.5 * 1048576,
        body: '१. शब्दालंकार: शब्दांच्या विशिष्ट वापरामुळे जेव्हा भाषेला सौंदर्य प्राप्त होते, तेव्हा त्याला शब्दालंकार म्हणतात.\n- अनुप्रास अलंकार: उदा. काकूने काकाचे कामाचे कागद…\n- यमक अलंकार: उदा. मना सज्जना भक्तिपंथेचि जावे…\n- श्लेष अलंकार: एकच शब्द वाक्यात दोन अर्थांनी वापरणे.\n२. अर्थालंकार: शब्दांच्या अर्थामुळे भाषेचे सौंदर्य वाढल्यास अर्थालंकार होतो.\n- उपमा अलंकार: दोन वस्तूंतील साम्य दाखवण्यासाठी सम, सारखा, गत, परी हे शब्द येतात. उदा. तिचे मुख चंद्रासारखे सुंदर आहे.\n- उत्प्रेक्षा अलंकार: जणू, काय, गमते, भासे.\n- रूपक अलंकार: उपमेय आणि उपमान एकरूप मानणे.' }] },
    { id: 'patil', name: 'पाटील कापड केंद्र', handle: 'patil_kapad', desc: 'साड्या, ड्रेस मटेरियल आणि लग्नाचा बस्ता — योग्य दरात. होम डिलिव्हरी उपलब्ध.', followers: 3200, cat: 'बिझनेस', verified: false, following: false, founded: now - 200 * 864e5, contact: '9876543210',
      pinned: 'दिवाळी ऑफर: प्रत्येक खरेदीवर १०% सूट!', notes: [],
      posts: [
        { id: 'pr1', type: 'product', title: 'पैठणी साडी (रेशमी)', price: '4500', mrp: '5500', desc: 'हातमागावरची अस्सल पैठणी, ६ रंगांत उपलब्ध.', contact: '9876543210', time: now - 5e6, views: 1800, react: { '👍': 40, '❤️': 31, '🔥': 12, '💯': 4 } },
        { id: 'pr2', type: 'text', text: '🛍️ नवीन कॉटन ड्रेस मटेरियलचा स्टॉक आला आहे. दुकानात नक्की भेट द्या!', time: now - 3e7, views: 900, react: R() }
      ] },
    { id: 'agri', name: 'कृषी सल्ला महाराष्ट्र', handle: 'krushi_salla', desc: 'आजचे बाजारभाव, हवामान अंदाज आणि नवीन सरकारी योजना.', followers: 1200000, cat: 'शेती', verified: true, following: false, founded: now - 900 * 864e5,
      pinned: '', notes: [],
      posts: [
        { id: 'rt1', type: 'rate', title: 'आजचे बाजारभाव — जळगाव बाजार समिती', unit: '₹/क्विंटल', rows: [['कापूस', '7200', '+150'], ['सोयाबीन', '4650', '-40'], ['तूर', '9800', '+200'], ['मका', '2150', '0']], time: now - 4e6, views: 8800, react: { '👍': 210, '❤️': 18, '🔥': 5, '💯': 9 } },
        { id: 'ap1', type: 'text', text: '🌾 पेरणीपूर्वी माती परीक्षण करून घ्या — खताचा खर्च कमी होतो.', time: now - 5e7, views: 8800, react: R() }
      ] },
    { id: 'news', name: 'मराठी ताज्या बातम्या', handle: 'marathi_batmya', desc: 'महाराष्ट्रातील महत्त्वाच्या घडामोडी', followers: 4200000, cat: 'बातम्या', verified: true, following: true, founded: now - 1500 * 864e5, pinned: '', notes: [],
      posts: [{ id: 'np1', type: 'text', text: '📰 आजच्या ठळक बातम्या लवकरच इथे दिसतील.', time: now - 18e5, views: 22000, react: { '👍': 120, '❤️': 14, '🔥': 30, '💯': 2 } }] },
    { id: 'shinde', name: 'शिंदे इलेक्ट्रिकल सर्व्हिस', handle: 'shinde_electric', desc: 'घरगुती वायरिंग, इन्व्हर्टर, सोलर बसवणे व दुरुस्ती. एका कॉलवर सेवा.', followers: 850, cat: 'व्यवसाय', verified: false, following: false, founded: now - 120 * 864e5, contact: '9123456780', pinned: '', notes: [],
      posts: [{ id: 'sv1', type: 'product', title: 'सोलर पॅनल बसवणे (३ kW)', price: '135000', mrp: '', desc: 'सरकारी सबसिडीची संपूर्ण मदत. ५ वर्षे सर्व्हिस वॉरंटी.', contact: '9123456780', time: now - 8e6, views: 400, react: R() }] },
    { id: 'ent', name: 'मराठी कट्टा मनोरंजन', handle: 'marathi_katta', desc: 'सिनेमा, रील्स आणि विनोद', followers: 950000, cat: 'मनोरंजन', verified: false, following: false, founded: now - 700 * 864e5, pinned: '', notes: [],
      posts: [{ id: 'ep1', type: 'text', text: '😄 आजचा विनोद: गुरुजी — "उशिरा का आलास?" बंड्या — "घंटा लवकर वाजली!"', time: now - 4e6, views: 15000, react: { '👍': 90, '❤️': 40, '🔥': 12, '💯': 6 } }] }
  ];

  function norm(c) {
    c.posts = c.posts || []; c.notes = c.notes || []; c.qa = c.qa || []; c.sched = c.sched || []; c.drafts = c.drafts || [];
    c.posts.forEach((p) => { if (p.type === 'quiz' || p.type === 'poll') p.votes = p.votes || p.options.map(() => 0); });
    c.safe = Object.assign({ lock: false, expiry: '24h', approval: false, saver: false, lite: false, font: 16, notif: true, reactions: ['👍', '❤️', '🔥', '💯'], membersVisible: 'admin' }, c.safe || {});
    c.handle = c.handle || (c.id + '').replace(/[^a-z0-9_]/gi, '').toLowerCase() || 'channel';
    c.founded = c.founded || Date.now(); c.privacy = c.privacy || 'public';
    return c;
  }
  function load() {
    try {
      const d = JSON.parse(localStorage.getItem(KEY));
      if (Array.isArray(d) && d.length) {
        DEFAULTS.forEach((x) => { if (!d.some((y) => y.id === x.id)) d.push(JSON.parse(JSON.stringify(x))); });
        return d.map(norm);
      }
    } catch (e) {}
    return JSON.parse(JSON.stringify(DEFAULTS)).map(norm);
  }
  let channels = load();
  const getJ = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  let mistakes = getJ(MISS_KEY, []);
  let bookmarks = getJ(BM_KEY, []);
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(channels)); } catch (e) { toast('फोनमध्ये जागा कमी आहे'); } };
  const saveMiss = () => { try { localStorage.setItem(MISS_KEY, JSON.stringify(mistakes)); } catch (e) {} };
  const saveBm = () => { try { localStorage.setItem(BM_KEY, JSON.stringify(bookmarks)); } catch (e) {} };

  function toast(msg) {
    let t = document.getElementById('chnToast');
    if (!t) { t = document.createElement('div'); t.id = 'chnToast'; t.className = 'chn-toast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 1800);
  }
  if (!window.titviToast) window.titviToast = toast;

  // ---------- स्थिती ----------
  const S = { view: 'directory', ch: null, cat: 'सगळे', q: '', tab: 'all', note: null, page: 0, font: 0, speed: 1, mute: false, atab: 'files', stab: 'miss', ctab: 'qa', quiz: null, stack: [] };
  const find = (id) => channels.find((c) => c.id === id);
  const cur = () => find(S.ch);
  const fmt = (n) => n >= 1e6 ? (n / 1e6).toFixed(1).replace('.0', '') + 'M' : n >= 1e3 ? (n / 1e3).toFixed(1).replace('.0', '') + 'K' : String(n | 0);
  const ago = (t) => { const m = Math.max(1, Math.round((Date.now() - t) / 6e4)); return m < 60 ? m + ' मि.' : m < 1440 ? Math.round(m / 60) + ' तास' : Math.round(m / 1440) + ' दिवस'; };
  const when = (t) => { const d = new Date(t), n = new Date(); const y = new Date(); y.setDate(n.getDate() - 1);
    const hm = d.toLocaleTimeString('mr-IN', { hour: '2-digit', minute: '2-digit' });
    if (d.toDateString() === n.toDateString()) return 'आज, ' + hm; if (d.toDateString() === y.toDateString()) return 'काल, ' + hm;
    return d.toLocaleDateString('mr-IN', { day: 'numeric', month: 'short' }) + ' • ' + hm; };
  const sizeT = (n) => n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round((n || 0) / 1024)) + ' KB';
  const hue = (s) => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; };
  const avatar = (c, size) => {
    const z = size || 48;
    const bg = `background:linear-gradient(135deg,hsl(${hue(c.name)},72%,58%),hsl(${(hue(c.name) + 50) % 360},70%,52%))`;
    if (c.logo) return `<div class="chn-av" style="width:${z}px;height:${z}px;${bg}"><img data-media="${esc(c.logo)}" alt=""></div>`;
    return `<div class="chn-av" style="width:${z}px;height:${z}px;font-size:${z / 2.5}px;${bg}">${esc((c.name || '?').trim().charAt(0))}</div>`;
  };
  const ver = (c) => c.verified ? `<span class="chn-ver" title="सत्यापित">${I('check', 11)}</span>` : '';
  const sw = (on, fn) => `<button type="button" class="chn-sw ${on ? 'on' : ''}" onclick="event.stopPropagation();${fn}" role="switch" aria-checked="${!!on}"><i></i></button>`;
  const row = (ic, title, sub, right, fn, cls) => `<div class="chn-lrow2 ${cls || ''}" ${fn ? `onclick="${fn}"` : ''}><span class="li">${I(ic)}</span><div class="lt"><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</div>${right || ''}</div>`;

  // ---------- हेडर ----------
  function topbar(title, sub, right, opts) {
    const o = opts || {};
    return `<div class="chn-top">
      <button class="chn-ib" onclick="chnBack()" aria-label="मागे">${I('back')}</button>
      ${o.logo ? avatar(o.logo, 40) : ''}
      <div class="chn-tt"><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</div>
      ${right || ''}
    </div>`;
  }

  // ---------- १. यादी ----------
  function directory() {
    const q = S.q.trim().toLowerCase();
    const list = channels.filter((c) => (S.cat === 'सगळे' || c.cat === S.cat || (S.cat === 'माझे' && (c.following || c.mine)))
      && (!q || c.name.toLowerCase().includes(q) || (c.desc || '').toLowerCase().includes(q) || (c.cat || '').includes(q)));
    const miss = mistakes.filter((m) => m.state !== 'ok').length;
    return `<div class="chn-dhead"><div><b>टिटवी चॅनेल्स</b><small>शिक्षण, व्यवसाय, शेती, बातम्या — सर्व प्रकार</small></div>
        <button class="chn-grad" onclick="chnGo('create')">${I('plus', 16)} नवीन चॅनल</button></div>
      <div class="chn-seg"><button class="on">📢 चॅनेल्स</button><button onclick="chnGo('study')">🎯 माझा संग्रह${miss ? ` (${MR(miss)})` : ''}</button></div>
      <div class="chn-searchw">${I('search', 18)}<input class="chn-search" placeholder="चॅनल, व्यवसाय किंवा विषय शोधा..." value="${esc(S.q)}" oninput="chnSearch(this.value)"></div>
      <div class="chn-chips">${[['सगळे', '🌐'], ['माझे', '⭐'], ...CATS.map((x) => [x[0], x[1]])].map(([k, e]) => `<button class="${S.cat === k ? 'on' : ''}" onclick="chnCat('${k}')">${e} ${k}</button>`).join('')}</div>
      <div id="chnList">${list.length ? list.map((c) => {
        const last = c.posts[0];
        const lt = !last ? esc(c.desc) : last.type === 'quiz' ? '✅ क्विझ: ' + esc(last.question) : last.type === 'poll' ? '📊 पोल: ' + esc(last.question) : last.type === 'product' ? '🛍️ ' + esc(last.title) + ' — ₹' + esc(last.price) : last.type === 'rate' ? '📈 ' + esc(last.title) : esc(last.text);
        return `<div class="chn-card chn-row" onclick="chnOpen('${c.id}')">
          ${avatar(c)}
          <div class="chn-info"><div class="n">${esc(c.name)} ${ver(c)}${c.mine ? ' <span class="chn-mine">माझा</span>' : ''}</div>
            <div class="m">${catOf(c)[1]} ${esc(c.cat)} • ${fmt(c.followers)} फॉलोअर्स${c.privacy === 'private' ? ' • 🔒' : ''}</div>
            <div class="m last">${lt}</div></div>
          ${c.mine ? '' : `<button class="chn-follow ${c.following ? 'on' : ''}" onclick="chnFollow(event,'${c.id}')">${c.following ? 'फॉलो केले' : c.requested ? 'विनंती पाठवली' : '+ फॉलो'}</button>`}
        </div>`;
      }).join('') : `<div class="chn-empty">असा चॅनल सापडला नाही.<br><button class="chn-link" onclick="chnGo('create')">स्वतःचा चॅनल तयार करा</button></div>`}</div>`;
  }

  // ---------- २. नवीन चॅनल ----------
  let draftCh = null;
  function createView() {
    const d = draftCh || (draftCh = { name: '', desc: '', cat: 'शिक्षण', privacy: 'public', logo: null, contact: '' });
    const biz = ['व्यवसाय', 'बिझनेस', 'खाद्य', 'शेती', 'गाव / स्थानिक'].includes(d.cat);
    return `${topbar('नवीन चॅनल तयार करा', 'टिटवी चॅनेल्स', `<button class="chn-ib" onclick="alert('कोणत्याही विषयाचा चॅनल बनवा: शिक्षण, व्यवसाय, दुकान, शेती, बातम्या… फॉलोअर्सना पोस्ट, क्विझ, ऑफर, बाजारभाव पाठवा.')">${I('info')}</button>`)}
      <div class="chn-pad">
        <label class="chn-logoup">${d.logo ? `<img data-media="${esc(d.logo)}" alt="">` : I('camera', 30)}<span class="plus">${I('plus', 14)}</span>
          <input type="file" accept="image/*" hidden onchange="chnLogoPick(this)"></label>
        <div class="chn-center"><b>चॅनल लोगो अपलोड करा</b><small>चौकोनी फोटो, PNG किंवा JPG</small></div>
        <div class="chn-card">
          <label class="chn-fl">चॅनलचे नाव <i>*</i></label>
          <div class="chn-cnt"><input id="cfN" maxlength="50" value="${esc(d.name)}" placeholder="उदा. पोलीस भरती अपडेट्स / पाटील कापड केंद्र" oninput="chnDraft('name',this.value);this.nextElementSibling.textContent=MRc(this.value.length)+'/५०'"><span>${MR(d.name.length)}/५०</span></div>
          <label class="chn-fl">चॅनल माहिती <i>*</i></label>
          <div class="chn-cnt"><textarea id="cfD" maxlength="300" rows="2" placeholder="चॅनलविषयी थोडक्यात माहिती लिहा..." oninput="chnDraft('desc',this.value);this.nextElementSibling.textContent=MRc(this.value.length)+'/३००'">${esc(d.desc)}</textarea><span>${MR(d.desc.length)}/३००</span></div>
          <label class="chn-fl">कॅटेगरी निवडा</label>
          <div class="chn-chips wrap">${CATS.map((x) => `<button type="button" class="${d.cat === x[0] ? 'on' : ''}" onclick="chnDraft('cat','${x[0]}',1)">${x[1]} ${x[0]}${d.cat === x[0] ? ' ✓' : ''}</button>`).join('')}</div>
          ${biz ? `<label class="chn-fl">संपर्क नंबर (ग्राहकांसाठी)</label><input id="cfC" class="chn-in" type="tel" maxlength="13" value="${esc(d.contact)}" placeholder="उदा. 98xxxxxxxx" oninput="chnDraft('contact',this.value)">` : ''}
          <div class="chn-hint">${catOf(d)[2].map((t) => PT[t][0] + ' ' + PT[t][1]).join(' • ')} — या चॅनलमध्ये सहज पाठवता येईल</div>
        </div>
        <div class="chn-card"><label class="chn-fl">चॅनलचा प्रकार</label>
          <div class="chn-type">
            <button type="button" class="${d.privacy === 'public' ? 'on' : ''}" onclick="chnDraft('privacy','public',1)"><span class="rd"></span><b>सार्वजनिक (Public)</b><small>कोणीही शोधू आणि जॉईन करू शकेल</small></button>
            <button type="button" class="${d.privacy === 'private' ? 'on' : ''}" onclick="chnDraft('privacy','private',1)"><span class="rd"></span><b>खाजगी (Private)</b><small>फक्त लिंकद्वारेच जॉईन करता येईल</small></button>
          </div></div>
      </div>
      <div class="chn-bottom"><button class="chn-grad big" onclick="chnCreate()">चॅनल तयार करा ${I('fwd', 18)}</button><small>चॅनल तयार करून तुम्ही टिटवीच्या नियम व अटी मान्य करत आहात.</small></div>`;
  }
  window.MRc = MR;

  // ---------- ३. फीड ----------
  function linkify(t) {
    return esc(t).replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener" onclick="event.stopPropagation()">$1</a>').replace(/\n/g, '<br>');
  }
  function postCard(c, p) {
    const bm = bookmarks.some((b) => b.ch === c.id && b.pid === p.id);
    let body = '';
    if (p.type === 'quiz') body = quizBody(c, p);
    else if (p.type === 'poll') body = pollBody(c, p);
    else if (p.type === 'product') {
      const off = p.mrp && +p.mrp > +p.price ? Math.round((1 - p.price / p.mrp) * 100) : 0;
      const tel = String(p.contact || c.contact || '').replace(/[^0-9]/g, '');
      body = `${p.mediaId ? `<img class="chn-pimg" data-media="${esc(p.mediaId)}" alt="" onclick="openMediaFull('${esc(p.mediaId)}')">` : ''}
        <span class="chn-badge biz">🛍️ ${c.cat === 'व्यवसाय' ? 'सेवा / ऑफर' : 'उत्पादन / ऑफर'}</span>
        <div class="chn-q">${esc(p.title)}</div>
        <div class="chn-price">₹${Number(p.price || 0).toLocaleString('en-IN')} ${off ? `<s>₹${Number(p.mrp).toLocaleString('en-IN')}</s><em>${MR(off)}% सूट</em>` : ''}</div>
        ${p.desc ? `<div class="chn-text">${linkify(p.desc)}</div>` : ''}
        ${tel ? `<div class="chn-row2"><a class="chn-btn green" href="tel:${tel}">${I('phone', 16)} कॉल करा</a><a class="chn-btn wa" href="https://wa.me/${tel.length === 10 ? '91' + tel : tel}?text=${encodeURIComponent('नमस्कार, टिटवीवर पाहिलं: ' + p.title)}" target="_blank" rel="noopener">${I('chat', 16)} WhatsApp</a></div>` : ''}`;
    } else if (p.type === 'rate') {
      body = `<span class="chn-badge farm">📈 बाजारभाव • ${esc(p.unit || '₹')}</span><div class="chn-q">${esc(p.title)}</div>
        <div class="chn-rates">${p.rows.map(([n, v, ch]) => { const d = +ch || 0; return `<div><span>${esc(n)}</span><b>₹${Number(v).toLocaleString('en-IN')}</b><i class="${d > 0 ? 'up' : d < 0 ? 'down' : ''}">${d > 0 ? '▲ ' + d : d < 0 ? '▼ ' + Math.abs(d) : '—'}</i></div>`; }).join('')}</div>`;
    } else {
      body = `${p.mediaId ? `<img class="chn-pimg" data-media="${esc(p.mediaId)}" alt="" onclick="openMediaFull('${esc(p.mediaId)}')">` : ''}<div class="chn-text">${linkify(p.text || '')}</div>`;
    }
    const reacts = (c.safe.reactions || []).filter(Boolean);
    return `<div class="chn-card chn-post" data-post="${p.id}">${body}
      <div class="chn-foot">
        <div class="chn-reacts">${reacts.map((e) => `<button class="${p.my === e ? 'on' : ''}" onclick="chnReact('${c.id}','${p.id}','${e}')">${e} ${MR(((p.react || {})[e]) || 0)}</button>`).join('')}</div>
        <span class="vw">${I('eye', 14)} ${fmt(p.views || 0)} • ${ago(p.time || Date.now())}</span>
      </div>
      <div class="chn-acts">
        <button onclick="chnBm('${c.id}','${p.id}')" class="${bm ? 'on' : ''}">${I('bookmark', 17)} ${bm ? 'सेव्ह केलं' : 'सेव्ह'}</button>
        <button onclick="chnShare('${c.id}','${p.id}')">${I('share', 17)} शेअर</button>
        ${c.mine ? `<button onclick="chnDelPost('${c.id}','${p.id}')">${I('trash', 17)} काढा</button>` : ''}
      </div></div>`;
  }
  const timers = {};
  function quizBody(c, p) {
    const answered = p.selected != null;
    const total = (p.votes || []).reduce((a, b) => a + b, 0) || 1;
    const tm = p.timer && !answered;
    const started = timers[p.id];
    let opts = '';
    if (tm && !started) opts = `<button class="chn-start" onclick="chnStartQuiz('${c.id}','${p.id}')">${I('clock', 16)} क्विझ सुरू करा • ${MR(p.timer)} सेकंद</button>`;
    else opts = `<div class="chn-opts">${p.options.map((o, i) => {
      let cls = ''; if (answered) { if (i === p.correct) cls = 'ok'; else if (i === p.selected) cls = 'bad'; }
      const pct = Math.round((p.votes[i] || 0) * 100 / total);
      return `<button class="chn-opt ${cls}" ${answered ? 'disabled' : ''} onclick="chnAnswer('${c.id}','${p.id}',${i})">${answered ? `<i style="width:${pct}%"></i>` : ''}<span>${esc(o)}</span>${answered ? `<b>${MR(pct)}%</b>` : ''}</button>`;
    }).join('')}</div>${tm && started ? `<div class="chn-timer" id="tmr_${p.id}">⏱ ${MR(Math.max(0, Math.ceil((started - Date.now()) / 1000)))} सेकंद</div>` : ''}`;
    return `<span class="chn-badge">✅ क्विझ • ${esc(p.tag || 'सराव')}${p.anon ? ' • गोपनीय' : ''}</span>
      <div class="chn-q">${esc(p.question)}</div>${opts}
      ${answered ? `<div class="chn-exp">${p.selected === p.correct ? '🎉 बरोबर! +१० गुण' : p.selected === -1 ? '⏱ वेळ संपली — योग्य उत्तर: <b>' + esc(p.options[p.correct]) + '</b>' : '❌ चुकलं — योग्य उत्तर: <b>' + esc(p.options[p.correct]) + '</b>'}${p.explanation ? '<br>' + esc(p.explanation) : ''}</div>` : ''}`;
  }
  function pollBody(c, p) {
    const voted = Array.isArray(p.mine) && p.mine.length;
    const total = p.votes.reduce((a, b) => a + b, 0) || 1;
    const pick = (p._pick || []);
    return `<span class="chn-badge poll">📊 पोल${p.multi ? ' • एकापेक्षा जास्त निवडा' : ''}${p.anon ? ' • गोपनीय मतदान' : ''}</span>
      <div class="chn-q">${esc(p.question)}</div>
      <div class="chn-poll">${p.options.map((o, i) => {
        const pct = Math.round(p.votes[i] * 100 / total);
        if (voted) return `<div class="po done ${p.mine.includes(i) ? 'me' : ''}"><i style="width:${pct}%"></i><span>${p.mine.includes(i) ? '✓ ' : ''}${esc(o)}</span><b>${MR(pct)}%</b></div>`;
        return `<button class="po ${pick.includes(i) ? 'pick' : ''}" onclick="chnPoll('${c.id}','${p.id}',${i})"><span class="rd"></span><span>${esc(o)}</span></button>`;
      }).join('')}</div>
      ${!voted && p.multi ? `<button class="chn-grad sm" onclick="chnPollSubmit('${c.id}','${p.id}')">मत द्या</button>` : ''}
      <div class="chn-mut">${MR(p.votes.reduce((a, b) => a + b, 0))} मतं${voted ? ' • तुम्ही मत दिलं' : ''}</div>`;
  }
  function until(t) { const m = Math.max(1, Math.round((t - Date.now()) / 6e4)); return m < 60 ? MR(m) + ' मिनिटे' : m < 1440 ? MR(Math.round(m / 60)) + ' तास' : MR(Math.round(m / 1440)) + ' दिवस'; }

  function feed() {
    const c = cur(); if (!c) { S.view = 'directory'; return directory(); }
    const quizzes = c.posts.filter((p) => p.type === 'quiz');
    const done = quizzes.filter((p) => p.selected != null);
    const right = done.filter((p) => p.selected === p.correct).length;
    const types = [...new Set(c.posts.map((p) => p.type))];
    const posts = S.tab === 'all' ? c.posts : c.posts.filter((p) => p.type === S.tab);
    const alertP = (c.alert && c.alert.until > Date.now()) ? c.alert : null;
    const right2 = `<button class="chn-ib" onclick="chnGo('info')" aria-label="माहिती">${I('info')}</button>${c.mine ? `<button class="chn-ib" onclick="chnGo('admin')" aria-label="अ‍ॅडमिन">${I('gear')}</button>` : ''}`;
    return `${topbar(esc(c.name) + ' ' + ver(c), `${fmt(c.followers)} फॉलोअर्स • ${catOf(c)[1]} ${esc(c.cat)}`, right2, { logo: c })}
      <div class="chn-pad">
      ${alertP ? `<div class="chn-flash">⚡ <div><b>${esc(alertP.text)}</b><small>फक्त ${until(alertP.until)} बाकी</small></div></div>` : ''}
      ${c.pinned ? `<div class="chn-pin" ${c.mine ? `onclick="chnEditPin()"` : ''}>${I('pin', 18)}<div><b>पिन केलेला संदेश:</b> ${esc(c.pinned)}</div></div>` : ''}
      ${quizzes.length ? `<div class="chn-score"><div><b>${MR(right)}/${MR(done.length)}</b> बरोबर</div><div class="bar"><i style="width:${done.length * 100 / quizzes.length}%"></i></div><div>${MR(done.length)}/${MR(quizzes.length)} सोडवले</div></div>` : ''}
      <div class="chn-chips">
        <button class="${S.tab === 'all' ? 'on' : ''}" onclick="chnTab('all')">सगळं</button>
        ${types.length > 1 ? types.map((t) => `<button class="${S.tab === t ? 'on' : ''}" onclick="chnTab('${t}')">${PT[t] ? PT[t][0] + ' ' + PT[t][1].split(' ')[0] : t}</button>`).join('') : ''}
        ${c.notes.length || c.mine ? `<button onclick="chnGo('notes')">📄 नोट्स (${MR(c.notes.length)})</button>` : ''}
        <button onclick="chnGo('community')">💬 चर्चा${c.qa.length ? ' (' + MR(c.qa.length) + ')' : ''}</button>
        ${quizzes.length ? `<button onclick="chnGo('board')">🏆 लीडरबोर्ड</button>` : ''}
      </div>
      ${posts.length ? posts.map((p) => postCard(c, p)).join('') : `<div class="chn-empty">${c.mine ? 'अजून काही पोस्ट नाही. खाली "+" दाबून पहिली पोस्ट करा.' : 'अजून काही पोस्ट नाही.'}</div>`}
      </div>
      ${c.mine ? `<button class="chn-fab" onclick="chnNewPost()" aria-label="नवीन पोस्ट">${I('plus', 26)}</button>`
        : !c.following ? `<div class="chn-bottom"><button class="chn-grad big" onclick="chnFollow(null,'${c.id}')">${c.requested ? 'विनंती पाठवली ✓' : '+ फॉलो करा'}</button></div>` : ''}`;
  }

  // ---------- ४. चॅनल माहिती ----------
  function infoView() {
    const c = cur(); if (!c) return '';
    const lnk = `titvi.app/${c.handle}`;
    const photos = c.posts.filter((p) => p.mediaId);
    const quizzes = c.posts.filter((p) => p.type === 'quiz' || p.type === 'poll');
    const links = []; c.posts.forEach((p) => ((p.text || p.desc || '').match(/https?:\/\/[^\s]+/g) || []).forEach((u) => links.push(u)));
    let media = '';
    if (S.atab === 'media') media = photos.length ? `<div class="chn-grid3">${photos.map((p) => `<img data-media="${esc(p.mediaId)}" onclick="openMediaFull('${esc(p.mediaId)}')" alt="">`).join('')}</div>` : '<div class="chn-empty sm">अजून फोटो नाहीत</div>';
    else if (S.atab === 'files') media = c.notes.length ? c.notes.map((n) => `<div class="chn-frow" onclick="chnOpenNote('${n.id}')"><span class="fi">${n.mediaId ? 'PDF' : '📄'}</span><div><b>${esc(n.title)}</b><small>${sizeT(n.size || (n.body || '').length * 3)} • ${when(n.time || c.founded)}</small></div></div>`).join('') : '<div class="chn-empty sm">अजून फाईल्स नाहीत</div>';
    else if (S.atab === 'quiz') media = quizzes.length ? quizzes.map((p) => `<div class="chn-frow" onclick="chnGo('feed');chnTab('${p.type}')"><span class="fi">${p.type === 'quiz' ? '✅' : '📊'}</span><div><b>${esc(p.question)}</b><small>${MR(p.votes.reduce((a, b) => a + b, 0))} उत्तरे</small></div></div>`).join('') : '<div class="chn-empty sm">अजून क्विझ नाहीत</div>';
    else media = links.length ? links.map((u) => `<a class="chn-frow" href="${esc(u)}" target="_blank" rel="noopener"><span class="fi">🔗</span><div><b>${esc(u)}</b></div></a>`).join('') : '<div class="chn-empty sm">अजून लिंक्स नाहीत</div>';
    const mt = [['media', 'मीडिया', photos.length], ['files', 'फाईल्स (PDF)', c.notes.length], ['quiz', 'क्विझ', quizzes.length], ['links', 'लिंक्स', links.length]];
    const curT = mt.find((x) => x[0] === S.atab) || mt[1];
    return `${topbar('चॅनल माहिती', '', `<button class="chn-ib" onclick="chnInfoMenu()">${I('more')}</button>`)}
      <div class="chn-pad">
        <div class="chn-hero2">${avatar(c, 96)}<h2>${esc(c.name)} ${ver(c)}</h2><small>${fmt(c.followers)} फॉलोअर्स • ${catOf(c)[1]} ${esc(c.cat)}${c.privacy === 'private' ? ' • 🔒 खाजगी' : ''}</small>
          <div class="chn-pills3">
            <button class="p1" onclick="chnMute()">${I(c.muted ? 'bell' : 'belloff', 16)} ${c.muted ? 'अनम्यूट' : 'म्यूट'}</button>
            <button class="p2" onclick="chnShareCh()">${I('share', 16)} शेअर</button>
            <button class="p3" onclick="chnCopyLink()">${I('copy', 16)} लिंक कॉपी</button>
          </div></div>
        <div class="chn-card"><div class="chn-sh"><b>चॅनलविषयी</b>${c.mine ? `<button class="chn-ib sm" onclick="chnGo('advanced')">${I('edit', 16)}</button>` : I('info', 18)}</div>
          <div class="chn-text">${linkify(c.desc || '')}</div>
          <div class="chn-linkrow">टिटवी लिंक: <a onclick="chnCopyLink()">${esc(lnk)}</a> ${I('copy', 14)}</div>
          ${c.contact ? `<div class="chn-linkrow">संपर्क: <a href="tel:${esc(c.contact)}">${esc(c.contact)}</a></div>` : ''}
          <div class="chn-mut">स्थापना: ${new Date(c.founded).toLocaleDateString('mr-IN', { day: 'numeric', month: 'long', year: 'numeric' })} • अ‍ॅडमिन: ${c.mine ? 'तुम्ही' : esc(c.name) + ' टीम'}</div></div>
        <div class="chn-card"><div class="chn-sh"><b>साहित्य आणि मीडिया</b><small>${curT[1]} • ${MR(curT[2])}</small></div>
          <div class="chn-mtabs">${mt.map(([k, l]) => `<button class="${S.atab === k ? 'on' : ''}" onclick="chnATab('${k}')">${l}</button>`).join('')}</div>${media}</div>
        <div class="chn-card"><div class="chn-sh"><b>सेटिंग्ज</b></div>
          ${row('bell', 'नोटिफिकेशन्स', '', `<span class="chn-r">${c.muted ? 'बंद' : 'चालू'}</span>${sw(!c.muted, 'chnMute()')}`)}
          ${row('chat', 'प्रतिक्रिया (Reactions)', c.mine ? 'बदलण्यासाठी दाबा' : '', `<span class="chn-r">${(c.safe.reactions || []).join(' ') || 'बंद'}</span>${c.mine ? I('chev', 18) : ''}`, c.mine ? 'chnReactPick()' : '')}
          ${row('users', 'सदस्य यादी (Members)', '', `<span class="chn-r">${c.mine || c.safe.membersVisible === 'all' ? 'पाहा' : 'केवळ अ‍ॅडमिन पाहू शकतात'}</span>${I('chev', 18)}`, c.mine || c.safe.membersVisible === 'all' ? "chnGo('community');chnCTab('members')" : "chnToast('सदस्य यादी फक्त अ‍ॅडमिन पाहू शकतात')")}
        </div>
        <div class="chn-card">
          ${row('flag', 'तक्रार करा', '', I('chev', 18), 'chnReport()')}
          ${c.mine ? row('trash', 'चॅनल काढून टाका', '', '', 'chnDeleteCh()', 'danger') : row('logout', c.following ? 'चॅनल सोडा' : 'चॅनल फॉलो करा', '', '', `chnFollow(null,'${c.id}')`, c.following ? 'danger' : '')}
        </div>
      </div>`;
  }

  // ---------- ५. अ‍ॅडमिन पॅनल ----------
  const dayKey = (t) => { const d = new Date(t || Date.now()); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  function bump(c, f) { c.stats = c.stats || {}; const k = dayKey(); c.stats[k] = c.stats[k] || {}; c.stats[k][f] = (c.stats[k][f] || 0) + 1; }
  function adminView() {
    const c = cur(); if (!c) return '';
    const views = c.posts.reduce((a, p) => a + (p.views || 0), 0);
    const answers = c.posts.filter((p) => p.type === 'quiz' || p.type === 'poll').reduce((a, p) => a + p.votes.reduce((x, y) => x + y, 0), 0);
    const days = ['रवि', 'सोम', 'मं', 'बुध', 'गुरू', 'शुक्र', 'शनि'];
    const week = []; let wk = 0, prev = 0;
    for (let i = 13; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const s = (c.stats || {})[dayKey(d)] || {}; const v = Object.values(s).reduce((a, b) => a + b, 0); if (i < 7) { week.push({ day: days[d.getDay()], val: v }); wk += v; } else prev += v; }
    const max = Math.max(1, ...week.map((w) => w.val));
    const cols = ['#93c5fd', '#d8b4fe', '#99f6e4', '#a5b4fc', '#93c5fd', '#d8b4fe', '#99f6e4'];
    const grow = prev ? Math.round((wk - prev) * 100 / prev) : (wk ? 100 : 0);
    const st = (cls, ic, l, v, g) => `<div class="chn-st ${cls}"><span class="si">${I(ic, 20)}</span><small>${l}</small><b>${v}</b><em>${g}</em></div>`;
    return `${topbar(esc(c.name) + ' ' + ver(c), 'चॅनल अ‍ॅडमिन पॅनल', `<button class="chn-ib" onclick="chnGo('info')">${I('info')}</button><button class="chn-ib" onclick="chnGo('advanced')">${I('gear')}</button>`, { logo: c })}
      <div class="chn-pad">
        <div class="chn-h3">चॅनल आकडेवारी (Analytics)</div>
        <div class="chn-grid2">
          ${st('s1', 'users', 'एकूण फॉलोअर्स', fmt(c.followers), `<span class="g">+${MR(Object.values(c.stats || {}).reduce((a, s) => a + (s.f || 0), 0))} नवीन</span>`)}
          ${st('s2', 'eye', 'पोस्ट व्ह्यूज', fmt(views), MR(c.posts.length) + ' पोस्ट')}
          ${st('s3', 'quiz', 'क्विझ / पोल उत्तरे', fmt(answers), 'सक्रिय सहभाग')}
          ${st('s4', 'fwd', 'शेअर्स', fmt(c.shares || 0), 'फॉरवर्ड केलेले')}
        </div>
        <div class="chn-card"><b>साप्ताहिक वाढ (Weekly Growth)</b><div class="chn-mut">व्ह्यूज, उत्तरे, शेअर्स आणि नवीन फॉलोअर्स</div>
          <div class="chn-bars">${week.map((w, i) => `<div class="col"><div class="num">${MR(w.val)}</div><div class="bar" style="height:${Math.round(w.val / max * 80) + 8}px;background:${cols[i]}"></div><div class="day">${w.day}</div></div>`).join('')}</div>
          <div class="chn-okline">${I('check', 15)} ${grow >= 0 ? 'मागच्या आठवड्यापेक्षा ' + MR(grow) + '% जास्त सक्रियता' : 'या आठवड्यात सक्रियता ' + MR(-grow) + '% कमी'}</div></div>
        <div class="chn-card"><b>द्रुत कृती (Quick Actions)</b>
          <div class="chn-qa">
            <button onclick="chnNewPost()"><span class="q1">${I('plus')}</span>नवीन पोस्ट</button>
            <button onclick="chnQuizNew()"><span class="q2">${I('quiz')}</span>क्विझ टाका</button>
            <button onclick="chnGo('community');chnCTab('members')"><span class="q3">${I('users')}</span>सदस्य व्यवस्थापन</button>
            <button onclick="chnEditPin()"><span class="q4">${I('pin')}</span>पिन संदेश</button>
            <button onclick="chnGo('advanced')"><span class="q5">${I('gear')}</span>चॅनल सेटिंग्ज</button>
          </div></div>
        <div class="chn-card">${row('fwd', 'थेट चॅनलवर जा', '', I('chev', 18), "chnGo('feed')")}</div>
      </div>`;
  }

  // ---------- ६. प्रगत सेटिंग्ज ----------
  function advancedView() {
    const c = cur(); if (!c) return '';
    const s = c.safe;
    const ex = { '24h': '२४ तास', '7d': '७ दिवस', never: 'कधीही नाही' };
    const fs = s.font <= 14 ? 'लहान' : s.font >= 19 ? 'मोठा' : 'मध्यम';
    return `${topbar('प्रगत सेटिंग्ज आणि साधने', esc(c.name) + ' • चॅनल', `<button class="chn-ib" onclick="chnGo('info')">${I('info')}</button>`)}
      <div class="chn-pad">
        <div class="chn-card"><div class="chn-sh2">${I('edit', 18)} <b>चॅनलची माहिती</b></div>
          <input class="chn-in" id="aN" value="${esc(c.name)}" maxlength="50" placeholder="नाव">
          <textarea class="chn-in" id="aD" rows="2" maxlength="300" placeholder="माहिती">${esc(c.desc)}</textarea>
          <div class="chn-row2"><select class="chn-in" id="aC" style="flex:1;margin:0">${CATS.map((x) => `<option ${c.cat === x[0] ? 'selected' : ''}>${x[0]}</option>`).join('')}</select>
            <input class="chn-in" id="aT" type="tel" style="flex:1;margin:0" value="${esc(c.contact || '')}" placeholder="संपर्क नंबर"></div>
          <div class="chn-row2"><label class="chn-btn ghost">${I('camera', 16)} लोगो बदला<input type="file" accept="image/*" hidden onchange="chnLogoPick(this,1)"></label>
            <button class="chn-btn ghost" onclick="chnTogglePrivacy()">${c.privacy === 'private' ? '🔒 खाजगी' : '🌐 सार्वजनिक'} — बदला</button></div></div>
        <div class="chn-card"><div class="chn-sh2">${I('gear', 18)} <b>अ‍ॅडमिन टूल्स</b></div>
          ${row('cal', 'शेड्यूल्ड पोस्ट', 'वेळ ठरवून पोस्ट पब्लिश करा', `<span class="chn-bdg v">${MR(c.sched.length)} तयार</span>${I('chev', 18)}`, "chnGo('sched')")}
          ${row('edit', 'ड्राफ्ट्स', 'अपूर्ण पोस्ट आणि क्विझ', `<span class="chn-bdg o">${MR(c.drafts.length)}</span>${I('chev', 18)}`, "chnGo('drafts')")}
          ${row('users', 'को-अ‍ॅडमिन आणि रोल्स', 'परवानग्या व्यवस्थापित करा', I('chev', 18), "chnGo('community');chnCTab('members')")}
          ${row('mega', 'फ्लॅश अलर्ट तयार करा', 'मर्यादित वेळेची महत्त्वाची घोषणा', (c.alert && c.alert.until > Date.now() ? '<span class="chn-bdg r">चालू</span>' : '') + I('chev', 18), 'chnAlertNew()')}
          ${row('globe', 'कॉलॅब (दुसऱ्या चॅनलसोबत)', 'एकच घोषणा दोन चॅनेल्समध्ये', I('chev', 18), "chnGo('community');chnCTab('collab')")}
        </div>
        <div class="chn-card"><div class="chn-sh2">${I('shield', 18)} <b>सुरक्षितता आणि गोपनीयता</b></div>
          ${row('lock', 'स्क्रीनशॉट व फॉरवर्ड लॉक', 'कंटेंटचे संरक्षण करा', sw(s.lock, "chnSafe('lock')"))}
          ${row('link', 'लिंक एक्सपायरी', 'खाजगी चॅनल लिंक मर्यादा', `<span class="chn-bdg b">${ex[s.expiry]}</span>${I('chev', 18)}`, 'chnExpiry()')}
          ${row('ucheck', 'नवीन सदस्य मंजुरी (Approval)', 'अ‍ॅडमिनच्या परवानगीने प्रवेश', sw(s.approval, "chnSafe('approval')"))}
          ${row('users', 'सदस्य यादी सर्वांना दिसावी', '', sw(s.membersVisible === 'all', "chnSafe('membersVisible')"))}
        </div>
        <div class="chn-card"><div class="chn-sh2">${I('phone', 18)} <b>मोबाइल व वाचन मोड</b></div>
          ${row('wifi', 'डेटा सेव्हर मोड', 'टॅप केल्यावरच मीडिया लोड करा', sw(s.saver, "chnSafe('saver')"))}
          ${row('book', 'लाईट रीडर मोड', 'कमी अ‍ॅनिमेशनसह जलद वाचन', sw(s.lite, "chnSafe('lite')"))}
          <div class="chn-lrow2"><span class="li">${I('aa')}</span><div class="lt"><b>फॉन्ट साईज (अक्षरांचा आकार)</b><small>लहान • मध्यम • मोठा</small></div><span class="chn-r" id="fsLbl">${fs} (${MR(s.font)}px)</span></div>
          <div class="chn-slider"><span>A-</span><input type="range" min="13" max="21" value="${s.font}" oninput="chnFont(this.value)"><span>A+</span></div>
        </div>
      </div>
      <div class="chn-bottom"><button class="chn-grad big" onclick="chnSaveAdv()">बदल सेव्ह करा</button></div>`;
  }

  function schedView(kind) {
    const c = cur(); if (!c) return '';
    const list = kind === 'drafts' ? c.drafts : c.sched;
    const nowIso = new Date(Date.now() + 36e5 - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 16);
    return `${topbar(kind === 'drafts' ? 'ड्राफ्ट्स' : 'शेड्यूल्ड पोस्ट', esc(c.name))}
      <div class="chn-pad">
        <div class="chn-card"><b>${kind === 'drafts' ? 'नवीन ड्राफ्ट' : 'नवीन शेड्यूल्ड पोस्ट'}</b>
          <textarea id="sT" class="chn-in" rows="3" placeholder="उदा. सकाळी ७ ची चालू घडामोडी पोस्ट"></textarea>
          ${kind === 'drafts' ? '' : `<input id="sW" type="datetime-local" class="chn-in" value="${nowIso}">`}
          <div class="chn-row2"><button class="chn-grad" onclick="chnSched(${kind === 'drafts'})">${kind === 'drafts' ? 'ड्राफ्ट सेव्ह' : 'शेड्यूल करा'}</button><button class="chn-btn ghost" onclick="chnQuizNew()">✅ क्विझ / पोल</button></div></div>
        ${list.length ? list.map((i) => `<div class="chn-card"><span class="chn-bdg ${kind === 'drafts' ? 'o' : 'v'}">${kind === 'drafts' ? 'ड्राफ्ट' : 'शेड्यूल्ड'}${i.post ? ' • ' + (PT[i.post.type] || ['', ''])[1] : ''}</span>
            <div class="chn-text" style="margin:8px 0">${esc(i.post ? (i.post.question || i.post.title || i.post.text) : i.text)}</div>
            ${i.at ? `<div class="chn-mut">🕒 ${new Date(i.at).toLocaleString('mr-IN', { dateStyle: 'medium', timeStyle: 'short' })}</div>` : ''}
            <div class="chn-row2"><button class="chn-btn ghost" onclick="chnSchedNow('${kind}','${i.id}')">${I('send', 15)} आत्ता पोस्ट करा</button><button class="chn-btn ghost" onclick="chnSchedDel('${kind}','${i.id}')">${I('trash', 15)} काढा</button></div></div>`).join('')
          : `<div class="chn-empty">अजून काही नाही.</div>`}
      </div>`;
  }

  // ---------- ७. क्विझ / पोल तयार करा ----------
  function quizView() {
    const z = S.quiz || (S.quiz = { mode: 'quiz', q: '', tag: '', opts: ['', '', '', ''], correct: 0, anon: true, exp: '', showExp: false, timer: 0, multi: false });
    const qz = z.mode === 'quiz';
    return `${topbar('क्विझ / पोल तयार करा', esc((cur() || {}).name || ''), `<button class="chn-grad" onclick="chnQuizPost()">${I('send', 16)} पोस्ट करा</button>`)}
      <div class="chn-pad">
        <div class="chn-seg2"><button class="${qz ? 'on g' : ''}" onclick="chnQz('mode','quiz',1)">${I('check', 16)} क्विझ</button><button class="${!qz ? 'on g' : ''}" onclick="chnQz('mode','poll',1)">${I('chart', 16)} पोल</button></div>
        <div class="chn-card"><div class="chn-sh"><b>प्रश्न लिहा (Question)</b><small id="qzCnt">${MR(z.q.length)}/१५०</small></div>
          <textarea class="chn-in" rows="2" maxlength="150" placeholder="${qz ? 'उदा. महाराष्ट्राची राजधानी कोणती?' : 'उदा. पुढची मीटिंग कधी घ्यावी?'}" oninput="chnQz('q',this.value);document.getElementById('qzCnt').textContent=MRc(this.value.length)+'/१५०'">${esc(z.q)}</textarea>
          <input class="chn-in tag" placeholder="विषय टॅग (उदा. मराठी व्याकरण)" value="${esc(z.tag)}" oninput="chnQz('tag',this.value)"></div>
        <div class="chn-card"><div class="chn-sh"><b>पर्याय जोडा (Options)</b><small>${qz ? 'बरोबर उत्तरावर टिक करा' : 'लोक यातून निवडतील'}</small></div>
          ${z.opts.map((o, i) => `<div class="chn-optin ${qz && z.correct === i ? 'ok' : ''}">
            ${qz ? `<button type="button" class="rd" onclick="chnQz('correct',${i},1)">${z.correct === i ? I('check', 14) : ''}</button>` : `<span class="num">${MR(i + 1)}</span>`}
            <input value="${esc(o)}" placeholder="पर्याय ${MR(i + 1)}" maxlength="80" oninput="chnQzOpt(${i},this.value)">
            ${qz && z.correct === i ? '<span class="chn-bdg g">बरोबर उत्तर</span>' : ''}
            ${z.opts.length > 2 ? `<button type="button" class="x" onclick="chnQzDel(${i})">${I('x', 16)}</button>` : ''}</div>`).join('')}
          ${z.opts.length < 6 ? `<button type="button" class="chn-addopt" onclick="chnQzAdd()">${I('plus', 16)} आणखी पर्याय जोडा</button>` : ''}</div>
        <div class="chn-card"><b>${qz ? 'क्विझ' : 'पोल'} सेटिंग्ज</b>
          ${row('lock', 'गोपनीय मतदान (Anonymous Vote)', 'कोणी काय निवडलं ते दिसणार नाही', sw(z.anon, "chnQz('anon',!S_quiz().anon,1)"))}
          ${qz ? `<div class="chn-lrow2" onclick="chnQz('showExp',true,1)"><span class="li">${I('book')}</span><div class="lt"><b>स्पष्टीकरण जोडा (Add Explanation)</b><small>योग्य उत्तराचे स्पष्टीकरण किंवा संदर्भ द्या...</small></div>${z.showExp ? '' : I('plus', 20)}</div>
            ${z.showExp || z.exp ? `<textarea class="chn-in" rows="2" placeholder="उदा. 'सारखे' हा साम्यवाचक शब्द असल्याने…" oninput="chnQz('exp',this.value)">${esc(z.exp)}</textarea>` : ''}
            <div class="chn-lrow2"><span class="li">${I('clock')}</span><div class="lt"><b>टायमर सेट करा (Timer)</b><small>उत्तर देण्यासाठी वेळ</small></div></div>
            <div class="chn-chips">${[[0, 'टायमर नाही'], [15, '१५ सेकंद'], [30, '३० सेकंद'], [60, '१ मिनिट']].map(([v, l]) => `<button class="${z.timer === v ? 'on' : ''}" onclick="chnQz('timer',${v},1)">${l}</button>`).join('')}</div>`
          : row('quiz', 'मल्टिपल उत्तर पर्याय', 'एकापेक्षा जास्त पर्याय निवडता येतील', sw(z.multi, "chnQz('multi',!S_quiz().multi,1)"))}
        </div>
      </div>
      <div class="chn-bottom"><button class="chn-btn ghost big" onclick="chnQuizDraft()">${qz ? 'क्विझ' : 'पोल'} ड्राफ्टमध्ये सेव्ह करा</button></div>`;
  }
  window.S_quiz = () => S.quiz;

  // ---------- ८. नोट्स ----------
  function notesList() {
    const c = cur(); if (!c) return '';
    return `${topbar('नोट्स व फाईल्स', esc(c.name))}
      <div class="chn-pad">
        ${c.notes.length ? c.notes.map((n) => `<div class="chn-card chn-frow" onclick="chnOpenNote('${n.id}')"><span class="fi">${n.mediaId ? 'PDF' : '📄'}</span><div><b>${esc(n.title)}</b><small>${sizeT(n.size || (n.body || '').length * 3)} • ${n.mediaId ? 'PDF फाइल' : 'वाचा व ऐका'}</small></div>${I('chev', 18)}</div>`).join('') : '<div class="chn-empty">अजून नोट्स नाहीत.</div>'}
        ${c.mine ? `<div class="chn-row2"><button class="chn-grad" style="flex:1" onclick="chnNoteNew()">${I('edit', 16)} नोट्स लिहा</button><label class="chn-btn ghost" style="flex:1">${I('file', 16)} PDF जोडा<input type="file" accept="application/pdf,.pdf" hidden onchange="chnPdfPick(this)"></label></div>` : ''}
      </div>`;
  }
  function pagesOf(n) {
    const lines = ((n && n.body) || '').split(/\n+/).filter((l) => l.trim());
    const pages = []; let curP = [], len = 0;
    lines.forEach((l) => { if (len > 700 && /^\s*[०-९0-9]+[.)]/.test(l)) { pages.push(curP); curP = []; len = 0; } curP.push(l); len += l.length; });
    if (curP.length) pages.push(curP);
    return pages.length ? pages : [[]];
  }
  function noteHtml(lines) {
    let out = '', inList = false;
    lines.forEach((l) => {
      const t = l.trim(); const bullet = /^[-•*]\s*/.test(t); const head = /^[०-९0-9]+[.)]/.test(t);
      const s2 = t.replace(/^[-•*]\s*/, ''); const parts = s2.split(':'); const h = parts[0]; const r = parts.slice(1).join(':');
      if (bullet && !inList) { out += '<ul>'; inList = true; }
      if (!bullet && inList) { out += '</ul>'; inList = false; }
      if (head) out += `<h4>${esc(parts.length > 1 ? h : s2)}</h4>${parts.length > 1 ? `<p>${esc(r)}</p>` : ''}`;
      else if (bullet) out += `<li>${parts.length > 1 ? `<b>${esc(h)}</b><br>${esc(r.trim())}` : esc(s2)}</li>`;
      else out += `<p>${esc(s2)}</p>`;
    });
    return out + (inList ? '</ul>' : '');
  }
  const clock = (s) => MR(String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(Math.round(s % 60)).padStart(2, '0'));
  function noteView() {
    const c = cur(); const n = c && c.notes.find((x) => x.id === S.note); if (!n) return notesList();
    const pages = pagesOf(n); S.page = Math.min(S.page, pages.length - 1);
    const bm = bookmarks.some((b) => b.ch === c.id && b.note === n.id);
    const fs = S.font || c.safe.font || 16;
    const est = Math.max(1, Math.round(pages[S.page].join(' ').length / (14 * S.speed)));
    return `${topbar(esc(n.title), `${esc(c.name)} • ${sizeT(n.size || (n.body || '').length * 3)} • पृष्ठ ${MR(S.page + 1)}/${MR(pages.length)}`, `<button class="chn-ib" onclick="chnFontStep()">${I('aa')}</button><button class="chn-ib ${bm ? 'on' : ''}" onclick="chnBmNote()">${I('bookmark')}</button><button class="chn-ib" onclick="chnNoteMenu()">${I('more')}</button>`)}
      <div class="chn-pad has-audio">
        <div class="chn-ai"><span class="sp">✦</span><div><b>AI सारांश (AI Summary)</b><small>या नोट्समधील महत्त्वाचे मुद्दे एका क्लिकवर</small></div><button class="chn-grad" onclick="chnSummary()">थोडक्यात वाचा ✨</button></div>
        <div id="chnSum"></div>
        <div class="chn-paper ${c.safe.lock && !c.mine ? 'nosel' : ''}" style="font-size:${fs}px">
          <div class="pp-head">${esc(c.name)} — ${esc(catOf(c)[0])}</div>
          <div class="pp-wm">${avatar(c, 150)}</div>
          ${S.page === 0 ? `<h3><mark>${esc(n.title)}</mark></h3>` : ''}${noteHtml(pages[S.page])}
          ${pages.length > 1 ? `<div class="pp-nav"><button ${S.page === 0 ? 'disabled' : ''} onclick="chnPage(-1)">← मागील</button><span>पृष्ठ ${MR(S.page + 1)} / ${MR(pages.length)}</span><button ${S.page >= pages.length - 1 ? 'disabled' : ''} onclick="chnPage(1)">पुढील →</button></div>` : ''}
        </div>
      </div>
      <div class="chn-audio2">
        <button class="pl" onclick="chnSpeak()">${I(speaking ? 'pause' : 'play', 20)}</button>
        <div class="mid"><b>ऑडिओ स्पष्टीकरण (Audio Lecture)</b><div class="pr"><span id="auT">${clock(spokenFrac * est)} / ${clock(est)}</span><div class="trk"><i id="auBar" style="width:${spokenFrac * 100}%"></i></div></div></div>
        <button class="chn-chip2" onclick="chnSpeed()">${S.speed}x</button>
        <button class="chn-ib sm" onclick="chnMuteAudio()">${I(S.mute ? 'mute' : 'vol', 20)}</button>
        <button class="chn-chip2 lt" onclick="chnPage(1, true)">पृष्ठ ${MR(S.page + 1)} / ${MR(pages.length)}</button>
      </div>`;
  }

  // ---------- ९. माझा अभ्यास संग्रह ----------
  function studyView() {
    const fixed = mistakes.filter((m) => m.state === 'ok').length;
    const tabs = [['miss', I('check', 16) + ' चुकलेले प्रश्न (' + MR(mistakes.filter((m) => m.state !== 'ok').length) + ')'], ['notes', I('file', 16) + ' सेव्ह नोट्स'], ['bm', I('bookmark', 16) + ' बुकमार्क पोस्ट']];
    let body = '';
    if (S.stab === 'miss') {
      body = mistakes.length ? `<div class="chn-tip">💡 <div><b>चुकलेल्या प्रश्नांचा सराव करा आणि गुण सुधारा!</b><small>${MR(mistakes.length)} पैकी ${MR(fixed)} सुधारले • रिव्हिजन सुरू ठेवा</small></div></div>` + mistakes.map((m, k) => {
        const stt = m.state === 'ok' ? ['g', '✓ सुधारले'] : m.state === 'again' ? ['o', '⚠ सराव बाकी'] : ['r', '⚠ रिव्हिजन आवश्यक'];
        const retry = S.retry === k;
        return `<div class="chn-card chn-miss">
          <div class="mh"><span class="chn-bdg ${stt[0]}">${stt[1]}</span><small>${when(m.time || Date.now())}</small></div>
          <div class="chn-q">${esc(m.question)}</div><div class="chn-mut">${esc(m.tag || 'सराव')} • ${esc(m.chName || '')}</div>
          ${retry ? `<div class="chn-opts">${m.options.map((o, i) => `<button class="chn-opt" onclick="chnRetry(${k},${i})"><span>${esc(o)}</span></button>`).join('')}</div>`
            : `<div class="chn-ans bad">${I('x', 15)} तुमचे उत्तर: <s>${esc(m.picked != null && m.picked >= 0 ? m.options[m.picked] : 'वेळ संपली')}</s> (चुकले)</div>
               <div class="chn-ans ok">${I('check', 15)} योग्य उत्तर: ${esc(m.options[m.correct])}</div>`}
          ${S.exp === k && m.explanation ? `<div class="chn-exp">${esc(m.explanation)}</div>` : ''}
          <div class="chn-row2 sb">${m.explanation ? `<button class="chn-btn ghost" onclick="chnExp(${k})">${I('book', 15)} ${S.exp === k ? 'स्पष्टीकरण लपवा' : 'स्पष्टीकरण (Explanation)'}</button>` : '<span></span>'}
            ${m.state === 'ok' ? `<button class="chn-btn ghost" onclick="chnMissDel(${k})">${I('trash', 15)} काढा</button>` : `<button class="chn-grad sm" onclick="chnRetryOpen(${k})">${I('refresh', 15)} पुन्हा सोडवा</button>`}</div>
        </div>`;
      }).join('') + `<div class="chn-foot3">${MR(mistakes.length)} पैकी सर्व प्रश्नांची रिव्हिजन केल्यास गुण वाढतील</div>`
        : '<div class="chn-empty">🎉 एकही चुकलेला प्रश्न नाही!<br><small>चॅनेल्समधल्या क्विझ सोडवा — चुकलेले प्रश्न इथे आपोआप जमा होतील.</small></div>';
    } else if (S.stab === 'notes') {
      const ns = bookmarks.filter((b) => b.note).map((b) => { const c = find(b.ch); const n = c && c.notes.find((x) => x.id === b.note); return n ? [c, n] : null; }).filter(Boolean);
      body = ns.length ? ns.map(([c, n]) => `<div class="chn-card chn-frow" onclick="chnOpenNoteOf('${c.id}','${n.id}')"><span class="fi">${n.mediaId ? 'PDF' : '📄'}</span><div><b>${esc(n.title)}</b><small>${esc(c.name)}</small></div>${I('chev', 18)}</div>`).join('') : '<div class="chn-empty">नोट्स वाचताना 🔖 दाबून सेव्ह करा.</div>';
    } else {
      const ps = bookmarks.filter((b) => b.pid).map((b) => { const c = find(b.ch); const p = c && c.posts.find((x) => x.id === b.pid); return p ? [c, p] : null; }).filter(Boolean);
      body = ps.length ? ps.map(([c, p]) => `<div class="chn-mut chn-from" onclick="chnOpen('${c.id}')">${avatar(c, 22)} ${esc(c.name)}</div>${postCard(c, p)}`).join('') : '<div class="chn-empty">पोस्टखाली "सेव्ह" दाबा — ती इथे दिसेल.</div>';
    }
    return `${topbar('माझा अभ्यास संग्रह', 'टिटवी चॅनेल्स', '')}
      <div class="chn-pad"><div class="chn-chips big">${tabs.map(([k, l]) => `<button class="${S.stab === k ? 'on' : ''}" onclick="chnSTab('${k}')">${l}</button>`).join('')}</div>${body}</div>`;
  }

  // ---------- १०. लीडरबोर्ड ----------
  function myPoints() { return getJ('titvi_ch_points', { pts: 0, days: [] }); }
  function addPoints(n) { const p = myPoints(); p.pts += n; const k = dayKey(); if (!p.days.includes(k)) p.days.push(k); p.days = p.days.slice(-90); try { localStorage.setItem('titvi_ch_points', JSON.stringify(p)); } catch (e) {} }
  function streak() { const p = myPoints(); let s = 0; const d = new Date(); if (!p.days.includes(dayKey(d))) d.setDate(d.getDate() - 1); while (p.days.includes(dayKey(d))) { s++; d.setDate(d.getDate() - 1); } return s; }
  function boardView() {
    const c = cur(); if (!c) return '';
    const st = streak(); const me = myPoints(); const myPts = c.myPts || 0; const today = me.days.includes(dayKey());
    const others = [['रोहित पाटील', 1450], ['स्नेहा देशमुख', 1320], ['अमित काळे', 1240], ['प्रिया पाटील', 1110], ['सतीश साळुंखे', 1050], ['स्वाती कुलकर्णी', 980], ['सागर शिंदे', 760], ['पूजा जाधव', 540]];
    const all = others.map(([n, p]) => ({ n, p })).concat([{ n: 'तुम्ही', p: myPts, me: true }]).sort((a, b) => b.p - a.p);
    const rank = all.findIndex((x) => x.me) + 1; const need = rank > 1 ? all[rank - 2].p - myPts + 1 : 0;
    const dots = []; for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); dots.push(me.days.includes(dayKey(d))); }
    const badges = [];
    if (myPts >= 30) badges.push(['v', '🎖️ ' + (c.cat === 'शिक्षण' ? 'व्याकरण' : c.cat) + ' योद्धा']);
    if (me.pts >= 50) badges.push(['t', '⭐ क्विझ मास्टर']);
    if (st >= 3) badges.push(['y', '🏅 नियमित विद्यार्थी']);
    const [a, b, d3] = all;
    const pod = (x, n, cls) => `<div class="pd ${cls}"><div class="crown">${n === 1 ? '👑' : n === 2 ? '🥈' : '🥉'}</div><div class="pav ${x.me ? 'me' : ''}">${esc(x.n.charAt(0))}<i>${MR(n)}</i></div><b>${esc(x.n)}</b><small>${MR(x.p.toLocaleString('en-IN'))} गुण</small><div class="ped">${MR(n)}${n === 1 ? '<span>⭐</span>' : ''}</div></div>`;
    return `${topbar('लीडरबोर्ड आणि प्रगती', esc(c.name) + ' ' + ver(c), `<button class="chn-ib" onclick="chnShareBoard(${rank},${myPts})">${I('share')}</button><button class="chn-ib" onclick="chnToast('बरोबर उत्तर = १० गुण, प्रयत्न = २ गुण')">${I('trophy')}</button>`)}
      <div class="chn-pad has-sticky">
        <div class="chn-streak"><div class="top"><span class="fire">🔥</span><div><b>${MR(st)} दिवस</b><small>सलग स्ट्रीक (Daily Streak)</small></div>
          <div class="dots"><small>${today ? 'तुमची आजची क्विझ पूर्ण! 🔥' : 'आज एक क्विझ सोडवा'}</small><div>${dots.map((x, i) => `<i class="${x ? 'on' : ''} ${i === 6 ? 'last' : ''}">${x && i === 6 ? '✓' : ''}</i>`).join('')}</div></div></div>
          <div class="bd"><small>मिळवलेले बॅज (Badges)</small><div>${badges.length ? badges.map(([k, t]) => `<span class="bg ${k}">${t}</span>`).join('') : '<span class="bg">पहिली क्विझ सोडवून बॅज मिळवा</span>'}</div></div></div>
        <div class="chn-podium2">${pod(b, 2, 's')}${pod(a, 1, 'g')}${pod(d3, 3, 'b')}</div>
        <div class="chn-card chn-list">${all.slice(3).map((x, i) => `<div class="lr ${x.me ? 'me' : ''}"><span class="rk">${MR(i + 4)}</span><span class="pav sm">${esc(x.n.charAt(0))}</span><b>${esc(x.n)}</b><span>${MR(x.p.toLocaleString('en-IN'))} गुण ${i === 0 ? '🏅' : ''}</span></div>`).join('')}</div>
        <div class="chn-mut center">बाकी खेळाडू नमुना आहेत; सर्व्हर जोडल्यावर खरे फॉलोअर्स दिसतील.</div>
      </div>
      <div class="chn-myrank2"><small>तुमचा रँक: #${MR(rank)}</small><div><span class="pav me">तु</span><div class="nm"><b>तुम्ही</b><small>${esc(c.name)}</small></div><div class="pt"><b>${MR(myPts)} गुण</b><small>${rank > 1 ? 'पुढील रँकसाठी +' + MR(need) + ' गुण हवेत' : 'तुम्ही पहिले आहात! 👑'}</small></div></div></div>`;
  }

  // ---------- ११. चर्चा / सदस्य / कॉलॅब ----------
  const SAMPLE_MEMBERS = [{ id: 'm1', name: 'रोहित पाटील', role: 'को-अ‍ॅडमिन' }, { id: 'm2', name: 'स्नेहा देशमुख', role: 'मॉडरेटर' }, { id: 'm3', name: 'अमित काळे', role: 'सदस्य' }, { id: 'm4', name: 'अज्ञात युजर #49', role: 'स्पॅम संशय', blocked: true }];
  function communityView() {
    const c = cur(); if (!c) return '';
    const tabs = [['qa', '💬 शंका / चर्चा'], ['members', '👥 सदस्य']].concat(c.mine ? [['collab', '🤝 कॉलॅब']] : []).concat([['cache', '💾 ऑफलाइन']]);
    if (!tabs.some((t) => t[0] === S.ctab)) S.ctab = 'qa';
    let body = '';
    if (S.ctab === 'qa') body = `<div class="chn-card"><b>प्रश्न / शंका विचारा</b><div class="chn-row2"><input id="qaIn" class="chn-in" style="margin:0;flex:1" placeholder="${c.cat === 'शिक्षण' ? 'तुमची शंका लिहा...' : 'तुमचा प्रश्न लिहा (किंमत, वेळ, माहिती...)'}" onkeydown="if(event.key==='Enter')chnAsk()"><button class="chn-grad" onclick="chnAsk()">पाठवा</button></div></div>
      ${c.qa.length ? c.qa.map((q) => `<div class="chn-card"><div class="chn-mut">${esc(q.by || 'तुम्ही')} • ${ago(q.time)}</div><div class="chn-text" style="margin:4px 0">${esc(q.text)}</div>
        ${q.ans ? `<div class="chn-exp">✅ <b>अ‍ॅडमिन:</b> ${esc(q.ans)}</div>` : '<div class="chn-mut">⏳ अ‍ॅडमिन उत्तर प्रतीक्षेत</div>'}
        <div class="chn-row2"><button class="chn-btn ghost" onclick="chnQaUp('${q.id}')">👍 ${MR(q.up || 0)}</button>${c.mine ? `<button class="chn-btn ghost" onclick="chnQaAns('${q.id}')">✍️ ${q.ans ? 'उत्तर बदला' : 'उत्तर द्या'}</button>` : ''}<button class="chn-btn ghost" onclick="chnQaDel('${q.id}')">${I('trash', 15)}</button></div></div>`).join('') : '<div class="chn-empty">अजून कोणताही प्रश्न नाही.</div>'}`;
    else if (S.ctab === 'members') {
      c.members = c.members || JSON.parse(JSON.stringify(SAMPLE_MEMBERS));
      body = `<div class="chn-card"><div class="chn-mut">${fmt(c.followers)} फॉलोअर्स • काही सदस्य</div>${c.members.map((m) => `<div class="chn-mem"><span class="pav sm">${esc(m.name.charAt(0))}</span><div><b>${esc(m.name)}</b><small>${esc(m.role)}${m.blocked ? ' • 🚫 ब्लॉक' : ''}</small></div>
        ${c.mine ? `<button class="chn-btn ghost" onclick="chnRole('${m.id}')">भूमिका</button><button class="chn-btn ghost ${m.blocked ? '' : 'red'}" onclick="chnBlock('${m.id}')">${m.blocked ? 'अनब्लॉक' : 'ब्लॉक'}</button>` : ''}</div>`).join('')}</div>
        ${c.mine ? '<div class="chn-mut center">"भूमिका" दाबून सदस्य → मॉडरेटर → को-अ‍ॅडमिन बदला.</div>' : ''}<div class="chn-mut center">सर्व्हर जोडल्यावर खरे सदस्य दिसतील; आत्ता नमुना नावं.</div>`;
    } else if (S.ctab === 'collab') body = `<div class="chn-card"><b>संयुक्त घोषणा (Collab)</b><div class="chn-mut" style="margin-bottom:8px">दोन्ही चॅनेल्समध्ये एकच पोस्ट जाईल.</div>
        <select id="coCh" class="chn-in">${channels.filter((x) => x.id !== c.id).map((x) => `<option value="${x.id}">${esc(x.name)}</option>`).join('')}</select>
        <textarea id="coT" class="chn-in" rows="2" placeholder="उदा. रविवारी दोन्ही चॅनेलच्या सदस्यांसाठी खास ऑफर / सराव चाचणी"></textarea><button class="chn-grad big" onclick="chnCollab()">🤝 कॉलॅब पोस्ट करा</button></div>`;
    else body = `<div class="chn-card"><b>💾 ऑफलाइन पॅक</b><div class="chn-mut" style="margin:4px 0 10px">नेट नसतानाही या चॅनलच्या पोस्ट आणि नोट्स वाचता येतात.</div>
        <div class="chn-mem"><div style="flex:1"><b>${esc(c.name)}</b><small>${MR(c.posts.length)} पोस्ट • ${MR(c.notes.length)} नोट्स • शेवटचं सिंक: ${c.synced ? when(c.synced) : 'अजून नाही'}</small></div><button class="chn-grad sm" onclick="chnSync()">सिंक करा</button></div></div>`;
    return `${topbar('चर्चा व सदस्य', esc(c.name))}<div class="chn-pad"><div class="chn-chips">${tabs.map(([k, l]) => `<button class="${S.ctab === k ? 'on' : ''}" onclick="chnCTab('${k}')">${l}</button>`).join('')}</div>${body}</div>`;
  }

  // ---------- रेंडर ----------
  const VIEWS = { directory, create: createView, feed, info: infoView, admin: adminView, advanced: advancedView, sched: () => schedView('sched'), drafts: () => schedView('drafts'), quiz: quizView, notes: notesList, note: noteView, study: studyView, board: boardView, community: communityView };
  function render(keepScroll) {
    const v = document.getElementById('mainView'); if (!v) return;
    const y = window.scrollY, vy = v.scrollTop;
    const c = cur();
    const full = S.view !== 'directory';
    v.innerHTML = `<div class="chn-wrap ${full ? 'full' : ''} ${c && c.safe.lite && full ? 'lite' : ''}" data-view="${S.view}">${(VIEWS[S.view] || directory)()}</div>`;
    v.querySelectorAll('button:not([class])').forEach((b) => { b.className = 'cb'; });
    document.body.classList.toggle('chn-full', full);
    if (keepScroll) { window.scrollTo(0, y); v.scrollTop = vy; } else { window.scrollTo(0, 0); v.scrollTop = 0; }
  }
  window.renderChannelsModule = () => { stopSpeak(); S.view = 'directory'; S.stack = []; render(); };

  // ---------- नेव्हिगेशन ----------
  window.chnGo = (v) => { stopSpeak(); if (S.view !== v) S.stack.push(S.view); S.view = v; render(); };
  window.chnOpen = (id) => {
    stopSpeak(); const c = find(id); if (!c) return;
    S.stack.push(S.view); S.ch = id; S.view = 'feed'; S.tab = 'all';
    c.posts.forEach((p) => { if (!p.seen) { p.views = (p.views || 0) + 1; p.seen = true; bump(c, 'v'); } }); save(); render();
  };
  window.chnBack = () => {
    stopSpeak();
    if (S.view === 'create') draftCh = null;
    if (S.view === 'quiz') S.quiz = null;
    if (S.view === 'note') S.font = 0;
    let nv = S.stack.pop() || 'directory';
    while (nv === S.view && S.stack.length) nv = S.stack.pop();
    S.view = nv === S.view ? 'directory' : nv;
    render(); return true;
  };
  window.chnSearch = (val) => { S.q = val; const v = document.getElementById('mainView'); const tmp = document.createElement('div'); tmp.innerHTML = directory(); const nl = tmp.querySelector('#chnList'); const ol = v && v.querySelector('#chnList'); if (ol && nl) ol.innerHTML = nl.innerHTML; };
  window.chnCat = (k) => { S.cat = k; render(true); };
  window.chnTab = (k) => { S.tab = k; render(true); };
  window.chnATab = (k) => { S.atab = k; render(true); };
  window.chnSTab = (k) => { S.stab = k; S.retry = null; render(true); };
  window.chnCTab = (k) => { S.ctab = k; render(true); };
  window.chnToast = toast;

  // ---------- चॅनल तयार करणे ----------
  window.chnDraft = (k, v, re) => { draftCh = draftCh || {}; draftCh[k] = v; if (re) render(true); };
  async function pickImage(input) {
    const f = input.files && input.files[0]; input.value = '';
    if (!f || !window.TitviMedia) return null;
    const blob = await new Promise((res) => { const img = new Image(); const u = URL.createObjectURL(f); img.onload = () => { const z = 1024, cv = document.createElement('canvas'); const k = Math.min(1, z / Math.max(img.width, img.height)); cv.width = img.width * k; cv.height = img.height * k; cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height); URL.revokeObjectURL(u); cv.toBlob((b) => res(b || f), 'image/jpeg', .86); }; img.onerror = () => res(f); img.src = u; });
    return window.TitviMedia.put(blob);
  }
  window.chnLogoPick = async (input, existing) => {
    const id = await pickImage(input); if (!id) return;
    if (existing) { const c = cur(); c.logo = id; save(); toast('लोगो बदलला ✓'); } else { draftCh.logo = id; }
    render(true);
  };
  window.chnCreate = () => {
    const d = draftCh || {}; const name = (d.name || '').trim(); const desc = (d.desc || '').trim();
    if (!name) { alert('चॅनलचे नाव लिहा'); return; }
    if (!desc) { alert('चॅनलची माहिती लिहा'); return; }
    if (channels.some((c) => c.name.trim() === name)) { alert('या नावाचा चॅनल आधीच आहे.'); return; }
    const handle = (name.replace(/[^a-z0-9]/gi, '').toLowerCase() || 'ch') + '_' + Math.random().toString(36).slice(2, 6);
    const c = norm({ id: 'c' + Date.now(), name, desc, cat: d.cat || 'इतर', privacy: d.privacy || 'public', logo: d.logo || null, contact: (d.contact || '').replace(/[^0-9+]/g, ''), handle, followers: 1, verified: false, following: true, mine: true, pinned: '', posts: [], notes: [], founded: Date.now() });
    channels.unshift(c); save(); draftCh = null;
    S.stack = ['directory']; S.ch = c.id; S.view = 'feed'; S.tab = 'all'; render();
    toast('🎉 चॅनल तयार झाला!');
  };

  // ---------- फॉलो, रिअ‍ॅक्शन, बुकमार्क, शेअर ----------
  window.chnFollow = (e, id) => {
    if (e) e.stopPropagation(); const c = find(id); if (!c) return;
    if (!c.following && c.safe.approval && !c.mine) { c.requested = !c.requested; save(); toast(c.requested ? 'जॉईन विनंती पाठवली — अ‍ॅडमिन मंजूर करतील' : 'विनंती रद्द'); render(true); return; }
    if (c.following && S.view === 'info' && !confirm(`"${c.name}" चॅनल सोडायचा?`)) return;
    c.following = !c.following; c.followers += c.following ? 1 : -1; if (c.following) bump(c, 'f');
    save(); render(true); toast(c.following ? 'फॉलो केले ✓' : 'चॅनल सोडला');
  };
  window.chnReact = (cid, pid, e) => {
    const c = find(cid); const p = c && c.posts.find((x) => x.id === pid); if (!p) return; p.react = p.react || {};
    if (p.my) p.react[p.my] = Math.max(0, (p.react[p.my] || 0) - 1);
    p.my = p.my === e ? null : e; if (p.my) p.react[e] = (p.react[e] || 0) + 1;
    save(); render(true);
  };
  window.chnBm = (cid, pid) => {
    const i = bookmarks.findIndex((b) => b.ch === cid && b.pid === pid);
    if (i >= 0) bookmarks.splice(i, 1); else bookmarks.unshift({ ch: cid, pid, time: Date.now() });
    saveBm(); render(true); toast(i >= 0 ? 'सेव्हमधून काढलं' : 'सेव्ह केलं — "माझा संग्रह" मध्ये पाहा');
  };
  async function shareText(txt) {
    try { if (navigator.share) { await navigator.share({ text: txt }); return; } } catch (e) { return; }
    try { await navigator.clipboard.writeText(txt); toast('कॉपी झालं — कुठेही पेस्ट करा'); } catch (e) { prompt('कॉपी करा:', txt); }
  }
  window.chnShare = (cid, pid) => {
    const c = find(cid); const p = c && c.posts.find((x) => x.id === pid); if (!p) return;
    if (c.safe.lock && !c.mine) { alert('🔒 या चॅनलने फॉरवर्ड बंद केलं आहे.'); return; }
    c.shares = (c.shares || 0) + 1; bump(c, 's'); save();
    const body = p.type === 'quiz' || p.type === 'poll' ? `${p.type === 'quiz' ? '✅' : '📊'} ${p.question}\n${p.options.map((o, i) => `${i + 1}) ${o}`).join('\n')}`
      : p.type === 'product' ? `🛍️ ${p.title} — ₹${p.price}\n${p.desc || ''}` : p.type === 'rate' ? `📈 ${p.title}\n${p.rows.map((r) => `${r[0]}: ₹${r[1]}`).join('\n')}` : p.text;
    shareText(`${body}\n— ${c.name} (टिटवी: titvi.app/${c.handle})`);
  };
  function chLink(c) { const exp = c.safe.expiry; return `https://titvi.app/${c.handle}${c.privacy === 'private' && exp !== 'never' ? '?exp=' + (Date.now() + (exp === '24h' ? 864e5 : 6048e5)) : ''}`; }
  window.chnShareCh = () => { const c = cur(); shareText(`टिटवीवर "${c.name}" चॅनल फॉलो करा 👉 ${chLink(c)}`); };
  window.chnCopyLink = async () => { const c = cur(); try { await navigator.clipboard.writeText(chLink(c)); toast('लिंक कॉपी झाली ✓'); } catch (e) { prompt('कॉपी करा:', chLink(c)); } };
  window.chnShareBoard = (rank, pts) => { const c = cur(); shareText(`🏆 "${c.name}" चॅनलच्या लीडरबोर्डवर माझा रँक #${rank} (${pts} गुण)! तुम्हीही टिटवीवर क्विझ सोडवा.`); };
  window.chnMute = () => { const c = cur(); c.muted = !c.muted; save(); render(true); toast(c.muted ? '🔕 म्यूट केलं' : '🔔 सूचना चालू'); };
  window.chnReport = () => { const r = prompt('काय चुकीचं आहे? (स्पॅम, फसवणूक, खोटी माहिती, अपमानास्पद…)'); if (r) toast('रिपोर्ट नोंदवला. धन्यवाद.'); };
  window.chnInfoMenu = () => { const c = cur(); const a = prompt(`निवडा:\n1 = लिंक कॉपी\n2 = शेअर\n3 = तक्रार${c.mine ? '\n4 = अ‍ॅडमिन पॅनल' : ''}`); if (a === '1') chnCopyLink(); else if (a === '2') chnShareCh(); else if (a === '3') chnReport(); else if (a === '4' && c.mine) chnGo('admin'); };
  window.chnReactPick = () => {
    const c = cur(); const all = ['👍', '❤️', '🔥', '💯', '😂', '😮', '🙏', '👏'];
    const t = prompt('कोणत्या प्रतिक्रिया चालू ठेवायच्या? (रिकामं ठेवलं तर बंद)\nउपलब्ध: ' + all.join(' '), (c.safe.reactions || []).join(' '));
    if (t == null) return; c.safe.reactions = [...new Set(t.split(/\s+/).filter((x) => all.includes(x)))].slice(0, 6); save(); render(true);
  };
  window.chnEditPin = () => { const c = cur(); const t = prompt('पिन संदेश (रिकामा = काढा):', c.pinned || ''); if (t == null) return; c.pinned = t.trim(); save(); render(true); toast('पिन संदेश जतन ✓'); };
  window.chnDelPost = (cid, pid) => { const c = find(cid); if (!c || !confirm('ही पोस्ट काढायची?')) return; c.posts = c.posts.filter((p) => p.id !== pid); save(); render(true); };
  window.chnDeleteCh = () => { const c = cur(); if (!confirm(`"${c.name}" चॅनल कायमचा काढायचा? हे परत येणार नाही.`)) return; channels = channels.filter((x) => x !== c); save(); S.stack = []; S.view = 'directory'; S.ch = null; render(); toast('चॅनल काढला'); };

  // ---------- क्विझ / पोल उत्तरं ----------
  function answer(c, p, i) {
    if (p.selected != null) return;
    p.selected = i; if (i >= 0) p.votes[i] = (p.votes[i] || 0) + 1;
    const pts = i === p.correct ? 10 : 2; c.myPts = (c.myPts || 0) + pts; addPoints(pts); bump(c, 'a');
    if (i !== p.correct && !mistakes.some((m) => m.id === p.id)) { mistakes.unshift({ id: p.id, ch: c.id, chName: c.name, tag: p.tag, question: p.question, options: p.options, correct: p.correct, picked: i, explanation: p.explanation || '', time: Date.now(), state: 'new' }); saveMiss(); }
    try { navigator.vibrate && navigator.vibrate(i === p.correct ? 30 : [40, 60, 40]); } catch (e) {}
    save(); render(true);
  }
  window.chnStartQuiz = (cid, pid) => {
    const c = find(cid); const p = c.posts.find((x) => x.id === pid); timers[pid] = Date.now() + p.timer * 1000; render(true);
    const h = setInterval(() => {
      const el = document.getElementById('tmr_' + pid); const left = Math.ceil((timers[pid] - Date.now()) / 1000);
      if (p.selected != null) { clearInterval(h); return; }
      if (left <= 0) { clearInterval(h); answer(c, p, -1); return; }
      if (el) el.textContent = '⏱ ' + MR(left) + ' सेकंद';
    }, 250);
  };
  window.chnAnswer = (cid, pid, i) => { const c = find(cid); const p = c && c.posts.find((x) => x.id === pid); if (p) answer(c, p, i); };
  window.chnPoll = (cid, pid, i) => {
    const c = find(cid); const p = c.posts.find((x) => x.id === pid); if (!p || (p.mine && p.mine.length)) return;
    if (p.multi) { p._pick = p._pick || []; const k = p._pick.indexOf(i); if (k >= 0) p._pick.splice(k, 1); else p._pick.push(i); render(true); return; }
    p.mine = [i]; p.votes[i]++; bump(c, 'a'); save(); render(true);
  };
  window.chnPollSubmit = (cid, pid) => { const c = find(cid); const p = c.posts.find((x) => x.id === pid); if (!p._pick || !p._pick.length) { toast('किमान एक पर्याय निवडा'); return; } p.mine = p._pick.slice(); p.mine.forEach((i) => p.votes[i]++); delete p._pick; bump(c, 'a'); save(); render(true); };

  // ---------- अभ्यास संग्रह ----------
  window.chnRetryOpen = (k) => { S.retry = k; S.exp = null; render(true); };
  window.chnRetry = (k, i) => {
    const m = mistakes[k]; if (!m) return; S.retry = null;
    if (i === m.correct) { m.state = 'ok'; addPoints(5); toast('🎉 बरोबर! हा प्रश्न सुधारला (+५ गुण)'); } else { m.state = 'again'; m.picked = i; toast('❌ पुन्हा चुकलं — स्पष्टीकरण वाचा'); }
    m.time = Date.now(); saveMiss(); render(true);
  };
  window.chnExp = (k) => { S.exp = S.exp === k ? null : k; render(true); };
  window.chnMissDel = (k) => { mistakes.splice(k, 1); saveMiss(); render(true); };

  // ---------- नवीन पोस्ट ----------
  function sheet(title, html, onOk, okText) {
    closeSheet();
    const d = document.createElement('div'); d.id = 'chnSheet'; d.className = 'chn-sheet';
    d.innerHTML = `<div class="chn-modal" onclick="event.stopPropagation()"><div class="att-handle"></div><div class="chn-mhead"><b>${title}</b><button class="chn-ib sm" onclick="chnCloseSheet()">${I('x', 18)}</button></div>${html}${onOk ? `<button class="chn-grad big" id="chnOk">${okText}</button>` : ''}</div>`;
    d.addEventListener('click', closeSheet); document.body.appendChild(d);
    if (onOk) d.querySelector('#chnOk').onclick = async () => { const r = await onOk(d); if (r !== false) closeSheet(); };
  }
  function closeSheet() { const s = document.getElementById('chnSheet'); if (s) s.remove(); }
  window.chnCloseSheet = closeSheet;
  const val = (d, id) => ((d.querySelector('#' + id) || {}).value || '').trim();
  function publish(c, post) { c.posts.unshift(Object.assign({ id: 'p' + Date.now() + Math.random().toString(36).slice(2, 5), views: 0, react: R(), time: Date.now() }, post)); save(); }

  window.chnNewPost = () => {
    const c = cur(); const pref = catOf(c)[2]; const order = [...pref, ...Object.keys(PT).filter((k) => !pref.includes(k))];
    sheet('काय पोस्ट करायचं?', `<div class="chn-ptypes">${order.map((k) => `<button onclick="chnCloseSheet();chnPostType('${k}')"><span>${PT[k][0]}</span><b>${PT[k][1]}</b><small>${PT[k][2]}</small></button>`).join('')}</div>`);
  };
  let pendingImg = null;
  window.chnPostImg = async (input) => { pendingImg = await pickImage(input); const l = document.getElementById('pImgL'); if (l) l.textContent = pendingImg ? '✓ फोटो जोडला' : 'फोटो जोडा'; };
  window.chnPostType = (k) => {
    const c = cur(); pendingImg = null;
    const imgBtn = `<label class="chn-btn ghost">${I('camera', 16)} <span id="pImgL">फोटो जोडा</span><input type="file" accept="image/*" hidden onchange="chnPostImg(this)"></label>`;
    if (k === 'quiz' || k === 'poll') { chnQuizNew(k); return; }
    if (k === 'note') { chnGo('notes'); return; }
    if (k === 'alert') { chnAlertNew(); return; }
    if (k === 'text') sheet('नवीन पोस्ट', `<textarea id="pT" class="chn-in" rows="5" placeholder="तुमच्या फॉलोअर्ससाठी लिहा... (लिंकही टाकू शकता)"></textarea>${imgBtn}`, (d) => {
      const t = val(d, 'pT'); if (!t && !pendingImg) { alert('काहीतरी लिहा किंवा फोटो जोडा'); return false; }
      publish(c, { type: 'text', text: t, mediaId: pendingImg }); S.tab = 'all'; render(); toast('पोस्ट झाली ✓'); }, 'पोस्ट करा');
    if (k === 'product') sheet(c.cat === 'व्यवसाय' ? 'सेवा / ऑफर' : 'उत्पादन / ऑफर', `${imgBtn}
      <label class="chn-fl">नाव</label><input id="pN" class="chn-in" maxlength="60" placeholder="उदा. पैठणी साडी / सोलर बसवणे">
      <div class="chn-row2"><div style="flex:1"><label class="chn-fl">किंमत (₹)</label><input id="pP" class="chn-in" type="number" inputmode="numeric" placeholder="4500"></div><div style="flex:1"><label class="chn-fl">मूळ किंमत (ऐच्छिक)</label><input id="pM" class="chn-in" type="number" inputmode="numeric" placeholder="5500"></div></div>
      <label class="chn-fl">माहिती</label><textarea id="pD" class="chn-in" rows="2" placeholder="रंग, साईज, डिलिव्हरी..."></textarea>
      <label class="chn-fl">संपर्क नंबर</label><input id="pC" class="chn-in" type="tel" value="${esc(c.contact || '')}" placeholder="98xxxxxxxx">`, (d) => {
      const n = val(d, 'pN'), pr = val(d, 'pP'); if (!n || !pr) { alert('नाव आणि किंमत लिहा'); return false; }
      const tel = val(d, 'pC'); if (tel && !c.contact) c.contact = tel;
      publish(c, { type: 'product', title: n, price: pr, mrp: val(d, 'pM'), desc: val(d, 'pD'), contact: tel, mediaId: pendingImg }); S.tab = 'all'; render(); toast('ऑफर पोस्ट झाली ✓'); }, 'पोस्ट करा');
    if (k === 'rate') sheet('बाजारभाव / दरपत्रक', `<label class="chn-fl">शीर्षक</label><input id="rT" class="chn-in" placeholder="उदा. आजचे बाजारभाव — जळगाव">
      <label class="chn-fl">एकक</label><input id="rU" class="chn-in" value="₹/क्विंटल">
      <label class="chn-fl">दर — प्रत्येक ओळीत: वस्तू, दर, बदल</label><textarea id="rR" class="chn-in" rows="5" placeholder="कापूस, 7200, +150&#10;सोयाबीन, 4650, -40&#10;तूर, 9800, +200"></textarea>`, (d) => {
      const rows = val(d, 'rR').split('\n').map((l) => l.split(/[,，]/).map((x) => x.trim())).filter((r) => r[0] && r[1]).map((r) => [r[0], r[1].replace(/[^0-9.]/g, ''), (r[2] || '0').replace(/[^0-9.+-]/g, '')]);
      if (!val(d, 'rT') || !rows.length) { alert('शीर्षक आणि किमान एक दर लिहा (उदा. कापूस, 7200, +150)'); return false; }
      publish(c, { type: 'rate', title: val(d, 'rT'), unit: val(d, 'rU'), rows }); S.tab = 'all'; render(); toast('दरपत्रक पोस्ट झालं ✓'); }, 'पोस्ट करा');
  };
  window.chnAlertNew = () => {
    const c = cur(); const on = c.alert && c.alert.until > Date.now();
    sheet('⚡ फ्लॅश अलर्ट', `<div class="chn-mut" style="margin-bottom:8px">फीडच्या सर्वात वर ठराविक वेळेसाठी दिसेल.</div><textarea id="fT" class="chn-in" rows="3" maxlength="140" placeholder="उदा. आज संध्याकाळी ६ पर्यंत सर्व साड्यांवर २०% सूट!">${esc(on ? c.alert.text : '')}</textarea>
      <label class="chn-fl">किती वेळ दिसावा?</label><select id="fD" class="chn-in"><option value="1">१ तास</option><option value="6">६ तास</option><option value="24" selected>२४ तास</option><option value="72">३ दिवस</option></select>
      ${on ? '<button class="chn-btn ghost red" onclick="chnAlertStop()">चालू अलर्ट बंद करा</button>' : ''}`, (d) => {
      const t = val(d, 'fT'); if (!t) { alert('अलर्टचा मजकूर लिहा'); return false; }
      c.alert = { text: t, until: Date.now() + (+val(d, 'fD') || 24) * 36e5 }; save(); render(true); toast('⚡ अलर्ट चालू झाला'); }, 'अलर्ट पाठवा');
  };
  window.chnAlertStop = () => { const c = cur(); c.alert = null; save(); closeSheet(); render(true); toast('अलर्ट बंद केला'); };

  // ---------- क्विझ संपादक ----------
  window.chnQuizNew = (mode) => { S.quiz = { mode: mode === 'poll' ? 'poll' : 'quiz', q: '', tag: '', opts: mode === 'poll' ? ['', ''] : ['', '', '', ''], correct: 0, anon: true, exp: '', showExp: false, timer: 0, multi: false }; S.stack.push(S.view); S.view = 'quiz'; render(); };
  window.chnQz = (k, v, re) => { S.quiz[k] = v; if (re) render(true); };
  window.chnQzOpt = (i, v) => { S.quiz.opts[i] = v; };
  window.chnQzAdd = () => { S.quiz.opts.push(''); render(true); };
  window.chnQzDel = (i) => { const z = S.quiz; z.opts.splice(i, 1); if (z.correct >= z.opts.length) z.correct = 0; else if (z.correct > i) z.correct--; render(true); };
  function quizPost() {
    const z = S.quiz; const q = z.q.trim(); const filled = z.opts.map((o) => o.trim());
    if (!q) { alert('प्रश्न लिहा'); return null; }
    if (filled.filter(Boolean).length < 2) { alert('किमान २ पर्याय लिहा'); return null; }
    if (z.mode === 'quiz' && !filled[z.correct]) { alert('बरोबर उत्तर म्हणून टिक केलेला पर्याय रिकामा आहे'); return null; }
    const keep = filled.map((o, i) => [o, i]).filter((x) => x[0]);
    const opts = keep.map((x) => x[0]);
    if (z.mode === 'quiz') return { type: 'quiz', tag: z.tag.trim() || 'सराव', question: q, options: opts, correct: keep.findIndex((x) => x[1] === z.correct), votes: opts.map(() => 0), explanation: z.exp.trim(), timer: z.timer, anon: z.anon };
    return { type: 'poll', question: q, tag: z.tag.trim(), options: opts, votes: opts.map(() => 0), multi: z.multi, anon: z.anon };
  }
  window.chnQuizPost = () => { const p = quizPost(); if (!p) return; publish(cur(), p); S.quiz = null; S.stack = S.stack.filter((v) => v !== 'quiz' && v !== 'feed'); S.view = 'feed'; S.tab = 'all'; render(); toast(p.type === 'quiz' ? 'क्विझ पोस्ट झाली ✓' : 'पोल पोस्ट झाला ✓'); };
  window.chnQuizDraft = () => { const p = quizPost(); if (!p) return; cur().drafts.unshift({ id: 'd' + Date.now(), post: p }); save(); chnBack(); toast('ड्राफ्टमध्ये सेव्ह झालं ✓'); };

  // ---------- शेड्यूल / ड्राफ्ट ----------
  window.chnSched = (draft) => {
    const c = cur(); const v = document.getElementById('mainView'); const t = (v.querySelector('#sT').value || '').trim();
    if (!t) { alert('कृपया मजकूर लिहा.'); return; }
    if (draft) { c.drafts.unshift({ id: 'd' + Date.now(), text: t }); save(); render(true); toast('ड्राफ्ट सेव्ह झाला ✓'); return; }
    const at = new Date(v.querySelector('#sW').value).getTime();
    if (!at || at <= Date.now()) { alert('पुढची वेळ निवडा.'); return; }
    c.sched.unshift({ id: 's' + Date.now(), text: t, at }); c.sched.sort((a, b) => a.at - b.at); save(); render(true); toast('शेड्यूल झाली ✓');
  };
  window.chnSchedNow = (kind, id) => { const c = cur(); const k = kind === 'drafts' ? 'drafts' : 'sched'; const it = c[k].find((x) => x.id === id); if (!it) return; publish(c, it.post || { type: 'text', text: it.text }); c[k] = c[k].filter((x) => x !== it); save(); render(true); toast('पोस्ट झाली ✓'); };
  window.chnSchedDel = (kind, id) => { const c = cur(); const k = kind === 'drafts' ? 'drafts' : 'sched'; c[k] = c[k].filter((x) => x.id !== id); save(); render(true); };
  function deliver() {
    let ch = false;
    channels.forEach((c) => (c.sched || []).slice().forEach((it) => { if (it.at <= Date.now()) { c.posts.unshift({ id: 'p' + Date.now() + Math.random().toString(36).slice(2, 5), type: 'text', text: it.text, views: 0, react: R(), time: it.at }); c.sched = c.sched.filter((x) => x !== it); ch = true; } }));
    if (ch) { save(); const typing = document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName); if (document.querySelector('#mainView .chn-wrap:not(.grp-wrap)') && !typing) render(true); }
  }
  deliver(); setInterval(deliver, 30000);

  // ---------- प्रगत सेटिंग्ज कृती ----------
  window.chnSafe = (k) => { const s = cur().safe; if (k === 'membersVisible') s.membersVisible = s.membersVisible === 'all' ? 'admin' : 'all'; else s[k] = !s[k]; save(); render(true); };
  window.chnExpiry = () => { const s = cur().safe; s.expiry = s.expiry === '24h' ? '7d' : s.expiry === '7d' ? 'never' : '24h'; save(); render(true); };
  window.chnFont = (v) => { const s = cur().safe; s.font = +v; const l = document.getElementById('fsLbl'); if (l) l.textContent = (v <= 14 ? 'लहान' : v >= 19 ? 'मोठा' : 'मध्यम') + ' (' + MR(v) + 'px)'; save(); };
  window.chnTogglePrivacy = () => { const c = cur(); c.privacy = c.privacy === 'private' ? 'public' : 'private'; save(); render(true); };
  window.chnSaveAdv = () => {
    const c = cur(); const v = document.getElementById('mainView');
    const n = v.querySelector('#aN').value.trim(); if (!n) { alert('नाव रिकामं ठेवू नका'); return; }
    c.name = n; c.desc = v.querySelector('#aD').value.trim() || c.desc; c.cat = v.querySelector('#aC').value; c.contact = v.querySelector('#aT').value.replace(/[^0-9+]/g, '');
    save(); toast('बदल सेव्ह झाले ✓'); chnBack();
  };

  // ---------- चर्चा कृती ----------
  window.chnAsk = () => { const c = cur(); const inp = document.getElementById('qaIn'); const t = (inp && inp.value || '').trim(); if (!t) return; c.qa.unshift({ id: 'a' + Date.now(), text: t, time: Date.now(), up: 0 }); save(); render(true); };
  window.chnQaUp = (id) => { const q = cur().qa.find((x) => x.id === id); if (!q) return; q.upd = !q.upd; q.up = (q.up || 0) + (q.upd ? 1 : -1); save(); render(true); };
  window.chnQaAns = (id) => { const q = cur().qa.find((x) => x.id === id); if (!q) return; const a = prompt('उत्तर लिहा:', q.ans || ''); if (a == null) return; q.ans = a.trim(); save(); render(true); };
  window.chnQaDel = (id) => { const c = cur(); c.qa = c.qa.filter((x) => x.id !== id); save(); render(true); };
  window.chnBlock = (id) => { const m = (cur().members || []).find((x) => x.id === id); if (!m) return; m.blocked = !m.blocked; save(); render(true); };
  window.chnRole = (id) => { const m = (cur().members || []).find((x) => x.id === id); if (!m) return; const r = ['सदस्य', 'मॉडरेटर', 'को-अ‍ॅडमिन']; m.role = r[(r.indexOf(m.role) + 1) % r.length]; save(); render(true); toast(m.name + ' → ' + m.role); };
  window.chnCollab = () => {
    const c = cur(); const v = document.getElementById('mainView'); const o = find(v.querySelector('#coCh').value); const t = (v.querySelector('#coT').value || '').trim();
    if (!o || !t) { alert('चॅनल निवडा आणि घोषणा लिहा.'); return; }
    [c, o].forEach((x) => publish(x, { type: 'text', text: `🤝 ${c.name} × ${o.name}\n📌 ${t}` })); render(true); toast('दोन्ही चॅनेल्समध्ये पोस्ट झाली ✓');
  };
  window.chnSync = () => { const c = cur(); c.synced = Date.now(); save(); render(true); toast('ऑफलाइन पॅक अपडेट झाला ✓'); };

  // ---------- नोट्स कृती ----------
  window.chnOpenNote = (nid) => {
    const c = cur(); const n = c.notes.find((x) => x.id === nid); if (!n) return;
    if (n.mediaId) { window.libReturn = () => render(true); if (window.libOpenMedia) window.libOpenMedia(n.mediaId, n.title + '.pdf', n.mime || 'application/pdf'); return; }
    stopSpeak(); S.stack.push(S.view); S.note = nid; S.page = 0; S.view = 'note'; render();
  };
  window.chnOpenNoteOf = (cid, nid) => { S.ch = cid; chnOpenNote(nid); };
  window.chnNoteNew = () => sheet('नवीन नोट्स', `<label class="chn-fl">शीर्षक</label><input id="nT" class="chn-in" placeholder="उदा. प्रकरण १: संधी / आजची बाजार माहिती">
    <label class="chn-fl">मजकूर</label><textarea id="nB" class="chn-in" rows="8" placeholder="टीप: '१. शीर्षक: माहिती' अशी ओळ = नवीन भाग; '- ' ने सुरू = मुद्दा"></textarea>`, (d) => {
    const t = val(d, 'nT'), b = val(d, 'nB'); if (!t || !b) { alert('शीर्षक आणि मजकूर लिहा'); return false; }
    const c = cur(); c.notes.unshift({ id: 'n' + Date.now(), title: t, body: b, time: Date.now(), size: b.length * 3 }); save(); render(true); toast('नोट्स जतन ✓'); }, 'जतन करा');
  window.chnPdfPick = async (input) => {
    const f = input.files && input.files[0]; input.value = ''; if (!f) return;
    if (f.size > 25 * 1048576) { alert('PDF २५ MB पेक्षा लहान हवी.'); return; }
    const id = await window.TitviMedia.put(f); const c = cur();
    c.notes.unshift({ id: 'n' + Date.now(), title: f.name.replace(/\.pdf$/i, ''), mediaId: id, mime: f.type || 'application/pdf', size: f.size, time: Date.now() }); save(); render(true); toast('PDF जोडली ✓');
  };
  window.chnBmNote = () => { const c = cur(); const i = bookmarks.findIndex((b) => b.ch === c.id && b.note === S.note); if (i >= 0) bookmarks.splice(i, 1); else bookmarks.unshift({ ch: c.id, note: S.note, time: Date.now() }); saveBm(); render(true); toast(i >= 0 ? 'बुकमार्क काढला' : '🔖 सेव्ह केलं — "माझा संग्रह" मध्ये'); };
  window.chnNoteMenu = () => { const c = cur(); const n = c.notes.find((x) => x.id === S.note); const a = prompt(`निवडा:\n1 = शेअर करा${c.mine ? '\n2 = नोट्स काढा' : ''}`); if (a === '1') { if (c.safe.lock && !c.mine) { alert('🔒 फॉरवर्ड बंद आहे.'); return; } shareText(`📄 ${n.title}\n\n${n.body}\n— ${c.name} (टिटवी)`); } else if (a === '2' && c.mine && confirm('या नोट्स काढायच्या?')) { c.notes = c.notes.filter((x) => x !== n); save(); chnBack(); } };
  window.chnFontStep = () => { const c = cur(); const f = S.font || c.safe.font || 16; S.font = f >= 21 ? 14 : f + 2; render(true); };
  window.chnPage = (d, wrap) => { const n = cur().notes.find((x) => x.id === S.note); const L = pagesOf(n).length; let p = S.page + d; if (wrap && p >= L) p = 0; if (p < 0 || p >= L || p === S.page) return; stopSpeak(); S.page = p; render(); };
  window.chnSummary = () => {
    const c = cur(); const n = c.notes.find((x) => x.id === S.note); const box = document.getElementById('chnSum'); if (!n || !box) return;
    if (box.innerHTML) { box.innerHTML = ''; return; }
    const pts = (n.body || '').split(/\n+/).map((l) => l.trim().replace(/^[-•*]\s*/, '')).filter(Boolean).map((l) => { const parts = l.split(':'); const first = (parts.slice(1).join(':') || parts[0]).split(/[.।]/)[0].trim(); return parts.length > 1 ? `<li><b>${esc(parts[0].replace(/^[०-९0-9]+[.)]\s*/, ''))}:</b> ${esc(first)}</li>` : `<li>${esc(first)}</li>`; });
    box.innerHTML = `<div class="chn-card chn-sum"><b>✨ महत्त्वाचे मुद्दे</b><ul>${pts.join('')}</ul></div>`;
  };
  let speaking = false, spokenFrac = 0;
  function stopSpeak() { try { if (speaking) speechSynthesis.cancel(); } catch (e) {} speaking = false; spokenFrac = 0; }
  window.chnSpeak = () => {
    if (speaking) { stopSpeak(); render(true); return; }
    const c = cur(); const n = c.notes.find((x) => x.id === S.note); if (!n) return;
    if (!('speechSynthesis' in window)) { alert('या फोनमध्ये वाचून दाखवण्याची सोय नाही.'); return; }
    const text = (S.page === 0 ? n.title + '. ' : '') + pagesOf(n)[S.page].map((l) => l.replace(/^[-•*]\s*/, '')).join('. ');
    const u = new SpeechSynthesisUtterance(text);
    const vs = speechSynthesis.getVoices(); const v = vs.find((x) => /^mr/i.test(x.lang)) || vs.find((x) => /^hi/i.test(x.lang));
    if (v) u.voice = v; u.lang = v ? v.lang : 'mr-IN'; u.rate = S.speed; u.volume = S.mute ? 0 : 1;
    u.onboundary = (e) => { spokenFrac = Math.min(1, e.charIndex / text.length); const b = document.getElementById('auBar'); if (b) b.style.width = spokenFrac * 100 + '%'; };
    u.onend = u.onerror = () => { speaking = false; spokenFrac = 0; if (S.view === 'note') render(true); };
    speaking = true; speechSynthesis.speak(u); render(true);
  };
  window.chnSpeed = () => { S.speed = S.speed === 1 ? 1.5 : S.speed === 1.5 ? 2 : 1; if (speaking) { stopSpeak(); chnSpeak(); } else render(true); };
  window.chnMuteAudio = () => { S.mute = !S.mute; if (speaking) { stopSpeak(); chnSpeak(); } else render(true); };

  // ---------- बॅक बटण ----------
  window.chnHandleBack = () => {
    if (document.getElementById('chnSheet')) { closeSheet(); return true; }
    const w = document.querySelector('#mainView .chn-wrap:not(.grp-wrap)');
    if (w && w.dataset.view !== 'directory') return chnBack();
    return false;
  };
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-tab]')) { stopSpeak(); document.body.classList.remove('chn-full'); }
  }, true);
})();

;
/* ===== video-data.js ===== */
// टिटवी चॅनल — नमुना व्हिडिओंची माहिती (tools: /home/claude/vgen/gen.py ने बनवली). थेट बदलू नका.
window.VD_DATA = {"channels":[{"id":"sai","name":"साई अकॅडमी चोपडा","short":"साई अकॅडमी","handle":"sai_academy","av":"./img/vd/a_nikhil.webp","cat":"शिक्षण","badge":"शिक्षक","subs":14600,"verified":1,"desc":"पोलीस भरती, स्पर्धा परीक्षा आणि मराठी व्याकरण — सोप्या भाषेत धडे, क्विझ आणि नोट्स.","place":"चोपडा","km":0},{"id":"krushi","name":"कृषी सल्ला महाराष्ट्र","short":"कृषी सल्ला","handle":"krushi_salla","av":"./img/vd/a_amol.webp","cat":"शेती","badge":"तज्ज्ञ शेतकरी","subs":120000,"verified":1,"desc":"कापूस, सोयाबीन, कांदा — रोजचे बाजारभाव, फवारणी आणि नवीन सरकारी योजना. सोप्या मराठीत.","place":"येवला","km":4},{"id":"aai","name":"आईच्या हातची चव","short":"आईची चव","handle":"aaichi_chav","av":"./img/vd/a_aai.webp","cat":"खाद्य","badge":"","subs":56000,"verified":0,"desc":"घरगुती, पारंपरिक मराठी पदार्थ — पायरी-पायरीने.","place":"नाशिक","km":0},{"id":"gad","name":"गड-किल्ले महाराष्ट्राचे","short":"गड-किल्ले","handle":"gad_kille","av":"./img/vd/a_rohit.webp","cat":"इतिहास","badge":"","subs":89000,"verified":1,"desc":"महाराष्ट्रातील किल्ल्यांचा इतिहास आणि भटकंती.","place":"पुणे","km":0},{"id":"tech","name":"मराठी टेक गुरू","short":"टेक गुरू","handle":"marathi_tech","av":"./img/vd/a_sagar.webp","cat":"तंत्रज्ञान","badge":"","subs":440000,"verified":1,"desc":"मोबाईल, इंटरनेट आणि ॲप्स — सोप्या मराठीत.","place":"मुंबई","km":0},{"id":"wari","name":"वारकरी भजनी मंडळ","short":"वारकरी मंडळ","handle":"warkari","av":"./img/vd/a_baba.webp","cat":"भक्ती","badge":"","subs":23000,"verified":0,"desc":"अभंग, हरिपाठ आणि भजन — संतांची वाणी.","place":"पंढरपूर","km":0},{"id":"yeola","name":"येवला बातम्या","short":"येवला बातम्या","handle":"yeola_news","av":"./img/vd/a_dada.webp","cat":"स्थानिक","badge":"सत्यापित पत्रकार","trust":"news","subs":5200,"verified":1,"desc":"ग्रामसभा, बाजार, पाणी — गावाची माहिती.","place":"येवला","km":3},{"id":"patil","name":"पाटील कापड केंद्र","short":"पाटील कापड","handle":"patil_kapad","av":"./img/vd/a_priya.webp","cat":"व्यवसाय","badge":"","subs":3200,"verified":0,"desc":"साड्या, ड्रेस मटेरियल आणि लग्नाचा बस्ता — योग्य दरात.","place":"येवला","km":1,"phone":"9876543210"},{"id":"clinic","name":"डॉ. पाटील क्लिनिक","short":"डॉ. पाटील","handle":"dr_patil","av":"./img/vd/a_nikhil.webp","cat":"आरोग्य","badge":"नोंदणीकृत डॉक्टर","trust":"doctor","subs":1800,"verified":1,"desc":"आरोग्य माहिती व सल्ला.","place":"येवला","km":2},{"id":"gram","name":"ग्रामपंचायत येवला","short":"ग्रामपंचायत","handle":"gp_yeola","av":"./img/vd/a_dada.webp","cat":"सरकारी","badge":"सरकारी माहिती","trust":"gov","subs":2600,"verified":1,"desc":"योजना, दाखले आणि सूचना.","place":"येवला","km":1},{"id":"bal","name":"बालमित्र","short":"बालमित्र","handle":"balmitra","av":"./img/vd/a_aarav.webp","cat":"मुलांचे","badge":"मुलांसाठी","subs":31000,"verified":1,"kids":1,"desc":"गोष्टी, गाणी, अंक-अक्षरं आणि विज्ञान — मुलांसाठी.","place":"पुणे","km":0},{"id":"films","name":"टिटवी फिल्म्स","short":"टिटवी फिल्म्स","handle":"titvi_films","av":"./img/vd/logo.webp","cat":"मनोरंजन","badge":"","subs":210000,"verified":1,"desc":"टिटवीसाठी बनवलेले मराठी लघुपट आणि वेब सिरीज. सगळे हक्क आमच्याकडे.","place":"मुंबई","km":0}],"videos":[{"id":"varnamala","ch":"sai","title":"वर्णमाला व संधी — सोप्या भाषेत","cat":"शिक्षण","views":41000,"ago":240,"desc":"मराठी वर्णमाला, संधी आणि संधीचे प्रकार — उदाहरणांसह. पोलीस भरती व स्पर्धा परीक्षांसाठी.","dur":60.0,"src":"./vd/varnamala.mp4","thumb":"./img/vd/varnamala.webp","chapters":[[6.0,"वर्णमाला म्हणजे काय?"],[20.0,"संधी म्हणजे काय?"],[32.0,"संधीचे प्रकार"],[48.0,"सराव"]],"cc":[[0.3,5.6,"नमस्कार! आज आपण मराठी वर्णमाला आणि संधी शिकणार आहोत."],[6.3,12.83,"मराठी वर्णमालेत स्वर, स्वरादी आणि व्यंजने असतात."],[12.93,19.6,"अ, आ, इ, ई हे स्वर आहेत; क, ख, ग ही व्यंजने आहेत."],[20.3,31.6,"जवळजवळ आलेले दोन वर्ण एकत्र होतात, त्याला संधी म्हणतात."],[32.3,40.76,"संधीचे तीन प्रकार आहेत: स्वरसंधी, व्यंजनसंधी आणि विसर्गसंधी."],[40.86,47.6,"सूर्य अधिक उदय मिळून सूर्योदय — हा स्वरसंधी आहे."],[48.3,53.34,"विद्यालय म्हणजे विद्या अधिक आलय."],[53.44,59.6,"रोज पाच शब्दांचा संधी-विग्रह करून पाहा."]],"summary":[[6.0,"मराठी वर्णमाला: स्वर: अ, आ, इ, ई, उ, ऊ, ए, ऐ, ओ, औ"],[20.0,"संधी: दोन शब्द जवळ आल्यावर"],[32.0,"संधीचे ३ प्रकार: स्वरसंधी: सूर्य + उदय = सूर्योदय"],[48.0,"लक्षात ठेवा: विद्यालय = विद्या + आलय"]],"quiz":[{"t":52,"q":"'सूर्योदय' या शब्दाचा संधी-विग्रह कोणता?","opts":["सूर्य + उदय","सूर्यो + दय","सूर + उदय","सूर्य + ओदय"],"c":0,"exp":"सूर्य + उदय = सूर्योदय (अ + उ = ओ) — हा स्वरसंधी आहे.","ref":32}],"course":"vyakaran","lesson":1},{"id":"naam","ch":"sai","title":"नाम व सर्वनाम — प्रकार व उदाहरणे","cat":"शिक्षण","views":36000,"ago":200,"desc":"नाम म्हणजे काय, नामाचे प्रकार आणि सर्वनाम — सोप्या उदाहरणांसह.","dur":58.0,"src":"./vd/naam.mp4","thumb":"./img/vd/naam.webp","chapters":[[6.0,"नाम म्हणजे काय?"],[20.0,"नामाचे प्रकार"],[34.0,"सर्वनाम"],[48.0,"सराव"]],"cc":[[0.3,5.6,"नाम आणि सर्वनाम — आजचा धडा."],[6.3,15.57,"कोणत्याही व्यक्ती, वस्तू, जागा किंवा गुणाला दिलेल्या नावाला नाम म्हणतात."],[15.67,19.6,"राम, पुस्तक, पुणे ही नामे आहेत."],[20.3,33.6,"नामाचे तीन प्रकार: सामान्य नाम, विशेष नाम आणि भाववाचक नाम."],[34.3,39.94,"नामाऐवजी येणाऱ्या शब्दाला सर्वनाम म्हणतात."],[40.04,47.6,"सीता शाळेत गेली, ती हुशार आहे — इथे 'ती' हे सर्वनाम आहे."],[48.3,57.6,"धैर्य हे भाववाचक नाम आहे, आणि आम्ही हे सर्वनाम."]],"summary":[[6.0,"नाम: व्यक्ती, वस्तू, जागा किंवा गुण यांचे नाव"],[20.0,"नामाचे ३ प्रकार: सामान्य नाम: नदी, शहर"],[34.0,"सर्वनाम: नामाऐवजी वापरला जाणारा शब्द"],[48.0,"ओळखा पाहू: 'धैर्य' — भाववाचक नाम"]],"quiz":[{"t":46,"q":"'सौंदर्य' हे कोणत्या प्रकारचे नाम आहे?","opts":["सामान्य नाम","विशेष नाम","भाववाचक नाम","सर्वनाम"],"c":2,"exp":"सौंदर्य हा गुण आहे — गुणांच्या नावांना भाववाचक नाम म्हणतात.","ref":20}],"course":"vyakaran","lesson":2},{"id":"alankar","ch":"sai","title":"पोलीस भरती मराठी व्याकरण — अलंकार संपूर्ण","cat":"शिक्षण","views":84000,"ago":72,"desc":"अलंकार म्हणजे काय, शब्दालंकार (अनुप्रास, यमक) आणि अर्थालंकार (उपमा, उत्प्रेक्षा, रूपक) — उदाहरणे व सराव प्रश्नांसह.","dur":98.0,"src":"./vd/alankar.mp4","thumb":"./img/vd/alankar.webp","chapters":[[6.0,"अलंकार म्हणजे काय?"],[20.0,"शब्दालंकार — अनुप्रास, यमक"],[42.0,"अर्थालंकार — उपमा, उत्प्रेक्षा"],[74.0,"सराव प्रश्न"]],"cc":[[0.3,5.6,"नमस्कार! आज आपण अलंकार संपूर्ण शिकूया."],[6.3,12.16,"भाषेचं सौंदर्य वाढवणाऱ्या रचनेला अलंकार म्हणतात."],[12.26,19.6,"अलंकाराचे दोन मुख्य प्रकार आहेत — शब्दालंकार आणि अर्थालंकार."],[20.3,32.85,"अनुप्रासात एकच अक्षर पुन्हा पुन्हा येतं, जसं गडगडाट."],[32.95,41.6,"यमकात ओळींच्या शेवटची अक्षरं जुळतात."],[42.3,48.76,"उपमा अलंकारात दोन गोष्टींचं साम्य थेट सांगितलं जातं."],[48.86,57.6,"तिचे मुख चंद्रासारखे सुंदर आहे — इथे 'सारखे' हा शब्द आहे, म्हणून उपमा."],[58.3,67.31,"उत्प्रेक्षेत एक गोष्ट जणू दुसरीच आहे अशी कल्पना केली जाते."],[67.41,73.6,"'जणू' हा शब्द दिसला की उत्प्रेक्षा ओळखा."],[74.3,82.95,"सारखे आणि जसे दिसले तर उपमा, जणू दिसलं तर उत्प्रेक्षा."],[83.05,89.6,"उपमेय आणि उपमान एकच मानले तर रूपक अलंकार."],[90.3,97.6,"पुढच्या धड्यात आपण समास शिकू. धन्यवाद!"]],"summary":[[6.0,"अलंकार: भाषेचे सौंदर्य वाढवणारी रचना"],[20.0,"शब्दालंकार: अनुप्रास: एकच अक्षर पुन्हा पुन्हा"],[42.0,"उपमा: दोन गोष्टींचे थेट साम्य"],[58.0,"उत्प्रेक्षा: एक गोष्ट जणू दुसरीच आहे अशी कल्पना"],[74.0,"लक्षात ठेवा: सारखे / जसे → उपमा"],[90.0,"पुढचा धडा: समास: रोज एक धडा पूर्ण करा"]],"quiz":[{"t":58,"q":"'तिचे मुख चंद्रासारखे सुंदर आहे.' — या वाक्यातील अलंकार ओळखा.","opts":["उत्प्रेक्षा","उपमा","रूपक","अपन्हुती"],"c":1,"exp":"'सारखे' हा साम्य दाखवणारा शब्द आहे, म्हणून उपमा.","ref":42},{"t":89,"q":"'जणू', 'जसा काही' हे शब्द कोणत्या अलंकारात येतात?","opts":["उपमा","यमक","उत्प्रेक्षा","अनुप्रास"],"c":2,"exp":"कल्पना करताना 'जणू' येतं — म्हणून उत्प्रेक्षा.","ref":58}],"course":"vyakaran","lesson":3,"tags":"#व्याकरण #पोलीसभरती","notesText":"१. शब्दालंकार: शब्दांच्या विशिष्ट वापरामुळे भाषेला सौंदर्य येते.\n- अनुप्रास: एकच अक्षर पुन्हा पुन्हा येते. उदा. गडगडाट.\n- यमक: ओळींच्या शेवटची अक्षरे जुळतात.\n२. अर्थालंकार: शब्दांच्या अर्थामुळे सौंदर्य वाढते.\n- उपमा: सम, सारखा, जसा, प्रमाणे, परी हे शब्द येतात. उदा. तिचे मुख चंद्रासारखे सुंदर आहे.\n- उत्प्रेक्षा: जणू, जसा काही, गमे, भासे. उदा. तिचे मुख जणू चंद्रच!\n- रूपक: उपमेय आणि उपमान एकरूप मानणे. उदा. मुखचंद्र."},{"id":"samas","ch":"sai","title":"समास — सर्व प्रकार एका व्हिडिओत","cat":"शिक्षण","views":52000,"ago":30,"desc":"समास म्हणजे काय आणि अव्ययीभाव, तत्पुरुष, द्वंद्व, बहुव्रीही — उदाहरणांसह.","dur":64.0,"src":"./vd/samas.mp4","thumb":"./img/vd/samas.webp","chapters":[[6.0,"समास म्हणजे काय?"],[20.0,"मुख्य प्रकार"],[36.0,"बहुव्रीही"],[54.0,"सराव"]],"cc":[[0.3,5.6,"समास — सर्व प्रकार एका व्हिडिओत."],[6.3,15.79,"दोन किंवा अधिक शब्द एकत्र येऊन एक जोडशब्द बनतो, त्याला समास म्हणतात."],[15.89,19.6,"राजवाडा म्हणजे राजाचा वाडा."],[20.3,35.6,"समासाचे चार मुख्य प्रकार: अव्ययीभाव, तत्पुरुष, द्वंद्व आणि बहुव्रीही."],[36.3,45.7,"बहुव्रीही समासात दोन्ही पदं गौण असतात आणि तिसऱ्याच कोणाचा तरी बोध होतो."],[45.8,53.6,"पीतांबर — पिवळे वस्त्र आहे ज्याचे असा तो, म्हणजे श्रीकृष्ण."],[54.3,63.6,"आईवडील हा द्वंद्व समास, प्रतिदिन हा अव्ययीभाव समास."]],"summary":[[6.0,"समास: दोन किंवा अधिक शब्द मिळून बनलेला एक शब्द"],[20.0,"समासाचे ४ प्रकार: अव्ययीभाव: प्रतिदिन"],[36.0,"बहुव्रीही समास: दोन्ही पदे गौण"],[54.0,"ओळखा: आईवडील — द्वंद्व"]],"quiz":[{"t":60,"q":"'पीतांबर' (श्रीकृष्ण) या शब्दाचा समास ओळखा.","opts":["कर्मधारय","बहुव्रीही","द्वंद्व","तत्पुरुष"],"c":1,"exp":"पिवळे वस्त्र आहे ज्याचे तो (श्रीकृष्ण) — इतर पदाचा बोध होतो म्हणून बहुव्रीही.","ref":36}],"course":"vyakaran","lesson":4},{"id":"bondali","ch":"krushi","title":"कापसावरील गुलाबी बोंडअळी — ५ सोपे उपाय","cat":"शेती","views":120000,"ago":2,"desc":"कमी खर्चात बोंडअळी कशी थांबवायची? कामगंध सापळे, डोमकळ्या तोडणे, निंबोळी अर्क आणि हंगामानंतरची काळजी.","dur":80.0,"src":"./vd/bondali.mp4","thumb":"./img/vd/bondali.webp","chapters":[[6.0,"बोंडअळी ओळखा"],[20.0,"उपाय १-२: सापळे व डोमकळ्या"],[46.0,"उपाय ३-४: फवारणी"],[66.0,"उपाय ५: हंगामानंतर"]],"cc":[[0.3,5.6,"नमस्कार शेतकरी मित्रांनो! आज गुलाबी बोंडअळी थांबवण्याचे पाच सोपे उपाय पाहू."],[6.3,14.4,"फूल गुलाबाच्या कळीसारखं बंदच राहिलं, तर बोंडअळीचा धोका ओळखा."],[14.5,19.6,"बोंड फोडून पाहा — आत गुलाबी अळी दिसते."],[20.3,24.46,"एकरी पाच कामगंध सापळे लावा."],[24.56,33.6,"सलग तीन दिवस आठ ते दहा पतंग सापडले, तर लगेच उपाय सुरू करा."],[34.3,45.6,"गुलाबाच्या कळीसारखी बंद फुलं, म्हणजे डोमकळ्या, हाताने तोडून नष्ट करा."],[46.3,55.6,"सुरुवातीला पाच टक्के निंबोळी अर्काची फवारणी करा."],[56.3,65.6,"रासायनिक औषध फक्त कृषी सहायकांच्या सल्ल्यानेच वापरा, आणि लेबलवरचं प्रमाण पाळा."],[66.3,75.18,"हंगाम संपल्यावर फरदड घेऊ नका; पऱ्हाट्या काढून शेत स्वच्छ करा."],[75.28,79.6,"पुढच्या वर्षी पीक फेरपालट करा."]],"summary":[[6.0,"बोंडअळी कशी ओळखायची?: पाती-फुले गळतात"],[20.0,"उपाय १: कामगंध सापळे: एकरी ५ सापळे लावा"],[34.0,"उपाय २: डोमकळ्या तोडा: बंद फुले (डोमकळ्या) हाताने तोडा"],[46.0,"उपाय ३: निंबोळी अर्क: ५% निंबोळी अर्काची फवारणी"],[56.0,"उपाय ४: तज्ज्ञांचा सल्ला: रासायनिक औषध फक्त कृषी सहायकांच्या सल्ल्याने"],[66.0,"उपाय ५: फरदड टाळा: हंगाम संपल्यावर पऱ्हाट्या काढा"]],"quiz":[{"t":34,"q":"कामगंध सापळ्यांत सलग किती दिवस ८-१० पतंग सापडल्यावर उपाय सुरू करावा?","opts":["१ दिवस","३ दिवस","१० दिवस","३० दिवस"],"c":1,"exp":"सलग ३ दिवस ८-१० पतंग सापडले की नुकसानीची पातळी गाठली — उपाय सुरू करा.","ref":20}],"course":"kapus","lesson":1,"product":{"title":"कामगंध सापळे (१० नग)","price":450,"mrp":600}},{"id":"favarni","ch":"krushi","title":"पावसानंतर फवारणी — योग्य वेळ","cat":"शेती","views":74000,"ago":30,"desc":"फवारणी केव्हा करावी, पावसानंतर काय काळजी घ्यावी आणि स्वतःची सुरक्षा.","dur":48.0,"src":"./vd/favarni.mp4","thumb":"./img/vd/favarni.webp","chapters":[[6.0,"योग्य वेळ"],[20.0,"पावसानंतर"],[34.0,"सुरक्षा"]],"cc":[[0.3,5.6,"पावसानंतर फवारणी कधी करायची? आज पाहू."],[6.3,14.35,"फवारणी सकाळी आठच्या आधी किंवा संध्याकाळी करा."],[14.45,19.6,"भर उन्हात औषध लवकर उडून जातं."],[20.3,26.46,"पाऊस थांबल्यावर पानं कोरडी झाली की मगच फवारणी करा."],[26.56,33.6,"पुढच्या काही तासांत पाऊस येणार असेल, तर फवारणी पुढे ढकला."],[34.3,47.6,"फवारणी करताना हातमोजे आणि मास्क वापरा, आणि नंतर हात-पाय स्वच्छ धुवा."]],"summary":[[6.0,"फवारणीची योग्य वेळ: सकाळी ८ च्या आधी"],[20.0,"पाऊस पडल्यावर: पाने कोरडी झाल्यावरच फवारणी"],[34.0,"स्वतःची काळजी: हातमोजे, मास्क वापरा"]],"course":"kapus","lesson":2},{"id":"thibak","ch":"krushi","title":"ठिबक सिंचन — फायदे व देखभाल","cat":"शेती","views":61000,"ago":96,"desc":"ठिबकचे फायदे, फिल्टर व लॅटरलची देखभाल आणि अनुदानाची माहिती.","dur":44.0,"src":"./vd/thibak.mp4","thumb":"./img/vd/thibak.webp","chapters":[[6.0,"फायदे"],[20.0,"देखभाल"],[32.0,"अनुदान"]],"cc":[[0.3,5.6,"ठिबक सिंचनाचे फायदे आणि देखभाल."],[6.3,19.6,"ठिबकमुळे पाण्याची मोठी बचत होते, आणि खत थेट मुळांपर्यंत पोहोचतं."],[20.3,31.6,"फिल्टर दर आठवड्याला स्वच्छ करा, आणि लॅटरलची टोकं उघडून पाणी सोडा."],[32.3,43.6,"ठिबकसाठी अनुदान मिळू शकतं — कृषी विभागाकडे चौकशी करा आणि महाडीबीटी पोर्टलवर अर्ज करा."]],"summary":[[6.0,"ठिबकचे फायदे: पाण्याची मोठी बचत"],[20.0,"देखभाल: फिल्टर आठवड्याला स्वच्छ करा"],[32.0,"सरकारी अनुदान: कृषी विभागाकडे चौकशी करा"]],"course":"kapus","lesson":3},{"id":"puranpoli","ch":"aai","title":"पुरणपोळी — आईची खास पद्धत","cat":"खाद्य","views":230000,"ago":50,"desc":"आईच्या हातची पुरणपोळी — ६ पायऱ्या. स्टेप मोडमध्ये प्रत्येक पायरीनंतर व्हिडिओ थांबतो.","dur":84.0,"src":"./vd/puranpoli.mp4","thumb":"./img/vd/puranpoli.webp","chapters":[[6.0,"साहित्य"],[16.0,"पायरी 1"],[28.0,"पायरी 2"],[38.0,"पायरी 3"],[50.0,"पायरी 4"],[60.0,"पायरी 5"],[72.0,"पायरी 6"]],"cc":[[0.3,5.6,"आज बनवूया आईच्या पद्धतीची पुरणपोळी!"],[6.3,15.6,"साहित्य: दोन वाट्या हरभरा डाळ, दोन वाट्या गूळ, कणिक, वेलची, जायफळ आणि तूप."],[16.3,27.6,"डाळ स्वच्छ धुवून कुकरमध्ये तीन शिट्ट्या शिजवा."],[28.3,37.6,"शिजलेल्या डाळीचं पाणी गाळून घ्या; ते कटाच्या आमटीसाठी ठेवा."],[38.3,45.31,"शिजलेली डाळ गुळात घालून मंद आचेवर घट्ट पुरण तयार करा."],[45.41,49.6,"पुरणात उलथणं उभं राहिलं की झालं."],[50.3,59.6,"कणकेचा सैलसर, मऊ गोळा मळून अर्धा तास झाकून ठेवा."],[60.3,71.6,"कणकेच्या गोळ्यात पुरण भरून हलक्या हाताने पोळी लाटा."],[72.3,83.6,"गरम तव्यावर पोळी दोन्ही बाजूंनी सोनेरी भाजा आणि वरून तूप सोडा."]],"summary":[[6.0,"साहित्य: हरभरा डाळ २ वाट्या • गूळ २ वाट्या"],[16.0,"डाळ धुवून ३ शिट्ट्या शिजवा: डाळ अर्धा तास आधी भिजवा"],[28.0,"पाणी गाळून डाळ बाजूला ठेवा: गाळलेलं पाणी कटाच्या आमटीला वापरा"],[38.0,"डाळ गुळात घालून घट्ट पुरण तयार करा: उलथणं उभं राहिलं की पुरण झालं"],[50.0,"कणकेचा मऊ गोळा मळा: थोडं तेल लावून अर्धा तास झाकून ठेवा"],[60.0,"पुरण भरून पोळी लाटा: हलक्या हाताने, पीठ लावून लाटा"],[72.0,"तव्यावर तूप सोडून भाजा: दोन्ही बाजूंनी सोनेरी होईपर्यंत"]],"ingredients":["हरभरा डाळ २ वाट्या","गूळ २ वाट्या","कणिक ३ वाट्या","वेलची","जायफळ","तूप"],"steps":[{"t":16.0,"end":28.0,"n":1,"title":"डाळ धुवून ३ शिट्ट्या शिजवा","tip":"डाळ अर्धा तास आधी भिजवा","timer":0},{"t":28.0,"end":38.0,"n":2,"title":"पाणी गाळून डाळ बाजूला ठेवा","tip":"गाळलेलं पाणी कटाच्या आमटीला वापरा","timer":0},{"t":38.0,"end":50.0,"n":3,"title":"डाळ गुळात घालून घट्ट पुरण तयार करा","tip":"उलथणं उभं राहिलं की पुरण झालं","timer":15},{"t":50.0,"end":60.0,"n":4,"title":"कणकेचा मऊ गोळा मळा","tip":"थोडं तेल लावून अर्धा तास झाकून ठेवा","timer":30},{"t":60.0,"end":72.0,"n":5,"title":"पुरण भरून पोळी लाटा","tip":"हलक्या हाताने, पीठ लावून लाटा","timer":0},{"t":72.0,"end":84.0,"n":6,"title":"तव्यावर तूप सोडून भाजा","tip":"दोन्ही बाजूंनी सोनेरी होईपर्यंत","timer":0}]},{"id":"raigad","ch":"gad","title":"रायगड — शिवरायांची राजधानी","cat":"इतिहास","views":310000,"ago":120,"desc":"रायगड किल्ल्याची ओळख, १६७४ चा राज्याभिषेक, किल्ल्यावर काय पाहाल आणि कसे जाल.","dur":66.0,"src":"./vd/raigad.mp4","thumb":"./img/vd/raigad.webp","chapters":[[6.0,"ओळख"],[20.0,"राज्याभिषेक"],[36.0,"किल्ल्यावर काय पाहाल"],[52.0,"कसे जाल"]],"cc":[[0.3,5.6,"रायगड — स्वराज्याची राजधानी. चला, किल्ला पाहूया."],[6.3,12.06,"रायगड किल्ला रायगड जिल्ह्यात, महाडजवळ आहे."],[12.16,19.6,"समुद्रसपाटीपासून सुमारे ८२० मीटर उंचीवर हा किल्ला आहे."],[20.3,29.63,"६ जून १६७४ रोजी रायगडावर छत्रपती शिवाजी महाराजांचा राज्याभिषेक झाला."],[29.73,35.6,"तेव्हापासून रायगड स्वराज्याची राजधानी झाला."],[36.3,51.6,"महादरवाजा, होळीचा माळ, राजसदर, जगदीश्वर मंदिर आणि शिवरायांची समाधी नक्की पाहा."],[52.3,65.6,"पायथ्याच्या पाचाड गावातून पायऱ्यांनी चढा, किंवा रोपवेने वर जा."]],"summary":[[6.0,"रायगड किल्ला: महाड, रायगड जिल्हा"],[20.0,"१६७४ — राज्याभिषेक: ६ जून १६७४ रोजी शिवरायांचा राज्याभिषेक"],[36.0,"पाहण्यासारखे: महादरवाजा • होळीचा माळ"],[52.0,"कसे जाल?: पायथा: पाचाड"]]},{"id":"data","ch":"tech","title":"मोबाईलचा डेटा कसा वाचवायचा? ७ सोप्या ट्रिक्स","cat":"तंत्रज्ञान","views":440000,"ago":400,"desc":"डेटा सेव्हर, ॲप अपडेट, बॅकग्राउंड डेटा, व्हिडिओ गुणवत्ता आणि आपोआप डाउनलोड — ७ ट्रिक्स.","dur":70.0,"src":"./vd/data.mp4","thumb":"./img/vd/data.webp","chapters":[[6.0,"सेटिंग्ज"],[22.0,"ॲप्स"],[38.0,"व्हिडिओ"],[54.0,"ऑटो-डाउनलोड"]],"cc":[[0.3,5.6,"मोबाईल डेटा लवकर संपतो? या सात ट्रिक्स वापरा."],[6.3,12.69,"फोनच्या सेटिंग्जमध्ये डेटा सेव्हर चालू करा."],[12.79,21.6,"रोजच्या डेटाची मर्यादा ठरवा, म्हणजे संपण्याआधी सूचना मिळेल."],[22.3,29.44,"ॲप्सचे आपोआप अपडेट फक्त वाय-फायवर ठेवा."],[29.54,37.6,"गरज नसलेल्या ॲप्सचा बॅकग्राउंड डेटा बंद करा."],[38.3,53.6,"व्हिडिओची गुणवत्ता कमी ठेवा, आणि वाय-फायवर असताना आधीच डाउनलोड करून ठेवा."],[54.3,69.6,"चॅट ॲप्समध्ये फोटो आणि व्हिडिओचं आपोआप डाउनलोड बंद करा. बस्स!"]],"summary":[[6.0,"१-२: डेटा सेव्हर व मर्यादा: सेटिंग्ज → नेटवर्क → डेटा सेव्हर चालू"],[22.0,"३-४: ॲप्सवर लक्ष: ॲप अपडेट फक्त Wi-Fi वर"],[38.0,"५-६: व्हिडिओ हुशारीने: व्हिडिओ गुणवत्ता 'कमी' ठेवा"],[54.0,"७: आपोआप डाउनलोड बंद: चॅट ॲप्समध्ये फोटो-व्हिडिओ"]]},{"id":"gramsabha","ch":"yeola","title":"ग्रामसभा म्हणजे काय? तुमचे हक्क","cat":"स्थानिक","views":5000,"ago":20,"desc":"ग्रामसभेत कोण सहभागी होऊ शकतं, आपण काय विचारू शकतो आणि तयारी कशी करावी.","dur":44.0,"src":"./vd/gramsabha.mp4","thumb":"./img/vd/gramsabha.webp","chapters":[[6.0,"ग्रामसभा"],[18.0,"तुमचे हक्क"],[32.0,"कशी तयारी"]],"cc":[[0.3,5.6,"ग्रामसभा म्हणजे काय आणि त्यात आपले हक्क काय? पाहूया."],[6.3,17.6,"गावातले सर्व प्रौढ मतदार ग्रामसभेचे सदस्य असतात."],[18.3,27.34,"ग्रामसभेत गावाच्या कामांचा आणि खर्चाचा हिशोब विचारता येतो."],[27.44,31.6,"विकासकामांवर आपलं मत मांडा."],[32.3,43.6,"आपले प्रश्न आधी लिहून ठेवा आणि शेजाऱ्यांनाही सोबत घ्या."]],"summary":[[6.0,"ग्रामसभा: गावातील सर्व प्रौढ मतदारांची सभा"],[18.0,"तुम्ही काय करू शकता?: गावाच्या खर्चाचा व कामांचा हिशोब विचारा"],[32.0,"तयारी: प्रश्न आधी लिहून ठेवा"]]},{"id":"paithani","ch":"patil","title":"पैठणी — अस्सल कशी ओळखायची?","cat":"व्यवसाय","views":2100,"ago":8,"desc":"अस्सल पैठणीची ओळख आणि निवड करताना काय पाहावे.","dur":40.0,"src":"./vd/paithani.mp4","thumb":"./img/vd/paithani.webp","chapters":[[6.0,"ओळख"],[24.0,"निवड"]],"cc":[[0.3,5.6,"पैठणी कशी ओळखायची? आज सांगतो."],[6.3,14.54,"अस्सल पैठणी हातमागावर विणलेली असते."],[14.64,23.6,"तिची नक्षी दोन्ही बाजूंनी सारखी दिसते."],[24.3,39.6,"रंग, पदर आणि काठ नीट पाहा, आणि अस्सलपणाची खात्री घ्या."]],"summary":[[6.0,"अस्सल पैठणी: हातमागावर विणलेली"],[24.0,"निवड करताना: रंग, पदर आणि काठ पाहा"]],"product":{"title":"पैठणी साडी (रेशमी)","price":4500,"mrp":5500}},{"id":"abhang","ch":"wari","title":"सुंदर ते ध्यान — संत तुकाराम अभंग","cat":"भक्ती","views":98000,"ago":160,"desc":"संत तुकाराम महाराजांचा अभंग — शब्द व अर्थासह.","dur":56.0,"src":"./vd/abhang.mp4","thumb":"./img/vd/abhang.webp","chapters":[[6.0,"अभंग"]],"cc":[[0.3,5.6,"संत तुकाराम महाराजांचा अभंग — सुंदर ते ध्यान."],[6.3,12.89,"सुंदर ते ध्यान उभे विटेवरी।"],[12.99,17.6,"कर कटावरी ठेवोनिया॥"],[18.3,24.13,"तुळसीहार गळा कासे पीतांबर।"],[24.23,29.6,"आवडे निरंतर हेंचि ध्यान॥"],[30.3,35.78,"मकरकुंडले तळपती श्रवणी।"],[35.88,41.6,"कंठी कौस्तुभमणि विराजित॥"],[42.3,50.19,"तुका म्हणे माझे हेंचि सर्व सुख।"],[50.29,55.6,"पाहीन श्रीमुख आवडीने॥"]],"summary":[[6.0,"सुंदर ते ध्यान उभे विटेवरी।: कर कटावरी ठेवोनिया॥"],[18.0,"तुळसीहार गळा कासे पीतांबर।: आवडे निरंतर हेंचि ध्यान॥"],[30.0,"मकरकुंडले तळपती श्रवणी।: कंठी कौस्तुभमणि विराजित॥"],[42.0,"तुका म्हणे माझे हेंचि सर्व सुख।: पाहीन श्रीमुख आवडीने॥"]]},{"id":"haripath","ch":"wari","title":"हरिपाठ — अभंग पहिला (संत ज्ञानेश्वर)","cat":"भक्ती","views":67000,"ago":300,"desc":"संत ज्ञानेश्वर महाराजांच्या हरिपाठातील पहिला अभंग.","dur":34.0,"src":"./vd/haripath.mp4","thumb":"./img/vd/haripath.webp","chapters":[[6.0,"अभंग"]],"cc":[[0.3,5.6,"संत ज्ञानेश्वर महाराजांचा हरिपाठ — पहिला अभंग."],[6.3,12.9,"देवाचिये द्वारी उभा क्षणभरी।"],[13.0,19.6,"तेणे मुक्ति चारी साधियेल्या॥"],[20.3,27.93,"हरि मुखे म्हणा हरि मुखे म्हणा।"],[28.03,33.6,"पुण्याची गणना कोण करी॥"]],"summary":[[6.0,"देवाचिये द्वारी उभा क्षणभरी।: तेणे मुक्ति चारी साधियेल्या॥"],[20.0,"हरि मुखे म्हणा हरि मुखे म्हणा।: पुण्याची गणना कोण करी॥"]]},{"id":"rainbow","ch":"bal","title":"इंद्रधनुष्याचे रंग","cat":"मुलांचे","views":150000,"ago":90,"desc":"इंद्रधनुष्य कसं दिसतं आणि त्याचे सात रंग — मुलांसाठी.","dur":42.0,"src":"./vd/rainbow.mp4","thumb":"./img/vd/rainbow.webp","chapters":[[6.0,"इंद्रधनुष्य कसं दिसतं?"],[20.0,"सात रंग"]],"cc":[[0.3,5.6,"चला मुलांनो, इंद्रधनुष्याचे रंग शिकूया!"],[6.3,12.66,"पाऊस पडून गेल्यावर ऊन पडलं की आकाशात इंद्रधनुष्य दिसतं."],[12.76,19.6,"सूर्यप्रकाश पाण्याच्या थेंबांतून जाताना सात रंगांत विभागतो."],[20.3,31.6,"तांबडा, नारिंगी, पिवळा, हिरवा, निळा, पारवा आणि जांभळा!"],[32.3,41.6,"लक्षात ठेवायची युक्ती: ता, ना, पि, हि, नि, पा, जा!"]],"summary":[[6.0,"पावसानंतर ऊन: सूर्यप्रकाश थेंबांतून जातो"],[20.0,"सात रंग: तांबडा • नारिंगी • पिवळा • हिरवा"],[32.0,"लक्षात ठेवा: ता - ना - पि - हि - नि - पा - जा"]],"kids":1,"kcat":"विज्ञान"},{"id":"hodi","ch":"bal","title":"होडी कशी तरंगते?","cat":"मुलांचे","views":88000,"ago":140,"desc":"होडी पाण्यावर का तरंगते? सोपा प्रयोग — मुलांसाठी.","dur":42.0,"src":"./vd/hodi.mp4","thumb":"./img/vd/hodi.webp","chapters":[[6.0,"पाणी ढकलतं"],[20.0,"आकार महत्त्वाचा"],[32.0,"प्रयोग"]],"cc":[[0.3,5.6,"होडी पाण्यावर कशी तरंगते? चला शोधूया!"],[6.3,12.46,"होडी पाण्यात ठेवली की ती पाणी बाजूला सारते."],[12.56,19.6,"आणि ते पाणी होडीला वर ढकलतं — म्हणून होडी तरंगते."],[20.3,27.37,"पसरट आणि पोकळ आकार जास्त पाणी बाजूला सारतो, म्हणून तो तरंगतो."],[27.47,31.6,"पण तेवढ्याच धातूचा गोळा मात्र बुडतो."],[32.3,41.6,"कागदाची होडी बनवून, मोठ्यांसोबत पाण्याच्या भांड्यात ठेवून पाहा!"]],"summary":[[6.0,"पाणी वर ढकलतं: होडी पाणी बाजूला सारते"],[20.0,"आकार महत्त्वाचा: पसरट, पोकळ आकार तरंगतो"],[32.0,"घरी करून पाहा: कागदाची होडी बनवा"]],"kids":1,"kcat":"विज्ञान"},{"id":"chandoba","ch":"bal","title":"चांदोबाची गोष्ट","cat":"मुलांचे","views":120000,"ago":60,"desc":"मिनी आणि चांदोबाची गोष्ट — चंद्र रोज वेगळा का दिसतो?","dur":44.0,"src":"./vd/chandoba.mp4","thumb":"./img/vd/chandoba.webp","chapters":[[6.0,"गोष्ट"],[32.0,"चंद्राच्या कला"]],"cc":[[0.3,5.6,"चला, ऐकूया चांदोबाची गोष्ट!"],[6.3,12.6,"एका गावात मिनी नावाची छोटी मुलगी राहायची."],[12.7,17.6,"रोज रात्री ती चांदोबाला पाहायची."],[18.3,26.35,"एके दिवशी मिनीने विचारलं — चांदोबा, तू रोज लहान-मोठा का होतोस?"],[26.45,31.6,"चांदोबा हसला — मी लहान-मोठा होत नाही गं!"],[32.3,36.84,"सूर्य माझ्या अर्ध्या भागाला उजळवतो."],[36.94,43.6,"पृथ्वीवरून तो उजळ भाग जेवढा दिसतो, तेवढाच मी दिसतो!"]],"summary":[[6.0,"एका गावात मिनी नावाची छोटी मुलगी राहायची."],[18.0,"एके दिवशी मिनीने विचारलं — चांदोबा, तू रोज लहान-मोठा का होतोस?"],[32.0,"चंद्राच्या कला: सूर्य चंद्राचा अर्धा भाग उजळवतो"]],"kids":1,"kcat":"गोष्टी"},{"id":"gavchi_trailer","ch":"films","title":"गावची गोष्ट — ट्रेलर","cat":"मनोरंजन","views":56000,"ago":48,"desc":"टिटवी फिल्म्सचा लघुपट \"गावची गोष्ट\" — अधिकृत ट्रेलर.","dur":30.0,"src":"./vd/gavchi_trailer.mp4","thumb":"./img/vd/gavchi_trailer.webp","chapters":[],"cc":[[0.3,5.6,"एक मुलगा… शहरातून आपल्या गावाकडे परततो."],[6.3,11.6,"कोरड्या विहिरी… ओसाड शेतं…"],[12.3,17.6,"‘आबा, थेंब-थेंब पाणी थेट मुळांना देऊया!’"],[18.3,23.6,"आणि मग… पहिला पाऊस!"],[24.3,29.6,"गावची गोष्ट — आता पाहा, फक्त टिटवीवर."]],"summary":[[0.0,"एक मुलगा…"],[6.0,"कोरड्या विहिरी… ओसाड शेतं"],[12.0,"‘थेंब-थेंब पाणी…’"],[18.0,"पहिला पाऊस"]],"rating":"U","ent":"trailer"},{"id":"gavchi","ch":"films","title":"गावची गोष्ट","cat":"मनोरंजन","views":182000,"ago":40,"desc":"पुण्यात नोकरी करणारा शुभम आजीच्या पत्रामुळे दिवाळीला गावी जातो. दुष्काळ, ठिबक, पहिला पाऊस आणि उजळलेलं गाव — एक हळवी गोष्ट.","dur":121.0,"src":"./vd/gavchi.mp4","thumb":"./img/vd/gavchi.webp","chapters":[[0.0,"सुरुवात"],[23.0,"गावात"],[45.0,"उपाय"],[69.0,"पाऊस"],[91.0,"दिवाळी"]],"cc":[[0.3,7.35,"पुणे शहर. शुभम रोज उशिरापर्यंत काम करायचा."],[7.45,11.6,"एके दिवशी आजीचं पत्र आलं."],[12.3,16.88,"‘बाळा, या दिवाळीला गावी ये."],[16.98,22.6,"शेतं सुकली आहेत… आबा एकटे पडलेत.’"],[23.3,29.82,"शुभम गावी पोहोचला. पण गाव शांत होतं."],[29.92,34.6,"विहिरी कोरड्या, शेतं ओसाड."],[35.3,44.6,"आबा म्हणाले — ‘पाणी नाही रे, पीक कसं येणार?’"],[45.3,50.9,"शुभमने फोनवर ठिबक सिंचनाची माहिती शोधली."],[51.0,56.6,"‘आबा, थेंब-थेंब पाणी थेट मुळांना देऊया!’"],[57.3,62.04,"सगळ्या गावाने मिळून ठिबक बसवलं."],[62.14,68.6,"मुलं, बायका, म्हातारे — सगळे कामाला लागले."],[69.3,74.9,"आणि त्याच रात्री… पहिला पाऊस आला!"],[75.0,80.6,"मातीचा सुगंध सगळ्या गावात दरवळला."],[81.3,85.08,"पिकं हिरवीगार झाली."],[85.18,90.6,"आबांच्या चेहऱ्यावर हसू आलं."],[91.3,97.02,"दिवाळीत गाव पुन्हा उजळलं."],[97.12,102.6,"दारोदारी पणत्या लागल्या."],[103.3,108.55,"आजी म्हणाली — ‘गाव सोडून जाऊ नकोस रे.’"],[108.65,114.6,"शुभम हसला — ‘आता गाव आणि शहर, दोन्ही जोडू!’"],[115.3,120.6,"समाप्त."]],"summary":[[0.0,"पुणे शहर. शुभम रोज उशिरापर्यंत काम करायचा."],[12.0,"‘बाळा, या दिवाळीला गावी ये."],[23.0,"शुभम गावी पोहोचला. पण गाव शांत होतं."],[35.0,"आबा म्हणाले — ‘पाणी नाही रे, पीक कसं येणार?’"],[45.0,"शुभमने फोनवर ठिबक सिंचनाची माहिती शोधली."],[57.0,"सगळ्या गावाने मिळून ठिबक बसवलं."],[69.0,"आणि त्याच रात्री… पहिला पाऊस आला!"],[81.0,"पिकं हिरवीगार झाली."],[91.0,"दिवाळीत गाव पुन्हा उजळलं."],[103.0,"आजी म्हणाली — ‘गाव सोडून जाऊ नकोस रे.’"]],"rating":"U","ent":"film"},{"id":"kille1","ch":"films","title":"किल्ल्याचं रहस्य — भाग १: जुना नकाशा","cat":"मनोरंजन","views":94000,"ago":36,"desc":"आजोबांच्या जुन्या पेटीत साई, रिया आणि ओमला एक नकाशा सापडतो.","dur":46.0,"src":"./vd/kille1.mp4","thumb":"./img/vd/kille1.webp","chapters":[[6.0,"पेटी"],[18.0,"नकाशा"]],"cc":[[6.3,12.78,"सुट्टीत साई, रिया आणि ओम आजोबांच्या गावी आले."],[12.88,17.6,"माळ्यावर एक जुनी लाकडी पेटी होती."],[18.3,24.48,"पेटीत एक जुना नकाशा होता — किल्ल्याचा!"],[24.58,29.6,"त्यावर लाल खूण: ‘गुप्त दरवाजा’."],[30.3,36.6,"रिया म्हणाली — ‘उद्या सकाळी किल्ल्यावर जायचं!’"],[36.7,41.6,"ओम घाबरला — ‘पण आजोबांना विचारायचं?’"],[42.3,45.6,"पुढच्या भागात — पावसात किल्ला आणि एक कोरीव खूण."]],"summary":[[6.0,"सुट्टीत साई, रिया आणि ओम आजोबांच्या गावी आले."],[18.0,"पेटीत एक जुना नकाशा होता — किल्ल्याचा!"],[30.0,"रिया म्हणाली — ‘उद्या सकाळी किल्ल्यावर जायचं!’"]],"rating":"U/A 7+","ent":"series","series":"kille","season":1,"ep":1,"intro_end":6},{"id":"kille2","ch":"films","title":"किल्ल्याचं रहस्य — भाग २: गुप्त दरवाजा","cat":"मनोरंजन","views":81000,"ago":34,"desc":"आजोबांसोबत तिघे किल्ला चढतात. पावसात एका भिंतीवर कोरीव खूण दिसते.","dur":46.0,"src":"./vd/kille2.mp4","thumb":"./img/vd/kille2.webp","chapters":[[6.0,"चढाई"],[18.0,"खूण"]],"cc":[[6.3,13.1,"आजोबांनाही सोबत घेऊन तिघे किल्ला चढू लागले."],[13.2,17.6,"वाटेत जोरदार पाऊस सुरू झाला."],[18.3,24.71,"बुरुजाजवळच्या भिंतीवर एक कोरीव खूण दिसली — नकाशातली तीच!"],[24.81,29.6,"आजोबा म्हणाले — ‘ही जुनी खूण आहे. सावकाश.’"],[30.3,36.36,"दगड बाजूला सरकवताच एक छोटा दरवाजा उघडला."],[36.46,41.6,"आत अंधार… आणि जुन्या कागदांचा वास."],[42.3,45.6,"पुढच्या भागात — दरवाजामागे काय आहे?"]],"summary":[[6.0,"आजोबांनाही सोबत घेऊन तिघे किल्ला चढू लागले."],[18.0,"बुरुजाजवळच्या भिंतीवर एक कोरीव खूण दिसली — नकाशातली तीच!"],[30.0,"दगड बाजूला सरकवताच एक छोटा दरवाजा उघडला."]],"rating":"U/A 7+","ent":"series","series":"kille","season":1,"ep":2,"intro_end":6},{"id":"kille3","ch":"films","title":"किल्ल्याचं रहस्य — भाग ३: खरा खजिना","cat":"मनोरंजन","views":76000,"ago":32,"desc":"दरवाजामागे सोनं नाही, तर इतिहास सापडतो. तिघे तो संग्रहालयाला देतात.","dur":46.0,"src":"./vd/kille3.mp4","thumb":"./img/vd/kille3.webp","chapters":[[6.0,"पेटी"],[18.0,"संग्रहालय"]],"cc":[[6.3,11.03,"टॉर्चच्या उजेडात एक जुनी पेटी दिसली."],[11.13,17.6,"आत सोनं नव्हतं — जुनी पत्रं आणि एक नकाशावही होती."],[18.3,24.85,"आजोबा म्हणाले — ‘हा खरा खजिना आहे — आपला इतिहास!’"],[24.95,29.6,"तिघांनी ती पत्रं संग्रहालयाला दिली."],[30.3,35.62,"संग्रहालयात त्यांच्या नावाचा फलक लागला."],[35.72,41.6,"रिया हसली — ‘पुढच्या सुट्टीत पुढचा किल्ला!’"],[42.3,45.6,"सीझन एक समाप्त. सीझन दोन लवकरच."]],"summary":[[6.0,"टॉर्चच्या उजेडात एक जुनी पेटी दिसली."],[18.0,"आजोबा म्हणाले — ‘हा खरा खजिना आहे — आपला इतिहास!’"],[30.0,"संग्रहालयात त्यांच्या नावाचा फलक लागला."]],"rating":"U/A 7+","ent":"series","series":"kille","season":1,"ep":3,"intro_end":6}],"courses":[{"id":"vyakaran","ch":"sai","title":"पोलीस भरती — मराठी व्याकरण","thumb":"t_study","lessons":["varnamala","naam","alankar","samas"],"cert":true,"desc":"वर्णमाला, नाम, अलंकार आणि समास — प्रत्येक धड्यानंतर क्विझ. सगळे धडे + अंतिम चाचणीत ७०% = टिटवी प्रमाणपत्र."},{"id":"kapus","ch":"krushi","title":"कापूस शेती — कीड, फवारणी व पाणी","thumb":"t_farm","lessons":["bondali","favarni","thibak"],"cert":true,"desc":"गुलाबी बोंडअळी, फवारणीची वेळ आणि ठिबक सिंचन — ३ धडे."}],"series":[{"id":"kille","title":"किल्ल्याचं रहस्य","thumb":"cv_fort","rating":"U/A 7+","genre":"रहस्य • साहस • कुटुंब","year":2026,"desc":"तीन मित्र, एक जुना नकाशा आणि किल्ल्यातला गुप्त दरवाजा. पाहा — खरा खजिना कोणता?","cast":[["a_sneha","रिया"],["a_rohit","साई"],["a_aarav","ओम"],["a_baba","आजोबा"]],"seasons":[{"n":1,"eps":["kille1","kille2","kille3"]},{"n":2,"eps":[],"soon":true}]}],"films":[{"id":"gavchi","vid":"gavchi","trailer":"gavchi_trailer","title":"गावची गोष्ट","year":2026,"rating":"U","genre":"कौटुंबिक • ग्रामीण","lang":"मराठी","star":4.6,"cast":[["a_sagar","शुभम"],["a_aai","आजी"],["a_baba","आबा"],["a_priyanka","मीना"]],"desc":"पुण्यात नोकरी करणारा शुभम आजीच्या पत्रामुळे दिवाळीला गावी जातो. दुष्काळ, ठिबक, पहिला पाऊस आणि उजळलेलं गाव."}],"posts":[{"id":"kp1","ch":"krushi","type":"rate","title":"आजचे बाजारभाव — येवला मार्केट","unit":"₹/क्विंटल","rows":[["कापूस","7200","+150"],["कांदा","2450","-80"],["सोयाबीन","4650","+40"],["मका","2150","0"]],"ago":1,"note":"नमुना दर — खरे दर बाजार समितीत तपासा"},{"id":"kp2","ch":"krushi","type":"poll","q":"या वर्षी फवारणी कशी करणार?","opts":["ड्रोन फवारणी","हाताने फवारणी","अजून ठरवलं नाही"],"votes":[1067,552,221],"ago":5},{"id":"kp3","ch":"krushi","type":"offer","title":"कामगंध सापळे (१० नग)","price":450,"mrp":600,"phone":"9000000000","ago":8},{"id":"kp4","ch":"krushi","type":"note","title":"बोंडअळी नियंत्रण — पूर्ण माहिती","vid":"bondali","ago":26},{"id":"kp5","ch":"krushi","type":"quiz","q":"ठिबक सिंचनाचा मुख्य फायदा कोणता?","opts":["पाण्याची बचत","जास्त तण","जास्त वीज"],"c":0,"ago":30},{"id":"sp1","ch":"sai","type":"poll","q":"पुढचा सराव पेपर कोणत्या दिवशी?","opts":["शनिवार","रविवार"],"votes":[120,310],"ago":6},{"id":"pp1","ch":"patil","type":"offer","title":"पैठणी साडी (रेशमी)","price":4500,"mrp":5500,"phone":"9876543210","ago":12},{"id":"yp1","ch":"yeola","type":"alert","text":"उद्या सकाळी ९ वाजता ग्रामसभा — ग्रामपंचायत कार्यालय","hours":11,"ago":1}],"live":{"ch":"sai","title":"सराव परीक्षा — लाईव्ह प्रश्नोत्तरं","hour":19,"poll":{"q":"पुढचा विषय?","opts":["समास","वाक्यप्रचार","म्हणी"]}}};

;
/* ===== video.js ===== */
// टिटवी चॅनल (व्हिडिओ) — डिझाईननुसार २७ स्क्रीन
// हा मुख्य भाग: डेटा, प्लेअर इंजिन (अध्याय, सबटायटल, मराठी आवाज, वेग, झोप टायमर), होम, व्हिडिओ पान, प्लेअर सेटिंग्ज, मिनी प्लेअर, चॅट कार्ड
// व्हिडिओ: टिटवीसोबत येणारे नमुना व्हिडिओ (./vd/) + तुम्ही टाकलेले (फोनमध्येच, IndexedDB)
(function () {
  const VD = (window.VD = window.VD || {});
  const DATA = window.VD_DATA || { channels: [], videos: [], courses: [], series: [], films: [], posts: [], live: null };
  const KEY = 'titvi_video_v1';
  const MUSET = new Set('ai b_back b_bell b_check b_chev b_clock b_close b_download b_edit b_gear b_globe b_heart b_heartoff b_link b_more b_next b_note b_pause b_pausew b_play b_playw b_plus b_prev b_repeat b_search b_share b_shuffle b_star b_trash b_wave bmk cal chat clean cloud cv_abhang cv_diwali cv_fort cv_love cv_moon cv_rain cv_sea cv_sunset cv_village flame group heat hero_stage hour lock m_diya m_eq m_gauge m_groupl m_heart m_kandil m_lotus m_lyrics m_night m_offline m_phone m_playlist m_queue m_radio m_rain m_shield m_sleep m_speaker m_trim m_trophy m_wheel mic ring x_phones'.split(' '));
  const ip = (n) => (String(n).startsWith('./') || String(n).startsWith('blob:') || String(n).startsWith('data:') ? n : (MUSET.has(n) ? './img/mu/' : './img/vd/') + n + '.webp');
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const jsq = (s) => esc(String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'"));
  const MR = (n) => String(n).replace(/[0-9]/g, (d) => '०१२३४५६७८९'[d]);
  const I = (n, s, st) => `<img class="vd-i" src="${esc(ip(n))}" alt="" style="width:${s}px;height:${s}px${st ? ';' + st : ''}">`;
  const toast = (m) => (window.titviToast ? window.titviToast(m) : alert(m));
  const fmt = (sec) => { sec = Math.max(0, Math.floor(sec || 0)); const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60; return MR(h ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}` : `${m}:${String(s).padStart(2, '0')}`); };
  const num = (n) => { n = +n || 0; if (n >= 1e7) return MR((n / 1e7).toFixed(1).replace(/\.0$/, '')) + ' कोटी'; if (n >= 1e5) return MR((n / 1e5).toFixed(1).replace(/\.0$/, '')) + ' लाख'; if (n >= 1e3) return MR((n / 1e3).toFixed(1).replace(/\.0$/, '')) + ' ह.'; return MR(n); };
  const ago = (h) => { h = +h || 0; if (h < 1) return 'आत्ताच'; if (h < 24) return MR(Math.round(h)) + ' तास'; const d = Math.round(h / 24); if (d < 30) return MR(d) + ' दिवस'; const mo = Math.round(d / 30); if (mo < 12) return MR(mo) + ' महिने'; return MR(Math.round(mo / 12)) + ' वर्ष'; };
  const today = () => new Date().toISOString().slice(0, 10);
  Object.assign(VD, { esc, jsq, MR, I, ip, toast, fmt, num, ago, today, DATA });
  // पहिला अध्याय ०:०० पासून (शीर्षक-स्लाइड त्याचाच भाग)
  (DATA.videos || []).forEach((v) => { if (v.chapters && v.chapters[0] && v.chapters[0][0] <= 8) v.chapters[0][0] = 0; });

  // ---------- डेटा (या फोनवर) ----------
  const DEF = {
    subs: { sai: 1, krushi: 1, aai: 1 }, bell: {}, hist: {}, later: [], liked: {}, disliked: {}, dl: {}, notes: [], cards: {}, quiz: {}, points: 0,
    streak: { last: '', n: 0 }, miss: [], comments: {}, clikes: {}, searches: [], posts: {}, myPosts: [], reminders: {}, stuck: {}, course: {},
    set: { speed: 1, cc: true, ccSize: 'm', voice: false, audioOnly: false, autoNext: true, step: false, wifiDl: false, mobileAudio: false, breakRemind: true, limitMin: 60, skipIntro: true, autoEp: true, sub: 'mr' },
    screen: { day: '', sec: 0 }, kids: { on: false, pin: '', limit: 60, day: '', sec: 0, ok: { bal: 1 } },
    profiles: [{ id: 'me', name: 'तुम्ही', av: 'a_you', age: 'A' }], prof: 'me', place: 'येवला', mine: { ch: null, videos: [] }, blocked: ['फसवणूक', 'शिवी'], hidden: 0,
    log: {}, reports: []
  };
  function load() {
    let d = {};
    try { d = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { d = {}; }
    const o = Object.assign(JSON.parse(JSON.stringify(DEF)), d);
    o.set = Object.assign({}, DEF.set, d.set || {}); o.kids = Object.assign({}, DEF.kids, d.kids || {}); o.mine = Object.assign({ ch: null, videos: [] }, d.mine || {});
    return o;
  }
  const D = (VD.D = load());
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) {
      const ks = Object.keys(D.hist); if (ks.length > 60) ks.sort((a, b) => D.hist[a].at - D.hist[b].at).slice(0, ks.length - 60).forEach((k) => delete D.hist[k]);
      try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e2) { toast('फोनमध्ये जागा कमी आहे'); }
    }
  }
  VD.save = save;
  const media = () => window.TitviMedia;

  // ---------- चॅनल व व्हिडिओ ----------
  const RANK = { U: 0, 'U/A 7+': 1, 'U/A 13+': 2, 'U/A 16+': 3, A: 4 };
  VD.RANK = RANK;
  VD.prof = () => D.profiles.find((p) => p.id === D.prof) || D.profiles[0];
  VD.myCh = () => (D.mine.ch ? Object.assign({ id: 'me', mine: 1, subs: D.mine.ch.subs || 0, verified: 0, badge: 'तुमचं चॅनल', cat: D.mine.ch.cat || 'इतर', short: D.mine.ch.name, av: D.mine.ch.av || './img/vd/a_you.webp' }, D.mine.ch) : null);
  VD.chans = () => { const m = VD.myCh(); return m ? DATA.channels.concat([m]) : DATA.channels.slice(); };
  VD.ch = (id) => VD.chans().find((c) => c.id === id) || { id, name: 'चॅनल', short: 'चॅनल', av: './img/vd/a_you.webp', subs: 0, cat: '' };
  VD.myVids = () => D.mine.videos.filter((v) => !v.draft).map((v) => Object.assign({ ch: 'me', views: v.views || 0, ago: (Date.now() - (v.at || Date.now())) / 36e5, mine: 1, chapters: [], cc: [], summary: [], src: 'idb:' + v.mediaId, thumb: v.thumbId ? 'idb:' + v.thumbId : './img/mu/hero_stage.webp' }, v));
  VD.all = () => { const now = Date.now(); return DATA.videos.concat(VD.myVids().filter((v) => !v.publishAt || v.publishAt <= now)); };
  VD.v = (id) => VD.all().find((x) => x.id === id) || VD.myVids().find((x) => x.id === id) || null;
  VD.allowed = (v) => {
    if (!v) return false;
    if (D.kids.on) return !!v.kids && !!D.kids.ok[v.ch];
    return (RANK[v.rating || 'U'] || 0) <= (RANK[VD.prof().age] ?? 4);
  };
  VD.list = (f) => VD.all().filter((v) => VD.allowed(v) && (!f || f(v)));

  // IndexedDB/ऑफलाइन स्रोत
  VD.srcOf = async (v) => {
    if (D.dl[v.id] && media()) { const u = await media().url(D.dl[v.id]); if (u) return u; }
    if (String(v.src).startsWith('idb:')) return media() ? await media().url(v.src.slice(4)) : '';
    return v.src;
  };
  VD.thumbOf = (v) => (String(v.thumb || '').startsWith('idb:') ? '' : v.thumb || './img/vd/t_study0.webp');
  // idb थंबनेल दाखवा
  VD.hydrate = (root) => {
    (root || document).querySelectorAll('img[data-vdimg]:not([data-ok])').forEach(async (im) => {
      im.dataset.ok = '1'; const id = im.dataset.vdimg; if (!media()) return; const u = await media().url(id); if (u) im.src = u;
    });
  };
  VD.img = (v, cls, st) => {
    const t = String(v.thumb || '');
    if (t.startsWith('idb:')) return `<img class="${cls || ''}" data-vdimg="${esc(t.slice(4))}" src="./img/vd/t_study0.webp" alt="" style="${st || ''}">`;
    return `<img class="${cls || ''}" src="${esc(t || './img/vd/t_study0.webp')}" alt="" loading="lazy" style="${st || ''}">`;
  };
  VD.avatar = (c, s, ring) => `<img class="vd-av" src="${esc(c.av && String(c.av).startsWith('idb:') ? './img/vd/a_you.webp' : c.av)}" ${c.av && String(c.av).startsWith('idb:') ? `data-vdimg="${esc(c.av.slice(4))}"` : ''} alt="" style="width:${s}px;height:${s}px${ring ? ';box-shadow:0 0 0 2.5px ' + ring : ''}">`;
  VD.badge = (c, sz) => (c.verified ? I('v_badge', sz || 15) : '');
  VD.trust = (c) => (c.badge ? `<span class="vd-trust ${c.trust || ''}">${esc(c.badge)}</span>` : '');

  // ---------- दृश्य व्यवस्था ----------
  const S = (VD.S = { view: 'home', stack: [], arg: null, cat: 'all' });
  const V = (VD.V = VD.V || {});
  VD.after = VD.after || {};
  const TOPV = new Set(['watch', 'step']);
  function render(force) {
    const v = document.getElementById('mainView'); if (!v) return;
    const w = v.querySelector('.vd-wrap');
    if (!force && !w) return;
    const st = w ? v.scrollTop : 0;
    if (D.kids.on && !['kids', 'kidsLock', 'watch'].includes(S.view)) { S.view = 'kids'; S.arg = null; }
    const fn = V[S.view] || V.home;
    let html = '';
    try { html = fn(S.arg); } catch (e) { console.error(e); html = `<div class="vd-empty">${I('b_close', 56)}<b>काहीतरी चुकलं</b><small>${esc(e.message || '')}</small><button class="vd-btn" onclick="VD.home()">होमवर जा</button></div>`; }
    const theme = S.view === 'kids' || S.view === 'kidsLock' || (D.kids.on && S.view === 'watch') ? 'kids' : ['ent', 'movie', 'series', 'profiles', 'trending', 'rights'].includes(S.view) ? 'cine' : '';
    v.innerHTML = `<div class="vd-wrap ${theme}" data-view="${S.view}">${html}</div>`;
    v.querySelectorAll('button:not([class])').forEach((b) => { b.className = 'cb'; });
    if (!force) v.scrollTop = st;
    document.body.classList.add('vd-full');
    VD.hydrate(v);
    if (VD.after[S.view]) try { VD.after[S.view](S.arg); } catch (e) { console.error(e); }
    P.mode();
  }
  VD.render = render;
  VD.go = (view, arg) => {
    const v = document.getElementById('mainView');
    if (S.view === view && S.arg === arg) { render(true); return; }
    S.stack.push([S.view, S.arg, v ? v.scrollTop : 0]); S.view = view; S.arg = arg == null ? null : arg;
    VD.closeSheet(); render(true); if (v) v.scrollTop = 0;
  };
  VD.back = () => {
    if (!S.stack.length) return false;
    const [vw, arg, st] = S.stack.pop(); S.view = vw; S.arg = arg; render(true);
    const v = document.getElementById('mainView'); if (v) v.scrollTop = st || 0; return true;
  };
  VD.home = () => { S.stack = []; S.view = 'home'; S.arg = null; render(true); const v = document.getElementById('mainView'); if (v) v.scrollTop = 0; };
  window.vdHandleBack = () => {
    if (document.getElementById('vdSheet')) { VD.closeSheet(); return true; }
    if (document.getElementById('vdOverlay')) { VD.closeOverlay(); return true; }
    if (P.isFull()) { P.exitFull(); return true; }
    if (!document.querySelector('#mainView .vd-wrap')) return false;
    if (D.kids.on) { if (S.view === 'watch') { VD.back() || VD.go('kids'); return true; } VD.kidsExit(); return true; }
    if (S.view !== 'home') { if (!VD.back()) VD.home(); return true; }
    return false;
  };

  // ---------- मदतनीस (HTML) ----------
  VD.head = (title, sub, ill, right, onback) => `<div class="vd-top"><button class="vd-back" onclick="${onback || 'VD.back()||VD.home()'}" aria-label="मागे">${I('b_back', 22)}</button>${ill ? I(ill, 34) : ''}<div class="vd-tt"><h1>${title}</h1>${sub ? `<small>${sub}</small>` : ''}</div>${right || ''}</div>`;
  VD.sec = (ill, title, extra) => `<div class="vd-sec">${I(ill, 26)}<b>${title}</b>${extra || ''}</div>`;
  VD.all_ = (onclick, label) => `<button class="vd-all" onclick="${onclick}">${label || 'सर्व पहा'}${I('b_chev', 13)}</button>`;
  VD.chip = (ill, label, on, onclick) => `<button class="vd-chip ${on ? 'on' : ''}" onclick="${onclick}">${ill ? I(ill, 22) : ''}${label}</button>`;
  VD.sw = (on, onclick, label) => `<button class="vd-sw ${on ? 'on' : ''}" role="switch" aria-checked="${on ? 'true' : 'false'}" aria-label="${esc(label || '')}" onclick="${onclick}"><i></i></button>`;
  VD.empty = (ill, t, s, btn) => `<div class="vd-empty">${I(ill, 64)}<b>${t}</b>${s ? `<small>${s}</small>` : ''}${btn || ''}</div>`;
  VD.gbtn = (ill, label, onclick, s) => `<button class="vd-gb" aria-label="${esc(label)}" onclick="${onclick}" style="${s ? `width:${s}px;height:${s}px` : ''}">${I(ill, s ? Math.round(s * 0.58) : 24)}</button>`;
  VD.wbtn = (ill, label, onclick, s) => `<button class="vd-wb" aria-label="${esc(label)}" onclick="${onclick}" style="${s ? `width:${s}px;height:${s}px` : ''}">${I(ill, s ? Math.round(s * 0.55) : 24)}</button>`;
  const prog = (v) => { const h = D.hist[v.id]; if (!h || !v.dur) return null; return h.done ? 100 : Math.min(100, Math.round((h.pos / v.dur) * 100)); };
  VD.prog = prog;
  VD.thumb = (v, w, h, opt) => {
    opt = opt || {}; const p = opt.noProg ? null : prog(v);
    const badge = opt.badge || (v.quiz && v.quiz.length && !opt.nob ? `<span class="vd-badge r">${I('l_target', 14)}क्विझ</span>` : '');
    return `<button class="vd-th" style="width:${w}px;height:${h}px" onclick="${opt.onclick || `VD.open('${jsq(v.id)}')`}" aria-label="${esc(v.title)}">${VD.img(v, 'vd-cover')}${opt.text ? `<span class="vd-thtx">${opt.text}</span>` : ''}${badge}${v.dur ? `<span class="vd-dur">${fmt(v.dur)}</span>` : ''}${p != null && p > 0 ? `<span class="vd-prog"><i style="width:${p}%"></i></span>` : ''}</button>`;
  };
  VD.vrow = (v, opt) => {
    opt = opt || {}; const c = VD.ch(v.ch);
    return `<div class="vd-vrow">${VD.thumb(v, opt.w || 148, opt.h || 84, opt)}<div class="vd-vt" onclick="${opt.onclick || `VD.open('${jsq(v.id)}')`}"><b>${esc(v.title)}</b><small>${opt.meta || `${esc(c.short || c.name)} ${VD.badge(c, 13)} • ${num(v.views)} व्ह्यूज • ${ago(v.ago)}`}</small></div><button class="vd-more" aria-label="पर्याय" onclick="VD.vmenu('${jsq(v.id)}')">${I('b_more', 20)}</button></div>`;
  };
  VD.card = (v, w) => {
    const c = VD.ch(v.ch);
    return `<div class="vd-vcard" style="width:${w}px">${VD.thumb(v, w, Math.round(w * 9 / 16))}<b onclick="VD.open('${jsq(v.id)}')">${esc(v.title)}</b><small>${esc(c.short || c.name)} • ${num(v.views)}</small></div>`;
  };

  // खालची शीट / आच्छादन
  VD.sheet = (title, body, sub) => {
    VD.closeSheet();
    const d = document.createElement('div'); d.id = 'vdSheet'; d.className = 'vd-sheet';
    d.innerHTML = `<div class="vd-sbox" role="dialog" aria-label="${esc(title)}"><div class="vd-handle"></div><div class="vd-sh"><b>${title}</b><button class="vd-x" onclick="VD.closeSheet()" aria-label="बंद करा">${I('b_close', 28)}</button></div>${sub ? `<small class="vd-ssub">${sub}</small>` : ''}${body}</div>`;
    d.addEventListener('click', (e) => { if (e.target === d) VD.closeSheet(); });
    document.body.appendChild(d);
    d.querySelectorAll('button:not([class])').forEach((b) => { b.className = 'cb'; });
    VD.hydrate(d);
  };
  VD.closeSheet = () => { const s = document.getElementById('vdSheet'); if (s) s.remove(); };
  VD.overlay = (html, cls) => {
    const old = document.getElementById('vdOverlay'); if (old) old.remove();
    const d = document.createElement('div'); d.id = 'vdOverlay'; d.className = 'vd-ov ' + (cls || ''); d.innerHTML = html;
    document.body.appendChild(d); d.querySelectorAll('button:not([class])').forEach((b) => { b.className = 'cb'; });
    return d;
  };
  VD.closeOverlay = () => { const o = document.getElementById('vdOverlay'); if (o) { o.remove(); if (VD.onOvClose) { const f = VD.onOvClose; VD.onOvClose = null; f(); } } };
  VD.mi = (ill, label, onclick, sub) => `<button class="vd-mi" onclick="${onclick}">${I(ill, 30)}<span><b>${label}</b>${sub ? `<small>${sub}</small>` : ''}</span></button>`;

  // बोलणे (मराठी आवाज)
  VD.voiceOf = () => { try { const vs = speechSynthesis.getVoices(); return vs.find((x) => /^mr/i.test(x.lang)) || vs.find((x) => /^hi/i.test(x.lang)) || null; } catch (e) { return null; } };
  VD.say = (text, onend, rate) => {
    if (!('speechSynthesis' in window)) { toast('या फोनमध्ये वाचून दाखवण्याची सोय नाही'); return false; }
    try {
      speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(String(text)); const vo = VD.voiceOf();
      if (vo) u.voice = vo; u.lang = vo ? vo.lang : 'mr-IN'; u.rate = rate || 1; if (onend) u.onend = onend;
      speechSynthesis.speak(u); return true;
    } catch (e) { return false; }
  };
  VD.hush = () => { try { speechSynthesis.cancel(); } catch (e) {} };
  // बोलून लिहा
  VD.listen = (onText, hint) => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { toast('या फोनवर बोलून लिहिण्याची सोय नाही — टाइप करा'); return; }
    const r = new SR(); r.lang = 'mr-IN'; r.interimResults = false; r.maxAlternatives = 1;
    const o = VD.overlay(`<div class="vd-listen">${I('mic', 90)}<b>ऐकत आहे…</b><small>${hint || 'बोला'}</small><button class="vd-btn" onclick="VD.closeOverlay()">${I('b_close', 20)}थांबा</button></div>`, 'dim');
    r.onresult = (e) => { const t = ((e.results[0] || [])[0] || {}).transcript || ''; VD.closeOverlay(); if (t) onText(t); };
    r.onerror = () => { VD.closeOverlay(); toast('आवाज ऐकू आला नाही — पुन्हा प्रयत्न करा'); };
    r.onend = () => setTimeout(() => { if (o.isConnected) VD.closeOverlay(); }, 400);
    try { r.start(); } catch (e) { VD.closeOverlay(); }
  };

  // ---------- प्लेअर इंजिन ----------
  const P = (VD.P = { cur: null, queue: [], quizDone: {}, lastCue: -1, saveT: 0, watchAcc: 0, lastT: 0, sleepAt: 0, sleepEp: false, stepStop: -1, hideT: 0 });
  let box = null, el = null;
  function ensure() {
    if (box && box.isConnected) return;
    box = document.createElement('div'); box.id = 'vdPlayer'; box.className = 'vd-player off';
    box.innerHTML = `<div class="vd-stage"><video id="vdVideo" playsinline webkit-playsinline preload="metadata"></video><img class="vd-aonly" id="vdAonly" alt=""><div class="vd-cc" id="vdCC"></div><div class="vd-tapz" id="vdTap"></div>
      <div class="vd-ctl" id="vdCtl">
        <div class="vd-ctop"><button class="vd-pb" onclick="VD.P.minimize()" aria-label="लहान करा">${I('b_back', 20)}</button><b class="vd-ptitle" id="vdPT"></b><button class="vd-ccb" id="vdCCB" onclick="VD.P.toggleCC()">CC मराठी</button><button class="vd-pb fo" onclick="VD.P.cycleSpeed()" aria-label="वेग" id="vdSpd">१x</button><button class="vd-pb fo" onclick="VD.P.voiceT()" aria-label="मराठी आवाज">${I('v_dub', 22)}</button><button class="vd-pb fo" onclick="VD.P.lockUi(true)" aria-label="स्क्रीन लॉक">${I('lock', 20)}</button><button class="vd-pb" onclick="VD.controls()" aria-label="प्लेअर सेटिंग्ज">${I('b_gear', 22)}</button></div>
        <div class="vd-cmid"><button class="vd-pb lg" onclick="VD.P.skip(-10)" aria-label="१० सेकंद मागे">${I('b_prev', 28)}</button><button class="vd-pp" id="vdPP" onclick="VD.P.toggle()" aria-label="चालू/थांबवा">${I('b_pausew', 60)}</button><button class="vd-pb lg" onclick="VD.P.skip(10)" aria-label="१० सेकंद पुढे">${I('b_next', 28)}</button></div>
        <div class="vd-cbot"><span id="vdTime">०:००</span><span class="vd-cfill"></span><button class="vd-pb sm" onclick="VD.P.toggleAudio()" aria-label="फक्त आवाज">${I('x_phones', 20)}</button><button class="vd-pb sm" onclick="VD.P.full()" aria-label="पूर्ण स्क्रीन">${I('v_tv', 22)}</button></div>
        <div class="vd-bar" id="vdBar"><div class="vd-segs" id="vdSegs"></div><i class="vd-fill" id="vdFill"></i><i class="vd-knob" id="vdKnob"></i></div>
      </div>
      <button class="vd-skipi" id="vdSkipI" onclick="VD.P.skipIntro()">${I('v_play', 22)}सुरुवात वगळा</button>
      <button class="vd-nextep" id="vdNextEp" onclick="VD.P.nextEp()">${I('v_play', 22)}पुढचा भाग</button>
      <button class="vd-unlock" id="vdUnlock" onclick="VD.P.lockUi(false)">${I('lock', 22)}उघडा</button>
      <div class="vd-fx" id="vdFx"></div>
      <div class="vd-mini" id="vdMini"><span class="vd-mt" onclick="VD.P.expand()"><b id="vdMT"></b><small id="vdMC"></small></span><button class="vd-pb" id="vdMPP" onclick="VD.P.toggle()" aria-label="चालू/थांबवा">${I('b_pausew', 34)}</button><button class="vd-pb" onclick="VD.P.close()" aria-label="बंद करा">${I('b_close', 26)}</button><i class="vd-mprog" id="vdMProg"></i></div>
    </div>`;
    document.body.appendChild(box);
    el = box.querySelector('video');
    el.addEventListener('timeupdate', onTime);
    el.addEventListener('play', () => { updPP(); P.showCtl(); session(); });
    el.addEventListener('pause', () => { updPP(); P.showCtl(true); saveHist(true); });
    el.addEventListener('ended', onEnded);
    el.addEventListener('loadedmetadata', () => { if (P.cur && !P.cur.dur && el.duration) P.cur.dur = el.duration; drawSegs(); });
    el.addEventListener('error', () => { if (P.cur) toast(navigator.onLine ? 'व्हिडिओ चालू झाला नाही' : 'इंटरनेट नाही — डाउनलोड केलेले व्हिडिओच चालतील'); });
    // टॅप: मध्ये = नियंत्रणे, कडेला डबल-टॅप = १० सेकंद
    const tap = box.querySelector('#vdTap'); let lastTap = 0, lastX = 0, tapT = 0;
    tap.addEventListener('click', (e) => {
      const r = tap.getBoundingClientRect(); const x = (P.rot ? e.clientY - r.top : e.clientX - r.left) / (P.rot ? r.height : r.width); const now = Date.now();
      if (now - lastTap < 300 && Math.abs(x - lastX) < 0.2 && (x < 0.35 || x > 0.65)) { clearTimeout(tapT); P.skip(x < 0.5 ? -10 : 10); lastTap = 0; return; }
      lastTap = now; lastX = x; clearTimeout(tapT);
      tapT = setTimeout(() => { if (box.classList.contains('mini')) { P.expand(); return; } const c = box.querySelector('#vdCtl'); if (c.classList.contains('show')) c.classList.remove('show'); else P.showCtl(); }, 260);
    });
    // पूर्ण स्क्रीनमध्ये: डावीकडे उभं सरकवा = उजेड, उजवीकडे = आवाज
    let g = null;
    tap.addEventListener('touchstart', (e) => { if (!box.classList.contains('full')) return; const t = e.touches[0]; const r = tap.getBoundingClientRect(); const rx = P.rot ? (t.clientY - r.top) / r.height : (t.clientX - r.left) / r.width; g = { y: P.rot ? t.clientX : t.clientY, side: rx < 0.5 ? 'b' : 'v', b: P.bright || 1, v: el.volume, moved: false }; }, { passive: true });
    tap.addEventListener('touchmove', (e) => {
      if (!g) return; const t = e.touches[0]; const dy = P.rot ? (t.clientX - g.y) : (g.y - t.clientY); if (Math.abs(dy) < 8 && !g.moved) return; g.moved = true;
      const k = dy / 220;
      if (g.side === 'b') { P.bright = Math.max(0.3, Math.min(1.5, g.b + k)); el.style.filter = `brightness(${P.bright})`; fx(`${I('v_sun', 28)}उजेड ${MR(Math.round(P.bright * 100))}%`); }
      else { el.volume = Math.max(0, Math.min(1, g.v + k)); fx(`${I('m_speaker', 28)}आवाज ${MR(Math.round(el.volume * 100))}%`); }
    }, { passive: true });
    tap.addEventListener('touchend', () => { g = null; });
    // प्रगती पट्टी ओढा
    const bar = box.querySelector('#vdBar'); let drag = false;
    const seekAt = (e) => { const r = bar.getBoundingClientRect(); const f = P.rot ? (e.clientY - r.top) / r.height : (e.clientX - r.left) / r.width; const d = dur(); if (d) { el.currentTime = Math.max(0, Math.min(d - 0.3, f * d)); onTime(); } };
    bar.addEventListener('pointerdown', (e) => { drag = true; try { bar.setPointerCapture(e.pointerId); } catch (x) {} seekAt(e); P.showCtl(); });
    bar.addEventListener('pointermove', (e) => { if (drag) seekAt(e); });
    bar.addEventListener('pointerup', () => { drag = false; });
    document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && box.classList.contains('full') && !P.rot) P.exitFull(true); });
  }
  const dur = () => (P.cur && P.cur.dur) || el.duration || 0;
  const trim = () => (P.cur && P.cur.trim) || null;
  function fx(html) { const f = box.querySelector('#vdFx'); f.innerHTML = html; f.classList.add('show'); clearTimeout(f._t); f._t = setTimeout(() => f.classList.remove('show'), 700); }
  function updPP() {
    if (!box) return; const pl = !el.paused;
    box.querySelector('#vdPP').innerHTML = I(pl ? 'b_pausew' : 'b_playw', 60);
    box.querySelector('#vdMPP').innerHTML = I(pl ? 'b_pausew' : 'b_playw', 34);
    document.querySelectorAll('[data-vdpp]').forEach((b) => { b.innerHTML = I(pl ? 'b_pausew' : 'b_playw', +b.dataset.vdpp || 56); });
  }
  P.updPP = updPP;
  P.showCtl = (stay) => {
    if (!box) return; const c = box.querySelector('#vdCtl'); c.classList.add('show'); clearTimeout(P.hideT);
    if (!stay && !el.paused) P.hideT = setTimeout(() => c.classList.remove('show'), 3200);
  };
  function drawSegs() {
    if (!box || !P.cur) return; const d = dur(); const s = box.querySelector('#vdSegs'); if (!d) { s.innerHTML = ''; return; }
    const ch = P.cur.chapters || []; let h = '';
    ch.forEach((c, i) => { if (i > 0) h += `<i class="cut" style="left:${(c[0] / d) * 100}%"></i>`; });
    (P.cur.quiz || []).forEach((q) => { h += `<i class="qm" style="left:${(q.t / d) * 100}%"></i>`; });
    s.innerHTML = h;
  }
  P.chapterAt = (t) => { const ch = (P.cur && P.cur.chapters) || []; let k = -1; ch.forEach((c, i) => { if (t >= c[0]) k = i; }); return k; };

  function onTime() {
    if (!P.cur) return;
    const t = el.currentTime, d = dur(), v = P.cur;
    const tr = trim(); if (tr && tr[1] && t >= tr[1]) { el.pause(); onEnded(); return; }
    const f = d ? (t / d) * 100 : 0;
    box.querySelector('#vdFill').style.width = f + '%'; box.querySelector('#vdKnob').style.left = f + '%';
    box.querySelector('#vdMProg').style.width = f + '%';
    box.querySelector('#vdTime').textContent = `${fmt(t)} / ${fmt(d)}`;
    // सबटायटल व मराठी आवाज
    const cc = v.cc || []; let k = -1;
    for (let i = 0; i < cc.length; i++) { if (t >= cc[i][0] && t < cc[i][1]) { k = i; break; } }
    const ccEl = box.querySelector('#vdCC');
    const txt = k >= 0 ? cc[k][2] : '';
    ccEl.textContent = D.set.cc ? txt : ''; ccEl.className = 'vd-cc ' + D.set.ccSize + (D.set.cc && txt ? ' on' : '');
    if (k !== P.lastCue) {
      P.lastCue = k;
      if (k >= 0 && D.set.voice && !el.paused) { el.volume = 0.3; VD.say(txt, () => { el.volume = 1; }, Math.min(1.4, D.set.speed)); }
    }
    // पहिल्या भागाची सुरुवात वगळा
    const si = box.querySelector('#vdSkipI');
    const inIntro = v.intro_end && t < v.intro_end - 0.5 && t > 0.2;
    if (inIntro && D.set.skipIntro && v.ent === 'series' && P.autoSkip) { el.currentTime = v.intro_end; P.autoSkip = false; toast('सुरुवात वगळली'); }
    si.classList.toggle('show', !!inIntro);
    const ne = box.querySelector('#vdNextEp'); ne.classList.toggle('show', !!(v.series && d && d - t < 9 && VD.nextOf(v)));
    // अध्याय (व्हिडिओ पानावर)
    const ci = P.chapterAt(t);
    if (ci !== P.lastCh) { P.lastCh = ci; const n = document.getElementById('vdChNow'); if (n && ci >= 0) n.innerHTML = `${I('b_note', 16)}अध्याय ${MR(ci + 1)} • ${esc(v.chapters[ci][1])}`; document.querySelectorAll('.vd-chrow').forEach((r, i) => r.classList.toggle('on', i === ci)); }
    // क्विझ
    if (!el.paused && !P.seeking) {
      (v.quiz || []).forEach((q, qi) => {
        const key = v.id + '_' + qi;
        if (!P.quizDone[key] && t >= q.t && t < q.t + 1.5) { P.quizDone[key] = 1; el.pause(); VD.quizOpen && VD.quizOpen(v.id, qi); }
      });
    }
    // स्टेप मोड: पायरी संपली की थांबा
    if (D.set.step && v.steps && !el.paused) {
      v.steps.forEach((s, i) => { if (P.stepStop !== i && t >= s.end - 0.35 && t < s.end + 0.6) { P.stepStop = i; el.pause(); VD.stepAt && VD.stepAt(i); } });
    }
    // पाहण्याचा वेळ, इतिहास, स्क्रीन वेळ
    const dt = t - P.lastT; P.lastT = t;
    if (dt > 0 && dt < 2 && !el.paused) {
      P.watchAcc += dt; screenTick(dt);
      if (Date.now() - P.saveT > 5000) saveHist(false);
    }
    // झोप टायमर
    if (P.sleepAt && Date.now() >= P.sleepAt) { P.sleepAt = 0; el.pause(); toast('झोप टायमर — व्हिडिओ थांबवला'); }
  }
  function screenTick(dt) {
    const d = today();
    if (D.screen.day !== d) { D.screen = { day: d, sec: 0, warned: 0 }; }
    D.screen.sec += dt;
    const logd = (D.log[d] = D.log[d] || { views: 0, sec: 0, quiz: 0, mine: {} }); logd.sec += dt;
    if (P.cur && P.cur.mine) logd.mine[P.cur.id] = (logd.mine[P.cur.id] || 0) + dt;
    if (D.set.breakRemind && D.screen.sec > 0 && Math.floor(D.screen.sec / 2700) > (D.screen.warned || 0)) { D.screen.warned = Math.floor(D.screen.sec / 2700); el.pause(); toast('४५ मिनिटं झाली — थोडा ब्रेक घ्या, डोळ्यांना आराम द्या'); }
    if (D.kids.on) {
      if (D.kids.day !== d) { D.kids.day = d; D.kids.sec = 0; }
      D.kids.sec += dt;
      if (D.kids.sec >= D.kids.limit * 60) { el.pause(); P.close(); save(); VD.go('kidsLock'); }
    }
  }
  function saveHist(force) {
    if (!P.cur || !el) return; P.saveT = Date.now();
    const v = P.cur, t = el.currentTime, d = dur();
    const h = (D.hist[v.id] = D.hist[v.id] || { pos: 0, at: 0, w: 0, done: 0 });
    h.pos = t; h.at = Date.now(); h.w = Math.max(h.w || 0, P.watchAcc);
    if (d && (t > d * 0.92 || P.watchAcc > d * 0.85)) h.done = 1;
    save();
  }
  P.saveHist = saveHist;
  function onEnded() {
    if (!P.cur) return;
    const v = P.cur; const h = (D.hist[v.id] = D.hist[v.id] || {}); h.done = 1; h.pos = 0; h.at = Date.now(); save();
    VD.onDone && VD.onDone(v);
    if (S.view === 'radio') { const n2 = VD.nextOf(v); if (n2 && !P.sleepEp) { P.load(n2, 0); setTimeout(() => render(), 300); } P.sleepEp = false; return; }
    if (P.sleepEp) { P.sleepEp = false; toast('झोप टायमर — भाग संपला'); return; }
    const nx = VD.nextOf(v);
    if (nx && (v.ent === 'series' ? D.set.autoEp : D.set.autoNext)) {
      let n = 5;
      const o = VD.overlay(`<div class="vd-next"><small>पुढचा व्हिडिओ</small>${VD.img(nx, 'vd-nimg')}<b>${esc(nx.title)}</b><span id="vdNx">${MR(n)} सेकंदात सुरू</span><div class="vd-nbtns"><button class="vd-ghost" onclick="VD.closeOverlay()">रद्द करा</button><button class="vd-cta" onclick="VD.closeOverlay();VD.play('${jsq(nx.id)}')">${I('v_play', 26)}आत्ता पाहा</button></div></div>`, 'dim');
      const tm = setInterval(() => { n--; const s = document.getElementById('vdNx'); if (!o.isConnected) { clearInterval(tm); return; } if (s) s.textContent = MR(n) + ' सेकंदात सुरू'; if (n <= 0) { clearInterval(tm); VD.closeOverlay(); VD.play(nx.id); } }, 1000);
    }
  }
  VD.nextOf = (v) => {
    if (!v) return null;
    if (v.series) { const s = (DATA.series.find((x) => x.id === v.series) || { seasons: [] }); for (const se of s.seasons) { const i = se.eps.indexOf(v.id); if (i >= 0 && se.eps[i + 1]) return VD.v(se.eps[i + 1]); } return null; }
    if (v.course) { const c = DATA.courses.find((x) => x.id === v.course); if (c) { const i = c.lessons.indexOf(v.id); if (c.lessons[i + 1]) return VD.v(c.lessons[i + 1]); } }
    if (P.queue.length) { const i = P.queue.indexOf(v.id); const id = P.queue[i + 1]; if (id) return VD.v(id); }
    const same = VD.list((x) => x.ch === v.ch && x.id !== v.id && !x.ent && !(D.hist[x.id] && D.hist[x.id].done));
    if (same.length) return same[0];
    const cat = VD.list((x) => x.cat === v.cat && x.id !== v.id && !x.ent && !(D.hist[x.id] && D.hist[x.id].done));
    return cat[0] || null;
  };
  function session() {
    const ms = navigator.mediaSession; if (!ms || !P.cur) return;
    try {
      const art = new URL(VD.thumbOf(P.cur) || './img/vd/t_study0.webp', document.baseURI).href;
      ms.metadata = new window.MediaMetadata({ title: P.cur.title, artist: VD.ch(P.cur.ch).name, album: 'टिटवी चॅनल', artwork: [{ src: art, sizes: '640x360', type: 'image/webp' }] });
      ms.setActionHandler('play', () => el.play()); ms.setActionHandler('pause', () => el.pause());
      ms.setActionHandler('seekbackward', () => P.skip(-10)); ms.setActionHandler('seekforward', () => P.skip(10));
      const nx = VD.nextOf(P.cur); ms.setActionHandler('nexttrack', nx ? () => VD.play(nx.id) : null);
    } catch (e) {}
  }
  P.el = () => { ensure(); return el; };
  P.load = async (v, at, autoplay) => {
    ensure();
    if (P.cur && P.cur.id !== v.id) saveHist(true);
    P.cur = v; P.lastCue = -1; P.lastCh = -2; P.watchAcc = 0; P.lastT = 0; P.stepStop = -1; P.autoSkip = true; P.quizDone = {};
    const src = await VD.srcOf(v);
    if (!src) { toast('हा व्हिडिओ या फोनमध्ये सापडला नाही'); return; }
    if (el.dataset.vid !== v.id) { el.src = src; el.dataset.vid = v.id; }
    el.poster = VD.thumbOf(v) || '';
    el.playbackRate = D.set.speed || 1; el.style.filter = ''; el.muted = !!v.muted;
    box.querySelector('#vdPT').textContent = v.title;
    box.querySelector('#vdMT').textContent = v.title;
    box.querySelector('#vdMC').textContent = VD.ch(v.ch).name;
    box.querySelector('#vdCCB').classList.toggle('off', !D.set.cc);
    box.querySelector('#vdCCB').style.display = (v.cc && v.cc.length) ? '' : 'none';
    const ao = box.querySelector('#vdAonly'); ao.src = VD.thumbOf(v) || ''; if (String(v.thumb).startsWith('idb:') && media()) media().url(v.thumb.slice(4)).then((u) => { if (u) { ao.src = u; el.poster = u; } });
    box.classList.toggle('aonly', !!D.set.audioOnly || (D.set.mobileAudio && VD.onMobile()));
    const tr = v.trim;
    const h = D.hist[v.id];
    let start = at != null ? at : (h && !h.done && h.pos > 5 && v.dur && h.pos < v.dur - 5 ? h.pos : 0);
    if (tr && tr[0] && start < tr[0]) start = tr[0];
    const go = () => { try { el.currentTime = start; } catch (e) {} if (autoplay !== false) el.play().catch(() => updPP()); drawSegs(); };
    if (el.readyState >= 1) go(); else el.addEventListener('loadedmetadata', go, { once: true });
    if (at == null && start > 5) toast('मागच्या वेळी जिथे थांबलात तिथून सुरू');
    // व्ह्यूज मोजा (फक्त या फोनवर)
    const d = today(); const logd = (D.log[d] = D.log[d] || { views: 0, sec: 0, quiz: 0, mine: {} }); logd.views++;
    if (v.mine) logd.mv = (logd.mv || 0) + 1;
    if (v.mine) { const mv = D.mine.videos.find((x) => x.id === v.id); if (mv) mv.views = (mv.views || 0) + 1; }
    save(); session(); box.classList.remove('off'); P.mode();
  };
  P.toggle = () => { if (!el || !P.cur) return; if (el.paused) el.play().catch(() => {}); else el.pause(); };
  P.skip = (s) => { if (!el || !P.cur) return; el.currentTime = Math.max(0, Math.min(dur() - 0.3, el.currentTime + s)); fx(`${I(s < 0 ? 'b_prev' : 'b_next', 28)}${MR(Math.abs(s))} सेकंद ${s < 0 ? 'मागे' : 'पुढे'}`); P.showCtl(); };
  P.seek = (t, play) => { if (!el || !P.cur) return; P.seeking = true; el.currentTime = Math.max(0, t); setTimeout(() => { P.seeking = false; }, 400); if (play !== false) el.play().catch(() => {}); onTime(); };
  P.skipIntro = () => { if (P.cur && P.cur.intro_end) { el.currentTime = P.cur.intro_end; } };
  P.toggleCC = () => { D.set.cc = !D.set.cc; save(); box.querySelector('#vdCCB').classList.toggle('off', !D.set.cc); P.lastCue = -2; onTime(); toast(D.set.cc ? 'सबटायटल चालू' : 'सबटायटल बंद'); };
  P.toggleAudio = () => { D.set.audioOnly = !D.set.audioOnly; save(); box.classList.toggle('aonly', D.set.audioOnly); toast(D.set.audioOnly ? 'फक्त आवाज — स्क्रीन बंद ठेवूनही ऐका' : 'व्हिडिओ परत दिसेल'); if (S.view === 'controls') render(); };
  P.setSpeed = (s) => { D.set.speed = s; save(); if (el) el.playbackRate = s; const b = box && box.querySelector('#vdSpd'); if (b) b.textContent = MR(s) + 'x'; };
  P.cycleSpeed = () => { const L = [0.75, 1, 1.25, 1.5, 2]; const i = L.indexOf(D.set.speed); P.setSpeed(L[(i + 1) % L.length]); fx(`${I('b_clock', 26)}वेग ${MR(D.set.speed)}x`); };
  P.voiceT = () => { D.set.voice = !D.set.voice; save(); if (!D.set.voice) { VD.hush(); el.volume = 1; } fx(`${I('v_dub', 26)}मराठी आवाज ${D.set.voice ? 'चालू' : 'बंद'}`); };
  P.lockUi = (on) => { box.classList.toggle('lockui', on); if (on) { box.querySelector('#vdCtl').classList.remove('show'); toast('स्क्रीन लॉक — उघडण्यासाठी “उघडा” दाबा'); } };
  P.nextEp = () => { const n = P.cur && VD.nextOf(P.cur); if (n) { const full = P.isFull(); P.load(n, 0); if (!full) VD.go('watch', n.id); } };
  P.minimize = () => { if (P.isFull()) { P.exitFull(); return; } if (S.view === 'watch' || S.view === 'step') { VD.back() || VD.home(); } };
  P.expand = () => { if (!P.cur) return; if (S.view !== 'watch') VD.go('watch', P.cur.id); };
  P.close = () => { if (el) { saveHist(true); el.pause(); } VD.hush(); P.cur = null; document.body.classList.remove('vd-hasmini'); if (box) { box.className = 'vd-player off'; if (el) { el.removeAttribute('src'); el.dataset.vid = ''; el.load(); } } };
  P.isFull = () => !!(box && box.classList.contains('full'));
  P.full = async () => {
    if (!P.cur) return; ensure();
    box.classList.add('full'); box.classList.remove('top', 'mini'); P.rot = false;
    try { if (box.requestFullscreen) await box.requestFullscreen(); } catch (e) {}
    let locked = false;
    try { if (screen.orientation && screen.orientation.lock) { await screen.orientation.lock('landscape'); locked = true; } } catch (e) {}
    if (!locked && window.innerHeight > window.innerWidth) { P.rot = true; box.classList.add('rot'); if (document.fullscreenElement) { try { await document.exitFullscreen(); } catch (e) {} } }
    P.showCtl(); VD.onFull && VD.onFull(true);
  };
  P.exitFull = async (fromEvent) => {
    if (!box) return; box.classList.remove('full', 'rot', 'lockui'); P.rot = false; el.style.filter = ''; P.bright = 1;
    try { if (screen.orientation && screen.orientation.unlock) screen.orientation.unlock(); } catch (e) {}
    if (!fromEvent && document.fullscreenElement) { try { await document.exitFullscreen(); } catch (e) {} }
    P.mode(); VD.onFull && VD.onFull(false);
  };
  // कोणत्या पानावर प्लेअर कसा दिसेल
  P.mode = () => {
    if (!box || !P.cur) return;
    if (P.isFull()) return;
    const inMod = !!document.querySelector('#mainView .vd-wrap');
    box.classList.remove('top', 'mini', 'hide', 'nonav');
    if (!inMod) { box.classList.add('off'); document.body.classList.remove('vd-hasmini'); return; }
    box.classList.remove('off');
    if (TOPV.has(S.view) && S.arg === P.cur.id) box.classList.add('top');
    else if (S.view === 'radio' || S.view === 'kidsLock') box.classList.add('hide');
    else { box.classList.add('mini'); if (!document.querySelector('#mainView .vd-nav')) box.classList.add('nonav'); }
    document.body.classList.toggle('vd-hasmini', box.classList.contains('mini') && box.classList.contains('nonav'));
    updPP();
  };
  VD.onMobile = () => { const c = navigator.connection; return !!(c && c.type && c.type !== 'wifi' && c.type !== 'ethernet' && c.type !== 'unknown'); };

  // उघडा / वाजवा
  VD.open = (id, at) => {
    const v = VD.v(id); if (!v) { toast('व्हिडिओ सापडला नाही'); return; }
    if (!VD.allowed(v)) { toast(D.kids.on ? 'हा व्हिडिओ मुलांच्या मोडमध्ये मंजूर नाही' : 'या प्रोफाइलसाठी हा व्हिडिओ वयानुसार उपलब्ध नाही'); return; }
    const same = P.cur && P.cur.id === id;
    VD.go('watch', id);
    if (!same || at != null) P.load(v, at); else if (el && el.paused) el.play().catch(() => {});
  };
  VD.play = (id, at) => VD.open(id, at);

  // ---------- सदस्यत्व, लाईक, नंतर पाहा, डाउनलोड ----------
  VD.sub = (chId) => {
    if (D.subs[chId]) { delete D.subs[chId]; delete D.bell[chId]; toast('सदस्यत्व काढलं'); }
    else { D.subs[chId] = 1; toast('सदस्य झालात ✓'); }
    save(); render();
  };
  VD.bellT = (chId) => { if (!D.subs[chId]) { D.subs[chId] = 1; } D.bell[chId] = D.bell[chId] ? 0 : 1; save(); render(); toast(D.bell[chId] ? 'नवीन व्हिडिओची सूचना चालू' : 'सूचना बंद'); };
  VD.like = (id, k) => {
    if (k > 0) { D.liked[id] = D.liked[id] ? 0 : 1; if (D.liked[id]) delete D.disliked[id]; }
    else { D.disliked[id] = D.disliked[id] ? 0 : 1; if (D.disliked[id]) delete D.liked[id]; }
    if (!D.liked[id]) delete D.liked[id]; if (!D.disliked[id]) delete D.disliked[id];
    save(); render();
  };
  VD.later = (id) => { const i = D.later.indexOf(id); if (i >= 0) { D.later.splice(i, 1); toast('“नंतर पाहा” मधून काढलं'); } else { D.later.unshift(id); toast('“नंतर पाहा” मध्ये ठेवलं ✓'); } save(); render(); VD.closeSheet(); };
  VD.download = async (id) => {
    const v = VD.v(id); if (!v || !media()) return;
    if (D.dl[id]) { if (!confirm('डाउनलोड केलेला व्हिडिओ फोनमधून काढायचा?')) return; await media().del(D.dl[id]); delete D.dl[id]; save(); render(); toast('डाउनलोड काढलं'); return; }
    if (v.mine) { toast('हा तुमचा व्हिडिओ आधीच फोनमध्ये आहे'); return; }
    toast('डाउनलोड सुरू…');
    try {
      const r = await fetch(v.src); if (!r.ok) throw new Error('net');
      const b = await r.blob(); const mid = await media().put(new File([b], v.id + '.mp4', { type: 'video/mp4' }));
      D.dl[id] = mid; save(); render(); toast('डाउनलोड झालं — आता नेटशिवाय पाहता येईल ✓');
    } catch (e) { toast('डाउनलोड झालं नाही — नेट तपासा'); }
  };
  VD.share = async (id, at) => {
    const v = VD.v(id); if (!v) return;
    const txt = `टिटवी चॅनलवर पाहा: "${v.title}" — ${VD.ch(v.ch).name}${at ? ` (${fmt(at)} पासून)` : ''}`;
    VD.sheet('शेअर करा', `<div class="vd-menu">${VD.mi('chat', 'टिटवी चॅटमध्ये पाठवा', `VD.shareTo('${jsq(id)}',${at || 0})`, 'मित्र टॅप करून इथेच पाहतील')}${VD.mi('b_share', 'इतर ॲपमध्ये शेअर', `VD.shareOut('${jsq(txt)}')`)}${VD.mi('b_link', 'मजकूर कॉपी करा', `VD.copy('${jsq(txt)}')`)}</div>`, esc(v.title));
  };
  VD.shareOut = async (txt) => { VD.closeSheet(); try { if (navigator.share) { await navigator.share({ text: txt }); return; } } catch (e) { return; } VD.copy(txt); };
  VD.copy = async (txt) => { VD.closeSheet(); try { await navigator.clipboard.writeText(txt); toast('कॉपी झालं ✓'); } catch (e) { prompt('कॉपी करा:', txt); } };
  // चॅटमध्ये व्हिडिओ कार्ड
  VD.shareTo = (id, at, mode, end) => {
    const v = VD.v(id); if (!v) return;
    const chats = (window.titviChatList && window.titviChatList()) || [];
    if (!chats.length) { toast('आधी एखादी चॅट सुरू करा'); return; }
    VD.sheet(mode === 'together' ? 'कोणासोबत एकत्र पाहायचं?' : 'कोणाला पाठवायचं?', `<div class="vd-menu">${chats.slice(0, 40).map((c) => `<button class="vd-mi" onclick="VD.sendTo('${jsq(c.id)}','${jsq(id)}',${+at || 0},'${mode || ''}',${+end || 0})"><span class="vd-mav">${esc((c.name || '?').slice(0, 2))}</span><span><b>${esc(c.name)}</b></span></button>`).join('')}</div>`, esc(v.title) + (at ? ' • ' + fmt(at) + ' पासून' : ''));
  };
  VD.sendTo = (chatId, id, at, mode, end) => {
    const v = VD.v(id); if (!v || !window.addChatAttachmentTo) return;
    if (v.mine) toast('टीप: तुमचा व्हिडिओ सध्या फक्त तुमच्याच फोनमध्ये चालेल');
    const msg = { type: 'video', video: { id: v.id, title: v.title, ch: VD.ch(v.ch).name, thumb: VD.thumbOf(v), dur: v.dur || 0, mine: v.mine ? 1 : 0 }, at: at || 0, end: end || 0, ts: Date.now(), text: mode === 'together' ? 'चला, एकत्र पाहूया! 🎬' : end ? 'ही क्लिप पाहा' : '' };
    if (mode === 'together') msg.together = 1;
    window.addChatAttachmentTo(chatId, msg);
    VD.closeSheet(); toast(mode === 'together' ? 'आमंत्रण पाठवलं ✓ — त्यांनी टॅप केलं की त्याच वेळेपासून सुरू होईल' : 'पाठवलं ✓');
  };
  VD.cardHtml = (m) => {
    const v = m.video || {}; const data = esc(encodeURIComponent(JSON.stringify({ id: v.id, at: +m.at || 0, end: +m.end || 0, ts: m.ts || 0, tg: m.together ? 1 : 0 })));
    const chip = m.together ? `${I('group', 16)}एकत्र पाहा — सामील व्हा` : m.end ? `${I('m_trim', 16)}क्लिप ${fmt(m.at)}–${fmt(m.end)}` : m.at ? `${I('b_clock', 16)}${fmt(m.at)} पासून पाहा` : `${I('v_play', 16)}टिटवी चॅनल`;
    return `<div class="vd-chatcard ${m.together ? 'tg' : ''}" data-vdcard="${data}" onclick="event.stopPropagation();VD.openCard(this)"><img src="${esc(v.thumb || './img/vd/t_study0.webp')}" alt=""><span class="vd-ccshade"></span><span class="vd-cct"><b>${esc(v.title || 'व्हिडिओ')}</b><small>${esc(v.ch || '')}</small></span><span class="vd-ccchip">${chip}</span><span class="vd-ccplay">${I('b_playw', 42)}</span></div>`;
  };
  VD.openCard = (node) => {
    try {
      const o = JSON.parse(decodeURIComponent(node.dataset.vdcard || '')); const v = VD.v(o.id);
      if (!v) { toast('हा व्हिडिओ फक्त पाठवणाऱ्याच्या फोनमध्ये आहे'); return; }
      let at = +o.at || 0; if (o.tg && o.ts) at += Math.max(0, (Date.now() - o.ts) / 1000); if (v.dur && at > v.dur - 3) at = 0;
      window.openTab && window.openTab('channel');
      setTimeout(() => { VD.open(v.id, at); if (o.end) P.clipEnd = o.end; if (o.tg) toast('एकत्र पाहत आहात — पाठवणाऱ्याच्या वेळेनुसार सुरू'); }, 60);
    } catch (e) { toast('कार्ड उघडलं नाही'); }
  };
  const oldMedia = window.titviMsgMedia;
  window.titviMsgMedia = (m) => (m && m.type === 'video' && m.video ? VD.cardHtml(m) : oldMedia ? oldMedia(m) : '');
  const oldPrev = window.titviMsgPreview;
  window.titviMsgPreview = (m) => (m && m.type === 'video' ? '🎬 ' + ((m.video && m.video.title) || 'व्हिडिओ') : oldPrev ? oldPrev(m) : '');

  // व्हिडिओचा पर्याय मेनू
  VD.vmenu = (id) => {
    const v = VD.v(id); if (!v) return;
    VD.sheet('पर्याय', `<div class="vd-menu">
      ${VD.mi('b_clock', D.later.includes(id) ? '“नंतर पाहा” मधून काढा' : 'नंतर पाहा', `VD.later('${jsq(id)}')`)}
      ${VD.mi('b_download', D.dl[id] ? 'डाउनलोड काढा' : 'डाउनलोड करा', `VD.closeSheet();VD.download('${jsq(id)}')`, v.mine ? '' : 'नेटशिवाय पाहण्यासाठी')}
      ${VD.mi('b_share', 'शेअर करा', `VD.share('${jsq(id)}')`)}
      ${VD.mi('group', 'एकत्र पाहा', `VD.shareTo('${jsq(id)}',0,'together')`)}
      ${VD.mi('m_radio', 'फक्त आवाजात ऐका', `VD.closeSheet();VD.D.set.audioOnly=true;VD.save();VD.open('${jsq(id)}')`)}
      ${v.mine ? '' : VD.mi('lock', 'तक्रार करा', `VD.closeSheet();VD.go('rights','${jsq(id)}')`, 'चुकीची माहिती, कॉपीराईट…')}
    </div>`, esc(v.title));
  };

  // ---------- होम (बोर्ड १) ----------
  const CATS = [['all', 'v_home', 'सगळे'], ['ent', 'l_clap', 'मनोरंजन'], ['शिक्षण', 'l_ebook', 'शिक्षण'], ['शेती', 'l_sprout', 'शेती'], ['course', 'v_course', 'कोर्स'], ['live', 'v_live', 'लाईव्ह'], ['near', 'v_pin', 'जवळचे'], ['व्यवसाय', 'l_tag', 'व्यवसाय'], ['भक्ती', 'm_diya', 'भक्ती'], ['इतिहास', 'cv_fort', 'इतिहास'], ['खाद्य', 'm_kandil', 'खाद्य'], ['तंत्रज्ञान', 'm_phone', 'तंत्रज्ञान'], ['kids', 'v_kids', 'मुलांचे']];
  VD.cat = (k) => {
    if (k === 'ent') { VD.go('ent'); return; } if (k === 'course') { VD.go('courses'); return; } if (k === 'live') { VD.go('live'); return; }
    if (k === 'near') { VD.go('nearby'); return; } if (k === 'kids') { VD.kidsEnter(); return; }
    S.cat = k; render(true);
  };
  VD.nav = (on) => {
    const it = [['home', 'v_home', 'होम', 'VD.home()'], ['explore', 'v_compass', 'एक्सप्लोर', "VD.go('search')"], ['up', 'v_cam', 'टाका', "VD.go('upload')"], ['subs', 'v_subs', 'सदस्यत्व', "VD.go('subs')"], ['you', 'a_you', 'तुमचं', "VD.go('library')"]];
    return `<nav class="vd-nav">${it.map(([k, ic, lab, fn]) => k === 'up' ? `<button class="vd-up" aria-label="व्हिडिओ टाका" onclick="${fn}">${I('v_cam', 34)}</button>` : `<button class="vd-nb ${on === k ? 'on' : ''}" onclick="${fn}">${k === 'you' ? `<img class="vd-av" src="./img/vd/a_you.webp" alt="" style="width:28px;height:28px${on === k ? ';box-shadow:0 0 0 2.5px #fb923c' : ''}">` : I(ic, 28)}<span>${lab}</span>${on === k ? '<i></i>' : ''}</button>`).join('')}</nav>`;
  };
  V.home = () => {
    const unread = VD.list((v) => D.bell[v.ch] && v.ago < 48 && !D.hist[v.id]).length;
    const head = `<div class="vd-hhead">${VD.wbtn('b_back', 'मागे', "openTab('chats')", 42)}${I('v_play', 36)}<div class="vd-ht"><h1>टिटवी <span class="vd-gt">चॅनल</span></h1><small>पाहा • शिका • आपल्या भाषेत</small></div>${VD.wbtn('b_search', 'शोधा', "VD.go('search')", 42)}<span class="vd-bellw">${VD.wbtn('b_bell', 'सूचना', 'VD.notifs()', 42)}${unread ? `<i>${MR(unread)}</i>` : ''}</span></div>`;
    const cats = `<div class="vd-chips">${CATS.map(([k, ic, l]) => VD.chip(ic, l, S.cat === k, `VD.cat('${k}')`)).join('')}</div>`;
    const flt = (v) => !v.ent && (S.cat === 'all' || v.cat === S.cat);
    const cont = VD.list((v) => D.hist[v.id] && !D.hist[v.id].done && D.hist[v.id].pos > 3).sort((a, b) => D.hist[b.id].at - D.hist[a.id].at).slice(0, 8);
    const contH = cont.length ? VD.sec('b_clock', 'पुढे पाहत राहा', VD.all_("VD.go('list','hist')", 'सर्व')) + `<div class="vd-row">${cont.map((v) => { const left = Math.max(0, (v.dur || 0) - D.hist[v.id].pos); const extra = v.course ? ` • कोर्स ${MR(v.lesson)}/${MR((DATA.courses.find((c) => c.id === v.course) || { lessons: [] }).lessons.length)}` : v.steps ? ' • स्टेप मोड' : ''; return `<div class="vd-vcard" style="width:196px">${VD.thumb(v, 196, 110, { nob: 1 })}<b onclick="VD.open('${jsq(v.id)}')">${esc(v.title)}</b><small class="or">${fmt(left)} बाकी${extra}</small></div>`; }).join('')}</div>` : '';
    const pool = VD.list(flt).sort((a, b) => (D.hist[a.id] ? 1 : 0) - (D.hist[b.id] ? 1 : 0) || a.ago - b.ago);
    const feat = pool.find((v) => !D.hist[v.id]) || pool[0];
    let featH = '';
    if (feat) {
      const c = VD.ch(feat.ch);
      featH = VD.sec('flame', S.cat === 'all' ? 'तुमच्यासाठी आज' : esc(S.cat)) + `<div class="vd-feat">${VD.thumb(feat, 358, 201, { badge: `${feat.ago < 72 ? '<span class="vd-badge g">नवीन</span>' : ''}${feat.quiz ? `<span class="vd-badge r">${I('l_target', 14)}क्विझ${feat.notesText ? ' + नोट्स' : ''}</span>` : ''}` })}
        <div class="vd-fmeta">${VD.avatar(c, 40, '#22c55e')}<div onclick="VD.open('${jsq(feat.id)}')"><b>${esc(feat.title)}</b><small>${esc(c.name)} ${VD.badge(c)} ${c.badge ? `<span class="vd-gr">${esc(c.badge)}</span>` : ''} • ${num(feat.views)} व्ह्यूज • ${ago(feat.ago)}</small></div><button class="vd-more" aria-label="पर्याय" onclick="VD.vmenu('${jsq(feat.id)}')">${I('b_more', 22)}</button></div>
        <div class="vd-pills">${feat.summary && feat.summary.length ? `<button class="vd-pill" onclick="VD.go('ask','${jsq(feat.id)}')">${I('ai', 18)}AI सारांश</button>` : ''}${feat.cc && feat.cc.length ? `<button class="vd-pill" onclick="VD.D.set.voice=true;VD.save();VD.open('${jsq(feat.id)}')">${I('v_dub', 18)}मराठी आवाज</button>` : ''}<button class="vd-pill" onclick="VD.D.set.audioOnly=true;VD.save();VD.open('${jsq(feat.id)}')">${I('x_phones', 18)}फक्त आवाज</button></div></div>`;
    }
    const subsC = VD.chans().filter((c) => D.subs[c.id]);
    const subsH = VD.sec('v_subs', 'तुमचे चॅनल', VD.all_("VD.go('subs')", 'सर्व')) + (subsC.length ? `<div class="vd-row tight">${subsC.map((c) => { const live = DATA.live && DATA.live.ch === c.id; const fresh = VD.list((v) => v.ch === c.id && v.ago < 48 && !D.hist[v.id]).length; return `<button class="vd-subc" onclick="VD.go('channel','${jsq(c.id)}')">${VD.avatar(c, 58, live ? '#ef4444' : fresh ? '#fb923c' : '')}<span>${esc(c.short || c.name)}</span>${live ? '<em>आज लाईव्ह</em>' : ''}</button>`; }).join('')}</div>` : `<div class="vd-hint">चॅनलचे सदस्य व्हा — त्यांचे नवीन व्हिडिओ इथे दिसतील</div>`);
    const L = DATA.live; let liveH = '';
    if (L && VD.allowed({ rating: 'U' })) {
      const c = VD.ch(L.ch); const rk = 'live_' + today();
      liveH = VD.sec('v_live', 'आज लाईव्ह') + `<div class="vd-livec" onclick="VD.go('live')">${I('v_live', 50)}<span><b>${esc(L.title)}</b><small>${esc(c.short)} • आज संध्या ${MR(L.hour - 12)} वा.</small></span><button class="vd-rem ${D.reminders[rk] ? 'on' : ''}" onclick="event.stopPropagation();VD.remind('${rk}')">${I(D.reminders[rk] ? 'b_check' : 'b_bell', 18)}${D.reminders[rk] ? 'आठवण ठेवली' : 'आठवण'}</button></div>`;
    }
    const courses = DATA.courses.filter((c) => S.cat === 'all' || VD.ch(c.ch).cat === S.cat);
    const courseH = courses.length ? VD.sec('v_course', 'शिकण्यासाठी कोर्स', VD.all_("VD.go('courses')", 'सर्व')) + `<div class="vd-row">${courses.map((c) => VD.courseCard(c)).join('')}</div>` : '';
    const near = VD.list((v) => { const c = VD.ch(v.ch); return c.km > 0 && c.place === D.place && !v.ent; });
    const nearH = near.length && (S.cat === 'all' || S.cat === 'near') ? VD.sec('v_pin', `जवळचे — ${esc(D.place)}`, VD.all_("VD.go('nearby')", 'नकाशा')) + near.slice(0, 3).map((v) => VD.vrow(v, { meta: `${esc(VD.ch(v.ch).name)} ${VD.trust(VD.ch(v.ch))} • ${MR(VD.ch(v.ch).km)} किमी • ${num(v.views)} व्ह्यूज` })).join('') : '';
    const shown = new Set([feat && feat.id].concat(cont.map((v) => v.id)).concat(near.map((v) => v.id)));
    const more = pool.filter((v) => !shown.has(v.id)).slice(0, 12);
    const moreH = more.length ? VD.sec('v_play', 'आणखी पाहा') + more.map((v) => VD.vrow(v)).join('') : (!feat ? VD.empty('v_play', 'या प्रकारात अजून व्हिडिओ नाहीत', 'पहिला व्हिडिओ तुम्हीच टाका!', `<button class="vd-btn" onclick="VD.go('upload')">${I('v_cam', 22)}व्हिडिओ टाका</button>`) : '');
    return head + cats + contH + featH + subsH + liveH + courseH + nearH + moreH + VD.nav('home');
  };
  VD.courseCard = (c) => {
    const p = VD.courseProg(c);
    return `<button class="vd-course" onclick="VD.go('course','${jsq(c.id)}')"><span class="vd-cth"><img src="${esc(ip(c.thumb === 't_study' ? 't_study0' : c.thumb))}" alt=""><span class="vd-badge d">${I('v_course', 14)}${MR(c.lessons.length)} धडे${c.cert ? ' • प्रमाणपत्र' : ''}</span>${c.thumb === 't_study' ? `<span class="vd-board">व्याकरण</span>` : ''}</span><b>${esc(c.title)}</b><span class="vd-cprog"><span><i style="width:${p.pct}%"></i></span>${p.pct ? MR(p.pct) + '%' : 'सुरू करा'}</span></button>`;
  };
  VD.courseProg = (c) => {
    const done = c.lessons.filter((id) => D.hist[id] && D.hist[id].done).length;
    return { done, total: c.lessons.length, pct: Math.round((done / c.lessons.length) * 100) };
  };
  VD.remind = (k) => {
    if (D.reminders[k]) { delete D.reminders[k]; save(); render(); toast('आठवण काढली'); return; }
    D.reminders[k] = 1; save(); render();
    try { if (window.Notification && Notification.permission === 'default') Notification.requestPermission(); } catch (e) {}
    toast('आठवण ठेवली ✓ — ॲप चालू असताना वेळ झाली की सांगू');
  };
  // वेळ झाली का? (ॲप चालू असताना)
  setInterval(() => {
    const L = DATA.live; if (!L) return; const k = 'live_' + today();
    if (D.reminders[k] === 1 && new Date().getHours() >= L.hour) {
      D.reminders[k] = 2; save(); toast(`लाईव्ह सुरू होण्याची वेळ: ${L.title}`);
      try { if (window.Notification && Notification.permission === 'granted') new Notification('टिटवी चॅनल — लाईव्ह', { body: L.title }); } catch (e) {}
    }
  }, 60000);
  VD.notifs = () => {
    const list = VD.list((v) => D.subs[v.ch] && v.ago < 24 * 7).sort((a, b) => a.ago - b.ago).slice(0, 15);
    VD.sheet('सूचना', list.length ? `<div class="vd-menu">${list.map((v) => `<button class="vd-mi" onclick="VD.closeSheet();VD.open('${jsq(v.id)}')">${VD.avatar(VD.ch(v.ch), 36)}<span><b>${esc(VD.ch(v.ch).short)}: ${esc(v.title)}</b><small>${ago(v.ago)} • ${D.hist[v.id] ? 'पाहिलेला' : 'नवीन'}</small></span></button>`).join('')}</div>` : VD.empty('b_bell', 'नवीन सूचना नाहीत', 'चॅनलच्या 🔔 बटणाने सूचना चालू करा'), 'तुमच्या सदस्य चॅनलचे नवीन व्हिडिओ');
  };

  // ---------- व्हिडिओ पान (बोर्ड २) ----------
  V.watch = (id) => {
    const v = VD.v(id); if (!v) return VD.empty('v_play', 'व्हिडिओ सापडला नाही', '', `<button class="vd-btn" onclick="VD.home()">होम</button>`);
    const c = VD.ch(v.ch);
    const kidsM = D.kids.on;
    const ci = P.cur && P.cur.id === id ? P.chapterAt(el ? el.currentTime : 0) : -1;
    const chNow = v.chapters && v.chapters.length ? `<div class="vd-chnow" id="vdChNow">${ci >= 0 ? `${I('b_note', 16)}अध्याय ${MR(ci + 1)} • ${esc(v.chapters[ci][1])}` : `${I('b_note', 16)}${MR(v.chapters.length)} अध्याय`}</div>` : '';
    const likes = Math.round((v.views || 0) / 20) + (D.liked[id] ? 1 : 0);
    const act = (ill, label, on, fn, hl) => `<button class="vd-act ${on ? 'on' : ''}" onclick="${fn}">${I(ill, 26)}<span>${label}</span>${hl ? '<i></i>' : ''}</button>`;
    const actions = kidsM ? '' : `<div class="vd-acts"><div class="vd-likeg"><button class="vd-act ${D.liked[id] ? 'on' : ''}" onclick="VD.like('${jsq(id)}',1)">${I('v_like', 26)}<span>${num(likes)}</span></button><button class="vd-act ${D.disliked[id] ? 'on' : ''}" onclick="VD.like('${jsq(id)}',-1)" aria-label="नापसंत">${I('v_dislike', 26)}</button></div>${act('b_share', 'शेअर', 0, `VD.share('${jsq(id)}',VD.P.el().currentTime)`)}${v.mine ? '' : act('b_download', D.dl[id] ? 'डाउनलोड झालं' : 'डाउनलोड', D.dl[id], `VD.download('${jsq(id)}')`)}${act('m_trim', 'क्लिप', 0, `VD.clip('${jsq(id)}')`)}${act('bmk', D.later.includes(id) ? 'सेव्ह झालं' : 'सेव्ह', D.later.includes(id), `VD.later('${jsq(id)}')`)}${act('group', 'एकत्र', 0, `VD.go('together','${jsq(id)}')`)}</div>`;
    const chRow = kidsM ? '' : `<div class="vd-chrowx">${VD.avatar(c, 44)}<div onclick="VD.go('channel','${jsq(c.id)}')"><b>${esc(c.name)} ${VD.badge(c, 16)}</b><small>${c.badge ? esc(c.badge) + ' • ' : ''}${num(c.subs + (D.subs[c.id] && !c.mine ? 1 : 0))} सदस्य</small></div>${c.mine ? `<button class="vd-subb on" onclick="VD.go('studio')">${I('v_chart', 18)}स्टुडिओ</button>` : `<button class="vd-subb ${D.subs[c.id] ? 'on' : ''}" onclick="VD.sub('${jsq(c.id)}')">${D.subs[c.id] ? I('b_check', 18) + 'सदस्य' : 'सदस्य व्हा'}</button>${VD.wbtn(D.bell[c.id] ? 'b_bell' : 'b_bell', 'सूचना', `VD.bellT('${jsq(c.id)}')`, 38)}`}</div>`;
    const tools = [];
    if (!kidsM) tools.push(`<button class="vd-tool" onclick="VD.go('ask','${jsq(id)}')">${I('ai', 40)}<b>व्हिडिओला विचारा</b><small>${v.cc && v.cc.length ? 'उत्तर याच व्हिडिओतून' : 'सबटायटल जोडल्यावर'}</small></button>`);
    if (v.summary && v.summary.length) tools.push(`<button class="vd-tool" onclick="VD.summary('${jsq(id)}')">${I('m_lyrics', 40)}<b>AI सारांश</b><small>३० सेकंदात मुद्दे</small></button>`);
    if (v.quiz && v.quiz.length) tools.push(`<button class="vd-tool" onclick="VD.quizAll('${jsq(id)}')">${I('l_target', 40)}<b>क्विझ • ${MR(v.quiz.length)} प्रश्न</b><small>व्हिडिओमध्ये येतील</small></button>`);
    if (!kidsM) tools.push(`<button class="vd-tool" onclick="VD.go('notes','${jsq(id)}')">${I(v.notesText ? 'l_pdf' : 'l_note', 40)}<b>${v.notesText ? 'नोट्स' : 'माझ्या नोट्स'}</b><small>${v.notesText ? 'चॅनलच्या नोट्स + तुमच्या' : 'वेळेवर नोट लिहा'}</small></button>`);
    const stepH = v.steps ? `<div class="vd-card vd-stepc">${I('v_step', 40)}<span><b>स्टेप मोड</b><small>प्रत्येक पायरीनंतर व्हिडिओ थांबेल • ${MR(v.steps.length)} पायऱ्या</small></span>${VD.sw(D.set.step, 'VD.toggleStep()', 'स्टेप मोड')}</div>` : '';
    const prod = v.product ? `<div class="vd-card vd-prod">${I('l_tag', 44)}<span><b>${esc(v.product.title)}</b><small><s>₹${MR(v.product.mrp)}</s> <em>₹${MR(v.product.price)}</em> • ${MR(Math.round((1 - v.product.price / v.product.mrp) * 100))}% सूट</small></span><button class="vd-btn sm" onclick="VD.contact('${jsq(v.ch)}')">${I('b_link', 18)}संपर्क</button></div>` : '';
    const chs = v.chapters && v.chapters.length ? VD.sec('b_note', 'अध्याय', `<span class="vd-cnt">${MR(v.chapters.length)} भाग</span>`) + `<div class="vd-chlist">${v.chapters.map((x, i) => { const end = v.chapters[i + 1] ? v.chapters[i + 1][0] : v.dur; return `<button class="vd-chrow ${i === ci ? 'on' : ''}" onclick="VD.P.seek(${x[0]})"><span class="n">${MR(i + 1)}</span><span><b>${esc(x[1])}</b><small>${fmt(x[0])} • ${fmt(end - x[0])}</small></span></button>`; }).join('')}</div>` : '';
    const cm = VD.commentsOf ? VD.commentsOf(id) : [];
    const top = cm[0];
    const cmH = kidsM ? '' : VD.sec('chat', 'लोक काय म्हणतात', VD.all_(`VD.go('comments','${jsq(id)}')`, `कमेंट्स ${MR(cm.length)}`)) + `<button class="vd-cmprev" onclick="VD.go('comments','${jsq(id)}')">${top ? `<img class="vd-av" src="${esc(ip(top.av || 'a_you'))}" alt="" style="width:32px;height:32px">${top.t != null ? `<em>${fmt(top.t)}</em>` : ''}<span>${esc(top.text)}</span>` : `${I('chat', 28)}<span>पहिली कमेंट लिहा</span>`}</button>`;
    const nx = VD.nextOf(v);
    const rel = VD.list((x) => x.id !== id && (!nx || x.id !== nx.id) && !x.ent && (x.ch === v.ch || x.cat === v.cat)).slice(0, 6);
    const nextH = VD.sec('v_play', 'पुढे पाहा', `<span class="vd-auto">आपोआप ${VD.sw(v.ent === 'series' ? D.set.autoEp : D.set.autoNext, `VD.toggleAuto('${v.ent === 'series' ? 'autoEp' : 'autoNext'}')`, 'आपोआप पुढचा')}</span>`) + (nx ? VD.vrow(nx, { meta: `${esc(VD.ch(nx.ch).short)} • ${nx.course ? 'पुढचा धडा' : nx.series ? 'पुढचा भाग' : 'पुढे'} • ${fmt(nx.dur)}` }) : '') + rel.map((x) => VD.vrow(x)).join('');
    const tags = v.tags ? ` • <span class="vd-tag">${esc(v.tags)}</span>` : '';
    const stuck = !kidsM && v.cc && v.cc.length ? `<button class="vd-stuck" onclick="VD.stuck('${jsq(id)}')">${I('v_q', 20)}हे समजलं नाही?</button>` : '';
    return `<div class="vd-pspace"></div>${chNow}<div class="vd-wt"><h2>${esc(v.title)}</h2><small>${num(v.views)} व्ह्यूज • ${ago(v.ago)}${tags}${v.rating && v.rating !== 'U' ? ` • <span class="vd-age">${esc(v.rating)}</span>` : ''}</small>${v.desc ? `<p class="vd-desc" onclick="this.classList.toggle('open')">${esc(v.desc)}</p>` : ''}</div>${actions}${stuck}${chRow}${tools.length ? `<div class="vd-tools">${tools.join('')}</div>` : ''}${stepH}${prod}${chs}${cmH}${nextH}`;
  };
  VD.after.watch = () => { P.lastCh = -2; };
  VD.toggleAuto = (k) => { D.set[k] = !D.set[k]; save(); render(); };
  VD.toggleStep = () => { D.set.step = !D.set.step; save(); render(); toast(D.set.step ? 'स्टेप मोड चालू — प्रत्येक पायरीनंतर थांबेल' : 'स्टेप मोड बंद'); };
  VD.contact = (chId) => {
    const c = VD.ch(chId); const ph = c.phone || '';
    VD.sheet('संपर्क', `<div class="vd-menu">${ph ? VD.mi('m_phone', 'कॉल करा', `location.href='tel:${jsq(ph)}'`, ph) : ''}${VD.mi('chat', 'चॅनलला संदेश', `VD.closeSheet();VD.toast('संदेश सुविधा सर्व्हर जोडल्यावर — सध्या कॉल करा')`)}</div>`, esc(c.name) + ' • सावधान: आगाऊ पैसे पाठवू नका');
  };
  VD.stuck = (id) => {
    const t = el ? el.currentTime : 0; const v = VD.v(id); if (!v) return;
    (D.stuck[id] = D.stuck[id] || []).push(Math.round(t)); save();
    VD.sheet('हे समजलं नाही?', `<div class="vd-menu">${VD.mi('b_prev', '१५ सेकंद मागे जाऊन परत पाहा', `VD.closeSheet();VD.P.seek(Math.max(0,VD.P.el().currentTime-15))`)}${VD.mi('ai', 'व्हिडिओला विचारा', `VD.closeSheet();VD.go('ask','${jsq(id)}')`, 'याच भागाबद्दल प्रश्न')}${VD.mi('v_q', 'कमेंटमध्ये प्रश्न लिहा', `VD.closeSheet();VD.go('comments','${jsq(id)}')`)}</div>`, `${fmt(t)} वर नोंद केली — ${v.mine ? 'तुमच्या स्टुडिओत दिसेल' : 'निर्मात्याला कळेल (सर्व्हर जोडल्यावर)'}`);
  };
  VD.clip = (id) => {
    const v = VD.v(id); if (!v || !el) return; const t = Math.floor(el.currentTime); const d = Math.floor(v.dur || el.duration || 60);
    const a = Math.max(0, t - 10), b = Math.min(d, a + 30);
    VD.sheet('क्लिप कापा', `<div class="vd-form"><label>सुरुवात <b id="vdCa">${fmt(a)}</b><input type="range" id="vdCsa" min="0" max="${d}" value="${a}" oninput="document.getElementById('vdCa').textContent=VD.fmt(this.value)"></label><label>शेवट <b id="vdCb">${fmt(b)}</b><input type="range" id="vdCsb" min="0" max="${d}" value="${b}" oninput="document.getElementById('vdCb').textContent=VD.fmt(this.value)"></label><small class="vd-note">क्लिप जास्तीत जास्त ६० सेकंदांची • चॅट किंवा गटात पाठवा — ते तेवढाच भाग पाहतील</small><button class="vd-cta" onclick="VD.clipSend('${jsq(id)}')">${I('chat', 26)}चॅटमध्ये पाठवा</button></div>`, esc(v.title));
  };
  VD.clipSend = (id) => {
    let a = +document.getElementById('vdCsa').value, b = +document.getElementById('vdCsb').value;
    if (b <= a) { toast('शेवट सुरुवातीनंतर हवा'); return; } if (b - a > 60) b = a + 60;
    VD.shareTo(id, a, 'clip', b);
  };
  // क्लिप संपली की थांबा
  setInterval(() => { if (P.clipEnd && el && P.cur && el.currentTime >= P.clipEnd) { el.pause(); P.clipEnd = 0; toast('क्लिप संपली'); } }, 400);

  // ---------- प्लेअर सेटिंग्ज (बोर्ड ३) ----------
  VD.controls = () => {
    const s = D.set; const v = P.cur;
    const sp = [0.75, 1, 1.25, 1.5, 2];
    const row = (ill, t, sub, right) => `<div class="vd-srow">${I(ill, 34)}<span><b>${t}</b><small>${sub}</small></span>${right}</div>`;
    const sleep = P.sleepAt ? MR(Math.max(1, Math.round((P.sleepAt - Date.now()) / 60000))) + ' मि. बाकी' : P.sleepEp ? 'भाग संपल्यावर' : 'बंद';
    VD.sheet('प्लेअर सेटिंग्ज', `<div class="vd-sgrid">
      ${row('b_clock', 'वेग', MR(s.speed) + 'x', '')}
      <div class="vd-speeds">${sp.map((x) => `<button class="${s.speed === x ? 'on' : ''}" onclick="VD.P.setSpeed(${x});VD.controls()">${MR(x)}x</button>`).join('')}</div>
      ${row('v_hd', 'गुणवत्ता', v && v.mine ? 'मूळ गुणवत्ता (फोनमधली फाईल)' : '३६०p • कमी डेटा', '')}
      ${v && v.cc && v.cc.length ? row('v_cc', 'सबटायटल', s.cc ? 'मराठी ✓' : 'बंद', VD.sw(s.cc, 'VD.P.toggleCC();VD.controls()', 'सबटायटल')) : row('v_cc', 'सबटायटल', 'या व्हिडिओला सबटायटल नाहीत', '')}
      ${v && v.cc && v.cc.length ? `<div class="vd-speeds">${[['s', 'लहान'], ['m', 'मध्यम'], ['l', 'मोठी']].map(([k, l]) => `<button class="${s.ccSize === k ? 'on' : ''}" onclick="VD.D.set.ccSize='${k}';VD.save();VD.controls()">${l} अक्षरं</button>`).join('')}</div>` : ''}
      ${row('v_dub', 'मराठी आवाज (वाचून दाखवा)', 'सबटायटल फोनच्या मराठी आवाजात ऐका', VD.sw(s.voice, `VD.D.set.voice=!VD.D.set.voice;VD.save();if(!VD.D.set.voice)VD.hush();VD.controls()`, 'मराठी आवाज'))}
      ${row('x_phones', 'फक्त आवाज', 'चित्र बंद — स्क्रीन बंद ठेवूनही ऐका', VD.sw(s.audioOnly, 'VD.P.toggleAudio();VD.controls()', 'फक्त आवाज'))}
      ${v && v.steps ? row('v_step', 'स्टेप मोड', 'पायरी-पायरीने', VD.sw(s.step, 'VD.toggleStep();VD.controls()', 'स्टेप मोड')) : ''}
      ${row('m_sleep', 'झोप टायमर', sleep, '')}
      <div class="vd-speeds">${[[0, 'बंद'], [15, '१५ मि.'], [30, '३० मि.'], [60, '१ तास'], ['ep', 'भाग संपल्यावर']].map(([k, l]) => `<button onclick="VD.sleep('${k}')">${l}</button>`).join('')}</div>
      ${row('mic', 'बोलून चालवा', '“थांब”, “चालू”, “पुढे”, “मागे”', `<button class="vd-btn sm" onclick="VD.voiceCtl()">${I('mic', 18)}बोला</button>`)}
      ${v ? row('m_trim', 'क्लिप कापा', 'चॅट / गटात पाठवा', `<button class="vd-btn sm" onclick="VD.clip('${jsq(v.id)}')">कापा</button>`) : ''}
      ${row('b_download', 'Wi-Fi वर आपोआप डाउनलोड', '“नंतर पाहा” व कोर्सचे पुढचे ३ व्हिडिओ', VD.sw(s.wifiDl, 'VD.D.set.wifiDl=!VD.D.set.wifiDl;VD.save();VD.controls();VD.autoDl()', 'आपोआप डाउनलोड'))}
      ${row('v_course', 'आपोआप पुढचा व्हिडिओ', 'कोर्समधला पुढचा धडा', VD.sw(s.autoNext, 'VD.D.set.autoNext=!VD.D.set.autoNext;VD.save();VD.controls()', 'आपोआप पुढचा'))}
    </div>`);
  };
  VD.sleep = (k) => {
    P.sleepAt = 0; P.sleepEp = false;
    if (k === 'ep') { P.sleepEp = true; toast('हा व्हिडिओ संपल्यावर थांबेल'); }
    else if (+k) { P.sleepAt = Date.now() + (+k) * 60000; toast(MR(k) + ' मिनिटांनी थांबेल'); }
    else toast('झोप टायमर बंद');
    VD.controls();
  };
  VD.voiceCtl = () => {
    VD.closeSheet();
    VD.listen((t) => {
      if (/थांब|बंद|pause|stop/i.test(t)) { el && el.pause(); toast('थांबवलं'); }
      else if (/पुढ|next/i.test(t)) { if (D.set.step && P.cur && P.cur.steps) { el.play(); } else P.skip(10); }
      else if (/मागे|परत|back/i.test(t)) { if (D.set.step && P.cur && P.cur.steps && P.stepStop >= 0) P.seek(P.cur.steps[P.stepStop].t); else P.skip(-10); }
      else if (/चालू|सुरू|play/i.test(t)) { el && el.play(); }
      else toast(`“${t}” — समजलं नाही`);
    }, '“थांब”, “चालू”, “पुढे”, “मागे / परत दाखव”');
  };
  // Wi-Fi वर पुढचे व्हिडिओ आपोआप डाउनलोड
  VD.autoDl = async () => {
    if (!D.set.wifiDl || !navigator.onLine || VD.onMobile() || !media()) return;
    const ids = D.later.slice(0, 3);
    DATA.courses.forEach((c) => { const nx = c.lessons.find((id) => D.hist[c.lessons[0]] && !(D.hist[id] && D.hist[id].done)); if (nx) ids.push(nx); });
    for (const id of ids.slice(0, 3)) {
      const v = VD.v(id); if (!v || v.mine || D.dl[id]) continue;
      try { const r = await fetch(v.src); if (!r.ok) continue; const b = await r.blob(); D.dl[id] = await media().put(new File([b], id + '.mp4', { type: 'video/mp4' })); save(); } catch (e) {}
    }
  };

  // ---------- सुरुवात ----------
  window.renderVideoModule = function () {
    S.stack = []; S.arg = null; S.view = D.kids.on ? 'kids' : 'home';
    render(true);
    setTimeout(VD.autoDl, 3000);
    return true;
  };
  window.vdOnTab = (t) => {
    if (t === 'channel') return;
    VD.closeSheet(); const o = document.getElementById('vdOverlay'); if (o) o.remove();
    if (el && !el.paused) el.pause(); VD.hush(); if (box) box.classList.add('off'); document.body.classList.remove('vd-hasmini');
    if (VD.LV && VD.LV.rec) VD.liveEnd(false);
  };
  document.addEventListener('click', (e) => {
    if (e.target.closest && e.target.closest('[data-tab]')) { document.body.classList.remove('vd-full'); VD.closeSheet(); if (el && !el.paused) el.pause(); VD.hush(); if (box) box.classList.add('off'); }
  }, true);
})();

;
/* ===== video-learn.js ===== */
// टिटवी चॅनल — शिकण्याचे भाग: व्हिडिओमधली क्विझ, व्हिडिओला विचारा + सारांश, नोट्स व फ्लॅशकार्ड्स,
// कोर्स व प्रमाणपत्र, स्टेप मोड, वेळेवरच्या कमेंट्स, एकत्र पाहा
(function () {
  const VD = window.VD; if (!VD) return;
  const { esc, jsq, MR, I, ip, toast, fmt, num, today, DATA } = VD;
  const D = VD.D, S = VD.S, V = VD.V, P = VD.P;
  const save = () => VD.save();
  const LET = ['अ', 'ब', 'क', 'ड', 'इ', 'ई'];

  // सलग दिवस
  VD.streakTick = () => {
    const t = today(); if (D.streak.last === t) return;
    const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
    D.streak.n = D.streak.last === y ? D.streak.n + 1 : 1; D.streak.last = t; save();
  };
  VD.onDone = (v) => { VD.streakTick(); if (v.course) { const c = DATA.courses.find((x) => x.id === v.course); if (c && VD.courseProg(c).done === c.lessons.length && !(D.course[c.id] && D.course[c.id].cert)) toast('सगळे धडे पूर्ण! आता अंतिम चाचणी देऊन प्रमाणपत्र मिळवा'); } };

  // ---------- व्हिडिओमधली क्विझ (बोर्ड ४) ----------
  let QZ = null; // {vid, qi, left, timer, picked, mode, list, i, score}
  function qHtml() {
    const v = VD.v(QZ.vid); const q = (QZ.list ? QZ.list[QZ.i] : v.quiz[QZ.qi]); const qv = QZ.list ? VD.v(QZ.list[QZ.i].vid) : v;
    const n = QZ.list ? QZ.list.length : v.quiz.length; const k = QZ.list ? QZ.i : QZ.qi;
    const picked = QZ.picked; const done = picked != null;
    const opts = q.opts.map((o, i) => {
      let cls = ''; if (done) { if (i === q.c) cls = 'ok'; else if (i === picked) cls = 'bad'; else cls = 'dim'; }
      return `<button class="vd-qo ${cls}" ${done ? 'disabled' : ''} onclick="VD.qPick(${i})"><span class="l">${LET[i]}</span><span>${esc(o)}</span>${done && i === q.c ? I('b_check', 22) : ''}</button>`;
    }).join('');
    const right = done && picked === q.c;
    const res = done ? `<div class="vd-qres ${right ? 'ok' : 'bad'}"><b>${picked === -1 ? 'वेळ संपली' : right ? 'बरोबर!' : 'चुकलं'}</b><p>${esc(q.exp || '')}</p>${q.ref != null && !QZ.list ? `<button class="vd-link" onclick="VD.qGo(${q.ref})">${I('b_clock', 16)}हे ${fmt(q.ref)} वर समजावलं आहे — तिथे जा</button>` : ''}</div>
      <div class="vd-qbtns"><button class="vd-ghost" onclick="VD.say(${JSON.stringify(esc((right ? 'बरोबर! ' : 'बरोबर उत्तर: ' + q.opts[q.c] + '. ') + (q.exp || '')))})">${I('m_speaker', 24)}स्पष्टीकरण ऐका</button><button class="vd-cta" onclick="VD.qNext()">${I('v_play', 26)}${QZ.list ? (QZ.i + 1 < QZ.list.length ? 'पुढचा प्रश्न' : 'निकाल पाहा') : 'पुढे पाहा'}</button></div>
      <div class="vd-qstats"><span>${I('m_trophy', 26)}<b>${MR(D.points)}</b><small>तुमचे गुण</small></span><span>${I('flame', 26)}<b>${MR(D.streak.n || 1)} दिवस</b><small>सलग शिकलात</small></span></div>
      <small class="vd-note">चुकलेले प्रश्न आपोआप “माझ्या नोट्स → उजळणी” मध्ये जातात</small>` : '';
    return `<div class="vd-quiz"><div class="vd-qhead">${I('v_q', 52)}<span><b>क्विझ वेळ!</b><small>${QZ.list ? esc(QZ.title || 'सराव चाचणी') : `व्हिडिओ ${fmt(q.t)} वर थांबला आहे`}</small></span>${done ? '' : `<span class="vd-ring" style="--k:${(QZ.left / 20) * 360}deg"><b id="vdQL">${fmt(QZ.left)}</b></span>`}</div>
      <div class="vd-qmeta"><span>प्रश्न ${MR(k + 1)} / ${MR(n)}${qv ? ' • ' + esc((qv.chapters && qv.chapters[P.chapterAt(q.t)] || [0, qv.cat])[1]) : ''}</span><em>+१० गुण</em></div>
      <h3>${esc(q.q)}</h3><div class="vd-qopts">${opts}</div>${res}</div>`;
  }
  function qShow() { VD.overlay(qHtml(), 'quizov'); }
  function qTick() {
    clearInterval(QZ && QZ.timer); if (!QZ) return;
    QZ.timer = setInterval(() => {
      if (!QZ || QZ.picked != null) { clearInterval(QZ && QZ.timer); return; }
      QZ.left--; const l = document.getElementById('vdQL'); if (l) { l.textContent = fmt(QZ.left); l.parentNode.style.setProperty('--k', (QZ.left / 20) * 360 + 'deg'); }
      if (QZ.left <= 0) { clearInterval(QZ.timer); QZ.picked = -1; qShow(); }
    }, 1000);
  }
  VD.quizOpen = (vid, qi) => {
    const v = VD.v(vid); if (!v || !v.quiz || !v.quiz[qi]) return;
    QZ = { vid, qi, left: 20, picked: null };
    VD.onOvClose = () => { clearInterval(QZ && QZ.timer); QZ = null; };
    qShow(); qTick();
  };
  VD.quizAll = (vid, list, title) => {
    const v = VD.v(vid);
    const L = list || ((v && v.quiz) || []).map((q) => Object.assign({ vid }, q));
    if (!L.length) { toast('या व्हिडिओत क्विझ नाही'); return; }
    if (P.el && !list) { try { P.el().pause(); } catch (e) {} }
    QZ = { vid: vid || L[0].vid, list: L, i: 0, left: 20, picked: null, score: 0, title };
    VD.onOvClose = () => { clearInterval(QZ && QZ.timer); QZ = null; };
    qShow(); qTick();
  };
  VD.qPick = (i) => {
    if (!QZ || QZ.picked != null) return;
    clearInterval(QZ.timer); QZ.picked = i;
    const q = QZ.list ? QZ.list[QZ.i] : VD.v(QZ.vid).quiz[QZ.qi]; const vid = QZ.list ? q.vid : QZ.vid; const qi = QZ.list ? (VD.v(vid).quiz || []).findIndex((x) => x.q === q.q) : QZ.qi;
    const ok = i === q.c;
    if (ok) { D.points += 10; if (QZ.list) QZ.score++; }
    else if (!D.miss.some((m) => m.vid === vid && m.qi === qi)) D.miss.unshift({ vid, qi, at: Date.now() });
    if (ok) D.miss = D.miss.filter((m) => !(m.vid === vid && m.qi === qi));
    if (!QZ.final) D.quiz[vid + '_' + qi] = { pick: i, ok: ok ? 1 : 0, at: Date.now() };
    const d = today(); D.log[d] = D.log[d] || { views: 0, sec: 0, quiz: 0, mine: {} }; D.log[d].quiz++;
    VD.streakTick(); save(); qShow();
    try { navigator.vibrate && navigator.vibrate(ok ? 30 : [40, 60, 40]); } catch (e) {}
  };
  VD.qNext = () => {
    if (!QZ) return;
    if (QZ.list) {
      if (QZ.i + 1 < QZ.list.length) { QZ.i++; QZ.left = 20; QZ.picked = null; qShow(); qTick(); return; }
      const sc = QZ.score, n = QZ.list.length, fin = QZ.final; clearInterval(QZ.timer); QZ = null; VD.onOvClose = null; VD.closeOverlay();
      if (fin) { VD.finalDone(fin, sc, n); return; }
      toast(`निकाल: ${MR(sc)} / ${MR(n)} बरोबर`); VD.render(); return;
    }
    QZ = null; VD.onOvClose = null; VD.closeOverlay(); VD.hush();
    try { P.el().play(); } catch (e) {}
  };
  VD.qGo = (t) => { QZ = null; VD.onOvClose = null; VD.closeOverlay(); P.seek(t); };

  // ---------- सारांश ----------
  VD.summary = (id) => {
    const v = VD.v(id); if (!v) return;
    const txt = (v.summary || []).map((s) => s[1]).join('. ');
    VD.sheet('AI सारांश — ३० सेकंदात', `<button class="vd-btn wide" onclick="VD.say(${JSON.stringify(esc(txt))})">${I('m_speaker', 22)}ऐका</button><div class="vd-sum">${(v.summary || []).map((s) => `<button class="vd-sumrow" onclick="VD.closeSheet();VD.P.cur&&VD.P.cur.id==='${jsq(id)}'?VD.P.seek(${s[0]}):VD.open('${jsq(id)}',${s[0]})"><em>${fmt(s[0])}</em><span>${esc(s[1])}</span></button>`).join('')}</div>`, 'व्हिडिओच्या मुद्द्यांवरून आपोआप बनवलेला');
  };

  // ---------- व्हिडिओला विचारा (बोर्ड ५) ----------
  const STOP = new Set('काय म्हणजे आहे आहेत कसे कसा कशी कधी का नेमका नेमकं फरक यात यांत मध्ये मधे आणि व की ते तो ती हे ही या त्या कोणता कोणती कोणते कुठे किती सांगा समजवा मला आम्हाला ना रे हो ची चा चे च्या ला ने नी वर साठी पण तर'.split(' '));
  const toks = (s) => String(s).toLowerCase().replace(/[?!.,'"‘’“”:;()\-—।॥]/g, ' ').split(/\s+/).filter((w) => w.length > 1 && !STOP.has(w));
  const stem = (w) => w.replace(/(ाचा|ाची|ाचे|ाच्या|ाला|ाने|ात|ांचा|ांची|ांचे|ांना|ाने|ची|चा|चे|च्या|ला|ने|त|ही|ं)$/u, '');
  function hit(text, tk) { const t = text.toLowerCase(); const s = stem(tk); return t.includes(tk) ? 2 : s.length >= 2 && t.includes(s) ? 1 : 0; }
  function findCues(v, q) {
    const tk = toks(q); const cc = (v.cc || []).concat((v.summary || []).map((s) => [s[0], s[0] + 3, s[1]]));
    if (!tk.length) return { tk, best: [] };
    const sc = cc.map((c) => ({ c, s: tk.reduce((a, w) => a + hit(c[2], w), 0) })).filter((x) => x.s > 0).sort((a, b) => b.s - a.s || a.c[0] - b.c[0]);
    return { tk, best: sc };
  }
  VD.answer = (v, q) => {
    if (!v.cc || !v.cc.length) return { text: 'या व्हिडिओला सबटायटल नाहीत, त्यामुळे मला यातलं ऐकता येत नाही. निर्मात्याने सबटायटल (.srt / .vtt) जोडल्यावर विचारता येईल.' };
    if (/सोप्या|सोपं|समजव/i.test(q)) return { text: 'सोप्या भाषेत मुख्य मुद्दे:\n' + (v.summary || []).slice(0, 5).map((s) => '• ' + s[1]).join('\n'), at: (v.summary[0] || [0])[0] };
    const { tk, best } = findCues(v, q);
    if (/फरक|difference/i.test(q) && tk.length >= 2) {
      const parts = []; const used = new Set();
      tk.slice(0, 3).forEach((w) => { const b = (v.cc || []).filter((c) => hit(c[2], w)).find((c) => !used.has(c[0])); if (b) { used.add(b[0]); parts.push(b); } });
      if (parts.length >= 2) return { text: parts.map((c) => `• ${c[2]} (${fmt(c[0])})`).join('\n'), at: parts[0][0], parts };
    }
    if (!best.length) return { text: `हे या व्हिडिओत सापडलं नाही. या व्हिडिओत हे विषय आहेत: ${(v.chapters || []).map((c) => c[1]).join(', ') || v.title}.` };
    const top = []; best.forEach((b) => { if (top.length < 2 && !top.some((x) => Math.abs(x.c[0] - b.c[0]) < 2)) top.push(b); });
    return { text: top.map((b) => `“${b.c[2]}” (${fmt(b.c[0])})`).join('\n'), at: top[0].c[0], parts: top.map((b) => b.c) };
  };
  const ASK = {};
  V.ask = (id) => {
    const v = VD.v(id); if (!v) return VD.empty('ai', 'व्हिडिओ सापडला नाही');
    const c = VD.ch(v.ch); const log = (ASK[id] = ASK[id] || []);
    const txt = (v.summary || []).map((s) => s[1]).join('. ');
    const sum = v.summary && v.summary.length ? `<div class="vd-card"><div class="vd-cardh">${I('m_lyrics', 28)}<b>AI सारांश — ३० सेकंदात</b><button class="vd-btn sm" onclick="VD.say(${JSON.stringify(esc(txt))})">${I('m_speaker', 18)}ऐका</button></div>${v.summary.map((s) => `<button class="vd-sumrow" onclick="VD.open('${jsq(id)}',${s[0]})"><em>${fmt(s[0])}</em><span>${esc(s[1])}</span></button>`).join('')}</div>` : '';
    const chat = log.map((m) => m.q ? `<div class="vd-qb">${esc(m.q)}</div>` : `<div class="vd-ab">${I('ai', 26)}<div><p>${esc(m.a).replace(/\n/g, '<br>')}</p>${m.at != null ? `<button class="vd-link" onclick="VD.open('${jsq(id)}',${m.at})">${I('v_play', 16)}${fmt(m.at)} वर ऐका</button>` : ''}${m.src ? `<small>${m.src}</small>` : ''}</div></div>`).join('');
    return VD.head('व्हिडिओला विचारा', `${esc(v.title)} • ${esc(c.short)}`, 'ai') + `
      <div class="vd-askv">${VD.thumb(v, 120, 68, { nob: 1 })}<span><b>${esc(v.title)}</b><small>${I('m_shield', 14)}उत्तरं फक्त याच व्हिडिओतून</small></span></div>
      ${sum}<div class="vd-chat" id="vdAskLog">${chat}</div>
      <div class="vd-chips wrap">${VD.chip('', 'सोप्या भाषेत समजवा', 0, `VD.ask('${jsq(id)}','सोप्या भाषेत समजवा')`)}${VD.chip('', 'फ्लॅशकार्ड बनवा', 0, `VD.S.ntab='cards';VD.go('notes','${jsq(id)}')`)}${v.quiz && v.quiz.length ? VD.chip('', 'मला प्रश्न विचारा', 0, `VD.quizAll('${jsq(id)}')`) : ''}</div>
      <div class="vd-inbar"><button class="vd-gb" aria-label="बोलून विचारा" onclick="VD.listen((t)=>VD.ask('${jsq(id)}',t),'व्हिडिओबद्दल प्रश्न विचारा')">${I('mic', 26)}</button><input id="vdAskIn" placeholder="व्हिडिओबद्दल काहीही विचारा…" onkeydown="if(event.key==='Enter')VD.ask('${jsq(id)}')"><button class="vd-send" aria-label="पाठवा" onclick="VD.ask('${jsq(id)}')">${I('g_send', 26)}</button></div>`;
  };
  VD.ask = async (id, q) => {
    const inp = document.getElementById('vdAskIn'); q = (q || (inp && inp.value) || '').trim(); if (!q) return;
    const v = VD.v(id); const log = (ASK[id] = ASK[id] || []);
    log.push({ q }); if (inp) inp.value = '';
    let ans = VD.answer(v, q); let src = 'सबटायटलमधून शोधलं (ऑफलाइन)';
    const ep = (localStorage.getItem('titvi_ai_endpoint_key_v1') || '').trim();
    if (ep && /^https:\/\//.test(ep) && navigator.onLine && v.cc && v.cc.length) {
      VD.render();
      try {
        const tr = v.cc.map((c) => `[${fmt(c[0])}] ${c[2]}`).join('\n');
        const r = await fetch(ep, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt: `खाली एका व्हिडिओचे सबटायटल आहेत. फक्त यावरूनच, सोप्या मराठीत, थोडक्यात उत्तर दे आणि वेळ (mm:ss) सांग. उत्तर यात नसेल तर तसे सांग.\n\n${tr}\n\nप्रश्न: ${q}` }) });
        if (r.ok) { const j = await r.json(); const t = j.reply || j.text; if (t) { ans = { text: String(t), at: ans.at }; src = 'टिटवी AI'; } }
      } catch (e) {}
    }
    log.push({ a: ans.text, at: ans.at, src });
    VD.render();
    const m = document.getElementById('mainView'); if (m) m.scrollTop = m.scrollHeight;
  };

  // ---------- नोट्स व फ्लॅशकार्ड्स (बोर्ड ९) ----------
  VD.deck = (v) => {
    const out = [];
    (v.quiz || []).forEach((q) => out.push({ q: q.q, a: q.opts[q.c] + ' — ' + (q.exp || '') }));
    (v.summary || []).forEach((s) => { const k = s[1].indexOf(':'); if (k > 1) out.push({ q: s[1].slice(0, k) + ' — काय आहे?', a: s[1].slice(k + 1).trim() }); });
    D.notes.filter((n) => n.vid === v.id && n.text.includes('=')).forEach((n) => { const [a, b] = n.text.split('='); out.push({ q: a.trim() + ' = ?', a: b.trim() }); });
    return out;
  };
  V.notes = (id) => {
    const v = VD.v(id); if (!v) return VD.empty('l_note', 'व्हिडिओ सापडला नाही');
    const c = VD.ch(v.ch); const tab = S.ntab || 'notes';
    const mine = D.notes.filter((n) => n.vid === id).sort((a, b) => a.t - b.t);
    const deck = VD.deck(v);
    const st = (D.cards[id] = D.cards[id] || { known: {}, due: {}, i: 0 });
    const t = P.cur && P.cur.id === id ? Math.floor(P.el().currentTime) : 0;
    let body = '';
    if (tab === 'notes') {
      body = (v.notesText ? `<div class="vd-card"><div class="vd-cardh">${I('l_pdf', 30)}<b>चॅनलच्या नोट्स</b><button class="vd-btn sm" onclick="VD.say(${JSON.stringify(esc(v.notesText))})">${I('m_speaker', 18)}ऐका</button></div><p class="vd-pre">${esc(v.notesText)}</p><button class="vd-link" onclick="VD.copy(${JSON.stringify(esc(v.notesText))})">${I('b_link', 16)}कॉपी करा</button></div>` : '') +
        (mine.length ? mine.map((n) => `<div class="vd-note-r"><button class="vd-tm" onclick="VD.open('${jsq(id)}',${n.t})">${fmt(n.t)}</button><p>${esc(n.text)}</p><button class="vd-more" aria-label="काढा" onclick="VD.noteDel('${n.id}')">${I('b_trash', 18)}</button></div>`).join('') : VD.empty('l_note', 'अजून नोट्स नाहीत', 'व्हिडिओ पाहताना महत्त्वाचं इथे लिहा — वेळेसह जतन होईल')) +
        `<div class="vd-inbar"><span class="vd-tm on">${fmt(t)}</span><input id="vdNoteIn" placeholder="${fmt(t)} वर नवीन नोट लिहा…" onkeydown="if(event.key==='Enter')VD.noteAdd('${jsq(id)}',${t})"><button class="vd-send" aria-label="जतन करा" onclick="VD.noteAdd('${jsq(id)}',${t})">${I('b_check', 24)}</button></div><small class="vd-note pad">टीप: “अनुप्रास = एकच अक्षर पुन्हा” असं “=” वापरून लिहिलं तर त्याचं फ्लॅशकार्डही बनेल</small>`;
    } else {
      if (!deck.length) body = VD.empty('l_dup', 'फ्लॅशकार्ड्स बनवता आली नाहीत', 'या व्हिडिओत क्विझ / सारांश नाही. “=” वापरून नोट लिहा — त्याचं कार्ड बनेल.');
      else {
        const due = deck.map((_, i) => i).filter((i) => !st.known[i] && (!st.due[i] || st.due[i] <= today()));
        const knownN = Object.keys(st.known).length;
        if (!due.length) body = `<div class="vd-card vd-center">${I('m_trophy', 70)}<b>सगळी कार्ड्स झाली!</b><small>${MR(knownN)} आठवले • अवघड कार्ड्स उद्या पुन्हा येतील</small><button class="vd-btn" onclick="VD.cardsReset('${jsq(id)}')">${I('b_repeat', 20)}पुन्हा सुरू करा</button></div>`;
        else {
          const i = due[0]; const cd = deck[i];
          body = `<div class="vd-cardsh"><b>उजळणी — फ्लॅशकार्ड्स</b><span class="vd-gr">${MR(knownN)} आठवले</span></div><small class="vd-sub2">कार्ड ${MR(deck.length - due.length + 1)} / ${MR(deck.length)} • आपोआप बनवलं</small>
            <button class="vd-flip" id="vdFlip" onclick="this.classList.toggle('back')"><span class="f">${esc(cd.q)}<small>उत्तर पाहण्यासाठी कार्ड उलटा ↻</small></span><span class="b">${esc(cd.a)}</span></button>
            <div class="vd-qbtns"><button class="vd-ghost" onclick="VD.cardMark('${jsq(id)}',${i},0)">${I('b_close', 22)}माहीत नव्हतं</button><button class="vd-cta green" onclick="VD.cardMark('${jsq(id)}',${i},1)">${I('b_check', 24)}माहीत होतं</button></div>`;
        }
      }
      body += `<small class="vd-note pad">चुकलेले क्विझ प्रश्न आणि अवघड कार्ड्स उद्या पुन्हा येतील</small>`;
    }
    return VD.head('माझ्या नोट्स', `${esc(v.title)} • ${esc(c.short)}`, 'l_note') + `<div class="vd-tabs">${[['notes', `नोट्स (${MR(mine.length + (v.notesText ? 1 : 0))})`], ['cards', `फ्लॅशकार्ड्स (${MR(deck.length)})`]].map(([k, l]) => `<button class="${tab === k ? 'on' : ''}" onclick="VD.S.ntab='${k}';VD.render()">${l}</button>`).join('')}</div>` + body;
  };
  VD.noteAdd = (id, t) => { const i = document.getElementById('vdNoteIn'); const x = (i && i.value || '').trim(); if (!x) return; D.notes.push({ id: 'n' + Date.now(), vid: id, t, text: x, at: Date.now() }); save(); VD.render(); toast('नोट जतन ✓'); };
  VD.noteDel = (nid) => { D.notes = D.notes.filter((n) => n.id !== nid); save(); VD.render(); };
  VD.cardMark = (id, i, ok) => { const st = D.cards[id]; if (ok) st.known[i] = 1; else st.due[i] = new Date(Date.now() + 864e5).toISOString().slice(0, 10); save(); VD.render(); };
  VD.cardsReset = (id) => { D.cards[id] = { known: {}, due: {}, i: 0 }; save(); VD.render(); };

  // ---------- कोर्स (बोर्ड ८) ----------
  V.courses = () => VD.head('कोर्स', 'धडे • क्विझ • प्रमाणपत्र', 'v_course') + (DATA.courses.length ? `<div class="vd-grid1">${DATA.courses.map((c) => VD.courseCard(c)).join('')}</div>` : VD.empty('v_course', 'अजून कोर्स नाहीत'));
  VD.lessonScore = (vid) => { const v = VD.v(vid); if (!v || !v.quiz) return null; let ok = 0, n = 0; v.quiz.forEach((q, i) => { const r = D.quiz[vid + '_' + i]; if (r) { n++; ok += r.ok; } }); return n ? [ok, v.quiz.length] : null; };
  V.course = (cid) => {
    const c = DATA.courses.find((x) => x.id === cid); if (!c) return VD.empty('v_course', 'कोर्स सापडला नाही');
    const ch = VD.ch(c.ch); const p = VD.courseProg(c);
    const totalDur = c.lessons.reduce((a, id) => a + ((VD.v(id) || {}).dur || 0), 0);
    const scores = c.lessons.map(VD.lessonScore).filter(Boolean); const avg = scores.length ? Math.round(scores.reduce((a, s) => a + s[0] / s[1], 0) / scores.length * 100) : null;
    const nextId = c.lessons.find((id) => !(D.hist[id] && D.hist[id].done));
    const nextI = c.lessons.indexOf(nextId);
    const rows = c.lessons.map((id, i) => {
      const v = VD.v(id); if (!v) return ''; const h = D.hist[id]; const done = h && h.done; const sc = VD.lessonScore(id);
      const locked = !done && i > (nextI < 0 ? 99 : nextI);
      const sub = done ? `पूर्ण${sc ? ` • क्विझ ${MR(sc[0])}/${MR(sc[1])}` : ''}` : i === nextI ? (h && h.pos > 3 ? `आता पाहत आहात • ${fmt(h.pos)} / ${fmt(v.dur)}` : `पुढचा धडा • ${fmt(v.dur)}`) : `आधीचा धडा पूर्ण करा • ${fmt(v.dur)}`;
      return `<button class="vd-lesson ${done ? 'done' : ''} ${i === nextI ? 'cur' : ''} ${locked ? 'lock' : ''}" onclick="${locked ? `VD.toast('आधीचा धडा पूर्ण करा')` : `VD.P.queue=${esc(JSON.stringify(c.lessons))};VD.open('${jsq(id)}')`}"><span class="n">${done ? I('b_check', 20) : locked ? I('lock', 18) : MR(i + 1)}</span><span><b>${esc(v.title)}</b><small>${sub}</small></span></button>`;
    }).join('');
    const cert = D.course[cid] && D.course[cid].cert;
    const allDone = p.done === p.total;
    return VD.head('कोर्स', esc(ch.name), 'v_course') + `
      <div class="vd-chero"><img src="${esc(ip(c.thumb === 't_study' ? 't_study0' : c.thumb))}" alt="">${c.thumb === 't_study' ? '<span class="vd-board">मराठी व्याकरण</span>' : ''}<span class="vd-badge d">${MR(c.lessons.length)} धडे • ${fmt(totalDur)}</span><span class="vd-pring" style="--k:${p.pct * 3.6}deg"><b>${MR(p.pct)}%</b></span></div>
      <div class="vd-wt"><h2>${esc(c.title)}</h2><small>${MR(p.total)} पैकी ${MR(p.done)} धडे पूर्ण${avg != null ? ` • सरासरी गुण ${MR(avg)}%` : ''}</small><p class="vd-desc open">${esc(c.desc || '')}</p></div>
      <div class="vd-pills">${D.streak.n ? `<span class="vd-pill">${I('flame', 18)}${MR(D.streak.n)} दिवस सलग</span>` : ''}<span class="vd-pill">${I('m_trophy', 18)}${MR(D.points)} गुण</span></div>
      <div class="vd-pad">${nextId ? `<button class="vd-cta" onclick="VD.P.queue=${esc(JSON.stringify(c.lessons))};VD.open('${jsq(nextId)}')">${I('v_play', 28)}धडा ${MR(nextI + 1)} ${D.hist[nextId] ? 'सुरू ठेवा' : 'सुरू करा'}</button>` : ''}</div>
      ${VD.sec('b_note', 'धडे', `<span class="vd-cnt">${MR(p.done)} / ${MR(p.total)}</span>`)}<div class="vd-lessons">${rows}</div>
      ${c.cert ? `<div class="vd-card vd-certc">${I('v_cert', 56)}<span><b>${cert ? 'प्रमाणपत्र मिळालं!' : 'प्रमाणपत्र मिळवा'}</b><small>सगळे ${MR(p.total)} धडे + अंतिम चाचणीत ७०% = टिटवी प्रमाणपत्र (चॅनलच्या नावासह)</small></span></div>
      <div class="vd-pad">${cert ? `<button class="vd-cta" onclick="VD.go('cert','${jsq(cid)}')">${I('v_cert', 28)}प्रमाणपत्र पाहा</button>` : allDone ? `<button class="vd-cta" onclick="VD.finalTest('${jsq(cid)}')">${I('l_target', 28)}अंतिम चाचणी द्या</button>` : `<button class="vd-ghost" disabled>${I('lock', 22)}आधी सगळे धडे पूर्ण करा</button>`}</div>` : ''}`;
  };
  VD.finalTest = (cid) => {
    const c = DATA.courses.find((x) => x.id === cid); const L = [];
    c.lessons.forEach((id) => { const v = VD.v(id); (v && v.quiz || []).forEach((q) => L.push(Object.assign({ vid: id }, q))); });
    if (!L.length) { VD.finalDone(cid, 1, 1); return; }
    VD.quizAll(L[0].vid, L, 'अंतिम चाचणी • ' + c.title); QZ.final = cid;
  };
  VD.finalDone = (cid, sc, n) => {
    const pct = Math.round((sc / n) * 100);
    if (pct >= 70) { D.course[cid] = { final: pct, cert: today() }; save(); toast(`अभिनंदन! ${MR(pct)}% — प्रमाणपत्र मिळालं`); VD.go('cert', cid); }
    else { D.course[cid] = { final: pct }; save(); VD.render(); toast(`${MR(pct)}% मिळाले — ७०% हवेत. उजळणी करून पुन्हा द्या`); }
  };
  V.cert = (cid) => {
    const c = DATA.courses.find((x) => x.id === cid); const r = D.course[cid];
    if (!c || !r || !r.cert) return VD.empty('v_cert', 'प्रमाणपत्र अजून मिळालं नाही');
    return VD.head('प्रमाणपत्र', esc(c.title), 'v_cert') + `<div class="vd-pad"><canvas id="vdCert" width="1200" height="850" class="vd-certcv"></canvas>
      <button class="vd-cta" onclick="VD.certSave()">${I('b_download', 26)}प्रमाणपत्र जतन / शेअर करा</button><button class="vd-ghost" style="margin-top:10px" onclick="VD.certName('${jsq(cid)}')">${I('b_edit', 22)}नाव बदला</button></div>`;
  };
  VD.after.cert = (cid) => {
    const cv = document.getElementById('vdCert'); if (!cv) return; const g = cv.getContext('2d'); const c = DATA.courses.find((x) => x.id === cid); const r = D.course[cid]; const ch = VD.ch(c.ch);
    const name = D.certName || localStorage.getItem('titvi_profile_name_v1') || 'टिटवी विद्यार्थी';
    const gr = g.createLinearGradient(0, 0, 1200, 850); gr.addColorStop(0, '#fff7ed'); gr.addColorStop(1, '#fdf2f8'); g.fillStyle = gr; g.fillRect(0, 0, 1200, 850);
    g.strokeStyle = '#db2777'; g.lineWidth = 14; g.strokeRect(30, 30, 1140, 790); g.strokeStyle = '#f59e0b'; g.lineWidth = 3; g.strokeRect(54, 54, 1092, 742);
    g.textAlign = 'center'; g.fillStyle = '#7c2d12'; g.font = '700 38px sans-serif'; g.fillText('टिटवी चॅनल', 600, 140);
    g.fillStyle = '#9d174d'; g.font = '800 70px sans-serif'; g.fillText('प्रमाणपत्र', 600, 235);
    g.fillStyle = '#44403c'; g.font = '500 30px sans-serif'; g.fillText('हे प्रमाणित करण्यात येते की', 600, 310);
    g.fillStyle = '#1e1b4b'; g.font = '800 62px sans-serif'; g.fillText(name, 600, 395);
    g.fillStyle = '#44403c'; g.font = '500 30px sans-serif'; g.fillText('यांनी खालील कोर्स यशस्वीपणे पूर्ण केला', 600, 460);
    g.fillStyle = '#7c3aed'; g.font = '800 44px sans-serif'; g.fillText(c.title, 600, 530);
    g.fillStyle = '#44403c'; g.font = '500 28px sans-serif'; g.fillText(`${MR(c.lessons.length)} धडे • अंतिम चाचणी ${MR(r.final)}%`, 600, 580);
    g.textAlign = 'left'; g.font = '600 26px sans-serif'; g.fillText('दिनांक: ' + MR(r.cert.split('-').reverse().join('-')), 110, 720);
    g.textAlign = 'right'; g.font = 'italic 700 30px sans-serif'; g.fillStyle = '#1e3a8a'; g.fillText(ch.name, 1090, 700); g.fillStyle = '#44403c'; g.font = '500 22px sans-serif'; g.fillText('चॅनलचे नाव', 1090, 735);
    const im = new Image(); im.onload = () => { g.drawImage(im, 540, 640, 120, 120); }; im.src = './img/vd/logo.webp';
  };
  VD.certName = (cid) => { const n = prompt('प्रमाणपत्रावर कोणतं नाव हवं?', D.certName || localStorage.getItem('titvi_profile_name_v1') || ''); if (n == null) return; D.certName = n.trim(); save(); VD.render(); };
  VD.certSave = async () => {
    const cv = document.getElementById('vdCert'); if (!cv) return;
    cv.toBlob(async (b) => {
      try { const f = new File([b], 'titvi-certificate.png', { type: 'image/png' }); if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], text: 'माझं टिटवी प्रमाणपत्र!' }); return; } } catch (e) {}
      const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'titvi-certificate.png'; document.body.appendChild(a); a.click(); a.remove(); toast('प्रमाणपत्र जतन झालं ✓');
    }, 'image/png');
  };

  // ---------- स्टेप मोड (बोर्ड १०) ----------
  let TMR = null;
  VD.stepAt = (i) => { S.stepI = i; if (S.view === 'step') VD.render(); else VD.go('step', P.cur.id); };
  V.step = (id) => {
    const v = VD.v(id); if (!v || !v.steps) return VD.empty('v_step', 'स्टेप मोड या व्हिडिओसाठी नाही');
    const i = S.stepI != null ? S.stepI : 0; const s = v.steps[i]; const n = v.steps.length; const c = VD.ch(v.ch);
    const nx = v.steps[i + 1];
    const list = v.steps.map((x, k) => `<button class="vd-strow ${k < i ? 'done' : k === i ? 'cur' : ''}" onclick="VD.stepGo(${k})"><span class="n">${k <= i ? I('b_check', 18) : MR(k + 1)}</span><span>${esc(x.title)}</span></button>`).join('');
    return `<div class="vd-pspace"></div><div class="vd-stephd">${I('v_step', 30)}<b>स्टेप मोड</b><span class="vd-gr">पायरी ${MR(i + 1)} नंतर थांबला</span></div>
      <div class="vd-wt"><h2>${esc(v.title)}</h2><small>${esc(c.name)} • ${MR(n)} पायऱ्या</small></div>
      <div class="vd-card vd-stepbig"><small>पायरी ${MR(i + 1)} / ${MR(n)}</small><h3>${esc(s.title)}</h3><p>${I('v_flash', 22)}${esc(s.tip)}</p>
        <div class="vd-qbtns">${s.timer ? `<button class="vd-cta" onclick="VD.timer(${s.timer},'${jsq(s.title)}')">${I('b_clock', 24)}${MR(s.timer)} मि. टायमर</button>` : ''}<button class="vd-ghost" onclick="VD.stepGo(${i})">${I('b_repeat', 22)}पुन्हा दाखवा</button></div></div>
      <div class="vd-steps">${list}</div>
      ${v.ingredients ? VD.sec('l_note', 'साहित्य') + `<div class="vd-chips wrap">${v.ingredients.map((x) => `<span class="vd-chip">${esc(x)}</span>`).join('')}</div>` : ''}
      <div class="vd-card vd-voicec">${I('mic', 34)}<span><b>हात खरकटे? बोला:</b><small>“पुढे”, “थांब”, “परत दाखव”</small></span><button class="vd-btn sm" onclick="VD.voiceCtl()">${I('mic', 18)}बोला</button></div>
      <div class="vd-pad">${nx ? `<button class="vd-cta green" onclick="VD.stepNext()">${I('b_check', 26)}झालं ✓ पुढची पायरी</button>` : `<button class="vd-cta green" onclick="VD.stepNext()">${I('m_trophy', 26)}सगळ्या पायऱ्या झाल्या!</button>`}</div>`;
  };
  VD.stepGo = (k) => { const v = P.cur; if (!v || !v.steps) return; P.stepStop = -1; S.stepI = k; P.seek(v.steps[k].t); VD.back() || VD.go('watch', v.id); };
  VD.stepNext = () => { const v = P.cur; if (!v) return; VD.back() || VD.go('watch', v.id); try { P.el().play(); } catch (e) {} };
  VD.timer = (min, label) => {
    clearInterval(TMR); let left = min * 60;
    let f = document.getElementById('vdTimer'); if (!f) { f = document.createElement('button'); f.id = 'vdTimer'; f.className = 'vd-timer'; document.body.appendChild(f); }
    f.onclick = () => { if (confirm('टायमर बंद करायचा?')) { clearInterval(TMR); f.remove(); } };
    const upd = () => { f.innerHTML = `${I('b_clock', 22)}<b>${fmt(left)}</b><small>${esc(label)}</small>`; };
    upd(); toast(MR(min) + ' मिनिटांचा टायमर सुरू');
    TMR = setInterval(() => { left--; upd(); if (left <= 0) { clearInterval(TMR); f.remove(); try { navigator.vibrate && navigator.vibrate([300, 150, 300]); } catch (e) {} VD.say('टायमर संपला. ' + label); toast('टायमर संपला: ' + label); } }, 1000);
  };

  // ---------- कमेंट्स (बोर्ड ६) ----------
  const SEED = {
    alankar: [{ id: 'c1', who: 'साई अकॅडमी', av: 'a_nikhil', t: 74, text: 'सराव प्रश्नांच्या नोट्स “नोट्स” मध्ये दिल्या आहेत. रोज एक धडा पूर्ण करा!', likes: 120, pin: 1, h: 2 },
      { id: 'c2', who: 'प्रियंका', av: 'a_priyanka', t: 60, text: 'उत्प्रेक्षा इतकी सोपी कधीच वाटली नव्हती', likes: 48, h: 2 },
      { id: 'c3', who: 'शंकर बाबा', av: 'a_baba', t: 44, text: 'उपमा आणि रूपक यात फरक काय? आमच्या नातवाला विचारायचं आहे', likes: 24, h: 3 },
      { id: 'c4', who: 'सागर', av: 'a_sagar', t: 24, text: 'अनुप्रासाचं अजून एक उदाहरण द्या ना सर', likes: 19, h: 5, rep: [{ who: 'साई अकॅडमी', av: 'a_nikhil', text: '“गडद गर्द गगनात गडगडले” — इथे ‘ग’ पुन्हा पुन्हा येतो.' }] }],
    bondali: [{ id: 'c1', who: 'अमोल', av: 'a_amol', t: 20, text: 'सापळे कुठे मिळतील?', likes: 33, h: 1, rep: [{ who: 'कृषी सल्ला', av: 'a_amol', text: 'जवळच्या कृषी सेवा केंद्रात किंवा कृषी सहायकांकडे विचारा.' }] },
      { id: 'c2', who: 'दादा', av: 'a_dada', t: 40, text: 'डोमकळ्या तोडण्याचा उपाय आमच्या शेतात चालला', likes: 61, h: 2 }],
    puranpoli: [{ id: 'c1', who: 'स्नेहा', av: 'a_sneha', t: 40, text: 'उलथणं उभं राहण्याची टिप भारी!', likes: 210, h: 30 },
      { id: 'c2', who: 'प्रिया', av: 'a_priya', t: 30, text: 'गुळाऐवजी साखर चालेल का?', likes: 40, h: 40, rep: [{ who: 'आईची चव', av: 'a_aai', text: 'चालेल, पण गुळाची चव वेगळीच!' }] }],
    raigad: [{ id: 'c1', who: 'रोहित', av: 'a_rohit', t: 30, text: '६ जून — शिवराज्याभिषेक दिन! जय शिवराय', likes: 540, h: 100 }],
    data: [{ id: 'c1', who: 'सागर', av: 'a_sagar', t: 10, text: 'डेटा सेव्हरची ट्रिक कामाची — धन्यवाद', likes: 88, h: 300 }],
    gavchi: [{ id: 'c1', who: 'प्रियंका', av: 'a_priyanka', t: 110, text: 'आजीचं वाक्य ऐकून डोळे भरून आले', likes: 302, h: 20 }],
    kille1: [{ id: 'c1', who: 'रोहित', av: 'a_rohit', t: 40, text: 'पुढचा भाग लवकर टाका!', likes: 75, h: 30 }]
  };
  VD.commentsOf = (id) => (SEED[id] || []).map((c) => Object.assign({ seed: 1 }, c, { likes: c.likes + (D.clikes[id + c.id] ? 1 : 0) })).concat((D.comments[id] || []).map((c) => Object.assign({}, c, { likes: (c.likes || 0) + (D.clikes[id + c.id] ? 1 : 0) })));
  V.comments = (id) => {
    const v = VD.v(id); if (!v) return VD.empty('chat', 'व्हिडिओ सापडला नाही');
    const tab = S.ctab || 'top'; let list = VD.commentsOf(id);
    if (tab === 'top') list.sort((a, b) => (b.pin || 0) - (a.pin || 0) || b.likes - a.likes);
    else if (tab === 'new') list.sort((a, b) => (a.h || 0) - (b.h || 0) || (b.at || 0) - (a.at || 0));
    else if (tab === 'time') list = list.filter((c) => c.t != null).sort((a, b) => a.t - b.t);
    else list = list.filter((c) => c.voice);
    const all = VD.commentsOf(id); const d = v.dur || 60; const B = 24; const bins = new Array(B).fill(0);
    all.forEach((c) => { if (c.t != null) bins[Math.min(B - 1, Math.floor((c.t / d) * B))]++; });
    const mx = Math.max(1, ...bins); const pk = bins.indexOf(mx);
    const heat = all.some((c) => c.t != null) ? `<div class="vd-card"><small class="vd-sub2">व्हिडिओमध्ये कुठे जास्त कमेंट्स</small><div class="vd-heat">${bins.map((b, i) => `<i style="height:${8 + (b / mx) * 40}px" class="${i === pk ? 'pk' : ''}" onclick="VD.open('${jsq(id)}',${Math.round((i + 0.5) / B * d)})"></i>`).join('')}</div><div class="vd-heatl"><span>०:००</span><b>${fmt((pk + 0.5) / B * d)} — ${MR(mx)} कमेंट्स</b><span>${fmt(d)}</span></div></div>` : '';
    const ago = (c) => c.h != null ? VD.ago(c.h) : VD.ago((Date.now() - c.at) / 36e5);
    const row = (c) => `<div class="vd-cm ${c.pin ? 'pin' : ''}">${c.pin ? `<small class="vd-pinl">${I('v_pin', 14)}निर्मात्याने पिन केलं</small>` : ''}<div class="vd-cmh"><img class="vd-av" src="${esc(ip(c.av || 'a_you'))}" alt="" style="width:34px;height:34px"><b>${esc(c.who)}</b><small>• ${ago(c)}</small>${c.t != null ? `<button class="vd-tm" onclick="VD.open('${jsq(id)}',${c.t})">${fmt(c.t)}</button>` : ''}</div>
      ${c.voice ? `<button class="vd-voicecm" onclick="VD.playVoice('${esc(c.voice)}',this)">${I('b_playw', 30)}<span class="w"></span><small>आवाजातली कमेंट</small></button>` : ''}${c.text ? `<p>${esc(c.text)}</p>` : ''}
      <div class="vd-cmf"><button class="${D.clikes[id + c.id] ? 'on' : ''}" onclick="VD.clike('${jsq(id)}','${c.id}')">${I('v_like', 18)}${MR(c.likes || 0)}</button><button onclick="VD.creply('${jsq(id)}','${c.id}')">उत्तर द्या</button>${c.mine ? `<button onclick="VD.cdel('${jsq(id)}','${c.id}')">${I('b_trash', 16)}</button>` : ''}</div>
      ${(c.rep || []).map((r) => `<div class="vd-rep"><img class="vd-av" src="${esc(ip(r.av || 'a_you'))}" alt="" style="width:26px;height:26px"><span><b>${esc(r.who)}</b> ${esc(r.text)}</span></div>`).join('')}</div>`;
    const t = P.cur && P.cur.id === id ? Math.floor(P.el().currentTime) : null;
    return VD.head('कमेंट्स', `${MR(all.length)} • ${esc(v.title)}`, 'chat') + `<div class="vd-tabs">${[['top', 'टॉप'], ['new', 'नवीन'], ['time', 'वेळेनुसार'], ['voice', 'आवाजातल्या']].map(([k, l]) => `<button class="${tab === k ? 'on' : ''}" onclick="VD.S.ctab='${k}';VD.render()">${l}</button>`).join('')}</div>${heat}
      ${list.length ? list.map(row).join('') : VD.empty('chat', tab === 'voice' ? 'आवाजातल्या कमेंट्स नाहीत' : 'अजून कमेंट्स नाहीत', 'पहिली कमेंट तुमची!')}
      <div class="vd-inbar fix">${t != null ? `<button class="vd-tm on" id="vdCmT" onclick="this.classList.toggle('on')">${fmt(t)}</button>` : ''}<input id="vdCmIn" placeholder="${t != null ? fmt(t) + ' वर ' : ''}कमेंट लिहा…" onkeydown="if(event.key==='Enter')VD.cadd('${jsq(id)}',${t == null ? 'null' : t})"><button class="vd-gb" aria-label="आवाजात कमेंट" onclick="VD.crec('${jsq(id)}',${t == null ? 'null' : t})">${I('mic', 24)}</button><button class="vd-send" aria-label="पाठवा" onclick="VD.cadd('${jsq(id)}',${t == null ? 'null' : t})">${I('g_send', 24)}</button></div>`;
  };
  const me = () => localStorage.getItem('titvi_profile_name_v1') || 'तुम्ही';
  VD.cadd = (id, t, voice) => {
    const i = document.getElementById('vdCmIn'); const x = (i && i.value || '').trim(); if (!x && !voice) return;
    if (x && D.blocked.some((w) => w && x.includes(w))) { D.hidden = (D.hidden || 0) + 1; save(); toast('या कमेंटमधला शब्द चालणार नाही'); return; }
    const useT = t != null && (!document.getElementById('vdCmT') || document.getElementById('vdCmT').classList.contains('on'));
    (D.comments[id] = D.comments[id] || []).push({ id: 'm' + Date.now(), who: me(), av: 'a_you', t: useT ? t : null, text: x, voice: voice || '', likes: 0, at: Date.now(), mine: 1 });
    save(); VD.render(); toast('कमेंट जोडली ✓');
  };
  VD.cdel = (id, cid) => { D.comments[id] = (D.comments[id] || []).filter((c) => c.id !== cid); save(); VD.render(); };
  VD.clike = (id, cid) => { D.clikes[id + cid] = D.clikes[id + cid] ? 0 : 1; if (!D.clikes[id + cid]) delete D.clikes[id + cid]; save(); VD.render(); };
  VD.creply = (id, cid) => {
    const x = (prompt('उत्तर लिहा:') || '').trim(); if (!x) return;
    const mine = (D.comments[id] || []).find((c) => c.id === cid);
    if (mine) { (mine.rep = mine.rep || []).push({ who: me(), av: 'a_you', text: x }); }
    else { (D.comments[id] = D.comments[id] || []).push({ id: 'm' + Date.now(), who: me(), av: 'a_you', t: null, text: '↳ ' + x, likes: 0, at: Date.now(), mine: 1 }); }
    save(); VD.render();
  };
  let REC = null;
  VD.crec = async (id, t) => {
    if (REC) { REC.stop(); return; }
    if (!navigator.mediaDevices || !window.MediaRecorder) { toast('या फोनवर आवाज रेकॉर्ड करता येत नाही'); return; }
    try {
      const st = await navigator.mediaDevices.getUserMedia({ audio: true }); const chunks = []; const r = new MediaRecorder(st); REC = r;
      VD.overlay(`<div class="vd-listen">${I('mic', 90)}<b>रेकॉर्डिंग चालू…</b><small>बोला, मग “थांबा” दाबा (जास्तीत जास्त ६० सेकंद)</small><button class="vd-btn" onclick="VD.crec()">${I('b_check', 20)}थांबा व पाठवा</button></div>`, 'dim');
      r.ondataavailable = (e) => chunks.push(e.data);
      r.onstop = async () => { st.getTracks().forEach((x) => x.stop()); REC = null; VD.closeOverlay(); const b = new Blob(chunks, { type: r.mimeType || 'audio/webm' }); if (b.size < 800) return; const mid = await window.TitviMedia.put(b); VD.cadd(id, t, mid); };
      r.start(); setTimeout(() => { if (REC === r) r.stop(); }, 60000);
    } catch (e) { REC = null; toast('मायक्रोफोन सुरू झाला नाही'); }
  };
  VD.playVoice = async (mid, btn) => { const u = await window.TitviMedia.url(mid); if (!u) { toast('आवाज सापडला नाही'); return; } const a = new Audio(u); a.play(); btn.classList.add('on'); a.onended = () => btn.classList.remove('on'); };

  // ---------- एकत्र पाहा (बोर्ड ११) ----------
  V.together = (id) => {
    const v = VD.v(id); if (!v) return VD.empty('group', 'व्हिडिओ सापडला नाही');
    const chats = (window.titviChatList && window.titviChatList()) || [];
    const t = P.cur && P.cur.id === id ? Math.floor(P.el().currentTime) : 0;
    return VD.head('एकत्र पाहा', esc(v.title), 'group') + `
      <div class="vd-askv">${VD.thumb(v, 120, 68, { nob: 1 })}<span><b>${esc(v.title)}</b><small>${fmt(t)} पासून एकत्र</small></span></div>
      <div class="vd-card"><div class="vd-cardh">${I('m_groupl', 30)}<b>कसं चालतं?</b></div><p class="vd-p">मित्राला किंवा अभ्यास गटाला आमंत्रण पाठवा. त्यांनी कार्ड टॅप केलं की व्हिडिओ <b>तुमच्या वेळेनुसार त्याच ठिकाणापासून</b> सुरू होईल — म्हणजे सगळे एकाच भागावर. चॅटमध्ये बोलत पाहा.</p><small class="vd-note">कोणीही थांबवलं की सगळ्यांचं थांबणं (लाईव्ह जोडणी) सर्व्हर जोडल्यावर येईल.</small></div>
      ${VD.sec('chat', 'कोणाला बोलवायचं?')}
      ${chats.length ? `<div class="vd-menu pad">${chats.slice(0, 20).map((c) => `<button class="vd-mi" onclick="VD.sendTo('${jsq(c.id)}','${jsq(id)}',${t},'together')"><span class="vd-mav">${esc((c.name || '?').slice(0, 2))}</span><span><b>${esc(c.name)}</b><small>आमंत्रण पाठवा</small></span>${I('g_send', 24)}</button>`).join('')}</div>` : VD.empty('chat', 'अजून चॅट नाहीत', 'आधी चॅटमध्ये मित्र जोडा')}
      ${v.quiz && v.quiz.length ? `<div class="vd-card vd-stepc">${I('l_target', 40)}<span><b>सगळ्यांसाठी क्विझ</b><small>व्हिडिओतली क्विझ सगळ्यांना त्याच वेळी येईल</small></span></div>` : ''}`;
  };
})();

;
/* ===== video-more.js ===== */
// टिटवी चॅनल — चॅनल पान, पोस्ट, सदस्यत्व, शोध, तुमचं (लायब्ररी), व्हिडिओ टाका + हक्क तपासणी, स्टुडिओ,
// लाईव्ह, जवळचे चॅनल, मुलांचा मोड, रेडिओ मोड
(function () {
  const VD = window.VD; if (!VD) return;
  const { esc, jsq, MR, I, ip, toast, fmt, num, ago, today, DATA } = VD;
  const D = VD.D, S = VD.S, V = VD.V, P = VD.P;
  const save = () => VD.save();
  const media = () => window.TitviMedia;
  const meName = () => localStorage.getItem('titvi_profile_name_v1') || 'तुम्ही';

  // ---------- पोस्ट (बोर्ड २०) ----------
  VD.postsOf = (chId) => DATA.posts.filter((p) => !chId || p.ch === chId).concat(D.myPosts.filter((p) => !chId || chId === 'me').map((p) => Object.assign({ ch: 'me' }, p)));
  VD.postHtml = (p) => {
    const c = VD.ch(p.ch); const my = D.posts[p.id] || {};
    const when = p.at ? ago((Date.now() - p.at) / 36e5) : ago(p.ago);
    const head = `<div class="vd-ph">${VD.avatar(c, 32)}<span><b>${esc(c.short || c.name)}</b><small>${when}</small></span>${p.ch === 'me' ? `<button class="vd-more" aria-label="काढा" onclick="VD.postDel('${p.id}')">${I('b_trash', 18)}</button>` : ''}</div>`;
    let b = '';
    if (p.type === 'rate') b = `<b class="vd-pt">${esc(p.title)}</b><small class="vd-sub2">${esc(p.unit || '')}</small><div class="vd-rates">${p.rows.map((r) => { const ch = +r[2] || 0; return `<div><span>${esc(r[0])}</span><b>₹${MR((+r[1]).toLocaleString('en-IN'))}</b><em class="${ch > 0 ? 'up' : ch < 0 ? 'dn' : ''}">${ch > 0 ? '▲ ' + MR(ch) : ch < 0 ? '▼ ' + MR(-ch) : '—'}</em></div>`; }).join('')}</div>${p.note ? `<small class="vd-note">${esc(p.note)}</small>` : ''}`;
    else if (p.type === 'poll' || p.type === 'quiz') {
      const votes = (p.votes || p.opts.map(() => 0)).map((x, i) => x + (my.vote === i ? 1 : 0)); const tot = votes.reduce((a, x) => a + x, 0) || 1; const done = my.vote != null;
      b = `<b class="vd-pt">${p.type === 'quiz' ? 'क्विझ: ' : 'पोल: '}${esc(p.q)}</b><div class="vd-poll">${p.opts.map((o, i) => { const pc = Math.round((votes[i] / tot) * 100); const cls = done ? (p.type === 'quiz' ? (i === p.c ? 'ok' : my.vote === i ? 'bad' : '') : my.vote === i ? 'me' : '') : ''; return `<button class="${cls}" ${done ? 'disabled' : ''} onclick="VD.vote('${p.id}',${i})">${done ? `<i style="width:${pc}%"></i>` : ''}<span>${done && my.vote === i ? '✓ ' : ''}${esc(o)}</span>${done && p.type === 'poll' ? `<em>${MR(pc)}%</em>` : ''}</button>`; }).join('')}</div>${p.type === 'poll' ? `<small class="vd-sub2">${MR(tot)} मतं${done ? ' • तुम्ही मत दिलं' : ''}</small>` : done ? `<small class="vd-sub2">${my.vote === p.c ? 'बरोबर! +१० गुण' : 'बरोबर उत्तर: ' + esc(p.opts[p.c])}</small>` : ''}`;
    } else if (p.type === 'offer') b = `<div class="vd-offer">${I('l_tag', 48)}<span><b>${esc(p.title)}</b><small><em>₹${MR(p.price)}</em> ${p.mrp ? `<s>₹${MR(p.mrp)}</s> <span class="vd-gr">${MR(Math.round((1 - p.price / p.mrp) * 100))}% सूट</span>` : ''}</small></span></div><div class="vd-qbtns">${p.phone ? `<button class="vd-btn" onclick="location.href='tel:${jsq(p.phone)}'">${I('m_phone', 20)}कॉल करा</button>` : ''}<button class="vd-ghost" onclick="VD.shareOut('${jsq(p.title + ' — ₹' + p.price + ' • ' + c.name + ' (टिटवी)')}')">${I('b_share', 20)}शेअर</button></div><small class="vd-note">सावधान: न पाहता आगाऊ पैसे पाठवू नका</small>`;
    else if (p.type === 'note') { const v = VD.v(p.vid); b = `<button class="vd-notep" onclick="${v ? `VD.go('notes','${jsq(p.vid)}')` : ''}">${I('l_pdf', 44)}<span><b>${esc(p.title)}</b><small>नोट्स • वाचा व ऐका</small></span>${I('b_chev', 18)}</button>`; }
    else if (p.type === 'alert') { const left = p.at ? Math.max(0, p.hours - (Date.now() - p.at) / 36e5) : p.hours; b = `<div class="vd-alert">${I('v_flash', 36)}<span><b>${esc(p.text)}</b><small>फ्लॅश अलर्ट • ${left > 0 ? 'फक्त ' + MR(Math.ceil(left)) + ' तास बाकी' : 'संपला'}</small></span></div>`; }
    else b = `<p class="vd-p">${esc(p.text || '')}</p>`;
    return `<div class="vd-post">${head}${b}</div>`;
  };
  VD.vote = (pid, i) => { const p = VD.postsOf().find((x) => x.id === pid); D.posts[pid] = { vote: i }; if (p && p.type === 'quiz' && i === p.c) D.points += 10; save(); VD.render(); };
  VD.postDel = (pid) => { if (!confirm('ही पोस्ट काढायची?')) return; D.myPosts = D.myPosts.filter((p) => p.id !== pid); save(); VD.render(); };
  const PF = [['all', 'सगळं'], ['rate', 'बाजारभाव'], ['poll', 'पोल'], ['quiz', 'क्विझ'], ['offer', 'ऑफर'], ['note', 'नोट्स'], ['alert', 'अलर्ट']];
  V.posts = (chId) => {
    const c = chId ? VD.ch(chId) : null; const f = S.pf || 'all';
    let list = VD.postsOf(chId || null).filter((p) => chId || D.subs[p.ch] || p.ch === 'me');
    const alerts = list.filter((p) => p.type === 'alert');
    if (f !== 'all') list = list.filter((p) => p.type === f); else list = list.filter((p) => p.type !== 'alert');
    return VD.head('पोस्ट', c ? esc(c.name) : 'तुमच्या सदस्य चॅनलच्या', 'g_poll', chId === 'me' ? VD.gbtn('b_plus', 'नवीन पोस्ट', 'VD.postNew()', 42) : '') +
      `<div class="vd-chips">${PF.map(([k, l]) => VD.chip('', l, f === k, `VD.S.pf='${k}';VD.render()`)).join('')}</div>` +
      (f === 'all' ? alerts.map(VD.postHtml).join('') : '') + (list.length ? list.map(VD.postHtml).join('') : VD.empty('g_poll', 'अजून पोस्ट नाहीत', chId === 'me' ? 'बाजारभाव, पोल किंवा ऑफर टाका' : '')) + VD.nav('');
  };
  VD.postNew = () => {
    VD.sheet('नवीन पोस्ट', `<div class="vd-menu">${VD.mi('b_edit', 'मजकूर', "VD.postMake('text')")}${VD.mi('g_poll', 'पोल', "VD.postMake('poll')")}${VD.mi('g_rupee', 'बाजारभाव / दरपत्रक', "VD.postMake('rate')")}${VD.mi('l_tag', 'ऑफर / उत्पादन', "VD.postMake('offer')")}${VD.mi('v_flash', 'फ्लॅश अलर्ट', "VD.postMake('alert')")}</div>`);
  };
  VD.postMake = (t) => {
    VD.closeSheet(); const id = 'my' + Date.now(); let p = null;
    if (t === 'text') { const x = (prompt('पोस्ट लिहा:') || '').trim(); if (x) p = { id, type: 'text', text: x }; }
    if (t === 'poll') { const q = (prompt('प्रश्न:') || '').trim(); const o = (prompt('पर्याय (स्वल्पविरामाने वेगळे करा):', 'हो, नाही') || '').split(',').map((x) => x.trim()).filter(Boolean); if (q && o.length >= 2) p = { id, type: 'poll', q, opts: o, votes: o.map(() => 0) }; }
    if (t === 'rate') { const title = (prompt('शीर्षक:', 'आजचे बाजारभाव') || '').trim(); const rows = (prompt('वस्तू=दर, स्वल्पविरामाने (उदा. कापूस=7200, कांदा=2450):') || '').split(',').map((x) => x.split('=').map((y) => y.trim())).filter((r) => r[0] && r[1]).map((r) => [r[0], r[1].replace(/[^\d]/g, ''), '0']); if (title && rows.length) p = { id, type: 'rate', title, unit: '₹', rows }; }
    if (t === 'offer') { const title = (prompt('उत्पादनाचं नाव:') || '').trim(); const price = +(prompt('किंमत (₹):') || 0); const ph = (prompt('संपर्क क्रमांक:', D.mine.ch && D.mine.ch.phone || '') || '').trim(); if (title && price) p = { id, type: 'offer', title, price, mrp: 0, phone: ph }; }
    if (t === 'alert') { const x = (prompt('अलर्ट संदेश:') || '').trim(); const h = +(prompt('किती तासांसाठी?', '12') || 12); if (x) p = { id, type: 'alert', text: x, hours: h }; }
    if (!p) return; p.at = Date.now(); D.myPosts.unshift(p); save(); VD.render(); toast('पोस्ट झाली ✓');
  };

  // ---------- चॅनलचं पान (बोर्ड ७) ----------
  V.channel = (id) => {
    if (!id) return V.subs();
    const c = VD.ch(id); const vids = VD.list((v) => v.ch === id); const tab = S.chtab || 'home';
    const courses = DATA.courses.filter((x) => x.ch === id); const posts = VD.postsOf(id);
    const pop = vids.slice().sort((a, b) => b.views - a.views); const first = pop[0];
    const cover = first ? VD.img(first, 'vd-chcover') : '<div class="vd-chcover"></div>';
    const tabs = [['home', 'होम'], ['videos', 'व्हिडिओ'], ['courses', 'कोर्स'], ['live', 'लाईव्ह'], ['posts', 'पोस्ट'], ['info', 'माहिती']];
    let body = '';
    if (tab === 'home') {
      body = (first ? VD.sec('v_play', 'नवीन आहात? आधी हे पाहा') + `<div class="vd-feat">${VD.thumb(first, 358, 201)}<div class="vd-fmeta"><div onclick="VD.open('${jsq(first.id)}')"><b>${esc(first.title)}</b><small>${num(first.views)} व्ह्यूज • ${fmt(first.dur)}</small></div></div></div>` : '') +
        (pop.length > 1 ? VD.sec('flame', 'लोकप्रिय', VD.all_("VD.S.chtab='videos';VD.render()")) + `<div class="vd-row">${pop.slice(1, 8).map((v) => VD.card(v, 168)).join('')}</div>` : '') +
        (courses.length ? VD.sec('v_course', 'कोर्स व प्लेलिस्ट', `<span class="vd-cnt">${MR(courses.length)}</span>`) + `<div class="vd-row">${courses.map(VD.courseCard).join('')}</div>` : '') +
        (vids.length > 1 ? `<div class="vd-card vd-stepc" onclick="VD.radioStart('${jsq(id)}')">${I('m_radio', 40)}<span><b>रेडिओ मोड</b><small>या चॅनलचे सगळे व्हिडिओ सलग फक्त आवाजात</small></span>${I('b_playw', 34)}</div>` : '') +
        (posts.length ? VD.sec('g_poll', 'ताजी पोस्ट', VD.all_(`VD.go('posts','${jsq(id)}')`, 'सर्व')) + VD.postHtml(posts[0]) : '') +
        (!vids.length ? VD.empty('v_cam', 'अजून व्हिडिओ नाहीत', c.mine ? 'पहिला व्हिडिओ टाका!' : '', c.mine ? `<button class="vd-btn" onclick="VD.go('upload')">${I('v_cam', 22)}व्हिडिओ टाका</button>` : '') : '');
    } else if (tab === 'videos') {
      const sort = S.chsort || 'new'; const l = vids.slice().sort((a, b) => sort === 'new' ? a.ago - b.ago : b.views - a.views);
      body = `<div class="vd-chips">${VD.chip('', 'नवीन', sort === 'new', "VD.S.chsort='new';VD.render()")}${VD.chip('', 'लोकप्रिय', sort === 'pop', "VD.S.chsort='pop';VD.render()")}</div>` + (l.length ? l.map((v) => VD.vrow(v)).join('') : VD.empty('v_play', 'अजून व्हिडिओ नाहीत'));
    } else if (tab === 'courses') body = courses.length ? `<div class="vd-grid1">${courses.map(VD.courseCard).join('')}</div>` : VD.empty('v_course', 'या चॅनलचे कोर्स नाहीत');
    else if (tab === 'live') body = DATA.live && DATA.live.ch === id ? VD.liveCard() : c.mine ? `<div class="vd-pad"><button class="vd-cta" onclick="VD.go('golive')">${I('v_live', 28)}लाईव्ह जा</button></div>` : VD.empty('v_live', 'आत्ता लाईव्ह नाही', 'सदस्य व्हा आणि 🔔 दाबा — लाईव्ह सुरू झालं की कळेल');
    else if (tab === 'posts') body = (c.mine ? `<div class="vd-pad"><button class="vd-btn wide" onclick="VD.postNew()">${I('b_plus', 20)}नवीन पोस्ट</button></div>` : '') + (posts.length ? posts.map(VD.postHtml).join('') : VD.empty('g_poll', 'अजून पोस्ट नाहीत'));
    else body = `<div class="vd-card"><p class="vd-p">${esc(c.desc || '')}</p>${VD.srow('v_pin', 'ठिकाण', esc(c.place || '—'))}${VD.srow('v_subs', 'सदस्य', num(c.subs))}${VD.srow('v_play', 'व्हिडिओ', MR(vids.length))}${c.badge ? VD.srow('v_badge', 'ओळख', esc(c.badge)) : ''}${c.phone ? VD.srow('m_phone', 'संपर्क', esc(c.phone)) : ''}</div>${c.mine ? '' : `<div class="vd-pad"><button class="vd-ghost" onclick="VD.go('rights','ch:${jsq(id)}')">${I('lock', 22)}चॅनलची तक्रार करा</button></div>`}`;
    const right = c.mine ? VD.gbtn('b_edit', 'चॅनल बदला', "VD.go('mych')", 42) : VD.gbtn('b_share', 'शेअर', `VD.shareOut('${jsq('टिटवीवर "' + c.name + '" चॅनल पाहा')}')`, 42);
    return `<div class="vd-chtop">${cover}<div class="vd-chbar">${VD.wbtn('b_back', 'मागे', 'VD.back()||VD.home()', 42)}<span class="vd-cfill"></span>${VD.wbtn('b_search', 'शोधा', "VD.go('search')", 42)}${right}</div></div>
      <div class="vd-chhead">${VD.avatar(c, 78, '#fff')}<div><h2>${esc(c.name)} ${VD.badge(c, 18)}</h2>${c.badge ? `<span class="vd-gr">${esc(c.badge)}</span>` : ''}<small>@${esc(c.handle || 'me')} • ${num(c.subs + (D.subs[id] && !c.mine ? 1 : 0))} सदस्य • ${MR(vids.length)} व्हिडिओ${courses.length ? ' • ' + MR(courses.length) + ' कोर्स' : ''}</small></div></div>
      <p class="vd-desc" onclick="this.classList.toggle('open')">${esc(c.desc || '')}</p>
      <div class="vd-pad row">${c.mine ? `<button class="vd-cta" onclick="VD.go('upload')">${I('v_cam', 26)}व्हिडिओ टाका</button><button class="vd-ghost" onclick="VD.go('studio')">${I('v_chart', 24)}स्टुडिओ</button>` : `<button class="vd-cta ${D.subs[id] ? 'done' : ''}" onclick="VD.sub('${jsq(id)}')">${D.subs[id] ? I('b_check', 24) + 'सदस्य आहात' : 'सदस्य व्हा'}</button><button class="vd-ghost sq ${D.bell[id] ? 'on' : ''}" aria-label="सूचना" onclick="VD.bellT('${jsq(id)}')">${I('b_bell', 24)}${D.bell[id] ? 'सगळ्या' : ''}</button>`}</div>
      <div class="vd-tabs scroll">${tabs.map(([k, l]) => `<button class="${tab === k ? 'on' : ''}" onclick="VD.S.chtab='${k}';VD.render()">${l}</button>`).join('')}</div>${body}${VD.nav('subs')}`;
  };
  VD.srow = (ill, t, v) => `<div class="vd-srow">${I(ill, 30)}<span><b>${t}</b><small>${v}</small></span></div>`;
  VD.after.channel = () => {};
  const goCh = VD.go;
  VD.go = (view, arg) => { if (view === 'channel' && arg !== S.arg) S.chtab = 'home'; goCh(view, arg); };

  // ---------- सदस्यत्व ----------
  V.subs = () => {
    const cs = VD.chans().filter((c) => D.subs[c.id]);
    const feed = VD.list((v) => D.subs[v.ch]).sort((a, b) => a.ago - b.ago);
    const sug = VD.chans().filter((c) => !D.subs[c.id] && !c.mine && VD.list((v) => v.ch === c.id).length).slice(0, 6);
    return `<div class="vd-hhead">${I('v_subs', 38)}<div class="vd-ht"><h1>सदस्यत्व</h1><small>${MR(cs.length)} चॅनलचे सदस्य</small></div>${VD.wbtn('g_poll', 'पोस्ट', "VD.go('posts')", 42)}</div>
      ${cs.length ? `<div class="vd-row tight">${cs.map((c) => `<button class="vd-subc" onclick="VD.go('channel','${jsq(c.id)}')">${VD.avatar(c, 58, D.bell[c.id] ? '#fb923c' : '')}<span>${esc(c.short || c.name)}</span></button>`).join('')}</div>` : ''}
      ${feed.length ? VD.sec('v_play', 'नवीन व्हिडिओ') + feed.slice(0, 20).map((v) => VD.vrow(v)).join('') : VD.empty('v_subs', 'अजून कोणाचे सदस्य नाही', 'खालचे चॅनल पाहा')}
      ${sug.length ? VD.sec('flame', 'हे चॅनल पाहा') + sug.map((c) => `<div class="vd-chl">${VD.avatar(c, 46)}<span onclick="VD.go('channel','${jsq(c.id)}')"><b>${esc(c.name)} ${VD.badge(c)}</b><small>${esc(c.cat)} • ${num(c.subs)} सदस्य</small></span><button class="vd-subb" onclick="VD.sub('${jsq(c.id)}')">सदस्य व्हा</button></div>`).join('') : ''}${VD.nav('subs')}`;
  };

  // ---------- शोध (बोर्ड १२) ----------
  const SF = [['all', 'सगळे'], ['video', 'व्हिडिओ'], ['channel', 'चॅनल'], ['course', 'कोर्स'], ['live', 'लाईव्ह']];
  function sRes() {
    const q = (S.q || '').trim(); const f = S.sf || 'all';
    if (!q) {
      const rec = D.searches.slice(0, 8);
      return (rec.length ? VD.sec('b_clock', 'अलीकडचे शोध', `<button class="vd-all" onclick="VD.D.searches=[];VD.save();VD.render()">पुसा</button>`) + `<div class="vd-chips wrap">${rec.map((r) => VD.chip('b_search', esc(r), 0, `VD.sq('${jsq(r)}')`)).join('')}</div>` : '') +
        VD.sec('flame', 'लोक हे शोधतात') + `<div class="vd-chips wrap">${['पुरणपोळी', 'अलंकार', 'बोंडअळी', 'रायगड', 'डेटा वाचवा', 'अभंग', 'मुलांच्या गोष्टी'].map((r) => VD.chip('', r, 0, `VD.sq('${jsq(r)}')`)).join('')}</div>`;
    }
    const lq = q.toLowerCase(); const words = lq.split(/\s+/).filter((w) => w.length > 1);
    const m = (s) => { s = String(s || '').toLowerCase(); return words.length && words.every((w) => s.includes(w.replace(/(ची|चा|चे|ला|ने|त)$/u, '').slice(0, Math.max(2, w.length - 1)))); };
    const any = (s) => { s = String(s || '').toLowerCase(); return words.some((w) => w.length > 2 && s.includes(w.slice(0, Math.max(3, w.length - 2)))); };
    let out = '';
    const chs = VD.chans().filter((c) => m(c.name + ' ' + c.cat + ' ' + c.desc) || any(c.name));
    if ((f === 'all' || f === 'channel') && chs.length) out += chs.slice(0, 3).map((c) => `<div class="vd-chl">${VD.avatar(c, 52)}<span onclick="VD.go('channel','${jsq(c.id)}')"><b>${esc(c.name)} ${VD.badge(c)}</b><small>${c.badge ? esc(c.badge) + ' • ' : ''}${num(c.subs)} सदस्य</small></span>${c.mine ? '' : `<button class="vd-subb ${D.subs[c.id] ? 'on' : ''}" onclick="VD.sub('${jsq(c.id)}')">${D.subs[c.id] ? 'सदस्य' : 'सदस्य व्हा'}</button>`}</div>`).join('');
    if (f === 'all' || f === 'video') {
      const inside = [];
      VD.list().forEach((v) => (v.cc || []).forEach((c) => { if (any(c[2]) && inside.filter((x) => x.v === v).length < 1) inside.push({ v, c }); }));
      if (inside.length) out += VD.sec('m_lyrics', 'व्हिडिओच्या आत सापडलं') + inside.slice(0, 4).map(({ v, c }) => `<div class="vd-vrow">${VD.thumb(v, 120, 68, { onclick: `VD.open('${jsq(v.id)}',${c[0]})` })}<div class="vd-vt" onclick="VD.open('${jsq(v.id)}',${c[0]})"><b>${esc(v.title)}</b><small><em class="vd-tm on">${fmt(c[0])}</em> “…${esc(c[2])}…”</small></div></div>`).join('');
      let vids = VD.list((v) => m(v.title + ' ' + v.desc + ' ' + (v.tags || '') + ' ' + v.cat + ' ' + VD.ch(v.ch).name) || any(v.title));
      if (S.short) vids = vids.filter((v) => (v.dur || 0) < 1200);
      if (vids.length) out += VD.sec('v_play', 'व्हिडिओ') + vids.map((v) => VD.vrow(v)).join('');
    }
    if (f === 'all' || f === 'course') { const cs = DATA.courses.filter((c) => m(c.title + ' ' + c.desc) || any(c.title)); if (cs.length) out += VD.sec('v_course', 'कोर्स') + `<div class="vd-row">${cs.map(VD.courseCard).join('')}</div>`; }
    if ((f === 'all' || f === 'live') && DATA.live && (m(DATA.live.title) || f === 'live')) out += VD.sec('v_live', 'लाईव्ह') + VD.liveCard();
    return out || VD.empty('b_search', `“${esc(q)}” सापडलं नाही`, 'दुसरा शब्द वापरून पाहा');
  }
  V.search = () => `<div class="vd-top">${VD.wbtn('b_back', 'मागे', 'VD.back()||VD.home()', 42)}<div class="vd-sbar">${I('b_search', 22)}<input id="vdQ" value="${esc(S.q || '')}" placeholder="व्हिडिओ, चॅनल, कोर्स शोधा…" oninput="VD.sTyping(this.value)" onkeydown="if(event.key==='Enter')VD.sq(this.value)">${S.q ? `<button class="vd-x" aria-label="पुसा" onclick="VD.sq('')">${I('b_close', 22)}</button>` : ''}</div>${VD.gbtn('mic', 'बोलून शोधा', "VD.listen((t)=>VD.sq(t),'काय शोधायचं ते सांगा')", 44)}</div>
    ${S.heard ? `<small class="vd-heard">${I('mic', 16)}ऐकलं: “${esc(S.heard)}”</small>` : ''}
    <div class="vd-chips">${SF.map(([k, l]) => VD.chip('', l, (S.sf || 'all') === k, `VD.S.sf='${k}';VD.render()`)).join('')}${VD.chip('b_clock', '२० मि.पेक्षा कमी', S.short, 'VD.S.short=!VD.S.short;VD.render()')}${VD.chip('lang_mr', 'मराठी', true, "VD.toast('सगळे व्हिडिओ मराठीत आहेत')")}</div>
    <div id="vdSRes">${sRes()}</div>${VD.nav('explore')}`;
  VD.after.search = () => { const i = document.getElementById('vdQ'); if (i && !S.q) setTimeout(() => i.focus(), 100); };
  let sT = 0;
  VD.sTyping = (v) => { S.q = v; S.heard = ''; clearTimeout(sT); sT = setTimeout(() => { const r = document.getElementById('vdSRes'); if (r) { r.innerHTML = sRes(); VD.hydrate(r); } }, 220); };
  VD.sq = (q, heard) => {
    S.q = (q || '').trim(); S.heard = heard || '';
    if (S.q) { D.searches = [S.q].concat(D.searches.filter((x) => x !== S.q)).slice(0, 10); save(); }
    if (S.view !== 'search') VD.go('search'); else VD.render();
  };

  // ---------- तुमचं (बोर्ड १३) ----------
  V.library = () => {
    const nSubs = Object.keys(D.subs).length; const runC = DATA.courses.filter((c) => { const p = VD.courseProg(c); return p.done > 0 && p.done < p.total; }).length;
    const hist = Object.keys(D.hist).map(VD.v).filter(Boolean).filter(VD.allowed).sort((a, b) => D.hist[b.id].at - D.hist[a.id].at);
    const todayN = Object.keys(D.hist).filter((k) => new Date(D.hist[k].at).toISOString().slice(0, 10) === today()).length;
    const tile = (ill, t, s, fn) => `<button class="vd-tile" onclick="${fn}">${I(ill, 38)}<b>${t}</b><small>${s}</small></button>`;
    const dlN = Object.keys(D.dl).length;
    const scr = D.screen.day === today() ? D.screen.sec : 0; const mins = Math.round(scr / 60); const pct = Math.min(100, Math.round((mins / (D.set.limitMin || 60)) * 100));
    const my = VD.myCh();
    return `<div class="vd-hhead"><img class="vd-av" src="./img/vd/a_you.webp" alt="" style="width:52px;height:52px;box-shadow:0 0 0 3px #fb923c"><div class="vd-ht"><h1>तुमचं</h1><small>${MR(nSubs)} चॅनलचे सदस्य • ${MR(runC)} कोर्स चालू</small></div>${VD.wbtn('b_gear', 'सेटिंग्ज', 'VD.controls()', 42)}</div>
      <div class="vd-tiles">${tile('b_clock', 'इतिहास', `आज ${MR(todayN)} व्हिडिओ`, "VD.go('list','hist')")}${tile('bmk', 'नंतर पाहा', MR(D.later.length) + ' व्हिडिओ', "VD.go('list','later')")}${tile('b_download', 'डाउनलोड', MR(dlN) + ' • नेटशिवाय', "VD.go('list','dl')")}${tile('v_like', 'आवडलेले', MR(Object.keys(D.liked).length) + ' व्हिडिओ', "VD.go('list','liked')")}${tile('v_course', 'माझे कोर्स', MR(runC) + ' चालू', "VD.go('courses')")}${tile('l_note', 'माझ्या नोट्स', MR(D.notes.length) + ' नोट्स', "VD.go('list','notes')")}${tile('l_target', 'उजळणी', MR(D.miss.length) + ' चुकलेले प्रश्न', 'VD.review()')}${tile('m_trophy', 'गुण', MR(D.points) + ' • ' + MR(D.streak.n || 0) + ' दिवस', "VD.toast('क्विझ सोडवा, कोर्स पूर्ण करा — गुण वाढतील')")}</div>
      ${hist.length ? VD.sec('b_clock', 'अलीकडे पाहिलेले', VD.all_("VD.go('list','hist')")) + `<div class="vd-row">${hist.slice(0, 8).map((v) => VD.card(v, 150)).join('')}</div>` : ''}
      ${VD.sec('v_subs', 'तुमचं चॅनल')}
      ${my ? `<div class="vd-chl">${VD.avatar(my, 52)}<span onclick="VD.go('channel','me')"><b>${esc(my.name)}</b><small>${MR(VD.myVids().length)} व्हिडिओ • ${MR(D.mine.videos.filter((v) => v.draft).length)} ड्राफ्ट</small></span>${I('b_chev', 18)}</div><div class="vd-pad row"><button class="vd-btn" onclick="VD.go('upload')">${I('v_cam', 20)}टाका</button><button class="vd-btn" onclick="VD.go('studio')">${I('v_chart', 20)}स्टुडिओ</button><button class="vd-btn" onclick="VD.go('golive')">${I('v_live', 20)}लाईव्ह</button></div>` : `<div class="vd-card vd-stepc">${I('v_cam', 44)}<span><b>तुमचं चॅनल बनवा</b><small>शेती, शिक्षण, व्यवसाय — तुमचं ज्ञान व्हिडिओतून सांगा</small></span><button class="vd-btn sm" onclick="VD.go('mych')">बनवा</button></div>`}
      ${VD.sec('m_gauge', 'डेटा वाचवा', '<span class="vd-cnt">कमी नेट? आम्ही सांभाळतो</span>')}
      <div class="vd-card">${VD.srowSw('b_download', 'Wi-Fi वर आपोआप डाउनलोड', '“नंतर पाहा” + कोर्सचे पुढचे धडे (३ पर्यंत)', D.set.wifiDl, "VD.D.set.wifiDl=!VD.D.set.wifiDl;VD.save();VD.render();VD.autoDl()")}${VD.srowSw('x_phones', 'मोबाईल डेटावर फक्त आवाज', 'चित्र नाही, फक्त ऐका', D.set.mobileAudio, "VD.D.set.mobileAudio=!VD.D.set.mobileAudio;VD.save();VD.render()")}</div>
      ${VD.sec('hour', 'आजचा स्क्रीन वेळ')}
      <div class="vd-card"><div class="vd-scr"><span class="vd-pring sm" style="--k:${pct * 3.6}deg"><b>${MR(pct)}%</b></span><span><b>${MR(mins)} मि. • मर्यादा ${MR(D.set.limitMin)} मि.</b><small>मर्यादा ओलांडली की आठवण देऊ</small></span></div><div class="vd-speeds">${[30, 60, 90, 120].map((m) => `<button class="${D.set.limitMin === m ? 'on' : ''}" onclick="VD.D.set.limitMin=${m};VD.save();VD.render()">${MR(m)} मि.</button>`).join('')}</div>${VD.srowSw('m_sleep', 'विश्रांतीची आठवण', 'दर ४५ मिनिटांनी “थोडा ब्रेक घ्या”', D.set.breakRemind, "VD.D.set.breakRemind=!VD.D.set.breakRemind;VD.save();VD.render()")}</div>
      ${VD.sec('group', 'कुटुंब')}
      <div class="vd-menu pad">${VD.mi('v_kids', 'मुलांचा मोड', 'VD.kidsEnter()', 'फक्त मंजूर व्हिडिओ • वेळेची मर्यादा • PIN')}${VD.mi('m_groupl', 'कोण पाहतंय? (प्रोफाइल)', "VD.go('profiles')", 'सध्या: ' + esc(VD.prof().name) + ' • ' + esc(VD.prof().age))}${VD.mi('v_pin', 'जवळचे चॅनल', "VD.go('nearby')", esc(D.place))}${window.renderChannelsModule ? VD.mi('l_mega', 'मजकूर चॅनल (पोस्ट, क्विझ, नोट्स)', 'VD.oldChannels()', 'आधीचे चॅनल इथे आहेत') : ''}${VD.mi('lock', 'हक्क व तक्रार', "VD.go('rights')")}</div>${VD.nav('you')}`;
  };
  VD.srowSw = (ill, t, s, on, fn) => `<div class="vd-srow">${I(ill, 32)}<span><b>${t}</b><small>${s}</small></span>${VD.sw(on, fn, t)}</div>`;
  VD.oldChannels = () => { P.close(); document.body.classList.remove('vd-full'); window.renderChannelsModule(); document.body.classList.add('chn-full'); };
  VD.review = () => {
    const L = D.miss.map((m) => { const v = VD.v(m.vid); return v && v.quiz && v.quiz[m.qi] ? Object.assign({ vid: m.vid }, v.quiz[m.qi]) : null; }).filter(Boolean);
    if (!L.length) { toast('चुकलेले प्रश्न नाहीत — छान!'); return; }
    VD.quizAll(L[0].vid, L, 'उजळणी — चुकलेले प्रश्न');
  };

  V.list = (k) => {
    const T = { hist: ['इतिहास', 'b_clock'], later: ['नंतर पाहा', 'bmk'], dl: ['डाउनलोड', 'b_download'], liked: ['आवडलेले', 'v_like'], notes: ['माझ्या सगळ्या नोट्स', 'l_note'], mine: ['माझे व्हिडिओ', 'v_cam'] }[k] || ['यादी', 'v_play'];
    let ids = [];
    if (k === 'hist') ids = Object.keys(D.hist).sort((a, b) => D.hist[b].at - D.hist[a].at);
    if (k === 'later') ids = D.later; if (k === 'dl') ids = Object.keys(D.dl); if (k === 'liked') ids = Object.keys(D.liked);
    if (k === 'notes') {
      const by = {}; D.notes.forEach((n) => (by[n.vid] = by[n.vid] || []).push(n));
      const ks = Object.keys(by);
      return VD.head(T[0], MR(D.notes.length) + ' नोट्स', T[1]) + (ks.length ? ks.map((vid) => { const v = VD.v(vid); if (!v) return ''; return `<div class="vd-card"><div class="vd-cardh" onclick="VD.go('notes','${jsq(vid)}')">${VD.img(v, '', 'width:64px;height:36px;border-radius:8px;object-fit:cover')}<b>${esc(v.title)}</b>${I('b_chev', 16)}</div>${by[vid].sort((a, b) => a.t - b.t).map((n) => `<div class="vd-note-r"><button class="vd-tm" onclick="VD.open('${jsq(vid)}',${n.t})">${fmt(n.t)}</button><p>${esc(n.text)}</p></div>`).join('')}</div>`; }).join('') : VD.empty('l_note', 'अजून नोट्स नाहीत', 'व्हिडिओ पाहताना “माझ्या नोट्स” मध्ये लिहा'));
    }
    const vids = ids.map(VD.v).filter(Boolean).filter(VD.allowed);
    const clear = k === 'hist' && vids.length ? `<button class="vd-all" onclick="if(confirm('इतिहास पुसायचा?')){VD.D.hist={};VD.save();VD.render()}">पुसा</button>` : '';
    return VD.head(T[0], MR(vids.length) + ' व्हिडिओ', T[1], clear) + (vids.length ? vids.map((v) => VD.vrow(v, k === 'hist' ? { meta: `${esc(VD.ch(v.ch).short)} • ${D.hist[v.id].done ? 'पूर्ण पाहिला' : fmt(D.hist[v.id].pos) + ' पर्यंत'}` } : null)).join('') : VD.empty(T[1], 'इथे अजून काही नाही', k === 'dl' ? 'व्हिडिओवर “डाउनलोड” दाबा — नेटशिवाय पाहता येईल' : ''));
  };

  // ---------- माझं चॅनल बनवा ----------
  V.mych = () => {
    const c = D.mine.ch || {}; const cats = ['शिक्षण', 'शेती', 'व्यवसाय', 'खाद्य', 'भक्ती', 'इतिहास', 'तंत्रज्ञान', 'स्थानिक', 'मनोरंजन', 'मुलांचे', 'इतर'];
    S.mc = S.mc || { name: c.name || '', handle: c.handle || '', cat: c.cat || 'शिक्षण', desc: c.desc || '', place: c.place || D.place, phone: c.phone || '', av: c.av || '' };
    const m = S.mc;
    return VD.head(c.name ? 'चॅनल बदला' : 'तुमचं चॅनल बनवा', 'नाव, प्रकार आणि ओळख', 'v_subs') + `<div class="vd-form pad">
      <button class="vd-avpick" onclick="document.getElementById('vdAvF').click()">${m.av ? VD.avatar({ av: m.av }, 84) : I('a_you', 84)}<small>फोटो बदला</small></button><input type="file" id="vdAvF" accept="image/*" hidden onchange="VD.mcAv(this)">
      <label>चॅनलचं नाव<input value="${esc(m.name)}" oninput="VD.S.mc.name=this.value" placeholder="उदा. पाटील शेती सल्ला"></label>
      <label>हँडल (@)<input value="${esc(m.handle)}" oninput="VD.S.mc.handle=this.value.replace(/[^a-z0-9_]/gi,'').toLowerCase()" placeholder="patil_sheti"></label>
      <label>प्रकार</label><div class="vd-chips wrap">${cats.map((k) => VD.chip('', k, m.cat === k, `VD.S.mc.cat='${k}';VD.render()`)).join('')}</div>
      <label>वर्णन<textarea oninput="VD.S.mc.desc=this.value" placeholder="तुमच्या चॅनलवर काय पाहायला मिळेल?">${esc(m.desc)}</textarea></label>
      <label>गाव / शहर<input value="${esc(m.place)}" oninput="VD.S.mc.place=this.value"></label>
      <label>संपर्क (ऐच्छिक)<input value="${esc(m.phone)}" inputmode="tel" oninput="VD.S.mc.phone=this.value"></label>
      <button class="vd-cta" onclick="VD.mcSave()">${I('b_check', 26)}जतन करा</button></div>`;
  };
  VD.mcAv = async (inp) => { const f = inp.files && inp.files[0]; if (!f || !media()) return; const id = await media().put(f); S.mc.av = 'idb:' + id; VD.render(); };
  VD.mcSave = () => {
    const m = S.mc; if (!m.name.trim()) { toast('चॅनलचं नाव लिहा'); return; }
    D.mine.ch = Object.assign(D.mine.ch || { subs: 0, founded: Date.now() }, { name: m.name.trim(), short: m.name.trim(), handle: m.handle || 'me', cat: m.cat, desc: m.desc, place: m.place, phone: m.phone, av: m.av || './img/vd/a_you.webp' });
    save(); S.mc = null; toast('चॅनल तयार ✓'); VD.back() || VD.go('channel', 'me');
  };

  // ---------- व्हिडिओ टाका (बोर्ड १४) + हक्क तपासणी (बोर्ड २७) ----------
  const UCATS = ['शिक्षण', 'शेती', 'व्यवसाय', 'भक्ती', 'खाद्य', 'इतिहास', 'तंत्रज्ञान', 'स्थानिक', 'मनोरंजन', 'मुलांचे'];
  V.upload = () => {
    if (!D.mine.ch) return VD.head('व्हिडिओ टाका', '', 'v_cam') + VD.empty('v_subs', 'आधी तुमचं चॅनल बनवा', 'एकदाच — नाव आणि प्रकार', `<button class="vd-btn" onclick="VD.go('mych')">${I('b_plus', 20)}चॅनल बनवा</button>`);
    const u = S.up;
    if (!u) return VD.head('व्हिडिओ टाका', esc(D.mine.ch.name), 'v_cam') + `<div class="vd-pad"><button class="vd-pick" onclick="document.getElementById('vdUpF').click()">${I('v_cam', 90)}<b>फोनमधून व्हिडिओ निवडा</b><small>किंवा कॅमेऱ्याने आत्ता शूट करा</small></button><input type="file" id="vdUpF" accept="video/*" hidden onchange="VD.upPick(this)"></div>
      <div class="vd-card"><div class="vd-cardh">${I('m_shield', 28)}<b>टाकण्याआधी</b></div><p class="vd-p">• स्वतः बनवलेला किंवा परवानगी असलेलाच व्हिडिओ टाका.<br>• दुसऱ्या कंपनीचं गाणं / चित्रपटाचा भाग परवानगीशिवाय नको.<br>• व्हिडिओ सध्या तुमच्या फोनमध्येच साठवला जातो; सर्व्हर जोडल्यावर सगळ्यांना दिसेल.</p></div>
      ${D.mine.videos.filter((v) => v.draft).length ? VD.sec('b_edit', 'ड्राफ्ट') + D.mine.videos.filter((v) => v.draft).map((v) => `<div class="vd-chl">${I('b_edit', 36)}<span onclick="VD.upDraft('${v.id}')"><b>${esc(v.title || 'नाव नाही')}</b><small>ड्राफ्ट • ${fmt(v.dur)}</small></span><button class="vd-more" aria-label="काढा" onclick="VD.upDel('${v.id}')">${I('b_trash', 18)}</button></div>`).join('') : ''}`;
    if (u.step === 'rights') return VD.rightsStep();
    const d = u.dur || 0; const tr = u.trim || [0, d];
    const th = (u.thumbs || []).map((t, i) => `<button class="vd-thsel ${u.thumbSel === i ? 'on' : ''}" onclick="VD.S.up.thumbSel=${i};VD.render()"><img src="${t.url}" alt="">${i === 3 ? '<em>स्वतःचा</em>' : ''}</button>`).join('');
    const ext = (ill, t, s, fn) => `<button class="vd-ext" onclick="${fn}">${I(ill, 30)}<b>${t}</b><small>${s}</small></button>`;
    return VD.head('व्हिडिओ टाका', esc(D.mine.ch.name), 'v_cam', VD.gbtn('b_close', 'रद्द करा', 'VD.upCancel()', 40)) + `
      <div class="vd-uprev"><video id="vdUpV" src="${u.url}" playsinline controls preload="metadata"></video></div>
      <div class="vd-card"><div class="vd-cardh">${I('m_trim', 26)}<b>कापा: ${fmt(tr[0])} ते ${fmt(tr[1])}</b><span class="vd-cnt">${fmt(tr[1] - tr[0])}</span></div>
        <label class="vd-rng">सुरुवात<input type="range" min="0" max="${Math.floor(d)}" value="${Math.floor(tr[0])}" onchange="VD.upTrim(0,this.value)"></label><label class="vd-rng">शेवट<input type="range" min="0" max="${Math.floor(d)}" value="${Math.floor(tr[1])}" onchange="VD.upTrim(1,this.value)"></label></div>
      ${VD.sec('l_photo', 'थंबनेल')}<div class="vd-row tight">${th || '<small class="vd-sub2">चित्रे बनत आहेत…</small>'}<button class="vd-thsel add" onclick="document.getElementById('vdThF').click()">${I('l_photo', 30)}<em>फोटो</em></button><input type="file" id="vdThF" accept="image/*" hidden onchange="VD.upThumb(this)"></div>
      <div class="vd-form pad"><label>शीर्षक <button class="vd-link" onclick="VD.upSuggest()">${I('ai', 16)}सुचवा</button><input id="vdUT" value="${esc(u.title)}" oninput="VD.S.up.title=this.value" placeholder="उदा. कापसावरील बोंडअळी — सोपे उपाय"></label>
      <label>वर्णन<textarea oninput="VD.S.up.desc=this.value" placeholder="व्हिडिओत काय आहे?">${esc(u.desc)}</textarea></label></div>
      <div class="vd-chips wrap">${UCATS.map((k) => VD.chip('', k, u.cat === k, `VD.S.up.cat='${k}';VD.render()`)).join('')}</div>
      <div class="vd-seg">${[['public', 'सार्वजनिक'], ['link', 'फक्त लिंक'], ['private', 'खाजगी']].map(([k, l]) => `<button class="${u.vis === k ? 'on' : ''}" onclick="VD.S.up.vis='${k}';VD.render()">${l}</button>`).join('')}</div>
      <div class="vd-card">${VD.srowSw('cal', 'वेळ ठरवून प्रकाशित करा', u.sched ? new Date(u.publishAt).toLocaleString('mr-IN', { dateStyle: 'medium', timeStyle: 'short' }) : 'आत्ताच', !!u.sched, 'VD.upSched()')}</div>
      ${VD.sec('v_play', 'टिटवी जोडण्या')}<div class="vd-exts">
        ${ext('b_note', 'अध्याय', u.chapters.length ? MR(u.chapters.length) + ' जोडले' : 'वेळ + नाव', 'VD.upChapter()')}
        ${ext('v_cc', 'सबटायटल', u.cc.length ? 'मराठी ✓ (' + MR(u.cc.length) + ' ओळी)' : '.srt / .vtt फाईल', "document.getElementById('vdCcF').click()")}
        ${ext('l_target', 'क्विझ', u.quiz.length ? MR(u.quiz.length) + ' प्रश्न जोडले' : 'प्रश्न जोडा', 'VD.upQuiz()')}
        ${ext('l_pdf', 'नोट्स', u.notesText ? 'जोडल्या ✓' : 'जोडा', 'VD.upNotes()')}
        ${ext('l_tag', 'उत्पादन', u.product ? '₹' + MR(u.product.price) : 'किंमत, संपर्क', 'VD.upProduct()')}
        ${ext('v_kids', 'मुलांसाठी', u.kids ? 'हो' : 'नाही', 'VD.S.up.kids=!VD.S.up.kids;VD.render()')}
      </div><input type="file" id="vdCcF" accept=".srt,.vtt,text/vtt" hidden onchange="VD.upCc(this)">
      <div class="vd-pad row"><button class="vd-ghost" onclick="VD.upSave(true)">${I('b_edit', 22)}ड्राफ्ट</button><button class="vd-cta" onclick="VD.upNext()">${I('m_shield', 26)}हक्क तपासा व प्रकाशित करा</button></div>`;
  };
  VD.upPick = (inp) => {
    const f = inp.files && inp.files[0]; if (!f) return;
    if (f.size > 600 * 1048576) { toast('व्हिडिओ ६०० MB पेक्षा मोठा आहे — लहान करून टाका'); return; }
    const url = URL.createObjectURL(f);
    S.up = { file: f, url, dur: 0, trim: null, thumbs: [], thumbSel: 0, title: f.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').slice(0, 80), desc: '', cat: (D.mine.ch && D.mine.ch.cat) || 'शिक्षण', vis: 'public', sched: false, publishAt: 0, chapters: [], cc: [], quiz: [], notesText: '', product: null, kids: false, rating: 'U', step: 'edit', rights: {} };
    const tv = document.createElement('video'); tv.preload = 'auto'; tv.muted = true; tv.playsInline = true; tv.src = url;
    tv.onloadedmetadata = async () => {
      S.up.dur = tv.duration || 0; S.up.trim = [0, S.up.dur]; VD.render();
      const grab = (t) => new Promise((res) => { tv.onseeked = () => { try { const c = document.createElement('canvas'); const w = 480; c.width = w; c.height = Math.round(w * (tv.videoHeight || 270) / (tv.videoWidth || 480)); c.getContext('2d').drawImage(tv, 0, 0, c.width, c.height); c.toBlob((b) => res(b), 'image/jpeg', 0.8); } catch (e) { res(null); } }; tv.currentTime = t; });
      for (const f2 of [0.2, 0.5, 0.8]) { const b = await grab(S.up.dur * f2); if (b && S.up) S.up.thumbs.push({ blob: b, url: URL.createObjectURL(b) }); }
      if (S.view === 'upload') VD.render();
    };
    VD.render();
  };
  VD.upTrim = (k, v) => { const u = S.up; u.trim[k] = +v; if (u.trim[1] <= u.trim[0] + 1) u.trim[k ? 1 : 0] = k ? Math.min(u.dur, u.trim[0] + 1) : Math.max(0, u.trim[1] - 1); const pv = document.getElementById('vdUpV'); if (pv) pv.currentTime = u.trim[k]; VD.render(); };
  VD.upThumb = (inp) => { const f = inp.files && inp.files[0]; if (!f) return; S.up.thumbs[3] = { blob: f, url: URL.createObjectURL(f) }; S.up.thumbSel = 3; VD.render(); };
  VD.upSuggest = async () => {
    const u = S.up; const ep = (localStorage.getItem('titvi_ai_endpoint_key_v1') || '').trim();
    if (ep && navigator.onLine && u.desc) { try { const r = await fetch(ep, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt: 'या वर्णनावरून व्हिडिओसाठी एक छोटं, आकर्षक मराठी शीर्षक दे (फक्त शीर्षक): ' + u.desc }) }); if (r.ok) { const j = await r.json(); const t = (j.reply || j.text || '').trim().replace(/^["“]|["”]$/g, ''); if (t) { u.title = t.slice(0, 90); VD.render(); return; } } } catch (e) {} }
    if (u.desc) { u.title = u.desc.split(/[.?!।\n]/)[0].slice(0, 70); VD.render(); toast('वर्णनावरून सुचवलं'); } else toast('आधी वर्णन लिहा — त्यावरून शीर्षक सुचवू');
  };
  VD.upSched = () => {
    const u = S.up; if (u.sched) { u.sched = false; u.publishAt = 0; VD.render(); return; }
    const def = new Date(Date.now() + 864e5); def.setHours(8, 0, 0, 0);
    const s = prompt('कधी प्रकाशित करायचं? (YYYY-MM-DD HH:MM)', def.toISOString().slice(0, 10) + ' 08:00'); if (!s) return;
    const t = new Date(s.replace(' ', 'T')).getTime(); if (!t || t < Date.now()) { toast('भविष्यातली वेळ लिहा'); return; }
    u.sched = true; u.publishAt = t; VD.render();
  };
  VD.upChapter = () => {
    const u = S.up; const list = u.chapters.map((c) => `${fmt(c[0])} ${c[1]}`).join('\n');
    const s = prompt(`अध्याय: प्रत्येक ओळीत “मिनिट:सेकंद नाव” (उदा. 0:00 ओळख)\n\nआत्ता:\n${list || '—'}`, list.replace(/[०-९]/g, (d) => '०१२३४५६७८९'.indexOf(d)));
    if (s == null) return;
    u.chapters = s.split('\n').map((l) => { const m = l.trim().match(/^(\d+):(\d{1,2})\s+(.+)$/); return m ? [(+m[1]) * 60 + (+m[2]), m[3]] : null; }).filter(Boolean).sort((a, b) => a[0] - b[0]);
    if (u.chapters.length && u.chapters[0][0] > 0) u.chapters.unshift([0, 'सुरुवात']);
    VD.render();
  };
  function parseSubs(txt) {
    const out = []; const blocks = txt.replace(/\r/g, '').split(/\n\n+/);
    const tm = (s) => { const m = s.trim().replace(',', '.').match(/(?:(\d+):)?(\d+):(\d+(?:\.\d+)?)/); return m ? (+(m[1] || 0)) * 3600 + (+m[2]) * 60 + parseFloat(m[3]) : null; };
    blocks.forEach((b) => { const ls = b.split('\n'); const i = ls.findIndex((l) => l.includes('-->')); if (i < 0) return; const [a, z] = ls[i].split('-->'); const s = tm(a), e = tm(z); const t = ls.slice(i + 1).join(' ').replace(/<[^>]+>/g, '').trim(); if (s != null && e != null && t) out.push([Math.round(s * 100) / 100, Math.round(e * 100) / 100, t]); });
    return out;
  }
  VD.upCc = async (inp) => { const f = inp.files && inp.files[0]; if (!f) return; const cc = parseSubs(await f.text()); if (!cc.length) { toast('सबटायटल फाईल वाचता आली नाही'); return; } S.up.cc = cc; VD.render(); toast(MR(cc.length) + ' ओळी जोडल्या ✓'); };
  VD.upQuiz = () => {
    const u = S.up; const t = prompt('कोणत्या वेळी प्रश्न यावा? (मिनिट:सेकंद)', '0:30'); if (!t) return; const m = t.match(/(\d+):(\d+)/); if (!m) return;
    const q = (prompt('प्रश्न:') || '').trim(); if (!q) return;
    const opts = (prompt('४ पर्याय, स्वल्पविरामाने (पहिला बरोबर):') || '').split(',').map((x) => x.trim()).filter(Boolean); if (opts.length < 2) { toast('किमान २ पर्याय हवेत'); return; }
    const exp = (prompt('स्पष्टीकरण (ऐच्छिक):') || '').trim();
    const correct = opts[0]; const sh = opts.slice().sort(() => Math.random() - 0.5);
    u.quiz.push({ t: (+m[1]) * 60 + (+m[2]), q, opts: sh, c: sh.indexOf(correct), exp }); u.quiz.sort((a, b) => a.t - b.t); VD.render();
  };
  VD.upNotes = () => { const s = prompt('नोट्स लिहा (प्रेक्षकांना “नोट्स” मध्ये दिसतील):', S.up.notesText || ''); if (s == null) return; S.up.notesText = s.trim(); VD.render(); };
  VD.upProduct = () => { const t = (prompt('उत्पादनाचं नाव (रिकामं = काढा):', (S.up.product || {}).title || '') || '').trim(); if (!t) { S.up.product = null; VD.render(); return; } const p = +(prompt('किंमत ₹:', '') || 0); const mrp = +(prompt('मूळ किंमत ₹ (ऐच्छिक):', '') || 0); S.up.product = { title: t, price: p, mrp: mrp > p ? mrp : Math.round(p * 1.0001) }; VD.render(); };
  VD.upCancel = () => { if (S.up && !confirm('हा व्हिडिओ टाकणं रद्द करायचं?')) return; S.up = null; VD.render(); };
  VD.upNext = () => { const u = S.up; if (!u.title.trim()) { toast('शीर्षक लिहा'); return; } if (!u.dur) { toast('व्हिडिओ अजून तयार होत आहे…'); return; } u.step = 'rights'; u.rstep = 1; VD.render(); const m = document.getElementById('mainView'); if (m) m.scrollTop = 0; };
  // हक्क तपासणी — ४ पायऱ्या
  VD.rightsStep = () => {
    const u = S.up; const r = u.rights; const k = u.rstep || 1;
    const stp = ['मालकी', 'संगीत', 'वय', 'नियम'].map((l, i) => `<span class="${i + 1 < k ? 'done' : i + 1 === k ? 'cur' : ''}"><i>${i + 1 < k ? '✓' : MR(i + 1)}</i>${l}</span>`).join('');
    const opt = (key, val, label, sub) => `<button class="vd-ropt ${r[key] === val ? 'on' : ''}" onclick="VD.S.up.rights.${key}='${val}';VD.render()"><i></i><span><b>${label}</b>${sub ? `<small>${sub}</small>` : ''}</span></button>`;
    let body = '';
    if (k === 1) body = `<h3 class="vd-rq">हा व्हिडिओ कोणाचा आहे?</h3>${opt('own', 'me', 'मी स्वतः बनवला आहे')}${opt('own', 'perm', 'दुसऱ्याचा — पण लेखी परवानगी आहे')}${opt('own', 'other', 'दुसऱ्याचा आहे (टीव्ही, चित्रपट, दुसऱ्याचा व्हिडिओ)')}${r.own === 'other' ? `<div class="vd-warn">${I('lock', 30)}<span><b>हा व्हिडिओ टाकता येणार नाही</b><small>परवानगीशिवाय दुसऱ्याचा व्हिडिओ टाकणं कायद्याने चुकीचं आहे.</small></span></div>` : ''}`;
    if (k === 2) body = `<h3 class="vd-rq">व्हिडिओमध्ये गाणं / संगीत आहे का?</h3>${opt('music', 'none', 'संगीत नाही / माझं स्वतःचं')}${opt('music', 'titvi', 'टिटवी म्युझिकमधलं मोफत गाणं')}${opt('music', 'perm', 'दुसऱ्या कंपनीचं गाणं — परवानगी आहे')}${opt('music', 'noperm', 'दुसऱ्या कंपनीचं गाणं — परवानगी नाही')}
      ${r.music === 'noperm' ? `<div class="vd-warn">${I('l_music', 34)}<span><b>गाण्याची परवानगी नाही</b><small>काय करायचं ते निवडा:</small></span></div>${opt('fix', 'mute', 'व्हिडिओचा आवाज बंद करून टाका', 'चित्र राहील, गाणं ऐकू येणार नाही')}${opt('fix', 'change', 'गाणं बदला', 'स्वतःचं किंवा मोफत गाणं लावून पुन्हा टाका')}` : ''}`;
    if (k === 3) body = `<h3 class="vd-rq">कोणत्या वयासाठी योग्य?</h3>${[['U', 'सर्वांसाठी (U)'], ['U/A 7+', '७ वर्षांपुढे (U/A 7+)'], ['U/A 13+', '१३ वर्षांपुढे'], ['U/A 16+', '१६ वर्षांपुढे'], ['A', 'फक्त प्रौढ (A)']].map(([v2, l]) => opt('age', v2, l)).join('')}`;
    if (k === 4) body = `<h3 class="vd-rq">टिटवीचे नियम</h3><div class="vd-card"><p class="vd-p">• हिंसा, द्वेष, शिवीगाळ नाही<br>• फसवणूक, खोटी माहिती, खोटे उपचार नाहीत<br>• दुसऱ्याची खाजगी माहिती / फोटो परवानगीशिवाय नाही<br>• मुलांसाठीच्या व्हिडिओत जाहिरात-फसवणूक नाही</p></div>${opt('rules', 'ok', 'मी हे नियम पाळले आहेत')}<small class="vd-note">आपोआप गाणं ओळखणं (Content ID) सर्व्हर जोडल्यावर येईल — आत्ता तपासणी तुमच्या उत्तरांवरून होते. चुकीचं उत्तर दिल्यास व्हिडिओ काढला जाऊ शकतो.</small>`;
    const can = k === 1 ? r.own && r.own !== 'other' : k === 2 ? r.music && (r.music !== 'noperm' || r.fix === 'mute') : k === 3 ? !!r.age : r.rules === 'ok';
    const changeSong = k === 2 && r.music === 'noperm' && r.fix === 'change';
    return VD.head('हक्क तपासणी', 'प्रकाशित करण्याआधी ४ पायऱ्या', 'm_shield', '', `VD.S.up.rstep>1?(VD.S.up.rstep--,VD.render()):(VD.S.up.step='edit',VD.render())`) + `<div class="vd-stepper">${stp}</div><div class="vd-pad">${body}</div>
      <div class="vd-pad">${changeSong ? `<button class="vd-cta" onclick="VD.S.up.step='edit';VD.render()">${I('b_back', 24)}परत जा — गाणं बदला</button>` : k < 4 ? `<button class="vd-cta" ${can ? '' : 'disabled'} onclick="VD.S.up.rstep++;VD.render()">पुढे${I('b_chev', 20)}</button>` : `<button class="vd-cta" ${can ? '' : 'disabled'} onclick="VD.upSave(false)">${I('b_check', 26)}प्रकाशित करा</button>`}</div>`;
  };
  VD.upSave = async (draft) => {
    const u = S.up; if (!u || !media()) return;
    if (!draft && !u.rights.rules) { toast('आधी हक्क तपासणी पूर्ण करा'); return; }
    toast('जतन करत आहे…');
    try {
      const mediaId = u.mediaId || await media().put(u.file); u.mediaId = mediaId;
      let thumbId = ''; const t = u.thumbs[u.thumbSel] || u.thumbs[0]; if (t) thumbId = await media().put(t.blob);
      const id = u.id || 'my' + Date.now();
      const rec = { id, mediaId, thumbId, title: u.title.trim(), desc: u.desc.trim(), cat: u.cat, dur: Math.round(((u.trim ? u.trim[1] - u.trim[0] : u.dur) || u.dur) * 10) / 10, fullDur: u.dur, trim: u.trim && (u.trim[0] > 0.5 || u.trim[1] < u.dur - 0.5) ? u.trim : null, vis: u.vis, at: Date.now(), publishAt: u.sched ? u.publishAt : 0,
        chapters: u.chapters, cc: u.cc, quiz: u.quiz, notesText: u.notesText, product: u.product, kids: u.kids ? 1 : 0, rating: u.rights.age || 'U', muted: u.rights.fix === 'mute' ? 1 : 0, rights: u.rights, views: 0, draft: !!draft,
        summary: u.chapters.map((c) => [c[0], c[1]]) };
      if (rec.kids && D.kids) D.kids.ok.me = 1;
      D.mine.videos = D.mine.videos.filter((x) => x.id !== id); D.mine.videos.unshift(rec); save();
      S.up = null; toast(draft ? 'ड्राफ्ट जतन ✓' : u.sched ? 'ठरलेल्या वेळी प्रकाशित होईल ✓' : 'व्हिडिओ प्रकाशित झाला ✓');
      if (draft) VD.render(); else { S.stack = []; S.view = 'home'; VD.go('channel', 'me'); }
    } catch (e) { toast('जतन झालं नाही — फोनमध्ये जागा आहे का ते पाहा'); }
  };
  VD.upDraft = async (id) => {
    const v = D.mine.videos.find((x) => x.id === id); if (!v || !media()) return; const b = await media().get(v.mediaId); if (!b) { toast('फाईल सापडली नाही'); return; }
    S.up = { id: v.id, mediaId: v.mediaId, file: b, url: URL.createObjectURL(b), dur: v.fullDur || v.dur, trim: v.trim || [0, v.fullDur || v.dur], thumbs: [], thumbSel: 0, title: v.title, desc: v.desc, cat: v.cat, vis: v.vis, sched: !!v.publishAt, publishAt: v.publishAt, chapters: v.chapters || [], cc: v.cc || [], quiz: v.quiz || [], notesText: v.notesText || '', product: v.product, kids: !!v.kids, step: 'edit', rights: v.rights || {} };
    if (v.thumbId) { const tb = await media().get(v.thumbId); if (tb) S.up.thumbs = [{ blob: tb, url: URL.createObjectURL(tb) }]; }
    VD.render();
  };
  VD.upDel = async (id) => { if (!confirm('ड्राफ्ट काढायचा?')) return; const v = D.mine.videos.find((x) => x.id === id); D.mine.videos = D.mine.videos.filter((x) => x.id !== id); save(); if (v && media()) { media().del(v.mediaId); if (v.thumbId) media().del(v.thumbId); } VD.render(); };
  VD.myDel = async (id) => { if (!confirm('हा व्हिडिओ कायमचा काढायचा?')) return; const v = D.mine.videos.find((x) => x.id === id); D.mine.videos = D.mine.videos.filter((x) => x.id !== id); save(); if (v && media()) { media().del(v.mediaId); if (v.thumbId) media().del(v.thumbId); } if (P.cur && P.cur.id === id) P.close(); VD.render(); };

  // ---------- स्टुडिओ (बोर्ड १५) ----------
  V.studio = () => {
    if (!D.mine.ch) return VD.head('स्टुडिओ', '', 'v_chart') + VD.empty('v_chart', 'आधी तुमचं चॅनल बनवा', '', `<button class="vd-btn" onclick="VD.go('mych')">चॅनल बनवा</button>`);
    const per = S.per || 7; const days = []; for (let i = per - 1; i >= 0; i--) days.push(new Date(Date.now() - i * 864e5).toISOString().slice(0, 10));
    const L = (d) => D.log[d] || { mv: 0, mine: {} };
    const views = days.reduce((a, d) => a + (L(d).mv || 0), 0); const secs = days.reduce((a, d) => a + Object.values(L(d).mine || {}).reduce((x, y) => x + y, 0), 0);
    const mine = VD.myVids(); const qa = Object.keys(D.quiz).filter((k) => mine.some((v) => k.startsWith(v.id + '_'))).length;
    const last7 = []; for (let i = 6; i >= 0; i--) last7.push(new Date(Date.now() - i * 864e5));
    const vals = last7.map((d) => L(d.toISOString().slice(0, 10)).mv || 0); const mx = Math.max(1, ...vals);
    const DN = ['रवि', 'सोम', 'मंगळ', 'बुध', 'गुरू', 'शुक्र', 'शनि'];
    const stuckV = mine.map((v) => [v, (D.stuck[v.id] || [])]).filter((x) => x[1].length).sort((a, b) => b[1].length - a[1].length)[0];
    let stuckH = '';
    if (stuckV) { const [v, ts] = stuckV; const B = 20; const bins = new Array(B).fill(0); ts.forEach((t) => bins[Math.min(B - 1, Math.floor(t / (v.dur || 60) * B))]++); const m2 = Math.max(...bins); const pk = bins.indexOf(m2); stuckH = `<div class="vd-card"><div class="vd-cardh">${I('v_q', 26)}<b>“हे समजलं नाही” — कुठे?</b></div><small class="vd-sub2">${esc(v.title)}</small><div class="vd-heat red">${bins.map((b, i) => `<i style="height:${6 + (b / m2) * 40}px" class="${i === pk ? 'pk' : ''}"></i>`).join('')}</div><div class="vd-heatl"><span>०:००</span><b>${fmt((pk + 0.5) / B * v.dur)} — ${MR(m2)} वेळा</b><span>${fmt(v.dur)}</span></div><small class="vd-note">सुचवण: या भागावर छोटा, सोपा व्हिडिओ बनवा</small></div>`; }
    const top = mine.slice().sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 5);
    return VD.head('स्टुडिओ', esc(D.mine.ch.name), 'v_chart', VD.gbtn('b_plus', 'व्हिडिओ टाका', "VD.go('upload')", 42)) + `
      <div class="vd-seg">${[[7, '७ दिवस'], [28, '२८ दिवस'], [365, 'वर्ष']].map(([k, l]) => `<button class="${per === k ? 'on' : ''}" onclick="VD.S.per=${k};VD.render()">${l}</button>`).join('')}</div>
      <div class="vd-kpis"><div>${I('v_play', 28)}<small>व्ह्यूज</small><b>${num(views)}</b></div><div>${I('b_clock', 28)}<small>पाहण्याचा वेळ</small><b>${MR((secs / 3600).toFixed(1))} तास</b></div><div>${I('v_subs', 28)}<small>सदस्य</small><b>${num(D.mine.ch.subs || 0)}</b></div><div>${I('l_target', 28)}<small>क्विझ उत्तरं</small><b>${MR(qa)}</b></div></div>
      <div class="vd-card"><div class="vd-cardh">${I('v_chart', 26)}<b>व्ह्यूज — या आठवड्यात</b><span class="vd-cnt">${MR(vals.reduce((a, b) => a + b, 0))}</span></div><div class="vd-bars">${vals.map((x, i) => `<span><i style="height:${8 + (x / mx) * 90}px"></i><small>${DN[last7[i].getDay()]}</small></span>`).join('')}</div></div>
      ${stuckH}
      ${VD.sec('flame', 'सर्वात जास्त चाललेले')}${top.length ? top.map((v) => `<div class="vd-vrow">${VD.thumb(v, 120, 68)}<div class="vd-vt"><b>${esc(v.title)}</b><small>${MR(v.views || 0)} व्ह्यूज${v.publishAt && v.publishAt > Date.now() ? ' • ठरलेल्या वेळी येईल' : ''} • ${v.vis === 'private' ? 'खाजगी' : v.vis === 'link' ? 'फक्त लिंक' : 'सार्वजनिक'}</small></div><button class="vd-more" aria-label="काढा" onclick="VD.myDel('${v.id}')">${I('b_trash', 18)}</button></div>`).join('') : VD.empty('v_cam', 'अजून व्हिडिओ नाहीत', '', `<button class="vd-btn" onclick="VD.go('upload')">${I('v_cam', 20)}पहिला व्हिडिओ</button>`)}
      ${VD.sec('chat', 'कमेंट्स सांभाळा')}<div class="vd-card">${VD.srow('m_shield', `${MR(D.hidden || 0)} कमेंट्स थांबवल्या`, 'ब्लॉक शब्द: ' + MR(D.blocked.length) + ' — ' + esc(D.blocked.join(', ')))}<button class="vd-btn wide" onclick="VD.blockEdit()">${I('b_edit', 18)}ब्लॉक शब्द बदला</button></div>
      <small class="vd-note pad">आकडे सध्या फक्त या फोनवरचे आहेत. सर्व्हर जोडल्यावर सगळ्या प्रेक्षकांचे आकडे दिसतील.</small>`;
  };
  VD.blockEdit = () => { const s = prompt('ब्लॉक करायचे शब्द (स्वल्पविरामाने):', D.blocked.join(', ')); if (s == null) return; D.blocked = s.split(',').map((x) => x.trim()).filter(Boolean); save(); VD.render(); };

  // ---------- लाईव्ह (बोर्ड १६) ----------
  VD.liveCard = () => {
    const L = DATA.live; if (!L) return ''; const c = VD.ch(L.ch); const rk = 'live_' + today(); const h = new Date().getHours();
    return `<div class="vd-livec">${I('v_live', 50)}<span><b>${esc(L.title)}</b><small>${esc(c.short)} • ${h >= L.hour && h < L.hour + 2 ? 'आत्ता वेळ झाली' : 'आज संध्या ' + MR(L.hour - 12) + ' वा.'}</small></span><button class="vd-rem ${D.reminders[rk] ? 'on' : ''}" onclick="VD.remind('${rk}')">${I(D.reminders[rk] ? 'b_check' : 'b_bell', 18)}${D.reminders[rk] ? 'आठवण ठेवली' : 'आठवण'}</button></div>`;
  };
  V.live = () => {
    const L = DATA.live; const c = L ? VD.ch(L.ch) : null;
    return VD.head('लाईव्ह', 'प्रश्नोत्तरं • पोल • चॅट', 'v_live') + (L ? VD.sec('cal', 'आज ठरलेलं') + VD.liveCard() + `<div class="vd-card"><p class="vd-p">${esc(c.name)} यांचं लाईव्ह ठरलेल्या वेळी इथे दिसेल. लाईव्ह पाहणं व चॅट <b>सर्व्हर जोडल्यावर</b> सुरू होईल — तोपर्यंत आठवण ठेवा आणि त्यांचे व्हिडिओ पाहा.</p><button class="vd-btn wide" onclick="VD.go('channel','${jsq(L.ch)}')">${I('v_subs', 20)}चॅनल पाहा</button></div>` : '') +
      VD.sec('v_cam', 'तुम्ही लाईव्ह जा') + `<div class="vd-card vd-stepc">${I('v_live', 48)}<span><b>कॅमेऱ्यासमोर लाईव्ह</b><small>पोल, पिन प्रश्न, चॅट — संपल्यावर रेकॉर्डिंग तुमच्या चॅनलवर जतन होईल</small></span></div><div class="vd-pad"><button class="vd-cta" onclick="VD.go('golive')">${I('v_live', 28)}लाईव्ह सुरू करा</button></div>`;
  };
  const LV = { stream: null, rec: null, chunks: [], start: 0, chat: [], poll: null, pin: '', tick: 0 };
  V.golive = () => {
    if (!D.mine.ch) return VD.head('लाईव्ह', '', 'v_live') + VD.empty('v_subs', 'आधी तुमचं चॅनल बनवा', '', `<button class="vd-btn" onclick="VD.go('mych')">चॅनल बनवा</button>`);
    const on = !!LV.rec; const el = on ? (Date.now() - LV.start) / 1000 : 0;
    const p = LV.poll; const tot = p ? p.votes.reduce((a, b) => a + b, 0) || 1 : 1;
    return `<div class="vd-livebox"><video id="vdCam" playsinline muted autoplay></video>${on ? `<span class="vd-lbadge">LIVE</span><span class="vd-lview">${I('b_clock', 16)}<b id="vdLT">${fmt(el)}</b></span>` : ''}<button class="vd-lflip" onclick="VD.liveFlip()" aria-label="कॅमेरा बदला">${I('b_repeat', 22)}</button></div>
      <div class="vd-wt"><h2 id="vdLTitle">${esc(LV.title || D.mine.ch.name + ' — लाईव्ह')}</h2><small>${esc(D.mine.ch.name)} • ${on ? 'चालू आहे • रेकॉर्ड होत आहे' : 'सुरू व्हायचंय'}</small></div>
      ${on ? '' : `<div class="vd-form pad"><label>लाईव्हचं नाव<input value="${esc(LV.title || '')}" oninput="VD.LV.title=this.value" placeholder="उदा. सराव परीक्षा — प्रश्नोत्तरं"></label></div><div class="vd-pad"><button class="vd-cta red" onclick="VD.liveStart()">${I('v_live', 28)}लाईव्ह सुरू करा</button></div><small class="vd-note pad">इतर लोकांना लाईव्ह दिसण्यासाठी सर्व्हर लागेल. आत्ता हे रेकॉर्ड होऊन तुमच्या चॅनलवर व्हिडिओ म्हणून जतन होईल.</small>`}
      ${p ? `<div class="vd-card"><div class="vd-cardh">${I('g_poll', 26)}<b>लाईव्ह पोल: ${esc(p.q)}</b><span class="vd-cnt">${MR(tot)} मतं</span></div><div class="vd-poll">${p.opts.map((o, i) => `<button onclick="VD.lvVote(${i})"><i style="width:${Math.round(p.votes[i] / tot * 100)}%"></i><span>${esc(o)}</span><em>${MR(Math.round(p.votes[i] / tot * 100))}%</em></button>`).join('')}</div></div>` : ''}
      ${LV.pin ? `<div class="vd-pinq">${I('v_pin', 20)}<span><b>पिन प्रश्न:</b> ${esc(LV.pin)}</span></div>` : ''}
      ${on ? `<div class="vd-pad row"><button class="vd-btn" onclick="VD.lvPoll()">${I('g_poll', 18)}पोल</button><button class="vd-btn" onclick="VD.lvPin()">${I('v_pin', 18)}पिन</button><button class="vd-btn red" onclick="VD.liveEnd(true)">${I('b_close', 18)}संपवा</button></div>` : ''}
      <div class="vd-lchat">${LV.chat.map((m) => `<div><b>${esc(m.who)}</b> ${esc(m.text)}</div>`).join('') || '<small class="vd-sub2">लाईव्ह चॅट इथे दिसेल</small>'}</div>
      <div class="vd-inbar fix"><input id="vdLIn" placeholder="लाईव्ह चॅटमध्ये लिहा…" onkeydown="if(event.key==='Enter')VD.lvSay()"><button class="vd-send" aria-label="पाठवा" onclick="VD.lvSay()">${I('g_send', 24)}</button></div>`;
  };
  VD.LV = LV;
  VD.after.golive = async () => {
    if (!D.mine.ch) return;
    if (!LV.stream) {
      try { LV.stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: LV.face || 'user', width: { ideal: 1280 }, height: { ideal: 720 } }, audio: true }); } catch (e) { toast('कॅमेरा / मायक्रोफोन सुरू झाला नाही — परवानगी द्या'); return; }
    }
    const v = document.getElementById('vdCam'); if (v) { v.srcObject = LV.stream; v.play().catch(() => {}); }
    clearInterval(LV.tick); LV.tick = setInterval(() => { if (S.view !== 'golive') { clearInterval(LV.tick); VD.liveEnd(false); return; } const t = document.getElementById('vdLT'); if (t && LV.rec) t.textContent = fmt((Date.now() - LV.start) / 1000); }, 1000);
  };
  VD.liveFlip = async () => { if (LV.rec) { toast('लाईव्ह चालू असताना कॅमेरा बदलता येत नाही'); return; } LV.face = LV.face === 'environment' ? 'user' : 'environment'; if (LV.stream) LV.stream.getTracks().forEach((t) => t.stop()); LV.stream = null; VD.render(); };
  VD.liveStart = () => {
    if (!LV.stream || !window.MediaRecorder) { toast('या फोनवर लाईव्ह रेकॉर्डिंग चालत नाही'); return; }
    LV.chunks = []; const r = new MediaRecorder(LV.stream); LV.rec = r; LV.start = Date.now(); LV.chat = [{ who: 'टिटवी', text: 'लाईव्ह सुरू झालं — रेकॉर्ड होत आहे' }];
    r.ondataavailable = (e) => { if (e.data && e.data.size) LV.chunks.push(e.data); }; r.start(1000); VD.render();
  };
  VD.liveEnd = async (ask) => {
    const r = LV.rec; LV.rec = null;
    const stopAll = () => { if (LV.stream) LV.stream.getTracks().forEach((t) => t.stop()); LV.stream = null; clearInterval(LV.tick); };
    if (!r) { stopAll(); return; }
    if (ask && !confirm('लाईव्ह संपवायचं? रेकॉर्डिंग तुमच्या चॅनलवर जतन होईल.')) { LV.rec = r; return; }
    const secs = (Date.now() - LV.start) / 1000;
    r.onstop = async () => {
      stopAll(); const b = new Blob(LV.chunks, { type: r.mimeType || 'video/webm' }); LV.chunks = [];
      if (b.size < 5000 || !media()) { toast('रेकॉर्डिंग खूप लहान — जतन केलं नाही'); return; }
      const mid = await media().put(b);
      D.mine.videos.unshift({ id: 'my' + Date.now(), mediaId: mid, thumbId: '', title: (LV.title || D.mine.ch.name + ' — लाईव्ह') + ' (रेकॉर्डिंग)', desc: 'लाईव्हचं रेकॉर्डिंग', cat: D.mine.ch.cat, dur: Math.round(secs), at: Date.now(), publishAt: 0, chapters: [], cc: [], quiz: [], views: 0, vis: 'public', rating: 'U', live: 1, rights: { own: 'me', rules: 'ok' } });
      save(); LV.poll = null; LV.pin = ''; LV.chat = []; toast('लाईव्हचं रेकॉर्डिंग चॅनलवर जतन ✓');
      if (S.view === 'golive') VD.go('channel', 'me');
    };
    try { r.stop(); } catch (e) { stopAll(); }
  };
  VD.lvSay = () => { const i = document.getElementById('vdLIn'); const x = (i && i.value || '').trim(); if (!x) return; LV.chat.push({ who: meName(), text: x }); VD.render(); };
  VD.lvPoll = () => { const q = (prompt('पोलचा प्रश्न:', 'पुढचा विषय?') || '').trim(); if (!q) return; const o = (prompt('पर्याय (स्वल्पविरामाने):', 'समास, वाक्यप्रचार, म्हणी') || '').split(',').map((x) => x.trim()).filter(Boolean); if (o.length < 2) return; LV.poll = { q, opts: o, votes: o.map(() => 0) }; VD.render(); };
  VD.lvVote = (i) => { if (LV.poll) { LV.poll.votes[i]++; VD.render(); } };
  VD.lvPin = () => { const q = prompt('पिन करायचा प्रश्न (रिकामं = काढा):', LV.pin || ''); if (q == null) return; LV.pin = q.trim(); VD.render(); };

  // ---------- जवळचे चॅनल (बोर्ड १७) ----------
  V.nearby = () => {
    const R = { village: 5, taluka: 20, district: 60 }; const sc = S.nsc || 'village';
    const all = VD.chans().filter((c) => !c.mine && c.place === D.place && c.km > 0 && c.km <= R[sc]);
    const trusted = all.filter((c) => c.trust);
    const vids = VD.list((v) => all.some((c) => c.id === v.ch) && !v.ent);
    return VD.head('जवळचे चॅनल', 'तुमच्या गावाचं, तालुक्याचं', 'v_pin', `<button class="vd-place" onclick="VD.setPlace()">${esc(D.place)} ▾</button>`) + `
      <div class="vd-seg">${[['village', 'गाव'], ['taluka', 'तालुका'], ['district', 'जिल्हा']].map(([k, l]) => `<button class="${sc === k ? 'on' : ''}" onclick="VD.S.nsc='${k}';VD.render()">${l}</button>`).join('')}</div>
      <div class="vd-mapc">${I('v_pin', 46)}<span><b>${MR(R[sc])} किमी परिसरात ${MR(all.length)} चॅनल</b><small>${esc(D.place)} आणि आसपास</small></span></div>
      ${trusted.length ? VD.sec('v_badge', 'विश्वासू चॅनल') + trusted.map((c) => `<div class="vd-chl">${VD.avatar(c, 50)}<span onclick="VD.go('channel','${jsq(c.id)}')"><b>${esc(c.name)} ${VD.badge(c)}</b>${VD.trust(c)}<small>${esc(c.desc)}</small></span><em class="vd-km">${MR(c.km)} किमी</em></div>`).join('') : ''}
      ${vids.length ? VD.sec('v_play', 'जवळचे व्हिडिओ') + vids.map((v) => VD.vrow(v, { meta: `${esc(VD.ch(v.ch).short)} • ${MR(VD.ch(v.ch).km)} किमी • ${num(v.views)} व्ह्यूज` })).join('') : VD.empty('v_pin', 'या परिसरात अजून चॅनल नाहीत', 'गावाचं नाव बदलून पाहा, किंवा तुमचं चॅनल बनवा')}
      <div class="vd-card vd-warnc">${I('m_shield', 40)}<span><b>व्हायरल व्हिडिओवर लगेच विश्वास ठेवू नका</b><small>“उद्या वादळ”, “मोफत योजना” असे व्हिडिओ आधी तपासा. हवामानासाठी भारतीय हवामान विभागाची (IMD) अधिकृत माहिती पाहा.</small><button class="vd-link" onclick="window.open('https://mausam.imd.gov.in','_blank')">${I('b_globe', 16)}mausam.imd.gov.in</button></span></div>${VD.nav('')}`;
  };
  VD.setPlace = () => { const p = (prompt('तुमचं गाव / शहर:', D.place) || '').trim(); if (!p) return; D.place = p; save(); VD.render(); };

  // ---------- मुलांचा मोड (बोर्ड १८) ----------
  VD.kidsEnter = () => {
    if (!D.kids.pin) {
      VD.sheet('मुलांचा मोड सुरू करा', `<div class="vd-form"><p class="vd-p">पालकांचा ४ अंकी PIN ठेवा — मुलांच्या मोडमधून बाहेर पडायला लागेल.</p><label>PIN<input id="vdKp1" type="password" inputmode="numeric" maxlength="4" placeholder="••••"></label><label>पुन्हा PIN<input id="vdKp2" type="password" inputmode="numeric" maxlength="4" placeholder="••••"></label><label>रोजची वेळ</label><div class="vd-speeds">${[30, 45, 60, 90].map((m) => `<button class="${D.kids.limit === m ? 'on' : ''}" onclick="VD.D.kids.limit=${m};this.parentNode.querySelectorAll('button').forEach(b=>b.classList.remove('on'));this.classList.add('on')">${MR(m)} मि.</button>`).join('')}</div><button class="vd-cta" onclick="VD.kidsSetup()">${I('v_kids', 28)}सुरू करा</button></div>`);
      return;
    }
    D.kids.on = true; save(); P.close(); S.stack = []; S.view = 'kids'; VD.render(true);
  };
  VD.kidsSetup = () => {
    const a = (document.getElementById('vdKp1') || {}).value || '', b = (document.getElementById('vdKp2') || {}).value || '';
    if (!/^\d{4}$/.test(a)) { toast('४ अंकी PIN लिहा'); return; } if (a !== b) { toast('दोन्ही PIN सारखे नाहीत'); return; }
    D.kids.pin = a; save(); VD.closeSheet(); VD.kidsEnter();
  };
  VD.kidsExit = () => {
    const p = prompt('बाहेर पडण्यासाठी पालकांचा PIN:'); if (p == null) return;
    if (p !== D.kids.pin) { toast('PIN चुकीचा'); return; }
    D.kids.on = false; save(); P.close(); VD.home(); toast('मुलांचा मोड बंद');
  };
  VD.kidsSettings = () => {
    const p = prompt('सेटिंग्जसाठी पालकांचा PIN:'); if (p !== D.kids.pin) { if (p != null) toast('PIN चुकीचा'); return; }
    const kc = VD.chans().filter((c) => c.kids || VD.list((v) => v.ch === c.id && v.kids).length || (c.mine && D.mine.videos.some((v) => v.kids)));
    VD.sheet('पालक सेटिंग्ज', `<div class="vd-form"><label>रोजची वेळ</label><div class="vd-speeds">${[30, 45, 60, 90, 120].map((m) => `<button class="${D.kids.limit === m ? 'on' : ''}" onclick="VD.D.kids.limit=${m};VD.save();VD.closeSheet();VD.render()">${MR(m)} मि.</button>`).join('')}</div><label>मंजूर चॅनल</label>${kc.map((c) => VD.srowSw('v_kids', esc(c.name), esc(c.cat || ''), !!D.kids.ok[c.id], `VD.D.kids.ok['${jsq(c.id)}']=VD.D.kids.ok['${jsq(c.id)}']?0:1;VD.save();VD.closeSheet();VD.render()`)).join('')}<button class="vd-ghost" onclick="VD.D.kids.sec=0;VD.save();VD.closeSheet();VD.render()">${I('b_repeat', 20)}आजची वेळ पुन्हा सुरू करा</button><button class="vd-ghost" onclick="VD.D.kids.pin='';VD.D.kids.on=false;VD.save();VD.closeSheet();VD.home()">PIN काढा व बाहेर पडा</button></div>`);
  };
  V.kids = () => {
    const used = D.kids.day === today() ? Math.round(D.kids.sec / 60) : 0; const lim = D.kids.limit; const left = Math.max(0, lim - used);
    const kc = S.kc || 'all'; const vids = VD.list((v) => kc === 'all' || v.kcat === kc);
    const nOk = Object.values(D.kids.ok).filter(Boolean).length;
    return `<div class="vd-khead">${I('v_kids', 48)}<div class="vd-ht"><h1>मुलांचा मोड</h1><small>फक्त पालकांनी मंजूर केलेलं</small></div>${VD.wbtn('lock', 'बाहेर पडा', 'VD.kidsExit()', 44)}</div>
      <div class="vd-kring"><span class="vd-pring kid" style="--k:${Math.min(360, (used / lim) * 360)}deg"><b>${MR(used)}</b><small>/ ${MR(lim)} मि.</small></span><span><b>आजचा वेळ</b><small>अजून ${MR(left)} मिनिटं पाहता येईल. वेळ संपल्यावर “छान! आता खेळायला जा”</small></span></div>
      ${VD.sec('flame', 'काय पाहायचं?')}<div class="vd-chips wrap">${[['all', 'v_home', 'सगळे'], ['गोष्टी', 'cv_moon', 'गोष्टी'], ['गाणी', 'l_music', 'गाणी'], ['अंक-अक्षरं', 'l_ebook', 'अंक-अक्षरं'], ['विज्ञान', 'v_sun', 'विज्ञान']].map(([k, ic, l]) => VD.chip(ic, l, kc === k, `VD.S.kc='${k}';VD.render()`)).join('')}</div>
      ${VD.sec('v_like', 'आवडते व्हिडिओ')}${vids.length ? `<div class="vd-kgrid">${vids.map((v) => `<button class="vd-kv" onclick="VD.open('${jsq(v.id)}')">${VD.img(v, '')}<span class="vd-dur">${fmt(v.dur)}</span><b>${esc(v.title)}</b></button>`).join('')}</div>` : VD.empty('v_kids', 'इथे अजून व्हिडिओ नाहीत', 'पालक सेटिंग्जमधून चॅनल मंजूर करा')}
      <div class="vd-card vd-kpar">${I('lock', 36)}<span><b>पालक PIN ने बंद</b><small>बाहेर पडायला PIN लागेल • मंजूर चॅनल: ${MR(nOk)} • नवीन चॅनलला पालकांची परवानगी</small></span><button class="vd-btn sm" onclick="VD.kidsSettings()">${I('b_gear', 18)}पालक</button></div>`;
  };
  V.kidsLock = () => `<div class="vd-klock">${I('m_trophy', 120)}<h1>छान! आजचा वेळ संपला</h1><p>आता खेळायला जा, चित्र काढा, पुस्तक वाचा. उद्या पुन्हा भेटू!</p><button class="vd-btn" onclick="VD.kidsExit()">${I('lock', 22)}पालक — PIN</button></div>`;

  // ---------- रेडिओ मोड (बोर्ड १९) ----------
  let RT = 0;
  VD.radioStart = (chId) => {
    const ids = VD.list((v) => v.ch === chId).map((v) => v.id); if (!ids.length) return;
    P.queue = ids; S.radio = chId; VD.go('radio', chId); P.load(VD.v(ids[0]), 0);
  };
  V.radio = (chId) => {
    const c = VD.ch(chId); const cur = P.cur && P.queue.includes(P.cur.id) ? P.cur : VD.v(P.queue[0]); if (!cur) return VD.empty('m_radio', 'रेडिओ सुरू झाला नाही');
    const i = P.queue.indexOf(cur.id); const upn = P.queue.slice(i + 1).map(VD.v).filter(Boolean);
    const el = P.el(); const t = el.currentTime || 0, d = cur.dur || el.duration || 1;
    return VD.head('रेडिओ मोड', 'स्क्रीन बंद ठेवूनही ऐका', 'm_radio') + `<div class="vd-radio"><span class="vd-gr">${I('b_wave', 18)}सलग वाजत आहे</span><div class="vd-rart">${VD.img(cur, '')}</div><h2>${esc(c.short)} रेडिओ</h2><small>${esc(c.name)} • ${esc(c.desc || '')}</small>
      <div class="vd-rnow"><b>${esc(cur.title)}</b></div>
      <div class="vd-rprog"><span id="vdRt">${fmt(t)}</span><span class="vd-rbar"><i id="vdRP" style="width:${(t / d) * 100}%"></i></span><span>${fmt(d)}</span></div>
      <div class="vd-rctl"><button class="vd-pb lg" onclick="VD.radioJump(-1)" aria-label="मागचा">${I('b_prev', 34)}</button><button class="vd-pp big" data-vdpp="76" onclick="VD.P.toggle()" aria-label="चालू/थांबवा">${I(el.paused ? 'b_playw' : 'b_pausew', 76)}</button><button class="vd-pb lg" onclick="VD.radioJump(1)" aria-label="पुढचा">${I('b_next', 34)}</button></div>
      <div class="vd-speeds">${[[0, 'टायमर बंद'], [15, '१५ मि.'], [30, '३० मि.'], [60, '१ तास']].map(([k, l]) => `<button class="${(k === 0 && !P.sleepAt) ? 'on' : ''}" onclick="VD.radioSleep(${k})">${I('m_sleep', 16)}${l}</button>`).join('')}</div>
      <small class="vd-note">चित्र नसल्याने बॅटरी कमी वापरली जाते. फोन लॉक केला तरी आवाज चालू राहील.</small></div>
      ${upn.length ? VD.sec('m_queue', 'पुढे वाजणार') + upn.map((v) => `<button class="vd-qrow" onclick="VD.P.load(VD.v('${jsq(v.id)}'),0);setTimeout(VD.render,300)">${VD.img(v, '')}<span><b>${esc(v.title)}</b><small>${fmt(v.dur)}</small></span></button>`).join('') : ''}`;
  };
  VD.after.radio = () => { clearInterval(RT); RT = setInterval(() => { if (S.view !== 'radio') { clearInterval(RT); return; } const el = P.el(); const d = (P.cur && P.cur.dur) || el.duration || 1; const p = document.getElementById('vdRP'); const t = document.getElementById('vdRt'); if (p) p.style.width = (el.currentTime / d) * 100 + '%'; if (t) t.textContent = fmt(el.currentTime); }, 500); };
  VD.radioJump = (k) => { const i = P.queue.indexOf(P.cur && P.cur.id); const id = P.queue[i + k]; if (!id) { toast(k > 0 ? 'हा शेवटचा आहे' : 'हा पहिला आहे'); return; } P.load(VD.v(id), 0); setTimeout(VD.render, 300); };
  VD.radioSleep = (m) => { P.sleepAt = m ? Date.now() + m * 60000 : 0; toast(m ? MR(m) + ' मिनिटांनी थांबेल' : 'टायमर बंद'); VD.render(); };
})();

;
/* ===== video-ent.js ===== */
// टिटवी चॅनल — मनोरंजन: होम, चित्रपट पान, वेब सिरीज, कुटुंब प्रोफाइल, ट्रेंडिंग, हक्क व तक्रार
// सगळे चित्रपट / सिरीज टिटवी फिल्म्सचे स्वतःचे (नमुना) — दुसऱ्यांचे चित्रपट परवानगीशिवाय नाहीत
(function () {
  const VD = window.VD; if (!VD) return;
  const { esc, jsq, MR, I, ip, toast, fmt, num, DATA } = VD;
  const D = VD.D, S = VD.S, V = VD.V, P = VD.P;
  const save = () => VD.save();
  const NUMS = ['१', '२', '३', '४', '५', '६', '७', '८', '९', '१०'];
  const ECATS = [['all', 'v_home', 'सगळे'], ['film', 'l_clap', 'चित्रपट'], ['series', 'v_tv', 'वेब सिरीज'], ['songs', 'l_music', 'गाणी'], ['natak', 'v_mask', 'नाटक'], ['short', 'm_trim', 'लघुपट'], ['comedy', 'v_laugh', 'कॉमेडी'], ['cricket', 'v_bat', 'क्रिकेट'], ['gaming', 'v_pad', 'गेमिंग']];
  const RT = { U: 'सर्वांसाठी', 'U/A 7+': '७ वर्षांपुढे', 'U/A 13+': '१३ वर्षांपुढे', 'U/A 16+': '१६ वर्षांपुढे', A: 'फक्त प्रौढ' };
  const ageB = (r) => `<span class="vd-age">${esc(r || 'U')}</span>`;
  const okR = (r) => (VD.RANK[r || 'U'] || 0) <= (VD.RANK[VD.prof().age] ?? 4) && !D.kids.on;

  // ---------- मनोरंजन होम (बोर्ड २१) ----------
  V.ent = () => {
    const ec = S.ecat || 'all'; const pf = VD.prof();
    const heroes = DATA.films.filter((f) => okR(f.rating)).map((f) => ({ k: 'film', id: f.id, title: f.title, img: VD.v(f.vid) ? VD.v(f.vid).thumb : '', meta: `${MR(f.year)} • ${esc(f.genre)} • ${fmt((VD.v(f.vid) || {}).dur)}`, rating: f.rating, play: `VD.watchFilm('${jsq(f.id)}')`, trailer: f.trailer, open: `VD.go('movie','${jsq(f.id)}')` }))
      .concat(DATA.series.filter((s) => okR(s.rating)).map((s) => ({ k: 'series', id: s.id, title: s.title, img: VD.v(s.seasons[0].eps[0]) ? VD.v(s.seasons[0].eps[0]).thumb : '', meta: `वेब सिरीज • सीझन १ • ${esc(s.genre)}`, rating: s.rating, play: `VD.playSeries('${jsq(s.id)}')`, open: `VD.go('series','${jsq(s.id)}')` })));
    const hero = heroes.length ? `<div class="vd-heros">${heroes.map((h) => `<div class="vd-hero"><img src="${esc(h.img)}" alt="" onclick="${h.open}"><span class="vd-hshade"></span><span class="vd-htag">${h.k === 'film' ? 'टिटवी लघुपट' : 'टिटवी ओरिजिनल सिरीज'}</span><div class="vd-hinfo"><h2 onclick="${h.open}">${esc(h.title)}</h2><small>${ageB(h.rating)} ${h.meta}</small><div class="vd-hbtns"><button class="vd-cta sm" onclick="${h.play}">${I('v_play', 24)}पाहा</button>${h.trailer ? `<button class="vd-ghost sm" onclick="VD.open('${jsq(h.trailer)}')">${I('l_clap', 22)}ट्रेलर</button>` : `<button class="vd-ghost sm" onclick="${h.open}">${I('b_note', 22)}भाग</button>`}</div></div></div>`).join('')}</div>` : VD.empty('l_clap', 'या प्रोफाइलसाठी अजून काही नाही', 'प्रोफाइल बदला');
    const head = `<div class="vd-hhead">${VD.wbtn('b_back', 'मागे', 'VD.back()||VD.home()', 42)}<div class="vd-ht"><h1>मनोरंजन</h1><small>चित्रपट • वेब सिरीज • गाणी</small></div>${VD.wbtn('b_search', 'शोधा', "VD.go('search')", 42)}<button class="vd-profb" onclick="VD.go('profiles')" aria-label="प्रोफाइल"><img class="vd-av" src="${esc(ip(pf.av))}" alt="" style="width:40px;height:40px;box-shadow:0 0 0 2.5px #fb923c"></button></div>`;
    const chips = `<div class="vd-chips">${ECATS.map(([k, ic, l]) => VD.chip(ic, l, ec === k, k === 'songs' ? "VD.toMusic()" : `VD.S.ecat='${k}';VD.render()`)).join('')}</div>`;
    const entV = VD.list((v) => v.ent && v.ent !== 'trailer');
    if (ec !== 'all') {
      let list = [];
      if (ec === 'film' || ec === 'short') list = entV.filter((v) => v.ent === 'film');
      else if (ec === 'series') list = entV.filter((v) => v.ent === 'series');
      return head + chips + (list.length ? list.map((v) => VD.vrow(v, { meta: `${esc(v.rating || 'U')} • ${fmt(v.dur)} • ${num(v.views)} व्ह्यूज` })).join('') : VD.empty(ECATS.find((x) => x[0] === ec)[1], 'अजून व्हिडिओ नाहीत', 'निर्माते लवकरच टाकतील — तुम्ही तुमचं नाटक, कॉमेडी किंवा गेमिंग व्हिडिओ टाकू शकता!', `<button class="vd-btn" onclick="VD.go('upload')">${I('v_cam', 20)}व्हिडिओ टाका</button>`));
    }
    const cont = entV.filter((v) => D.hist[v.id] && !D.hist[v.id].done && D.hist[v.id].pos > 3);
    const top = VD.list((v) => v.ent !== 'trailer').sort((a, b) => b.views - a.views).slice(0, 5);
    const G = window.MU && window.MU.GEN ? Object.values(window.MU.GEN).slice(0, 6) : [];
    const songs = G.length ? VD.sec('l_music', 'नवीन गाणी', VD.all_('VD.toMusic()', 'म्युझिक')) + `<div class="vd-row">${G.map((g) => `<button class="vd-song" onclick="VD.toMusic()"><img src="./img/mu/${esc(g.img)}.webp" alt=""><b>${esc(g.t)}</b><small>${esc(g.s)}</small></button>`).join('')}</div>` : '';
    const tiles = `<div class="vd-etiles">${[['natak', 'v_mask', 'नाटक'], ['short', 'l_clap', 'लघुपट'], ['comedy', 'v_laugh', 'कॉमेडी'], ['cricket', 'v_bat', 'क्रिकेट'], ['gaming', 'v_pad', 'गेमिंग']].map(([k, ic, l]) => `<button onclick="VD.S.ecat='${k}';VD.render()">${I(ic, 46)}<b>${l}</b></button>`).join('')}</div>`;
    return head + chips + hero +
      (cont.length ? VD.sec('b_clock', 'पुढे पाहत राहा') + `<div class="vd-row">${cont.map((v) => `<div class="vd-vcard" style="width:196px">${VD.thumb(v, 196, 110, { nob: 1 })}<b onclick="VD.open('${jsq(v.id)}')">${esc(v.title)}</b><small class="or">${fmt(v.dur - D.hist[v.id].pos)} बाकी</small></div>`).join('')}</div>` : '') +
      VD.sec('m_trophy', 'आज टिटवीवर टॉप ५') + `<div class="vd-row">${top.map((v, i) => `<button class="vd-top5" onclick="VD.open('${jsq(v.id)}')"><span class="n">${NUMS[i]}</span>${VD.img(v, '')}</button>`).join('')}</div>` +
      songs + VD.sec('flame', 'आणखी मनोरंजन') + tiles +
      VD.sec('b_star', 'ट्रेंडिंग', VD.all_("VD.go('trending')")) + VD.list((v) => v.ent).sort((a, b) => a.ago - b.ago).slice(0, 4).map((v) => VD.vrow(v)).join('') +
      `<div class="vd-card vd-stepc">${I('m_shield', 40)}<span><b>हक्क तपासलेलं मनोरंजन</b><small>इथले चित्रपट व सिरीज टिटवी फिल्म्स किंवा परवानगी असलेल्या निर्मात्यांचे आहेत.</small></span><button class="vd-btn sm" onclick="VD.go('rights')">माहिती</button></div>`;
  };
  VD.toMusic = () => { P.close(); window.openTab && window.openTab('music'); };
  VD.watchFilm = (fid) => { const f = DATA.films.find((x) => x.id === fid); if (!f) return; if (!okR(f.rating)) { toast('या प्रोफाइलसाठी हा चित्रपट उपलब्ध नाही'); return; } VD.open(f.vid); setTimeout(() => P.full(), 350); };
  VD.playSeries = (sid) => {
    const s = DATA.series.find((x) => x.id === sid); if (!s) return; if (!okR(s.rating)) { toast('या प्रोफाइलसाठी ही सिरीज उपलब्ध नाही'); return; }
    const eps = s.seasons[0].eps; const id = eps.find((e) => !(D.hist[e] && D.hist[e].done)) || eps[0]; VD.open(id);
  };

  // ---------- चित्रपट पान (बोर्ड २२) ----------
  V.movie = (fid) => {
    const f = DATA.films.find((x) => x.id === fid); if (!f) return VD.empty('l_clap', 'चित्रपट सापडला नाही');
    const v = VD.v(f.vid); const h = D.hist[f.vid];
    const sim = VD.list((x) => x.ent && x.ent !== 'trailer' && x.id !== f.vid);
    return `<div class="vd-mhero"><img src="${esc(v ? v.thumb : '')}" alt=""><span class="vd-hshade"></span><div class="vd-chbar">${VD.wbtn('b_back', 'मागे', 'VD.back()||VD.go(\'ent\')', 42)}<span class="vd-cfill"></span>${VD.wbtn('b_share', 'शेअर', `VD.share('${jsq(f.vid)}')`, 42)}</div>${f.trailer ? `<button class="vd-mtrail" onclick="VD.open('${jsq(f.trailer)}')">${I('b_playw', 54)}<span>ट्रेलर पाहा</span></button>` : ''}</div>
      <div class="vd-wt"><span class="vd-htag in">टिटवी लघुपट</span><h2 class="big">${esc(f.title)}</h2><div class="vd-mmeta">${ageB(f.rating)}<span>${MR(f.year)}</span><span>${fmt(v ? v.dur : 0)}</span><span>${esc(f.genre)}</span><span>${esc(f.lang)}</span></div><div class="vd-stars">${I('b_star', 18)}<b>${MR(f.star)}</b><small>टिटवी रेटिंग • ${num(v ? v.views : 0)} व्ह्यूज</small></div></div>
      <div class="vd-pad"><button class="vd-cta" onclick="VD.watchFilm('${jsq(fid)}')">${I('v_play', 30)}${h && !h.done && h.pos > 3 ? fmt(h.pos) + ' पासून पुढे पाहा' : 'पाहा'}</button><div class="row" style="margin-top:10px"><button class="vd-ghost" onclick="VD.later('${jsq(f.vid)}')">${I('bmk', 22)}${D.later.includes(f.vid) ? 'यादीत आहे' : 'यादीत ठेवा'}</button>${v ? `<button class="vd-ghost" onclick="VD.download('${jsq(f.vid)}')">${I('b_download', 22)}${D.dl[f.vid] ? 'डाउनलोड झालं' : 'डाउनलोड'}</button>` : ''}</div></div>
      <div class="vd-avsel"><div><small>आवाज</small><span class="vd-chip on">${I('v_dub', 20)}मराठी</span><button class="vd-chip ${D.set.voice ? 'on' : ''}" onclick="VD.D.set.voice=!VD.D.set.voice;VD.save();VD.render()">${I('m_speaker', 20)}संवाद वाचून दाखवा</button></div><div><small>सबटायटल</small><button class="vd-chip ${D.set.cc ? 'on' : ''}" onclick="VD.D.set.cc=true;VD.save();VD.render()">मराठी</button><button class="vd-chip ${!D.set.cc ? 'on' : ''}" onclick="VD.D.set.cc=false;VD.save();VD.render()">बंद</button></div></div>
      <p class="vd-desc open pad">${esc(f.desc)}</p>
      ${VD.sec('group', 'पात्रं')}<div class="vd-row tight">${f.cast.map(([a, n]) => `<div class="vd-cast"><img class="vd-av" src="${esc(ip(a))}" alt="" style="width:62px;height:62px"><b>${esc(n)}</b></div>`).join('')}</div>
      <div class="vd-card vd-stepc">${I('m_shield', 40)}<span><b>हक्क तपासलेला चित्रपट</b><small>टिटवी फिल्म्सचा स्वतःचा लघुपट — कथा, चित्रे व संगीत टिटवीचे. सगळे हक्क आमच्याकडे.</small></span></div>
      ${sim.length ? VD.sec('l_clap', 'यासारखे') + `<div class="vd-row">${sim.map((x) => VD.card(x, 168)).join('')}</div>` : ''}`;
  };

  // ---------- वेब सिरीज (बोर्ड २३) ----------
  V.series = (sid) => {
    const s = DATA.series.find((x) => x.id === sid); if (!s) return VD.empty('v_tv', 'सिरीज सापडली नाही');
    const sn = S.season || 1; const se = s.seasons.find((x) => x.n === sn) || s.seasons[0];
    const first = VD.v(s.seasons[0].eps[0]); const nextEp = s.seasons[0].eps.find((e) => !(D.hist[e] && D.hist[e].done));
    const rk = 'season_' + sid + '_2';
    const eps = se.soon ? `<div class="vd-card vd-center">${I('cal', 64)}<b>सीझन ${MR(se.n)} — लवकरच</b><small>नवीन भाग आले की सांगू</small><button class="vd-btn ${D.reminders[rk] ? 'on' : ''}" onclick="VD.remind('${rk}')">${I(D.reminders[rk] ? 'b_check' : 'b_bell', 20)}${D.reminders[rk] ? 'आठवण ठेवली' : 'आठवण ठेवा'}</button></div>` :
      se.eps.map((id, i) => { const v = VD.v(id); if (!v) return ''; const p = VD.prog(v); return `<div class="vd-ep"><button class="vd-th" style="width:150px;height:84px" onclick="VD.open('${jsq(id)}')">${VD.img(v, 'vd-cover')}<span class="vd-epn">${MR(i + 1)}</span><span class="vd-dur">${fmt(v.dur)}</span>${p ? `<span class="vd-prog"><i style="width:${p}%"></i></span>` : ''}</button><div onclick="VD.open('${jsq(id)}')"><b>भाग ${MR(i + 1)}: ${esc(v.title.split(':').pop().trim())}</b><small>${esc(v.desc || '')}</small></div></div>`; }).join('');
    return `<div class="vd-mhero"><img src="${esc(first ? first.thumb : '')}" alt=""><span class="vd-hshade"></span><div class="vd-chbar">${VD.wbtn('b_back', 'मागे', 'VD.back()||VD.go(\'ent\')', 42)}<span class="vd-cfill"></span></div></div>
      <div class="vd-wt"><span class="vd-htag in">टिटवी ओरिजिनल</span><h2 class="big">${esc(s.title)}</h2><div class="vd-mmeta">${ageB(s.rating)}<span>${MR(s.year)}</span><span>${MR(s.seasons.filter((x) => !x.soon).length)} सीझन</span><span>${esc(s.genre)}</span></div><p class="vd-desc open">${esc(s.desc)}</p></div>
      <div class="vd-pad"><button class="vd-cta" onclick="VD.playSeries('${jsq(sid)}')">${I('v_play', 28)}${nextEp && D.hist[s.seasons[0].eps[0]] ? 'भाग ' + MR(s.seasons[0].eps.indexOf(nextEp) + 1) + ' पाहा' : 'भाग १ पाहा'}</button></div>
      <div class="vd-seg">${s.seasons.map((x) => `<button class="${sn === x.n ? 'on' : ''}" onclick="VD.S.season=${x.n};VD.render()">सीझन ${MR(x.n)}${x.soon ? ' • लवकरच' : ''}</button>`).join('')}</div>
      ${eps}
      <div class="vd-card">${VD.srowSw('v_play', 'पुढचा भाग आपोआप', 'भाग संपला की ५ सेकंदांत पुढचा', D.set.autoEp, "VD.D.set.autoEp=!VD.D.set.autoEp;VD.save();VD.render()")}${VD.srowSw('m_trim', 'सुरुवात वगळा', 'प्रत्येक भागाचं शीर्षक-गीत आपोआप वगळा', D.set.skipIntro, "VD.D.set.skipIntro=!VD.D.set.skipIntro;VD.save();VD.render()")}</div>
      ${VD.sec('group', 'पात्रं')}<div class="vd-row tight">${s.cast.map(([a, n]) => `<div class="vd-cast"><img class="vd-av" src="${esc(ip(a))}" alt="" style="width:62px;height:62px"><b>${esc(n)}</b></div>`).join('')}</div>`;
  };

  // ---------- कुटुंब प्रोफाइल (बोर्ड २४) ----------
  const AVS = ['a_you', 'a_aai', 'a_baba', 'a_dada', 'a_priya', 'a_sneha', 'a_aarav', 'a_rohit', 'a_sagar', 'a_priyanka', 'a_amol', 'a_nikhil'];
  V.profiles = () => `${VD.head('कोण पाहतंय?', 'प्रत्येकासाठी वयानुसार मनोरंजन', 'm_groupl')}
    <div class="vd-profs">${D.profiles.map((p) => `<button class="vd-prof ${D.prof === p.id ? 'on' : ''}" onclick="VD.pickProf('${p.id}')"><img class="vd-av" src="${esc(ip(p.av))}" alt=""><b>${esc(p.name)}</b>${ageB(p.age)}${p.pin ? `<em>${I('lock', 14)}</em>` : ''}</button>`).join('')}<button class="vd-prof add" onclick="VD.profAdd()">${I('b_plus', 40)}<b>जोडा</b></button></div>
    ${VD.sec('m_shield', 'वय-रेटिंग')}<div class="vd-card">${Object.keys(RT).map((k) => `<div class="vd-srow">${ageB(k)}<span><b>${RT[k]}</b><small>${k === 'U' ? 'मुलं, आजी-आजोबा, सगळे' : k === 'A' ? 'फक्त १८ वर्षांपुढे' : 'या वयापुढच्यांसाठी'}</small></span></div>`).join('')}</div>
    ${D.profiles.length > 1 ? `<div class="vd-pad"><button class="vd-ghost" onclick="VD.profManage()">${I('b_edit', 22)}प्रोफाइल सांभाळा</button></div>` : ''}
    <small class="vd-note pad">मुलांच्या प्रोफाइलला फक्त त्या वयापर्यंतचे व्हिडिओ दिसतात. मोठ्यांच्या प्रोफाइलला PIN ठेवा.</small>`;
  VD.pickProf = (id) => {
    const p = D.profiles.find((x) => x.id === id); if (!p) return;
    if (p.pin && D.prof !== id) { const x = prompt(`“${p.name}” — PIN:`); if (x !== p.pin) { if (x != null) toast('PIN चुकीचा'); return; } }
    D.prof = id; save(); if (P.cur && !VD.allowed(P.cur)) P.close(); toast(`${p.name} — प्रोफाइल बदलली`); VD.back() || VD.go('ent');
  };
  VD.profAdd = () => {
    S.np = { name: '', av: 'a_aarav', age: 'U/A 7+', pin: '' };
    const draw = () => VD.sheet('नवीन प्रोफाइल', `<div class="vd-form"><label>नाव<input id="vdPN" value="${esc(S.np.name)}" oninput="VD.S.np.name=this.value" placeholder="उदा. आई, मुलं"></label><label>चित्र</label><div class="vd-avs">${AVS.map((a) => `<button class="${S.np.av === a ? 'on' : ''}" onclick="VD.S.np.av='${a}';VD.profDraw()"><img class="vd-av" src="${esc(ip(a))}" alt=""></button>`).join('')}</div><label>वय-रेटिंग</label><div class="vd-speeds">${Object.keys(RT).map((k) => `<button class="${S.np.age === k ? 'on' : ''}" onclick="VD.S.np.age='${k}';VD.profDraw()">${k}</button>`).join('')}</div><label>PIN (ऐच्छिक, ४ अंक)<input id="vdPP" type="password" inputmode="numeric" maxlength="4" value="${esc(S.np.pin)}" oninput="VD.S.np.pin=this.value"></label><button class="vd-cta" onclick="VD.profSave()">${I('b_check', 26)}जोडा</button></div>`);
    VD.profDraw = draw; draw();
  };
  VD.profSave = () => {
    const n = S.np; if (!n.name.trim()) { toast('नाव लिहा'); return; } if (n.pin && !/^\d{4}$/.test(n.pin)) { toast('PIN ४ अंकी हवा'); return; }
    D.profiles.push({ id: 'p' + Date.now(), name: n.name.trim(), av: n.av, age: n.age, pin: n.pin }); save(); VD.closeSheet(); VD.render(); toast('प्रोफाइल जोडली ✓');
  };
  VD.profManage = () => VD.sheet('प्रोफाइल सांभाळा', `<div class="vd-menu">${D.profiles.filter((p) => p.id !== 'me').map((p) => `<button class="vd-mi" onclick="if(confirm('“${jsq(p.name)}” प्रोफाइल काढायची?')){VD.D.profiles=VD.D.profiles.filter(x=>x.id!=='${p.id}');if(VD.D.prof==='${p.id}')VD.D.prof='me';VD.save();VD.closeSheet();VD.render()}"><img class="vd-av" src="${esc(ip(p.av))}" alt="" style="width:36px;height:36px"><span><b>${esc(p.name)}</b><small>${esc(p.age)} • काढण्यासाठी दाबा</small></span>${I('b_trash', 20)}</button>`).join('') || '<small class="vd-sub2">दुसऱ्या प्रोफाइल नाहीत</small>'}${VD.mi('lock', 'माझ्या प्रोफाइलला PIN', 'VD.myPin()', D.profiles[0].pin ? 'चालू आहे' : 'बंद')}</div>`);
  VD.myPin = () => { const x = prompt('तुमच्या प्रोफाइलचा ४ अंकी PIN (रिकामं = काढा):', ''); if (x == null) return; if (x && !/^\d{4}$/.test(x)) { toast('४ अंक हवेत'); return; } D.profiles[0].pin = x; save(); VD.closeSheet(); toast(x ? 'PIN ठेवला ✓' : 'PIN काढला'); };

  // ---------- ट्रेंडिंग (बोर्ड २५) ----------
  V.trending = () => {
    const tab = S.ttab || 'now';
    const T = [['now', 'आत्ता'], ['ent', 'चित्रपट व सिरीज'], ['शिक्षण', 'शिक्षण'], ['शेती', 'शेती'], ['songs', 'गाणी']];
    if (tab === 'songs') return VD.head('ट्रेंडिंग', 'टिटवीवर लोकप्रिय', 'b_star') + `<div class="vd-tabs scroll">${T.map(([k, l]) => `<button class="${tab === k ? 'on' : ''}" onclick="VD.S.ttab='${k}';VD.render()">${l}</button>`).join('')}</div>` + VD.empty('l_music', 'गाणी टिटवी म्युझिकमध्ये', 'तिथे “टॉप गाणी” आणि मूडनुसार गाणी आहेत', `<button class="vd-btn" onclick="VD.toMusic()">${I('l_music', 20)}म्युझिक उघडा</button>`);
    const score = (v) => v.views / Math.pow((v.ago || 1) + 2, 0.35);
    const list = VD.list((v) => v.ent !== 'trailer' && (tab === 'now' || (tab === 'ent' ? v.ent : v.cat === tab))).sort((a, b) => score(b) - score(a)).slice(0, 10);
    return VD.head('ट्रेंडिंग', 'टिटवीवर लोकप्रिय', 'b_star') + `<div class="vd-tabs scroll">${T.map(([k, l]) => `<button class="${tab === k ? 'on' : ''}" onclick="VD.S.ttab='${k}';VD.render()">${l}</button>`).join('')}</div>` +
      (list.length ? list.map((v, i) => `<div class="vd-trow"><span class="vd-rank ${i < 3 ? 'top' : ''}">${NUMS[i]}</span>${VD.thumb(v, 128, 72)}<div class="vd-vt" onclick="VD.open('${jsq(v.id)}')"><b>${esc(v.title)}</b><small>${esc(VD.ch(v.ch).short)} • ${num(v.views)} व्ह्यूज ${v.ago < 72 ? '<span class="vd-new">नवीन</span>' : ''}</small></div></div>`).join('') : VD.empty('b_star', 'इथे अजून काही नाही')) +
      `<small class="vd-note pad">क्रमांक: व्ह्यूज आणि व्हिडिओ किती नवीन आहे यावरून.</small>`;
  };

  // ---------- हक्क व तक्रार (बोर्ड २७) ----------
  V.rights = (arg) => {
    const v = arg && !String(arg).startsWith('ch:') ? VD.v(arg) : null; const ch = arg && String(arg).startsWith('ch:') ? VD.ch(arg.slice(3)) : null;
    const step = (n, ill, t, s) => `<div class="vd-rstep"><span class="n">${MR(n)}</span>${I(ill, 34)}<span><b>${t}</b><small>${s}</small></span></div>`;
    const R = S.rp || (S.rp = { type: '', text: '', contact: '' });
    const types = [['copy', 'कॉपीराईट — माझा व्हिडिओ / गाणं परवानगीशिवाय'], ['fake', 'खोटी / दिशाभूल करणारी माहिती'], ['abuse', 'अपमानास्पद / द्वेष'], ['fraud', 'फसवणूक / पैसे मागणे'], ['kids', 'मुलांसाठी अयोग्य']];
    return VD.head('हक्क तपासणी व तक्रार', 'टिटवीवर कॉपी नको, खोटं नको', 'm_shield') + `
      ${VD.sec('m_shield', 'व्हिडिओ टाकताना हक्क कसे तपासले जातात')}
      <div class="vd-card">${step(1, 'v_cam', 'मालकी', 'व्हिडिओ स्वतःचा किंवा लेखी परवानगी असलेला')}${step(2, 'l_music', 'संगीत', 'दुसऱ्याचं गाणं असेल तर परवानगी — नाहीतर आवाज बंद किंवा गाणं बदला')}${step(3, 'v_kids', 'वय-रेटिंग', 'U ते A — प्रोफाइलनुसार दिसतो')}${step(4, 'b_check', 'नियम', 'हिंसा, फसवणूक, खोटी माहिती नाही')}<small class="vd-note">आपोआप गाणं / व्हिडिओ ओळखणं (Content ID) सर्व्हर जोडल्यावर येईल.</small></div>
      ${VD.sec('lock', 'तक्रार करा')}
      ${v || ch ? `<div class="vd-askv">${v ? VD.thumb(v, 110, 62, { nob: 1 }) : VD.avatar(ch, 52)}<span><b>${esc(v ? v.title : ch.name)}</b><small>${esc(v ? VD.ch(v.ch).name : 'चॅनल')}</small></span></div>` : ''}
      <div class="vd-pad">${types.map(([k, l]) => `<button class="vd-ropt ${R.type === k ? 'on' : ''}" onclick="VD.S.rp.type='${k}';VD.render()"><i></i><span><b>${l}</b></span></button>`).join('')}</div>
      <div class="vd-form pad"><label>काय चुकीचं आहे? (थोडक्यात)<textarea oninput="VD.S.rp.text=this.value" placeholder="${R.type === 'copy' ? 'तुमचा मूळ व्हिडिओ / गाणं कुठलं, ते लिहा' : 'काय दिसलं ते लिहा'}">${esc(R.text)}</textarea></label><label>तुमचा संपर्क (ऐच्छिक)<input value="${esc(R.contact)}" oninput="VD.S.rp.contact=this.value" placeholder="मोबाईल किंवा ईमेल"></label>
      <button class="vd-cta" ${R.type ? '' : 'disabled'} onclick="VD.report('${jsq(arg || '')}')">${I('g_send', 24)}तक्रार पाठवा</button></div>
      <small class="vd-note pad">तक्रार सध्या या फोनमध्ये नोंदवली जाते; सर्व्हर जोडल्यावर ती टिटवी टीमकडे जाईल आणि तपासली जाईल.</small>`;
  };
  VD.report = (arg) => { const R = S.rp; if (!R || !R.type) return; D.reports.push({ arg, type: R.type, text: R.text, contact: R.contact, at: Date.now() }); save(); S.rp = null; toast('तक्रार नोंदवली ✓ धन्यवाद'); VD.back() || VD.home(); };
})();

;
/* ===== games.js ===== */
const GAMES_STORAGE_KEY = 'titvi_games_state_v1';

const CHESS_START = [
  ['♜','♞','♝','♛','♚','♝','♞','♜'],
  ['♟','♟','♟','♟','♟','♟','♟','♟'],
  ['','','','','','','',''],
  ['','','','','','','',''],
  ['','','','','','','',''],
  ['','','','','','','',''],
  ['♙','♙','♙','♙','♙','♙','♙','♙'],
  ['♖','♘','♗','♕','♔','♗','♘','♖']
];

const LUDO_COLORS = {
  red: '#ef4444',
  green: '#22c55e',
  yellow: '#eab308',
  blue: '#3b82f6'
};

const DEFAULT_GAMES_STATE = {
  ludoPos: 0,
  lastDice: 1,
  chessTurn: 'White',
  chessMoves: 0,
  chessBoard: structuredClone(CHESS_START)
};

function loadGamesState() {
  try {
    const raw = localStorage.getItem(GAMES_STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_GAMES_STATE);
    const parsed = JSON.parse(raw);
    return {
      ludoPos: Number(parsed.ludoPos) || 0,
      lastDice: Number(parsed.lastDice) || 1,
      chessTurn: parsed.chessTurn === 'Black' ? 'Black' : 'White',
      chessMoves: Number(parsed.chessMoves) || 0,
      chessBoard: Array.isArray(parsed.chessBoard) && parsed.chessBoard.length === 8
        ? parsed.chessBoard
        : structuredClone(CHESS_START)
    };
  } catch {
    return structuredClone(DEFAULT_GAMES_STATE);
  }
}

function saveGamesState() {
  localStorage.setItem(GAMES_STORAGE_KEY, JSON.stringify(gamesState));
}

let gamesState = loadGamesState();
let activeGame = null;
let selectedChessCell = null;

window.openMiniGame = function openMiniGame(gameId) {
  activeGame = gameId;
  selectedChessCell = null;
  window.renderMiniGameView();
};

window.closeMiniGame = function closeMiniGame() {
  activeGame = null;
  selectedChessCell = null;
  if (typeof window.openTab === 'function') {
    window.openTab('gems');
  }
};

window.rollLudoDice = function rollLudoDice() {
  const dice = Math.floor(Math.random() * 6) + 1;
  gamesState.lastDice = dice;
  gamesState.ludoPos = (gamesState.ludoPos + dice) % 24;
  saveGamesState();
  window.renderMiniGameView();
};

window.resetLudoBoard = function resetLudoBoard() {
  gamesState.ludoPos = 0;
  gamesState.lastDice = 1;
  saveGamesState();
  window.renderMiniGameView();
};

window.selectChessSquare = function selectChessSquare(r, c) {
  const piece = gamesState.chessBoard[r][c];
  if (!selectedChessCell) {
    if (!piece) return;
    selectedChessCell = { r, c };
    window.renderMiniGameView();
    return;
  }

  const from = selectedChessCell;
  if (from.r === r && from.c === c) {
    selectedChessCell = null;
    window.renderMiniGameView();
    return;
  }

  gamesState.chessBoard[r][c] = gamesState.chessBoard[from.r][from.c];
  gamesState.chessBoard[from.r][from.c] = '';
  gamesState.chessMoves += 1;
  gamesState.chessTurn = gamesState.chessTurn === 'White' ? 'Black' : 'White';
  selectedChessCell = null;
  saveGamesState();
  window.renderMiniGameView();
};

window.resetChessBoard = function resetChessBoard() {
  gamesState = loadGamesState();
  gamesState.chessBoard = structuredClone(CHESS_START);
  gamesState.chessTurn = 'White';
  gamesState.chessMoves = 0;
  selectedChessCell = null;
  saveGamesState();
  window.renderMiniGameView();
};

window.renderMiniGameView = function renderMiniGameView() {
  const container = document.getElementById('mainView');
  if (!container) return;

  if (activeGame === 'ludo') {
    const cells = Array.from({ length: 24 }, (_, idx) => {
      const active = idx === gamesState.ludoPos;
      return `
        <div style="height:36px;border-radius:8px;display:grid;place-items:center;font-size:12px;font-weight:700;background:${active ? 'linear-gradient(135deg,#34d399,#22d3ee)' : 'rgba(15,23,42,0.85)'};color:${active ? '#070b14' : '#94a3b8'};border:1px solid rgba(255,255,255,0.12);">
          ${active ? '🪙' : idx + 1}
        </div>
      `;
    }).join('');

    container.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <button class="back-btn" onclick="window.closeMiniGame()" title="मागे" aria-label="मागे"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg></button>
        <div style="font-weight:700;font-size:16px;">🎲 लुडो ट्रॅक</div>
        <button onclick="window.resetLudoBoard()" style="padding:6px 10px;border-radius:10px;border:none;background:#fbbf24;color:#070b14;font-weight:700;font-size:11.5px;cursor:pointer;">रीसेट</button>
      </div>
      <div class="shell-card" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;">
        <div>फासा: <strong style="color:#22d3ee;font-size:18px;">${gamesState.lastDice}</strong></div>
        <button onclick="window.rollLudoDice()" style="padding:8px 16px;border-radius:999px;border:none;background:linear-gradient(135deg,#34d399,#22d3ee);color:#070b14;font-weight:700;cursor:pointer;">फासा टाका</button>
      </div>
      <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:6px;">${cells}</div>
    `;
    return;
  }

  const boardHtml = gamesState.chessBoard.map((row, r) => row.map((piece, c) => {
    const isDark = (r + c) % 2 === 1;
    const isSelected = selectedChessCell && selectedChessCell.r === r && selectedChessCell.c === c;
    return `
      <button onclick="window.selectChessSquare(${r},${c})" style="aspect-ratio:1/1;border:none;border-radius:6px;font-size:20px;cursor:pointer;background:${isSelected ? '#fbbf24' : isDark ? '#1e293b' : '#cbd5e1'};color:${isDark ? '#f8fafc' : '#0f172a'};display:grid;place-items:center;">
        ${piece}
      </button>
    `;
  }).join('')).join('');

  container.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
      <button class="back-btn" onclick="window.closeMiniGame()" title="मागे" aria-label="मागे"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg></button>
      <div style="font-weight:700;font-size:16px;">♟ बुद्धिबळ</div>
      <button onclick="window.resetChessBoard()" style="padding:6px 10px;border-radius:10px;border:none;background:#c084fc;color:#070b14;font-weight:700;font-size:11.5px;cursor:pointer;">रीसेट</button>
    </div>
    <div class="shell-card" style="margin-bottom:10px;display:flex;justify-content:space-between;font-size:12.5px;">
      <span>आळी: <strong>${gamesState.chessTurn}</strong></span>
      <span>चाली: <strong>${gamesState.chessMoves}</strong></span>
    </div>
    <div style="display:grid;grid-template-columns:repeat(8,1fr);gap:3px;padding:6px;border-radius:12px;background:rgba(15,23,42,0.9);border:1px solid rgba(255,255,255,0.14);">
      ${boardHtml}
    </div>
  `;
};

;
/* ===== ai.js ===== */
const AI_STORAGE_KEY = 'titvi_ai_messages_v1';
const AI_KEY_STORAGE = 'titvi_ai_endpoint_key_v1';

const DEFAULT_AI_MESSAGES = [
  {
    from: 'ai',
    text: 'नमस्कार! मी टिटवी AI आहे. अभ्यास, मराठी व्याकरण, ॲप फीचर्स किंवा सामान्य प्रश्नांवर मदत करू शकतो.',
    time: 'आत्ता'
  }
];

// escapeHtml(), formatNow() and nameInitials() come from utils.js.

function loadAiMessages() {
  try {
    const raw = localStorage.getItem(AI_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : DEFAULT_AI_MESSAGES;
    return Array.isArray(parsed) && parsed.length ? parsed : DEFAULT_AI_MESSAGES;
  } catch {
    return DEFAULT_AI_MESSAGES;
  }
}

function saveAiMessages(list) {
  localStorage.setItem(AI_STORAGE_KEY, JSON.stringify(list.slice(-40)));
}

let aiMessages = loadAiMessages();
// Changed: remember the mode after a reload if an endpoint is already saved.
let aiProvider = (localStorage.getItem(AI_KEY_STORAGE) || '').trim() ? 'Custom Endpoint' : 'Basic (Offline)';

function buildOfflineReply(promptText) {
  const q = promptText.toLowerCase().trim();
  const has = (...w) => w.some((x) => q.includes(x));
  // साधं गणित: 12+5, 7*8, 100/4
  const m = q.replace(/[×x]/g, '*').replace(/÷/g, '/').match(/^\s*(-?\d+(?:\.\d+)?)\s*([+\-*/])\s*(-?\d+(?:\.\d+)?)\s*=?\s*$/);
  if (m) {
    const a = +m[1], b = +m[3];
    const r = { '+': a + b, '-': a - b, '*': a * b, '/': b === 0 ? NaN : a / b }[m[2]];
    return Number.isFinite(r) ? `उत्तर: ${m[1]} ${m[2]} ${m[3]} = ${+r.toFixed(6)}` : 'शून्याने भागता येत नाही 🙂';
  }
  if (has('हाय', 'हॅलो', 'नमस्कार', 'hi', 'hello', 'hey', 'राम राम', 'जय महाराष्ट्र')) {
    const h = new Date().getHours();
    return `${h < 12 ? 'सुप्रभात' : h < 17 ? 'नमस्कार' : 'शुभ संध्याकाळ'}! 🐦 मी टिटवी AI. काय मदत करू? उदा. "वेळ किती", "25*4", "PIN कसा बदलू", "गाणी कुठे"`;
  }
  if (has('कसा आहेस', 'कशी आहेस', 'how are you')) return 'मी मस्त आहे! 😊 तुम्ही कसे आहात? काही मदत हवी असेल तर विचारा.';
  if (has('तुझं नाव', 'तुझे नाव', 'कोण आहेस', 'your name', 'who are you')) return 'मी टिटवी AI 🐦 — टिटवी ॲपमधला तुमचा मदतनीस.';
  if (has('धन्यवाद', 'thank', 'थँक')) return 'आपलं स्वागत आहे! 🙏';
  if (has('वेळ', 'time', 'किती वाजले')) return `आत्ता ${new Date().toLocaleTimeString('mr-IN', { hour: '2-digit', minute: '2-digit' })} वाजले आहेत.`;
  if (has('तारीख', 'date', 'आज कोणता', 'वार')) return `आज ${new Date().toLocaleDateString('mr-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}.`;
  if (has('लुडो', 'बुद्धिबळ', 'गेम', 'game', 'gem')) return 'खाली 🎮 Games दाबा — लुडो, बुद्धिबळ, सापशिडी, क्रिकेट खेळता येतात.';
  if (has('pin', 'लॉक', 'lock')) return 'वरचा प्रोफाइल फोटो → सेटिंग्स → 🛡️ सुरक्षा → "PIN बदला". तिथेच ॲप लॉक व फिंगरप्रिंटही चालू करता येतं.';
  if (has('गाणी', 'गाणं', 'music', 'song')) return 'वरचा 🎵 Music षटकोन दाबा: मूड व प्रकार निवडा, गाणी शोधा (बोलूनही), फोनमधली गाणी जोडा, लिरिक्स व क्लिप बनवा.';
  if (has('पुस्तक', 'book', 'library', 'pdf')) return 'वरचा 📚 Library षटकोन दाबा: फोनमधली PDF जोडा, अभ्यासाच्या गटांत ठेवा किंवा मोफत पुस्तकं शोधा.';
  if (has('भाषा', 'language')) return 'प्रोफाइल फोटो → सेटिंग्स → 🌐 भाषा: ३७ भाषांपैकी कोणतीही निवडा.';
  if (has('डार्क', 'dark', 'थीम', 'theme')) return 'सेटिंग्स → 🎨 दिसणं → थीम → 🌌 डार्क.';
  if (has('फोटो', 'photo', 'लोकेशन', 'location', 'फाइल', 'file')) return 'चॅट उघडा → "मेसेज लिहा" शेजारचं 📎 बटण → फोटो, कॅमेरा, फाइल, लोकेशन, ऑडिओ, संपर्क.';
  if (has('शेड्यूल', 'schedule', 'टाइम')) return 'चॅट उघडा → ⋮ → "शेड्यूल मेसेज" → मेसेज व वेळ टाका.';
  if (has('व्याकरण', 'grammar')) return 'मराठी व्याकरण: नाम, सर्वनाम, विशेषण, क्रियापद, क्रियाविशेषण, शब्दयोगी अव्यय, उभयान्वयी अव्यय, केवलप्रयोगी अव्यय — असे ८ शब्दांच्या जाती आहेत. कोणत्याबद्दल सविस्तर हवं?';
  if (has('अभ्यास', 'study', 'परीक्षा', 'exam')) return 'अभ्यासाची सोपी पद्धत: रोज ठरलेली वेळ, २५ मिनिटं अभ्यास + ५ मिनिटं विश्रांती, आणि रोज १ सराव संच. 📚 Library मध्ये तुमच्या नोट्स ठेवा.';
  return `"${promptText}" — हा प्रश्न ऑफलाइन मोडमध्ये मला नीट समजला नाही. 🙏 पूर्ण AI (Gemini) सर्व्हर जोडल्यावर कोणत्याही प्रश्नाचं उत्तर देईन. आत्ता मी वेळ, तारीख, गणित आणि टिटवी ॲपबद्दल मदत करू शकतो.`;
}

window.configureAiEndpoint = function configureAiEndpoint() {
  const current = localStorage.getItem(AI_KEY_STORAGE) || '';
  const next = (prompt('ऐच्छिक AI Endpoint URL (उदा. https://...) टाका, किंवा रिकामे ठेवून ऑफलाइन मोड वापरा:', current) || '').trim();
  if (next && !isSafeUrl(next)) {
    alert('फक्त https:// ने सुरू होणारा URL चालेल.');
    return;
  }
  localStorage.setItem(AI_KEY_STORAGE, next);
  aiProvider = next ? 'Custom Endpoint' : 'Basic (Offline)';
  window.renderAiModule();
};

window.clearAiHistory = function clearAiHistory() {
  aiMessages = [...DEFAULT_AI_MESSAGES];
  saveAiMessages(aiMessages);
  window.renderAiModule();
};

window.sendAiMessage = async function sendAiMessage(event) {
  event.preventDefault();
  const input = document.getElementById('aiPromptInput');
  const text = (input?.value || '').trim();
  if (!text) return;

  aiMessages.push({ from: 'me', text, time: formatNow() });
  input.value = '';
  saveAiMessages(aiMessages);
  window.renderAiModule();

  const endpoint = (localStorage.getItem(AI_KEY_STORAGE) || '').trim();
  let reply = buildOfflineReply(text);

  if (endpoint && isSafeUrl(endpoint) && navigator.onLine) {
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: text })
      });
      if (res.ok) {
        const data = await res.json();
        reply = data.reply || data.text || reply;
        aiProvider = 'Custom Endpoint';
      }
    } catch {
      aiProvider = 'Basic (Fallback)';
    }
  }

  aiMessages.push({ from: 'ai', text: String(reply), time: formatNow() });
  saveAiMessages(aiMessages);
  window.renderAiModule();
};

window.renderAiModule = function renderAiModule() {
  const container = document.getElementById('mainView');
  if (!container) return;

  const endpointSet = Boolean((localStorage.getItem(AI_KEY_STORAGE) || '').trim());
  const bubbles = aiMessages.map((m) => {
    const isMe = m.from === 'me';
    return `
      <div style="display:flex;justify-content:${isMe ? 'flex-end' : 'flex-start'};margin-bottom:8px;">
        <div style="max-width:82%;padding:9px 12px;border-radius:14px;background:${isMe ? 'rgba(192,132,252,0.22)' : 'rgba(19,27,46,0.92)'};border:1px solid rgba(255,255,255,0.12);font-size:13px;line-height:1.45;">
          ${m.type && window.titviMsgMedia ? `<div class="ai-media">${window.titviMsgMedia(m)}</div>` : ''}
          ${m.text ? `<div style="white-space:pre-wrap;word-break:break-word;">${escapeHtml(m.text)}</div>` : ''}
          <div style="font-size:10px;color:#94a3b8;text-align:right;margin-top:3px;">${isMe ? 'तुम्ही' : 'Titvi AI'} • ${escapeHtml(m.time)}</div>
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = `
    <div class="shell-card ai-head">
      <button class="back-btn" onclick="openTab('chats')" aria-label="मागे"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg></button>
      <div class="ai-head-ava">✨</div>
      <div style="flex:1;min-width:0;">
        <div style="font-weight:800;font-size:16px;">टिटवी AI</div>
        <div style="font-size:11px;color:#7c3aed;">${endpointSet ? 'ऑनलाइन' : 'ऑफलाइन मोड'}</div>
      </div>
      <div class="thread-menu-wrap">
        <button type="button" class="thread-more-btn" onclick="window.toggleThreadMenu(event)" aria-label="अधिक"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg></button>
        <div class="thread-menu" id="threadMenu">
          <button type="button" class="thread-menu-item" onclick="window.configureAiEndpoint()">⚙️ AI सर्व्हर सेट करा</button>
          <button type="button" class="thread-menu-item" onclick="window.clearAiHistory()">🗑 इतिहास साफ करा</button>
        </div>
      </div>
    </div>

    <div id="aiBubbles" style="padding-bottom:8px;">${bubbles}</div>

    <form onsubmit="window.sendAiMessage(event)" style="display:flex;gap:8px;">
      <button type="button" class="attach-btn" onclick="window.openAttachSheet('ai')" aria-label="फोटो / फाइल"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5l-8.6 8.6a5.5 5.5 0 0 1-7.8-7.8l9.2-9.2a3.7 3.7 0 0 1 5.2 5.2l-9.2 9.2a1.8 1.8 0 0 1-2.6-2.6l8.5-8.5"/></svg></button>
      <input id="aiPromptInput" placeholder="AI ला प्रश्न विचारा..." autocomplete="off" style="flex:1;padding:10px 13px;border-radius:999px;border:1px solid rgba(255,255,255,0.15);background:rgba(15,23,42,0.9);color:#fff;outline:none;" />
      <button type="submit" style="padding:0 16px;border-radius:999px;border:none;background:linear-gradient(135deg,#c084fc,#22d3ee);color:#070b14;font-weight:700;cursor:pointer;">विचारा</button>
    </form>
  `;

  const box = document.getElementById('aiBubbles');
  if (box) box.scrollTop = box.scrollHeight;
};


// ---------- AI ला फोटो / फाइल ----------
async function aiGetBlob(id) {
  const u = window.TitviMedia ? await window.TitviMedia.url(id) : '';
  if (!u) return null;
  try { return await (await fetch(u)).blob(); } catch { return null; }
}
function aiColorName(r, g, b) {
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
  if (max - min < 24) return l > 200 ? 'पांढरा' : l < 55 ? 'काळा' : 'राखाडी';
  let h; const d = max - min;
  if (max === r) h = ((g - b) / d) % 6; else if (max === g) h = (b - r) / d + 2; else h = (r - g) / d + 4;
  h = (h * 60 + 360) % 360;
  if (h < 15 || h >= 345) return 'लाल'; if (h < 40) return 'केशरी'; if (h < 65) return 'पिवळा';
  if (h < 160) return 'हिरवा'; if (h < 200) return 'आकाशी'; if (h < 255) return 'निळा'; if (h < 290) return 'जांभळा'; return 'गुलाबी';
}
async function aiLookAtImage(blob) {
  return new Promise((res) => {
    const img = new Image(); const u = URL.createObjectURL(blob);
    img.onload = () => {
      const c = document.createElement('canvas'); const k = 48 / Math.max(img.width, img.height);
      c.width = Math.max(1, Math.round(img.width * k)); c.height = Math.max(1, Math.round(img.height * k));
      const x = c.getContext('2d'); x.drawImage(img, 0, 0, c.width, c.height);
      const d = x.getImageData(0, 0, c.width, c.height).data; const counts = {}; let lum = 0, n = 0;
      for (let i = 0; i < d.length; i += 4) { const nm = aiColorName(d[i], d[i + 1], d[i + 2]); counts[nm] = (counts[nm] || 0) + 1; lum += 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]; n++; }
      const top = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 2).map((e) => e[0]);
      URL.revokeObjectURL(u);
      res({ w: img.width, h: img.height, colors: top, light: lum / n });
    };
    img.onerror = () => { URL.revokeObjectURL(u); res(null); };
    img.src = u;
  });
}
function aiSize(n) { return n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB'; }
async function aiOfflineFileReply(m, blob, question) {
  const tail = '\n\nफोटो/फाइलमधला मजकूर नीट समजून उत्तर देण्यासाठी लाइव्ह AI लागेल (⋮ → AI सर्व्हर सेट करा).';
  if (m.type === 'image') {
    const info = blob ? await aiLookAtImage(blob) : null;
    if (!info) return '📷 फोटो मिळाला.' + tail;
    const shape = info.w > info.h * 1.15 ? 'आडवा' : info.h > info.w * 1.15 ? 'उभा' : 'चौकोनी';
    const light = info.light > 170 ? 'खूप उजळ' : info.light > 95 ? 'उजेड चांगला' : 'थोडा अंधारात';
    return `📷 फोटो मिळाला!\n• आकार: ${info.w}×${info.h} (${shape})\n• मुख्य रंग: ${info.colors.join(', ')}\n• प्रकाश: ${light}` + (info.light < 95 ? '\nटीप: उजेडात पुन्हा फोटो काढला तर जास्त स्पष्ट येईल.' : '') + (question ? `\n\nतुमचा प्रश्न: "${question}"` : '') + tail;
  }
  const name = m.name || 'फाइल'; const ext = (name.split('.').pop() || '').toLowerCase();
  let out = `📄 "${name}" मिळाली (${aiSize(m.size || 0)}).`;
  if (blob && /^(txt|md|csv|json|html?|xml|js|css|py|log)$/.test(ext) && blob.size < 400000) {
    const t = await blob.text(); const lines = t.split(/\r?\n/).filter((l) => l.trim());
    const words = t.split(/\s+/).filter(Boolean).length;
    out += `\n• ओळी: ${lines.length}, शब्द: ${words}`;
    if (ext === 'csv' && lines.length) out += `\n• स्तंभ: ${lines[0].split(',').length} (${lines[0].slice(0, 80)})`;
    out += `\n• सुरुवात:\n${lines.slice(0, 3).map((l) => '  ' + l.slice(0, 90)).join('\n')}`;
    return out;
  }
  if (blob && ext === 'pdf') {
    const raw = new TextDecoder('latin1').decode(await blob.slice(0, Math.min(blob.size, 8000000)).arrayBuffer());
    const pages = (raw.match(/\/Type\s*\/Page[^s]/g) || []).length;
    if (pages) out += `\n• पानं: ${pages}`;
    out += '\nही PDF 📚 लायब्ररीमध्ये उघडून वाचता येईल.';
    return out + tail;
  }
  return out + tail;
}
function aiToBase64(blob) {
  return new Promise((res) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1] || ''); r.onerror = () => res(''); r.readAsDataURL(blob); });
}
window.addAiAttachment = async function addAiAttachment(payload) {
  const input = document.getElementById('aiPromptInput');
  const question = (input?.value || '').trim();
  if (input) input.value = '';
  const m = { from: 'me', type: payload.type, mediaId: payload.mediaId, name: payload.name, size: payload.size, mime: payload.mime, text: question, time: formatNow() };
  aiMessages.push(m); saveAiMessages(aiMessages); window.renderAiModule();
  aiMessages.push({ from: 'ai', text: '⏳ पाहत आहे…', time: formatNow(), pending: true }); window.renderAiModule();
  const blob = payload.mediaId ? await aiGetBlob(payload.mediaId) : null;
  let reply = await aiOfflineFileReply(m, blob, question);
  const endpoint = (localStorage.getItem(AI_KEY_STORAGE) || '').trim();
  if (endpoint && isSafeUrl(endpoint) && navigator.onLine && blob && blob.size < 8 * 1048576) {
    try {
      const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: question || (m.type === 'image' ? 'हा फोटो मराठीत समजावून सांगा.' : 'ही फाइल मराठीत थोडक्यात समजावून सांगा.'), file: { name: m.name || 'photo.jpg', mime: blob.type || m.mime || '', data: await aiToBase64(blob) } }) });
      if (res.ok) { const data = await res.json(); reply = data.reply || data.text || reply; }
    } catch {}
  }
  aiMessages = aiMessages.filter((x) => !x.pending);
  aiMessages.push({ from: 'ai', text: reply, time: formatNow() });
  saveAiMessages(aiMessages); window.renderAiModule();
};

;
/* ===== tophub.js ===== */
const HUB_STORAGE_KEY = 'titvi_top_hub_v1';

const DEFAULT_HUB = {
  gems: 120,
  news: [
    { id: 'n1', title: 'महाराष्ट्र भरती व अभ्यास अपडेट्स', tag: 'LIVE', desc: 'नवीन वेळापत्रक आणि सराव संच इथे तपासा.' },
    { id: 'n2', title: 'मोबाईल PWA तंत्रज्ञान', tag: 'Tech', desc: 'कमी मेमरीत वेगवान चालणारी वेब ॲप्स.' }
  ],
  channels: [
    { id: 'ch1', name: 'टिटवी अधिकृत चॅनेल', subs: '1.2K', joined: true },
    { id: 'ch2', name: 'मराठी करंट अफेअर्स', subs: '4.5K', joined: false }
  ],
  reels: [
    { id: 'r1', title: '५+ मिनिटे रील #1 • गावाकडची सकाळ', likes: 48, saved: false, replies: ['खूप छान!'] },
    { id: 'r2', title: 'शॉर्ट ट्रिक: गणित सराव', likes: 92, saved: true, replies: [] }
  ],
  posts: [
    { id: 'p1', author: 'सतीश काळे', text: 'षटकोनी UI आणि ऑरोरा थीम एकदम फ्रेश वाटते.', likes: 19 }
  ],
  gameLogs: []
};

// escapeHtml(), formatNow() and nameInitials() come from utils.js.

function loadHub() {
  try {
    const raw = localStorage.getItem(HUB_STORAGE_KEY);
    if (!raw) return DEFAULT_HUB;
    const parsed = JSON.parse(raw);
    return {
      gems: typeof parsed.gems === 'number' ? parsed.gems : DEFAULT_HUB.gems,
      news: Array.isArray(parsed.news) ? parsed.news : DEFAULT_HUB.news,
      channels: Array.isArray(parsed.channels) ? parsed.channels : DEFAULT_HUB.channels,
      reels: Array.isArray(parsed.reels) ? parsed.reels : DEFAULT_HUB.reels,
      posts: Array.isArray(parsed.posts) ? parsed.posts : DEFAULT_HUB.posts,
      gameLogs: Array.isArray(parsed.gameLogs) ? parsed.gameLogs : []
    };
  } catch {
    return DEFAULT_HUB;
  }
}

function saveHub(data) {
  localStorage.setItem(HUB_STORAGE_KEY, JSON.stringify(data));
}

let hubState = loadHub();

window.toggleChannelJoin = function toggleChannelJoin(id) {
  const ch = hubState.channels.find((c) => c.id === id);
  if (!ch) return;
  ch.joined = !ch.joined;
  saveHub(hubState);
  window.renderTopHubModule('channel');
};

window.likeReel = function likeReel(id) {
  const r = hubState.reels.find((item) => item.id === id);
  if (!r) return;
  r.likes += 1;
  saveHub(hubState);
  window.renderTopHubModule('reel');
};

window.saveReelToggle = function saveReelToggle(id) {
  const r = hubState.reels.find((item) => item.id === id);
  if (!r) return;
  r.saved = !r.saved;
  saveHub(hubState);
  window.renderTopHubModule('reel');
};

window.replyReel = function replyReel(id) {
  const r = hubState.reels.find((item) => item.id === id);
  if (!r) return;
  const text = (prompt('रीलवर रिप्लाय लिहा:') || '').trim();
  if (!text) return;
  r.replies.push(text);
  saveHub(hubState);
  window.renderTopHubModule('reel');
};

window.addNewPost = function addNewPost() {
  const text = (prompt('नवीन पोस्ट लिहा:') || '').trim();
  if (!text) return;
  hubState.posts.unshift({
    id: `p-${Date.now()}`,
    author: localStorage.getItem('titvi_profile_name_v1') || 'तुम्ही',
    text,
    likes: 1
  });
  saveHub(hubState);
  window.renderTopHubModule('post');
};

window.likePost = function likePost(id) {
  const p = hubState.posts.find((item) => item.id === id);
  if (!p) return;
  p.likes += 1;
  saveHub(hubState);
  window.renderTopHubModule('post');
};

window.playGemGame = function playGemGame(gameName, cost) {
  if (hubState.gems < cost) {
    alert('पुरेसे Gems नाहीत.');
    return;
  }
  hubState.gems -= cost;
  hubState.gameLogs.unshift({ game: gameName, cost, time: formatNow() });
  saveHub(hubState);
  if (gameName.includes('लुडो') && typeof window.openMiniGame === 'function') {
    window.openMiniGame('ludo');
    return;
  }
  if (gameName.includes('बुद्धिबळ') && typeof window.openMiniGame === 'function') {
    window.openMiniGame('chess');
    return;
  }
  window.renderTopHubModule('gems');
};

window.renderTopHubModule = function renderTopHubModule(tabName) {
  const container = document.getElementById('mainView');
  if (!container) return;

  if (tabName === 'news') {
    container.innerHTML = `
      <h2 style="font-size:19px;margin-bottom:10px;">News (बातम्या)</h2>
      ${hubState.news.map((n) => `
        <div class="shell-card" style="margin-bottom:9px;">
          <div style="font-size:11px;color:#34d399;font-weight:700;">${escapeHtml(n.tag)}</div>
          <div style="font-weight:700;font-size:15px;margin:3px 0;">${escapeHtml(n.title)}</div>
          <p>${escapeHtml(n.desc)}</p>
        </div>
      `).join('')}
    `;
    return;
  }

  if (tabName === 'channel') {
    container.innerHTML = `
      <h2 style="font-size:19px;margin-bottom:10px;">Channels</h2>
      ${hubState.channels.map((ch) => `
        <div class="shell-card" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:9px;">
          <div>
            <div style="font-weight:700;">${escapeHtml(ch.name)}</div>
            <div style="font-size:12px;color:#94a3b8;">${escapeHtml(ch.subs)} सदस्य</div>
          </div>
          <button onclick="window.toggleChannelJoin('${ch.id}')" style="padding:7px 12px;border-radius:999px;border:none;background:${ch.joined ? 'rgba(255,255,255,0.14)' : 'linear-gradient(135deg,#22d3ee,#c084fc)'};color:${ch.joined ? '#fff' : '#070b14'};font-weight:700;font-size:12px;cursor:pointer;">
            ${ch.joined ? 'जोडलेले' : 'जोडा'}
          </button>
        </div>
      `).join('')}
    `;
    return;
  }

  if (tabName === 'reel') {
    container.innerHTML = `
      <h2 style="font-size:19px;margin-bottom:10px;">Reels (५+ मिनिटे)</h2>
      ${hubState.reels.map((r) => `
        <div class="shell-card" style="margin-bottom:10px;">
          <div style="font-weight:700;font-size:15px;margin-bottom:6px;">${escapeHtml(r.title)}</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
            <button onclick="window.likeReel('${r.id}')" style="padding:6px 11px;border-radius:999px;border:1px solid rgba(255,255,255,0.16);background:rgba(15,23,42,0.85);color:#fff;font-size:12px;cursor:pointer;">❤ ${r.likes}</button>
            <button onclick="window.saveReelToggle('${r.id}')" style="padding:6px 11px;border-radius:999px;border:1px solid rgba(255,255,255,0.16);background:rgba(15,23,42,0.85);color:#fff;font-size:12px;cursor:pointer;">${r.saved ? '🔖 सेव्ह' : 'सेव्ह करा'}</button>
            <button onclick="window.replyReel('${r.id}')" style="padding:6px 11px;border-radius:999px;border:1px solid rgba(255,255,255,0.16);background:rgba(15,23,42,0.85);color:#fff;font-size:12px;cursor:pointer;">💬 रिप्लाय (${r.replies.length})</button>
          </div>
          ${r.replies.length ? `<div style="font-size:12px;color:#94a3b8;">शेवटचा रिप्लाय: ${escapeHtml(r.replies[r.replies.length - 1])}</div>` : ''}
        </div>
      `).join('')}
    `;
    return;
  }

  if (tabName === 'post') {
    container.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <h2 style="font-size:19px;">Posts</h2>
        <button onclick="window.addNewPost()" style="padding:7px 12px;border-radius:999px;border:none;background:linear-gradient(135deg,#34d399,#60a5fa);color:#070b14;font-weight:700;font-size:12px;cursor:pointer;">+ नवीन पोस्ट</button>
      </div>
      ${hubState.posts.map((p) => `
        <div class="shell-card" style="margin-bottom:9px;">
          <div style="font-size:12px;color:#22d3ee;font-weight:600;">${escapeHtml(p.author)}</div>
          <div style="font-size:14px;margin:5px 0 8px;word-break:break-word;">${escapeHtml(p.text)}</div>
          <button onclick="window.likePost('${p.id}')" style="padding:5px 10px;border-radius:999px;border:1px solid rgba(255,255,255,0.16);background:rgba(15,23,42,0.85);color:#fff;font-size:12px;cursor:pointer;">👍 ${p.likes}</button>
        </div>
      `).join('')}
    `;
    return;
  }

  const games = [
    { name: '🎲 लुडो', cost: 10 },
    { name: '♟ बुद्धिबळ', cost: 15 },
    { name: '🪜 सापशिडी', cost: 5 },
    { name: '🏏 क्रिकेट', cost: 10 }
  ];

  container.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
      <h2 style="font-size:19px;">Gems &amp; Games</h2>
      <span style="padding:5px 12px;border-radius:999px;background:rgba(251,191,36,0.18);border:1px solid rgba(251,191,36,0.5);color:#fbbf24;font-weight:700;font-size:13px;">💎 ${hubState.gems}</span>
    </div>
    <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-bottom:12px;">
      ${games.map((g) => `
        <button onclick="window.playGemGame('${g.name}', ${g.cost})" class="shell-card" style="text-align:left;cursor:pointer;color:#fff;">
          <div style="font-weight:700;font-size:14px;">${g.name}</div>
          <div style="font-size:11.5px;color:#fbbf24;margin-top:4px;">खेळा (-${g.cost} Gems)</div>
        </button>
      `).join('')}
    </div>
    ${hubState.gameLogs.slice(0, 4).map((l) => `
      <div class="shell-card" style="margin-bottom:7px;font-size:12.5px;color:#cbd5e1;">${escapeHtml(l.game)} • -${l.cost} Gems • ${l.time}</div>
    `).join('')}
  `;
};

;
/* ===== nav.js ===== */
// टिटवी — फोनचं ◁ बॅक बटण: आधी ॲपमध्येच मागे, शेवटी (Chats वर) ॲप बंद
(function () {
  function closeTop() {
    const q = (s) => document.querySelector(s);
    if (q('.app-lock')) return true;                       // लॉक स्क्रीनवर बॅकने काही नाही
    const rm = q('.media-full') || q('.lyrics-view');
    if (rm) { rm.remove(); return true; }
    if (q('#libReader')) { window.libClose && window.libClose(); return true; }
    if (window.vdHandleBack && window.vdHandleBack()) return true;
    if (window.chnHandleBack && window.chnHandleBack()) return true;
    if (window.grpHandleBack && window.grpHandleBack()) return true;
    if (window.stHandleBack && window.stHandleBack()) return true;
    if (window.libHandleBack && window.libHandleBack()) return true;
    if (window.muHandleBack && window.muHandleBack()) return true;
    if (q('#attachSheet.open')) { window.closeAttachSheet(); return true; }
    if (q('#threadMenu.open')) { q('#threadMenu').classList.remove('open'); return true; }
    if (q('#mainView #chatMsgInput')) { window.closeChatThread && window.closeChatThread(); return true; }
    if (q('#mainView #groupMsgInput')) { window.closeGroupThread && window.closeGroupThread(); return true; }
    if (q('#mainView [onclick*="closeStatusViewer"]') && window.closeStatusViewer) { window.closeStatusViewer(); return true; }
    if (q('#mainView #aiPromptInput')) { window.openTab('chats'); return true; }
    if (q('#mainView .set-sub-head')) { window.titviOpenSection && window.titviOpenSection(null); return true; }
    if (q('[onclick*="closeMiniGame"]') && window.closeMiniGame) { window.closeMiniGame(); return true; }
    const active = q('[data-tab].active');
    if (!active || active.dataset.tab !== 'chats') { window.openTab && window.openTab('chats'); return true; }
    return false; // Chats यादीवर आहोत → ॲप बंद होऊ द्या
  }
  window.titviHandleBack = closeTop;

  const AppPlugin = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
  if (AppPlugin && AppPlugin.addListener) {
    // नवीन APK: थेट बॅक बटण पकडा
    AppPlugin.addListener('backButton', () => { if (!closeTop()) AppPlugin.exitApp(); });
  } else {
    // जुनं APK: ब्राउझरच्या इतिहासाने बॅक पकडा
    const arm = () => { try { history.pushState({ titvi: Date.now() }, ''); } catch (e) {} };
    document.addEventListener('DOMContentLoaded', arm);
    window.addEventListener('popstate', () => { if (closeTop()) arm(); else history.back(); });
  }
})();

;
/* ===== app.js ===== */
function updateClock() {
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-US', {
    weekday: 'short',
    day: 'numeric',
    month: 'short'
  });
  const timeStr = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  });
  const el = document.getElementById('liveDateTime');
  if (el) el.textContent = `${dateStr} • ${timeStr}`;
}

function updateSpeed() {
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const el = document.getElementById('netSpeed');
  if (!el) return;
  if (conn && typeof conn.downlink === 'number') {
    el.textContent = `↓ ${conn.downlink.toFixed(1)} Mbps • ${conn.effectiveType.toUpperCase()}`;
  } else {
    el.textContent = navigator.onLine ? '↓ ऑनलाइन' : 'ऑफलाइन';
  }
}

// Calls a module's render function if it exists. Returns true when something was drawn.
function callRenderer(name, ...args) {
  const fn = window[name];
  if (typeof fn !== 'function') return false;
  fn(...args);
  return true;
}

const TAB_RENDERERS = {
  chats: () => callRenderer('renderChatsModule'),
  groups: () => callRenderer('renderGroupsModule'),
  status: () => callRenderer('renderStatusModule'),
  calls: () => callRenderer('renderCallsModule'),
  profile: () => callRenderer('renderProfileModule'),
  post: () => callRenderer('renderPostsModule'),
  music: () => callRenderer('renderMusicModule'),
  library: () => callRenderer('renderLibraryModule'),
  games: () => callRenderer('renderGamesModule'),
  ai: () => callRenderer('renderAiModule'),
  // The top hub's function is named renderTopHubModule in tophub.js.
  news: () => callRenderer('renderTopHubModule', 'news'),
  channel: () => callRenderer('renderVideoModule') || callRenderer('renderChannelsModule'),
  reel: () => callRenderer('renderTopHubModule', 'reel'),
  gems: () => callRenderer('renderTopHubModule', 'gems')
};

window.openTab = function openTab(tabName) {
  const safeTab = TAB_RENDERERS[tabName] ? tabName : 'chats';
  try { window.vdOnTab && window.vdOnTab(safeTab); } catch {}
  try {
    localStorage.setItem('titvi_active_tab_v1', safeTab);
  } catch {}

  document.querySelectorAll('[data-tab]').forEach((el) => {
    el.classList.toggle('active', el.dataset.tab === safeTab);
  });

  document.body.classList.remove('chn-full', 'st-full', 'st-home', 'lib-full', 'mu-full', 'vd-full');
  const view = document.getElementById('mainView');
  if (!view) return;

  const fn = TAB_RENDERERS[safeTab];
  const result = fn?.();
  // Show the placeholder whenever the module is missing, not only when the view is empty.
  if (!result) {
    view.innerHTML = `<div class="shell-card"><h3>${safeTab}</h3><p>हे मॉड्यूल अद्याप जोडलेले नाही.</p></div>`;
  }
};

updateClock();
updateSpeed();
setInterval(updateClock, 1000);
setInterval(updateSpeed, 3000);
window.addEventListener('online', updateSpeed);
window.addEventListener('offline', updateSpeed);

if ('serviceWorker' in navigator && !window.Capacitor) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

// Reopen the tab the person used last.
let lastTab = 'chats';
try {
  lastTab = 'chats'; // ॲप नेहमी Chats वर उघडेल
} catch {}
openTab(lastTab);

;
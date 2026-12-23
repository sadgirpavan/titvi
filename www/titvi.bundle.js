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
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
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
      X('openMusic', 'ऑफलाइन डाउनलोड्स', 'Music → 📱 माझी गाणी'),
      X('openMusic', '📝 गाण्याचे बोल (Lyrics)', 'गाणं वाजताना “📝 बोल” दाबा'),
      C('eq', '🎚️ इक्वलायझर', [['flat', 'साधा'], ['bass', 'बास'], ['vocal', 'आवाज'], ['treble', 'ट्रेबल'], ['loud', 'जोरात']], false, 'फोनमधल्या गाण्यांसाठी'),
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
      H(`<div class="set-row"><span><b>ॲप आवृत्ती</b><small>Titvi 2.2 • लाइव्ह अपडेट चालू</small></span></div>`, ''),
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
  window.TitviMedia = { put, url };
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
(() => {
  const GROUPS_KEY = 'titvi_groups_v1';

  const esc = (s) =>
    window.escapeHtml
      ? window.escapeHtml(String(s ?? ''))
      : String(s ?? '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  const DEFAULT_GROUPS = [
    {
      id: 'g1',
      name: 'येवला अभ्यास गट',
      members: 18,
      ring: '#34d399',
      unread: 3,
      expenseTotal: 0,
      messages: [
        { sender: 'राहुल', text: 'आजचा मराठी व्याकरणाचा सराव पूर्ण झाला का?', time: '09:15 PM' },
        { sender: 'सतीश', text: 'हो, उद्या सकाळी प्रश्नपत्रिका चर्चा करूया.', time: '09:20 PM' }
      ]
    },
    {
      id: 'g2',
      name: 'टिटवी बीटा टेस्टर्स',
      members: 9,
      ring: '#c084fc',
      unread: 0,
      expenseTotal: 0,
      messages: [
        { sender: 'प्रिया', text: 'षटकोनी ऑरोरा डिझाइन छान दिसतेय.', time: '08:05 PM' }
      ]
    }
  ];

  let groups = loadGroups();
  let activeGroupId = null;

  // जुना सेव्ह केलेला डेटा (tag/border) नवीन रचनेत बसवा
  function normalize(g) {
    return {
      id: String(g.id || 'g_' + Date.now()),
      name: String(g.name || 'ग्रुप'),
      members: Number(g.members) || 1,
      ring: /^#[0-9a-f]{3,8}$/i.test(g.ring || '') ? g.ring : (/^#[0-9a-f]{3,8}$/i.test(g.border || '') ? g.border : '#22d3ee'),
      unread: Number(g.unread) || 0,
      expenseTotal: Number(g.expenseTotal) || 0,
      messages: Array.isArray(g.messages) ? g.messages : []
    };
  }

  function loadGroups() {
    try {
      const raw = JSON.parse(localStorage.getItem(GROUPS_KEY) || 'null');
      return Array.isArray(raw) && raw.length ? raw.map(normalize) : structuredClone(DEFAULT_GROUPS);
    } catch {
      return structuredClone(DEFAULT_GROUPS);
    }
  }

  function saveGroups() {
    try {
      localStorage.setItem(GROUPS_KEY, JSON.stringify(groups));
    } catch {
      // स्टोरेज मर्यादा आल्यास शांतपणे दुर्लक्ष
    }
  }

  const nowTime = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  window.openGroupThread = (id) => {
    const g = groups.find((item) => item.id === id);
    if (!g) return;
    g.unread = 0;
    activeGroupId = id;
    saveGroups();
    window.renderGroupsModule();
  };

  window.closeGroupThread = () => {
    activeGroupId = null;
    window.renderGroupsModule();
  };

  window.createNewGroup = () => {
    const name = (prompt('नवीन ग्रुपचे नाव लिहा:') || '').trim();
    if (!name) return;
    const id = 'g_' + Date.now();
    groups.unshift({ id, name, members: 1, ring: '#22d3ee', unread: 0, expenseTotal: 0, messages: [] });
    saveGroups();
    activeGroupId = id;
    window.renderGroupsModule();
  };

  // 📎 फोटो/फाइल/लोकेशन ग्रुपमध्ये
  window.addGroupAttachment = (payload) => {
    const g = groups.find((item) => item.id === activeGroupId);
    if (!g) return;
    g.messages.push({ sender: 'तुम्ही', time: nowTime(), ...payload });
    saveGroups();
    window.renderGroupsModule();
  };

  window.sendGroupMessage = (e) => {
    e.preventDefault();
    const input = document.getElementById('groupMsgInput');
    const text = (input?.value || '').trim();
    const g = groups.find((item) => item.id === activeGroupId);
    if (!text || !g) return;
    g.messages.push({ sender: 'तुम्ही', text, time: nowTime() });
    input.value = '';
    saveGroups();
    window.titviFeedback && window.titviFeedback();
    window.renderGroupsModule();
  };

  // जुने "+ खर्च" फीचर (Pavan: ठेवायचे)
  window.addGroupExpense = (groupId) => {
    const g = groups.find((item) => item.id === (groupId || activeGroupId));
    if (!g) return;
    const val = Number(prompt('नवीन खर्च (₹) टाका:') || '0');
    if (!Number.isFinite(val) || val <= 0) return;
    g.expenseTotal = (Number(g.expenseTotal) || 0) + val;
    g.messages.push({ sender: 'खर्च', text: `₹${val} खर्च जोडला (एकूण ₹${g.expenseTotal})`, time: nowTime() });
    saveGroups();
    window.renderGroupsModule();
  };

  function renderList(view) {
    const rows = groups.map((g) => {
      const last = g.messages[g.messages.length - 1];
      const preview = last ? `${last.sender}: ${window.titviMsgPreview ? window.titviMsgPreview(last) : last.text}` : 'अद्याप कोणताही मेसेज नाही';
      return `
        <div class="chat-row-card" onclick="window.openGroupThread('${esc(g.id)}')">
          <div style="width:44px;height:44px;border-radius:50%;border:2px solid ${esc(g.ring)};display:grid;place-items:center;font-weight:700;flex-shrink:0;">👥</div>
          <div style="flex:1;min-width:0;">
            <div style="display:flex;align-items:center;gap:6px;font-weight:700;">
              <span>${esc(g.name)}</span>
              <span style="font-size:11px;color:#94a3b8;">(${Number(g.members) || 1})</span>
            </div>
            <div style="font-size:12.5px;color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(preview)}</div>
            ${g.expenseTotal ? `<div style="font-size:11px;color:#fbbf24;margin-top:2px;">एकूण खर्च: ₹${Number(g.expenseTotal) || 0}</div>` : ''}
          </div>
          <div style="text-align:right;flex-shrink:0;">
            ${g.unread > 0 ? `<span style="display:inline-block;padding:1px 7px;border-radius:999px;background:#ec4899;color:#fff;font-size:11px;font-weight:700;">${Number(g.unread)}</span>` : ''}
          </div>
        </div>
      `;
    }).join('');

    view.innerHTML = `
      <div class="chats-header-row">
        <h2 style="font-size:19px;">Groups <small style="color:#34d399;font-size:13px;">(${groups.length})</small></h2>
        <button onclick="window.createNewGroup()" style="padding:6px 12px;border-radius:999px;background:linear-gradient(135deg,#22d3ee,#c084fc);color:#060a13;border:none;font-size:12px;">+ नवीन ग्रुप</button>
      </div>
      ${rows || '<div class="shell-card">कोणतेही ग्रुप्स नाहीत.</div>'}
    `;
  }

  function renderThread(view, g) {
    const msgs = g.messages.map((m) => `
      <div style="margin-bottom:8px;padding:10px 12px;border-radius:16px;background:${m.sender === 'खर्च' ? 'rgba(251,191,36,0.12)' : 'rgba(30,41,59,0.92)'};border:1px solid rgba(255,255,255,0.12);">
        <div style="display:flex;justify-content:space-between;gap:8px;font-size:11px;color:${m.sender === 'खर्च' ? '#fbbf24' : '#34d399'};margin-bottom:3px;">
          <strong>${esc(m.sender)}</strong>
          <span style="color:#94a3b8;">${esc(m.time)}</span>
        </div>
        ${window.titviMsgMedia ? window.titviMsgMedia(m) : ''}
        ${m.text && m.type !== 'file' && m.type !== 'contact' ? `<div style="font-size:14px;">${esc(m.text)}</div>` : ''}
      </div>
    `).join('');

    view.innerHTML = `
      <div class="shell-card" style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">
        <div style="display:flex;align-items:center;gap:8px;min-width:0;">
          <button class="back-btn" onclick="window.closeGroupThread()" title="मागे" aria-label="मागे"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg></button>
          <div style="min-width:0;">
            <div style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(g.name)}</div>
            <div style="font-size:11px;color:#94a3b8;">${Number(g.members) || 1} सदस्य • <span style="color:#fbbf24;">खर्च ₹${Number(g.expenseTotal) || 0}</span></div>
          </div>
        </div>
        <button onclick="window.addGroupExpense('${esc(g.id)}')" style="padding:6px 10px;border-radius:10px;border:none;background:#fbbf24;color:#070b14;font-weight:700;font-size:12px;cursor:pointer;flex-shrink:0;">+ खर्च</button>
      </div>
      <div style="min-height:240px;margin-bottom:12px;">${msgs || '<div class="shell-card">पहिला मेसेज पाठवा.</div>'}</div>
      <form onsubmit="window.sendGroupMessage(event)" style="display:flex;gap:8px;">
        <button type="button" class="attach-btn" onclick="window.openAttachSheet('group')" aria-label="जोडा"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5l-8.6 8.6a5.5 5.5 0 0 1-7.8-7.8l9.2-9.2a3.7 3.7 0 0 1 5.2 5.2l-9.2 9.2a1.8 1.8 0 0 1-2.6-2.6l8.5-8.5"/></svg></button>
        <input id="groupMsgInput" placeholder="ग्रुपमध्ये मेसेज लिहा..." style="flex:1;padding:11px 14px;border-radius:999px;border:1px solid rgba(255,255,255,0.18);background:#0f172a;color:#fff;outline:none;" />
        <button type="submit" style="padding:10px 16px;border-radius:999px;background:linear-gradient(135deg,#22d3ee,#c084fc);color:#060a13;border:none;">पाठवा</button>
      </form>
    `;
  }

  window.renderGroupsModule = () => {
    const view = document.getElementById('mainView');
    if (!view) return false;
    const active = activeGroupId ? groups.find((g) => g.id === activeGroupId) : null;
    if (active) renderThread(view, active);
    else renderList(view);
    return true;
  };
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
      : [['stFav()', SET.fav.includes(st.author) ? 'फेव्हरेटमधून काढा' : 'फेव्हरेट करा'], ['stSnooze()', '२४ तास स्नूझ करा'], ['stMute()', SET.muted.includes(st.author) ? 'अनम्यूट करा' : 'म्यूट करा'], ['stReshare()', 'चॅटमध्ये शेअर'], ['stReport()', 'तक्रार करा']];
    sheet('पर्याय', `<div class="st-menu">${opts.map(([f, l]) => `<button onclick="stCloseSheet();${f}">${l}</button>`).join('')}</div>`, null, null, () => stPause(false));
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
  ['titvi_chats_v1', 'titvi_chats_v2', 'titvi_groups_v1', 'titvi_status_v1', 'titvi_calls_v1', 'titvi_top_hub_v1', 'titvi_games_state_v1', 'titvi_ai_messages_v1', 'titvi_posts_v2'].forEach((k) => localStorage.removeItem(k));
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
// टिटवी Music — खरं म्युझिक प्लेअर
// १) 🔥 ऑनलाइन: Audius (मोफत, कायदेशीर, लाखो गाणी) — शोध + ट्रेंडिंग
// २) 📱 माझी गाणी: फोनमधली MP3 गाणी निवडा, ॲपमध्ये साठवून वाजवा (IndexedDB)
// गाणं वाजत असताना दुसऱ्या स्क्रीनवर गेलं तरी चालू राहतं (खाली छोटा प्लेअर).
(function () {
  const APP = 'Titvi';
  // दोन प्लेअर: ऑनलाइन गाण्यांसाठी साधा, फोनमधल्या गाण्यांसाठी इक्वलायझरसह
  const onlineAudio = new Audio();
  const localAudio = new Audio();
  onlineAudio.preload = 'none';
  let audio = onlineAudio;

  // 🎚️ इक्वलायझर (फोनमधल्या गाण्यांसाठी)
  let eq = null;
  const EQ_PRESETS = { flat: [0, 0, 0], bass: [7, 0, -1], vocal: [-2, 5, 1], treble: [-1, 0, 7], loud: [4, 2, 4] };
  function setupEq() {
    if (eq) return eq;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const src = ctx.createMediaElementSource(localAudio);
      const low = ctx.createBiquadFilter(); low.type = 'lowshelf'; low.frequency.value = 200;
      const mid = ctx.createBiquadFilter(); mid.type = 'peaking'; mid.frequency.value = 1500; mid.Q.value = 1;
      const high = ctx.createBiquadFilter(); high.type = 'highshelf'; high.frequency.value = 4000;
      src.connect(low); low.connect(mid); mid.connect(high); high.connect(ctx.destination);
      eq = { ctx, low, mid, high };
    } catch (e) { eq = null; }
    return eq;
  }
  window.titviApplyEq = () => {
    if (!eq) return;
    const p = EQ_PRESETS[(window.titviSettings && window.titviSettings().eq) || 'flat'] || EQ_PRESETS.flat;
    eq.low.gain.value = p[0]; eq.mid.gain.value = p[1]; eq.high.gain.value = p[2];
  };

  let host = '';
  let tab = 'online';          // 'online' | 'mine'
  let query = '';
  let onlineList = [];
  let myList = [];
  let queue = [];
  let current = null;          // {id, title, artist, art, src, dur}
  let loading = false;
  let errorMsg = '';

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = (sec) => {
    sec = Math.max(0, Math.floor(sec || 0));
    return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
  };
  const NOTE = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3" fill="#fff"/><circle cx="18" cy="16" r="3" fill="#fff"/></svg>`;
  const artBox = (t, size) => t.art
    ? `<img class="music-art" src="${esc(t.art)}" alt="" style="width:${size}px;height:${size}px;border-radius:10px;object-fit:cover;flex-shrink:0;" loading="lazy" />`
    : `<div class="music-art" style="width:${size}px;height:${size}px;border-radius:10px;flex-shrink:0;display:grid;place-items:center;">${NOTE}</div>`;

  // ---------- Audius (ऑनलाइन) ----------
  async function getHost() {
    if (host) return host;
    const r = await fetch('https://api.audius.co', { cache: 'no-store' });
    const j = await r.json();
    const list = (j && j.data) || [];
    host = list[Math.floor(Math.random() * list.length)] || 'https://discoveryprovider.audius.co';
    return host;
  }
  const mapTrack = (h) => (t) => ({
    id: 'a_' + t.id,
    title: t.title,
    artist: (t.user && t.user.name) || '',
    art: (t.artwork && (t.artwork['150x150'] || t.artwork['480x480'])) || '',
    dur: t.duration || 0,
    src: `${h}/v1/tracks/${encodeURIComponent(t.id)}/stream?app_name=${APP}`
  });
  async function loadOnline() {
    loading = true; errorMsg = ''; render();
    try {
      const h = await getHost();
      const url = query
        ? `${h}/v1/tracks/search?query=${encodeURIComponent(query)}&app_name=${APP}`
        : `${h}/v1/tracks/trending?app_name=${APP}&limit=40`;
      const r = await fetch(url);
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const j = await r.json();
      onlineList = ((j && j.data) || []).filter((t) => t.is_streamable !== false).slice(0, 40).map(mapTrack(h));
      if (!onlineList.length) errorMsg = query ? `"${query}" साठी गाणी सापडली नाहीत. दुसरा शब्द वापरून पाहा.` : 'गाणी मिळाली नाहीत.';
    } catch (e) {
      host = '';
      errorMsg = 'इंटरनेटवरून गाणी आणता आली नाहीत. नेट चालू आहे का ते पाहा आणि पुन्हा प्रयत्न करा.';
    }
    loading = false; render();
  }

  // ---------- माझी गाणी (फोनमधली) ----------
  const DB = 'titvi_music_v1';
  function db() {
    return new Promise((res, rej) => {
      const r = indexedDB.open(DB, 1);
      r.onupgradeneeded = () => r.result.createObjectStore('songs', { keyPath: 'id' });
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
  }
  async function loadMine() {
    try {
      const d = await db();
      const all = await new Promise((res, rej) => {
        const q = d.transaction('songs').objectStore('songs').getAll();
        q.onsuccess = () => res(q.result || []);
        q.onerror = () => rej(q.error);
      });
      myList.forEach((t) => t.src && URL.revokeObjectURL(t.src));
      myList = all.sort((a, b) => b.added - a.added).map((s) => ({
        id: s.id, title: s.title, artist: 'माझी गाणी', art: '', dur: s.dur || 0, src: URL.createObjectURL(s.blob)
      }));
    } catch (e) { myList = []; }
    render();
  }
  window.musicAddFiles = async (input) => {
    const files = Array.from(input.files || []).filter((f) => f.type.startsWith('audio/') || /\.(mp3|m4a|aac|wav|ogg|opus|flac)$/i.test(f.name));
    if (!files.length) return;
    try {
      const d = await db();
      const tx = d.transaction('songs', 'readwrite');
      files.forEach((f, i) => tx.objectStore('songs').put({
        id: 'l_' + Date.now() + '_' + i, title: f.name.replace(/\.[^.]+$/, ''), blob: f, added: Date.now() + i
      }));
      await new Promise((res) => { tx.oncomplete = res; tx.onerror = res; });
    } catch (e) { alert('गाणी साठवता आली नाहीत.'); }
    input.value = '';
    tab = 'mine';
    loadMine();
  };
  window.musicDeleteMine = async (id, ev) => {
    ev && ev.stopPropagation();
    if (!confirm('हे गाणं टिटवीमधून काढायचं? (फोनमधलं मूळ गाणं तसंच राहील)')) return;
    try {
      const d = await db();
      const tx = d.transaction('songs', 'readwrite');
      tx.objectStore('songs').delete(id);
      await new Promise((res) => { tx.oncomplete = res; });
    } catch (e) {}
    if (current && current.id === id) { audio.pause(); current = null; }
    loadMine();
  };

  // ---------- वाजवणे ----------
  function play(track, list) {
    queue = list || queue;
    current = track;
    const isLocal = String(track.id).startsWith('l_');
    const next = isLocal ? localAudio : onlineAudio;
    if (next !== audio) audio.pause();
    audio = next;
    if (isLocal) { setupEq(); window.titviApplyEq(); if (eq && eq.ctx.state === 'suspended') eq.ctx.resume(); }
    audio.src = track.src;
    audio.play().catch(() => { errorMsg = 'हे गाणं वाजवता आलं नाही. दुसरं गाणं निवडा.'; render(); });
    render();
  }
  window.musicPlay = (id) => {
    const list = tab === 'mine' ? myList : onlineList;
    const t = list.find((x) => x.id === id);
    if (t) play(t, list);
  };
  window.musicToggle = () => {
    if (!current) return;
    if (audio.paused) audio.play().catch(() => {}); else audio.pause();
  };
  window.musicNext = (dir = 1) => {
    if (!current || !queue.length) return;
    const i = queue.findIndex((x) => x.id === current.id);
    const n = queue[(i + dir + queue.length) % queue.length];
    if (n) play(n, queue);
  };
  window.musicClose = () => { audio.pause(); current = null; renderMini(); render(); };
  window.musicSeek = (el) => { if (audio.duration) audio.currentTime = (el.value / 1000) * audio.duration; };

  [onlineAudio, localAudio].forEach((el) => {
  el.addEventListener('ended', () => { if (el === audio) window.musicNext(1); });
  ['play', 'pause'].forEach((ev) => el.addEventListener(ev, () => { if (el === audio) { renderMini(); render(true); } }));
  el.addEventListener('timeupdate', () => {
    if (el !== audio) return;
    const bar = document.getElementById('miniMusicBar');
    if (bar && audio.duration) bar.style.width = (audio.currentTime / audio.duration * 100) + '%';
    const seek = document.getElementById('musicSeek');
    if (seek && audio.duration && document.activeElement !== seek) seek.value = Math.round(audio.currentTime / audio.duration * 1000);
    const tm = document.getElementById('musicTime');
    if (tm) tm.textContent = `${fmt(audio.currentTime)} / ${fmt(audio.duration || current?.dur)}`;
  });
  });

  // 📝 गाण्याचे बोल (LRCLIB — मोफत)
  window.musicLyrics = async () => {
    if (!current) return;
    const el = document.createElement('div');
    el.className = 'lyrics-view';
    el.innerHTML = `<div class="lyrics-top"><b>📝 ${esc(current.title)}</b><button onclick="this.closest('.lyrics-view').remove()">✕</button></div><div class="lyrics-body">बोल शोधत आहे...</div>`;
    document.body.appendChild(el);
    const body = el.querySelector('.lyrics-body');
    try {
      const q = new URLSearchParams({ track_name: current.title });
      if (current.artist && current.artist !== 'माझी गाणी') q.set('artist_name', current.artist);
      const r = await fetch('https://lrclib.net/api/search?' + q.toString());
      const j = await r.json();
      const hit = (j || []).find((x) => x.plainLyrics) || null;
      body.textContent = hit ? hit.plainLyrics : 'या गाण्याचे बोल सापडले नाहीत.';
    } catch (e) { body.textContent = 'बोल आणता आले नाहीत. इंटरनेट चालू आहे का ते पाहा.'; }
  };
  window.musicEq = (p) => { window.titviSetting && window.titviSetting('eq', p); window.titviApplyEq(); render(true); };

  // ---------- खाली छोटा प्लेअर (सगळ्या स्क्रीनवर) ----------
  function renderMini() {
    let el = document.getElementById('miniMusic');
    if (!current) { if (el) el.remove(); document.body.classList.remove('has-mini-music'); return; }
    if (!el) {
      el = document.createElement('div');
      el.id = 'miniMusic';
      document.body.appendChild(el);
    }
    document.body.classList.add('has-mini-music');
    el.innerHTML = `
      <div class="mini-music-progress"><div id="miniMusicBar"></div></div>
      <div class="mini-music-row">
        <div class="mini-music-info" onclick="openTab('music')">
          ${artBox(current, 38)}
          <div style="min-width:0;">
            <div class="mini-music-title">${esc(current.title)}</div>
            <div class="mini-music-artist">${esc(current.artist)}</div>
          </div>
        </div>
        <button class="mini-music-btn" onclick="window.musicToggle()" aria-label="Play/Pause">${audio.paused ? '▶' : '❚❚'}</button>
        <button class="mini-music-btn" onclick="window.musicNext(1)" aria-label="Next">⏭</button>
        <button class="mini-music-btn" onclick="window.musicClose()" aria-label="Close">✕</button>
      </div>`;
  }

  // ---------- Music स्क्रीन ----------
  function rows(list) {
    return list.map((t) => {
      const on = current && current.id === t.id;
      return `
        <div class="chat-row-card music-row${on ? ' playing' : ''}" onclick="window.musicPlay('${esc(t.id)}')">
          ${artBox(t, 46)}
          <div class="row-main">
            <div class="row-name" style="${on ? 'color:#a21caf;' : ''}">${on && !audio.paused ? '♪ ' : ''}${esc(t.title)}</div>
            <div class="row-last" style="font-size:12px;color:#4b5563;">${esc(t.artist)}${t.dur ? ' • ' + fmt(t.dur) : ''}</div>
          </div>
          ${tab === 'mine'
            ? `<button class="music-del" onclick="window.musicDeleteMine('${esc(t.id)}', event)" aria-label="काढा">🗑</button>`
            : `<span class="music-play-ic">${on && !audio.paused ? '❚❚' : '▶'}</span>`}
        </div>`;
    }).join('');
  }

  function render(soft) {
    const view = document.getElementById('mainView');
    if (!view || !view.querySelector('#musicScreen')) { if (!soft) return; else return; }
    const list = tab === 'mine' ? myList : onlineList;
    view.querySelector('#musicTabs').innerHTML = `
      <button class="pill-btn ${tab === 'online' ? 'active' : ''}" onclick="window.musicTab('online')">🔥 ऑनलाइन गाणी</button>
      <button class="pill-btn ${tab === 'mine' ? 'active' : ''}" onclick="window.musicTab('mine')">📱 माझी गाणी</button>`;
    view.querySelector('#musicSearchWrap').style.display = tab === 'online' ? '' : 'none';
    view.querySelector('#musicAddWrap').style.display = tab === 'mine' ? '' : 'none';
    view.querySelector('#musicNow').innerHTML = current ? `
      <div class="shell-card music-now">
        ${artBox(current, 64)}
        <div style="flex:1;min-width:0;">
          <div style="font-size:11px;color:#a21caf;font-weight:700;">${audio.paused ? 'थांबवलेलं' : 'आत्ता वाजतंय'}</div>
          <div class="row-name">${esc(current.title)}</div>
          <div style="font-size:12px;color:#4b5563;">${esc(current.artist)}</div>
          <input id="musicSeek" type="range" min="0" max="1000" value="0" oninput="window.musicSeek(this)" style="width:100%;margin-top:6px;accent-color:#c026d3;" />
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <span id="musicTime" style="font-size:11px;color:#6b7280;">0:00 / ${fmt(current.dur)}</span>
            <span style="display:flex;gap:6px;">
              <button class="mini-music-btn" onclick="window.musicNext(-1)">⏮</button>
              <button class="mini-music-btn big" onclick="window.musicToggle()">${audio.paused ? '▶' : '❚❚'}</button>
              <button class="mini-music-btn" onclick="window.musicNext(1)">⏭</button>
            </span>
          </div>
          <div class="music-extra">
            <button class="pill-btn" onclick="window.musicLyrics()">📝 बोल</button>
            ${String(current.id).startsWith('l_') ? ['flat', 'bass', 'vocal', 'treble', 'loud'].map((p) => `<button class="pill-btn ${((window.titviSettings && window.titviSettings().eq) || 'flat') === p ? 'active' : ''}" onclick="window.musicEq('${p}')">${{ flat: 'साधा', bass: 'बास', vocal: 'आवाज', treble: 'ट्रेबल', loud: 'जोरात' }[p]}</button>`).join('') : '<small style="color:#6b7280;">🎚️ इक्वलायझर फोनमधल्या गाण्यांसाठी</small>'}
          </div>
        </div>
      </div>` : '';
    let body;
    if (tab === 'online' && loading) body = `<div class="shell-card" style="text-align:center;color:#6b7280;">गाणी आणत आहे...</div>`;
    else if (list.length) body = rows(list);
    else if (tab === 'mine') body = `<div class="shell-card" style="text-align:center;color:#4b5563;line-height:1.6;">अजून गाणी नाहीत.<br>वरचं <b>“+ फोनमधली गाणी जोडा”</b> दाबा आणि तुमची MP3 गाणी निवडा.</div>`;
    else body = '';
    view.querySelector('#musicList').innerHTML =
      (errorMsg ? `<div class="shell-card" style="color:#b91c1c;font-size:13px;margin-bottom:10px;">${esc(errorMsg)}</div>` : '') + body;
  }

  window.musicTab = (t) => {
    tab = t; errorMsg = '';
    if (t === 'online' && !onlineList.length) loadOnline();
    if (t === 'mine') loadMine();
    render();
  };
  window.musicSearch = (e) => {
    e.preventDefault();
    query = (document.getElementById('musicSearchBox')?.value || '').trim();
    loadOnline();
  };

  window.renderMusicModule = function renderMusicModule() {
    const view = document.getElementById('mainView');
    if (!view) return;
    view.innerHTML = `
      <div id="musicScreen">
        <h2 style="font-size:19px;margin-bottom:10px;">🎵 Music</h2>
        <div id="musicTabs" style="display:flex;gap:8px;margin-bottom:10px;"></div>
        <form id="musicSearchWrap" class="search-pill-box" onsubmit="window.musicSearch(event)" style="margin-bottom:12px;">
          <span class="search-ico"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg></span>
          <input id="musicSearchBox" value="${esc(query)}" placeholder="गाणं किंवा कलाकार शोधा..." style="flex:1;min-width:0;background:none;border:none !important;outline:none;font-size:13px;padding:6px 0 !important;" />
          <button type="submit" class="pill-btn" style="padding:5px 12px !important;">शोधा</button>
        </form>
        <div id="musicAddWrap" style="margin-bottom:12px;">
          <label class="music-add-btn">+ फोनमधली गाणी जोडा
            <input type="file" accept="audio/*" multiple onchange="window.musicAddFiles(this)" style="display:none;" />
          </label>
        </div>
        <div id="musicNow"></div>
        <div id="musicList"></div>
      </div>`;
    render();
    if (tab === 'online' && !onlineList.length && !loading) loadOnline();
    if (tab === 'mine' && !myList.length) loadMine();
  };
})();

;
/* ===== library.js ===== */
// टिटवी Library — पुस्तकं
// 📱 माझी पुस्तकं: फोनमधली PDF जोडा, ॲपमध्येच वाचा (शेवटचं पान लक्षात राहतं)
// 📚 अभ्यास: इयत्ता / विषय / स्पर्धा परीक्षा प्रमाणे गट
// 🌐 मोफत पुस्तकं: Project Gutenberg (Gutendex) — कायदेशीर मोफत पुस्तकं
// 💬 मित्रांना पाठवा: कोणतंही पुस्तक चॅटमध्ये पाठवा
(function () {
  const KEY = 'titvi_library_v1';
  const CATS = ['सामान्य', 'इयत्ता १-१०', 'इयत्ता ११-१२', 'कॉलेज', 'स्पर्धा परीक्षा', 'कथा / कादंबरी', 'नोट्स'];
  const PDFJS = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';

  let books = [];
  try { books = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) {}
  let tab = 'mine';      // mine | study | free
  let studyCat = CATS[1];
  let freeQuery = '';
  let freeList = [];
  let freeLoading = false;
  let freeErr = '';
  let reader = null;     // {book, pdf, page}

  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(books)); } catch (e) {} };
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const sizeText = (n) => n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB';

  // ---------- पुस्तक जोडा ----------
  window.libAdd = async (input) => {
    const files = Array.from(input.files || []);
    input.value = '';
    if (!files.length) return;
    const cat = tab === 'study' ? studyCat : 'सामान्य';
    for (const f of files) {
      if (f.size > 60 * 1024 * 1024) { alert(`"${f.name}" खूप मोठं आहे (६० MB पेक्षा जास्त).`); continue; }
      try {
        const mediaId = await window.TitviMedia.put(f);
        books.unshift({ id: 'b_' + Date.now() + Math.random().toString(36).slice(2, 5), title: f.name.replace(/\.[^.]+$/, ''), name: f.name, mime: f.type || '', size: f.size, mediaId, cat, page: 1, pages: 0, added: Date.now() });
      } catch (e) { alert('पुस्तक साठवता आलं नाही.'); }
    }
    save();
    render();
  };
  window.libDelete = (id, ev) => {
    ev && ev.stopPropagation();
    if (!confirm('हे पुस्तक Library मधून काढायचं?')) return;
    books = books.filter((b) => b.id !== id);
    save(); render();
  };
  window.libShare = (id, ev) => {
    ev && ev.stopPropagation();
    const b = books.find((x) => x.id === id);
    if (!b) return;
    const list = (window.titviChatList && window.titviChatList()) || [];
    if (!list.length) { alert('अजून कोणतीही चॅट नाही.'); return; }
    const pick = prompt('कोणाला पाठवायचं? नंबर लिहा:\n' + list.map((c, i) => `${i + 1}. ${c.name}`).join('\n'));
    const c = list[(parseInt(pick, 10) || 0) - 1];
    if (!c) return;
    window.addChatAttachmentTo && window.addChatAttachmentTo(c.id, { type: 'file', mediaId: b.mediaId, name: b.name, size: b.size, mime: b.mime, text: b.name });
    alert(`📚 "${b.title}" ${c.name} यांना पाठवलं.`);
  };

  // ---------- PDF वाचक ----------
  function loadPdfJs() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    return new Promise((res, rej) => {
      const s = document.createElement('script');
      s.src = PDFJS + 'pdf.min.js';
      s.onload = () => { window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.js'; res(window.pdfjsLib); };
      s.onerror = () => rej(new Error('pdfjs'));
      document.head.appendChild(s);
    });
  }
  window.libOpen = async (id) => {
    const b = books.find((x) => x.id === id);
    if (!b) return;
    const url = await window.TitviMedia.url(b.mediaId);
    if (!url) { alert('हे पुस्तक फोनमध्ये सापडलं नाही.'); return; }
    const isPdf = /pdf/i.test(b.mime) || /\.pdf$/i.test(b.name);
    if (!isPdf) { // PDF नसेल तर (txt/epub...) फोनच्या ॲपमध्ये उघडा
      const a = document.createElement('a'); a.href = url; a.download = b.name; a.click();
      return;
    }
    reader = { book: b, pdf: null, page: b.page || 1, loading: true, err: '' };
    renderReader();
    try {
      const lib = await loadPdfJs();
      const buf = await (await fetch(url)).arrayBuffer();
      reader.pdf = await lib.getDocument({ data: buf }).promise;
      b.pages = reader.pdf.numPages; save();
      reader.page = Math.min(Math.max(1, reader.page), b.pages);
      reader.loading = false;
      renderReader();
    } catch (e) {
      reader.loading = false;
      reader.err = 'PDF उघडता आली नाही. पहिल्यांदा वाचताना इंटरनेट चालू ठेवा.';
      renderReader();
    }
  };
  window.libPage = (d) => {
    if (!reader || !reader.pdf) return;
    const n = reader.page + d;
    if (n < 1 || n > reader.pdf.numPages) return;
    reader.page = n; reader.book.page = n; save();
    renderReader();
  };
  window.libGoto = () => {
    if (!reader || !reader.pdf) return;
    const n = parseInt(prompt(`पान नंबर (१ ते ${reader.pdf.numPages}):`, reader.page), 10);
    if (n >= 1 && n <= reader.pdf.numPages) { reader.page = n; reader.book.page = n; save(); renderReader(); }
  };
  window.libClose = () => {
    const ext = reader && reader.external; reader = null; document.getElementById('libReader')?.remove();
    if (ext) { if (typeof window.libReturn === 'function') window.libReturn(); } else render();
  };
  // दुसऱ्या भागातून (उदा. चॅनल) PDF उघडा — लायब्ररीत जतन न करता
  window.libOpenMedia = async (mediaId, name, mime) => {
    const url = await window.TitviMedia.url(mediaId);
    if (!url) { alert('फाइल फोनमध्ये सापडली नाही.'); return; }
    if (!(/pdf/i.test(mime || '') || /\.pdf$/i.test(name || ''))) { const a = document.createElement('a'); a.href = url; a.download = name || 'file'; a.click(); return; }
    const b = { id: 'ext', name: name || 'PDF', mediaId, mime, page: 1 };
    reader = { book: b, pdf: null, page: 1, loading: true, err: '', external: true };
    renderReader();
    try {
      const lib = await loadPdfJs();
      const buf = await (await fetch(url)).arrayBuffer();
      reader.pdf = await lib.getDocument({ data: buf }).promise;
      reader.loading = false; renderReader();
    } catch (e) { reader.loading = false; reader.err = 'PDF उघडता आली नाही. पहिल्यांदा वाचताना इंटरनेट चालू ठेवा.'; renderReader(); }
  };

  async function renderReader() {
    let el = document.getElementById('libReader');
    if (!el) { el = document.createElement('div'); el.id = 'libReader'; document.body.appendChild(el); }
    const r = reader;
    el.innerHTML = `
      <div class="lib-reader-top">
        <button class="lib-btn" onclick="window.libClose()" aria-label="मागे">←</button>
        <div class="lib-reader-title">${esc(r.book.title)}</div>
        <button class="lib-btn" onclick="window.libShare('${r.book.id}')" aria-label="पाठवा">📤</button>
      </div>
      <div class="lib-reader-body" id="libPageBox">
        ${r.loading ? '<div class="lib-msg">पुस्तक उघडत आहे...</div>' : r.err ? `<div class="lib-msg">${esc(r.err)}</div>` : '<canvas id="libCanvas"></canvas>'}
      </div>
      ${r.pdf ? `
      <div class="lib-reader-bar">
        <button class="lib-btn" onclick="window.libPage(-1)" ${r.page <= 1 ? 'disabled' : ''}>‹ मागे</button>
        <button class="lib-page" onclick="window.libGoto()">पान ${r.page} / ${r.pdf.numPages}</button>
        <button class="lib-btn" onclick="window.libPage(1)" ${r.page >= r.pdf.numPages ? 'disabled' : ''}>पुढे ›</button>
      </div>` : ''}`;
    if (!r.pdf) return;
    const page = await r.pdf.getPage(r.page);
    const box = document.getElementById('libPageBox');
    const canvas = document.getElementById('libCanvas');
    if (!box || !canvas) return;
    const base = page.getViewport({ scale: 1 });
    const scale = (box.clientWidth - 16) / base.width;
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    const vp = page.getViewport({ scale: scale * dpr });
    canvas.width = vp.width; canvas.height = vp.height;
    canvas.style.width = (vp.width / dpr) + 'px';
    await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise;
    box.scrollTop = 0;
  }

  // ---------- मोफत पुस्तकं (Project Gutenberg) ----------
  async function loadFree() {
    freeLoading = true; freeErr = ''; render();
    try {
      const url = 'https://gutendex.com/books/?' + (freeQuery ? 'search=' + encodeURIComponent(freeQuery) : 'sort=popular');
      const r = await fetch(url);
      const j = await r.json();
      freeList = (j.results || []).slice(0, 30).map((b) => ({
        id: b.id,
        title: b.title,
        author: (b.authors && b.authors[0] && b.authors[0].name) || '',
        cover: b.formats && b.formats['image/jpeg'],
        read: `https://www.gutenberg.org/ebooks/${b.id}.html.images`,
        lang: (b.languages || []).join(', ')
      }));
      if (!freeList.length) freeErr = 'पुस्तकं सापडली नाहीत. इंग्रजीत शोधून पाहा (उदा. Gandhi, Tagore, Panchatantra).';
    } catch (e) {
      freeErr = 'इंटरनेटवरून पुस्तकं आणता आली नाहीत. नेट चालू आहे का ते पाहा.';
    }
    freeLoading = false; render();
  }
  window.libFreeSearch = (e) => {
    e.preventDefault();
    freeQuery = (document.getElementById('libFreeBox')?.value || '').trim();
    loadFree();
  };

  // ---------- स्क्रीन ----------
  function bookRows(list) {
    if (!list.length) return '';
    return list.map((b) => {
      const pct = b.pages ? Math.round((b.page / b.pages) * 100) : 0;
      return `
        <div class="chat-row-card lib-row" onclick="window.libOpen('${b.id}')">
          <div class="lib-cover"><span>${/pdf/i.test(b.mime) || /\.pdf$/i.test(b.name) ? 'PDF' : '📄'}</span></div>
          <div class="row-main">
            <div class="row-name">${esc(b.title)}</div>
            <div class="row-last" style="font-size:12px;color:#4b5563;">${esc(b.cat)} • ${sizeText(b.size)}${b.pages ? ` • पान ${b.page}/${b.pages}` : ''}</div>
            ${b.pages ? `<div class="lib-progress"><div style="width:${pct}%"></div></div>` : ''}
          </div>
          <button class="lib-mini" onclick="window.libShare('${b.id}', event)" aria-label="पाठवा">📤</button>
          <button class="lib-mini" onclick="window.libDelete('${b.id}', event)" aria-label="काढा">🗑</button>
        </div>`;
    }).join('');
  }
  const addBtn = (label) => `
    <label class="music-add-btn lib-add">${label}
      <input type="file" accept="application/pdf,.pdf,.epub,.txt" multiple onchange="window.libAdd(this)" hidden />
    </label>`;

  function render() {
    const view = document.getElementById('mainView');
    if (!view || !view.querySelector('#libScreen')) return;
    view.querySelector('#libTabs').innerHTML = `
      <button class="pill-btn ${tab === 'mine' ? 'active' : ''}" onclick="window.libTab('mine')">📱 माझी पुस्तकं</button>
      <button class="pill-btn ${tab === 'study' ? 'active' : ''}" onclick="window.libTab('study')">📚 अभ्यास</button>
      <button class="pill-btn ${tab === 'free' ? 'active' : ''}" onclick="window.libTab('free')">🌐 मोफत</button>`;
    let html = '';
    if (tab === 'mine') {
      html = addBtn('+ फोनमधली PDF पुस्तकं जोडा') + (bookRows(books) || `<div class="shell-card lib-empty">अजून पुस्तकं नाहीत.<br>वरचं बटण दाबून फोनमधली PDF पुस्तकं निवडा.</div>`);
    } else if (tab === 'study') {
      const list = books.filter((b) => b.cat === studyCat);
      html = `<div class="lib-cats">${CATS.slice(1).map((c) => `<button class="pill-btn ${c === studyCat ? 'active' : ''}" onclick="window.libCat('${c}')">${c}</button>`).join('')}</div>`
        + addBtn(`+ "${studyCat}" मध्ये PDF जोडा`)
        + (bookRows(list) || `<div class="shell-card lib-empty">"${esc(studyCat)}" मध्ये अजून काही नाही.<br>तुमच्या नोट्स, पाठ्यपुस्तकं, प्रश्नपत्रिका PDF इथे जोडा.</div>`);
    } else {
      html = `
        <form class="search-pill-box" onsubmit="window.libFreeSearch(event)" style="margin-bottom:12px;">
          <span class="search-ico"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg></span>
          <input id="libFreeBox" value="${esc(freeQuery)}" placeholder="पुस्तक किंवा लेखक शोधा..." style="flex:1;min-width:0;background:none;border:none !important;outline:none;font-size:13px;padding:6px 0 !important;" />
          <button type="submit" class="pill-btn" style="padding:5px 12px !important;">शोधा</button>
        </form>
        <div class="lib-note">Project Gutenberg ची ७०,००० पेक्षा जास्त मोफत आणि कायदेशीर पुस्तकं (बहुतेक इंग्रजी, जुनी अभिजात पुस्तकं).</div>
        ${freeErr ? `<div class="shell-card" style="color:#b91c1c;font-size:13px;">${esc(freeErr)}</div>` : ''}
        ${freeLoading ? '<div class="shell-card lib-empty">पुस्तकं आणत आहे...</div>' : freeList.map((b) => `
          <a class="chat-row-card lib-row" href="${esc(b.read)}" target="_blank" rel="noopener">
            ${b.cover ? `<img class="lib-cover-img" src="${esc(b.cover)}" alt="" loading="lazy" />` : '<div class="lib-cover"><span>📖</span></div>'}
            <div class="row-main">
              <div class="row-name">${esc(b.title)}</div>
              <div class="row-last" style="font-size:12px;color:#4b5563;">${esc(b.author)}${b.lang ? ' • ' + esc(b.lang) : ''}</div>
            </div>
            <span class="music-play-ic" style="background:linear-gradient(135deg,#f59e0b,#b45309);">📖</span>
          </a>`).join('')}`;
    }
    view.querySelector('#libBody').innerHTML = html;
  }

  window.libTab = (t) => { tab = t; if (t === 'free' && !freeList.length && !freeLoading) loadFree(); render(); };
  window.libCat = (c) => { studyCat = c; render(); };

  window.renderLibraryModule = function renderLibraryModule() {
    const view = document.getElementById('mainView');
    if (!view) return;
    view.innerHTML = `
      <div id="libScreen">
        <h2 style="font-size:19px;margin-bottom:10px;">📚 Library</h2>
        <div id="libTabs" style="display:flex;gap:8px;margin-bottom:12px;flex-wrap:wrap;"></div>
        <div id="libBody"></div>
      </div>`;
    render();
  };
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
    if (ch) { save(); const typing = document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName); if (document.querySelector('#mainView .chn-wrap') && !typing) render(true); }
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
    const w = document.querySelector('#mainView .chn-wrap');
    if (w && w.dataset.view !== 'directory') return chnBack();
    return false;
  };
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-tab]')) { stopSpeak(); document.body.classList.remove('chn-full'); }
  }, true);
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
  if (has('गाणी', 'गाणं', 'music', 'song')) return 'वरचा 🎵 Music षटकोन दाबा: ऑनलाइन मोफत गाणी शोधा किंवा "📱 माझी गाणी" मध्ये फोनमधली MP3 जोडा.';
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
    if (window.chnHandleBack && window.chnHandleBack()) return true;
    if (window.stHandleBack && window.stHandleBack()) return true;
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
  channel: () => callRenderer('renderChannelsModule'),
  reel: () => callRenderer('renderTopHubModule', 'reel'),
  gems: () => callRenderer('renderTopHubModule', 'gems')
};

window.openTab = function openTab(tabName) {
  const safeTab = TAB_RENDERERS[tabName] ? tabName : 'chats';
  try {
    localStorage.setItem('titvi_active_tab_v1', safeTab);
  } catch {}

  document.querySelectorAll('[data-tab]').forEach((el) => {
    el.classList.toggle('active', el.dataset.tab === safeTab);
  });

  document.body.classList.remove('chn-full', 'st-full', 'st-home');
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
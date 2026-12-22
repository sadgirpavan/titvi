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
(() => {
  const STATUS_KEY = 'titvi_status_v1';
  const TTL_MS = 24 * 60 * 60 * 1000;

  const esc = (s) =>
    window.escapeHtml
      ? window.escapeHtml(String(s ?? ''))
      : String(s ?? '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  // Added: old saved statuses (from the earlier status.js) have no initials; work them out from the name.
  const initialsOf = (st) => st.initials || (window.nameInitials ? window.nameInitials(st.author || '') : String(st.author || '').slice(0, 2));
  // Added: only show images that are our own compressed photos (data:image/...), nothing else in src.
  const safeImg = (src) => (typeof src === 'string' && src.startsWith('data:image/') ? src : '');

  const BG_LIST = [
    'linear-gradient(135deg,#0f172a,#065f46)',
    'linear-gradient(135deg,#1e1b4b,#701a75)',
    'linear-gradient(135deg,#0c4a6e,#1d4ed8)',
    'linear-gradient(135deg,#78350f,#be185d)'
  ];

  const DEFAULT_ITEMS = [
    {
      id: 's1',
      author: 'राहुल देशमुख',
      initials: 'रा',
      type: 'text',
      text: 'आजचा सराव पूर्ण! उद्या सकाळी भेटूया.',
      bg: BG_LIST[0],
      image: '',
      createdAt: Date.now() - 2 * 60 * 60 * 1000,
      views: 8,
      muted: false
    },
    {
      id: 's2',
      author: 'प्रिया पाटील',
      initials: 'प्रि',
      type: 'text',
      text: 'टिटवी PWA ऑरोरा डिझाइन भारी वाटतेय ✨',
      bg: BG_LIST[1],
      image: '',
      createdAt: Date.now() - 5 * 60 * 60 * 1000,
      views: 14,
      muted: false
    }
  ];

  let items = loadStatuses();
  let activeId = null;
  let draftBgIdx = 0;
  let draftImage = '';
  let showMuted = false;

  function loadStatuses() {
    try {
      const raw = JSON.parse(localStorage.getItem(STATUS_KEY) || 'null');
      const now = Date.now();
      const valid = Array.isArray(raw) ? raw.filter((x) => now - (x.createdAt || 0) < TTL_MS) : [];
      return valid.length ? valid : structuredClone(DEFAULT_ITEMS);
    } catch {
      return structuredClone(DEFAULT_ITEMS);
    }
  }

  function saveStatuses() {
    try {
      localStorage.setItem(STATUS_KEY, JSON.stringify(items));
    } catch {
      // स्टोरेज मर्यादा आल्यास शांतपणे दुर्लक्ष
    }
  }

  function compressImage(file, cb) {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxW = 720;
        const scale = Math.min(1, maxW / (img.width || maxW));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round((img.width || maxW) * scale);
        canvas.height = Math.round((img.height || maxW) * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        cb(canvas.toDataURL('image/jpeg', 0.72));
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  }

  window.onStatusPhotoPick = (input) => {
    const file = input?.files?.[0];
    if (!file) return;
    compressImage(file, (dataUrl) => {
      draftImage = dataUrl;
      window.renderStatusModule();
    });
  };

  window.cycleStatusBg = () => {
    draftBgIdx = (draftBgIdx + 1) % BG_LIST.length;
    window.renderStatusModule();
  };

  window.publishStatus = (e) => {
    e.preventDefault();
    const el = document.getElementById('statusTextInput');
    const text = (el?.value || '').trim();
    if (!text && !draftImage) return;

    items.unshift({
      id: 's_' + Date.now(),
      author: 'तुम्ही',
      initials: 'टि',
      type: draftImage ? 'photo' : 'text',
      text: text || 'फोटो स्टेटस',
      bg: BG_LIST[draftBgIdx],
      image: draftImage,
      createdAt: Date.now(),
      views: 0,
      muted: false
    });
    draftImage = '';
    saveStatuses();
    window.renderStatusModule();
  };

  window.openStatusViewer = (id) => {
    const st = items.find((x) => x.id === id);
    if (!st) return;
    st.views = (st.views || 0) + 1;
    activeId = id;
    saveStatuses();
    window.renderStatusModule();
  };

  window.closeStatusViewer = () => {
    activeId = null;
    window.renderStatusModule();
  };

  window.toggleMuteStatus = (id) => {
    const st = items.find((x) => x.id === id);
    if (!st) return;
    st.muted = !st.muted;
    saveStatuses();
    window.renderStatusModule();
  };

  window.toggleShowMutedStatus = () => {
    showMuted = !showMuted;
    window.renderStatusModule();
  };

  function timeAgo(ts) {
    const mins = Math.max(1, Math.floor((Date.now() - ts) / 60000));
    if (mins < 60) return `${mins} मि. आधी`;
    return `${Math.floor(mins / 60)} तास आधी`;
  }

  function renderViewer(view, st) {
    const img = safeImg(st.image);
    view.innerHTML = `
      <div class="shell-card" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <button class="back-btn" onclick="window.closeStatusViewer()" title="मागे" aria-label="मागे"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg></button>
        <strong>${esc(st.author)}</strong>
        <button onclick="window.toggleMuteStatus('${st.id}')" style="padding:6px 10px;">${st.muted ? 'Unmute' : 'Mute'}</button>
      </div>
      <div style="border-radius:20px;overflow:hidden;min-height:320px;background:${esc(st.bg)};display:flex;flex-direction:column;justify-content:center;align-items:center;padding:18px;text-align:center;border:1px solid rgba(255,255,255,0.16);">
        ${img ? `<img src="${img}" alt="" style="max-width:100%;max-height:240px;border-radius:14px;margin-bottom:12px;object-fit:cover;" />` : ''}
        <div style="font-size:18px;font-weight:700;color:#fff;">${esc(st.text)}</div>
      </div>
      <div style="display:flex;justify-content:space-between;color:#94a3b8;font-size:12px;margin-top:8px;">
        <span>${timeAgo(st.createdAt)}</span>
        <span>👁️ ${Number(st.views) || 0} views</span>
      </div>
    `;
  }

  window.renderStatusModule = () => {
    const view = document.getElementById('mainView');
    if (!view) return false;

    const active = activeId ? items.find((x) => x.id === activeId) : null;
    if (active) {
      renderViewer(view, active);
      return true;
    }

    const visible = items.filter((x) => showMuted || !x.muted);
    const listHtml = visible.map((st) => `
      <div class="chat-row-card" onclick="window.openStatusViewer('${st.id}')">
        <div style="width:46px;height:46px;border-radius:50%;padding:2px;background:linear-gradient(135deg,#34d399,#c084fc);display:grid;place-items:center;flex-shrink:0;">
          <div style="width:100%;height:100%;border-radius:50%;background:#0f172a;display:grid;place-items:center;font-weight:700;">${esc(initialsOf(st))}</div>
        </div>
        <div style="flex:1;min-width:0;">
          <div style="font-weight:700;">${esc(st.author)} ${st.muted ? '<small style="color:#94a3b8;">(Muted)</small>' : ''}</div>
          <div style="font-size:12.5px;color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(st.text)}</div>
        </div>
        <div style="font-size:11px;color:#94a3b8;text-align:right;">
          <div>${timeAgo(st.createdAt)}</div>
          <div>👁️ ${Number(st.views) || 0}</div>
        </div>
      </div>
    `).join('');

    view.innerHTML = `
      <div class="chats-header-row">
        <h2 style="font-size:19px;">Status <small style="color:#34d399;font-size:13px;">(24h)</small></h2>
        <button onclick="window.toggleShowMutedStatus()" style="padding:5px 10px;font-size:11px;border-radius:999px;">${showMuted ? 'Muted लपवा' : 'Muted पहा'}</button>
      </div>
      <form class="shell-card" onsubmit="window.publishStatus(event)" style="margin-bottom:12px;">
        <div style="border-radius:14px;padding:14px;background:${esc(BG_LIST[draftBgIdx])};margin-bottom:10px;text-align:center;">
          ${draftImage ? `<img src="${safeImg(draftImage)}" alt="" style="max-height:140px;border-radius:10px;margin-bottom:8px;" />` : ''}
          <input id="statusTextInput" placeholder="आजचा स्टेटस लिहा..." style="width:100%;background:rgba(0,0,0,0.28);border:1px solid rgba(255,255,255,0.25);border-radius:10px;padding:9px 12px;color:#fff;outline:none;" />
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:space-between;">
          <div style="display:flex;gap:8px;">
            <label style="padding:7px 11px;border-radius:10px;background:#1e293b;cursor:pointer;font-size:12px;">
              📷 फोटो
              <input type="file" accept="image/*" onchange="window.onStatusPhotoPick(this)" style="display:none;" />
            </label>
            <button type="button" onclick="window.cycleStatusBg()" style="padding:7px 11px;font-size:12px;">🎨 रंग</button>
          </div>
          <button type="submit" style="padding:7px 14px;background:linear-gradient(135deg,#34d399,#22d3ee);color:#060a13;border:none;font-size:12px;">शेअर करा</button>
        </div>
      </form>
      ${listHtml || '<div class="shell-card">सध्या कोणताही स्टेटस नाही.</div>'}
    `;
    return true;
  };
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
  window.libClose = () => { reader = null; document.getElementById('libReader')?.remove(); render(); };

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
// टिटवी — चॅनेल्स: यादी, फॉलो, क्विझ फीड, चुकलेले प्रश्न, नोट्स (AI सारांश + ऐकणं)
(function () {
  const KEY = 'titvi_channels_v2';
  const MISS_KEY = 'titvi_mistakes';
  const esc = (s) => window.escapeHtml ? window.escapeHtml(String(s == null ? '' : s)) : String(s);
  const CATS = ['सगळे', 'शिक्षण', 'बातम्या', 'शेती', 'मनोरंजन', 'तंत्रज्ञान', 'नोकरी'];

  const DEFAULTS = [
    {
      id: 'titvi', name: 'टिटवी अधिकृत चॅनेल', desc: 'नवीन फीचर्स, अपडेट्स आणि टिप्स', followers: 1200, cat: 'तंत्रज्ञान',
      verified: true, following: true, pinned: 'टिटवीचे नवीन अपडेट्स इथे सगळ्यात आधी येतात.',
      posts: [
        { id: 'tp1', type: 'text', text: '🎵 म्युझिक आणि 📚 लायब्ररी आता टिटवीत! वरच्या षटकोनांतून उघडा.', time: Date.now() - 864e5, views: 980, react: { '👍': 41, '❤️': 22, '🔥': 9 } }
      ],
      notes: []
    },
    {
      id: 'sai', name: 'साई अकॅडमी चोपडा', desc: 'पोलीस भरती सराव क्विझ व नोट्स', followers: 14600, cat: 'शिक्षण',
      verified: true, following: true, pinned: 'दररोज सकाळी ८ वाजता नवीन मराठी व्याकरण क्विझ पोस्ट केली जाते.',
      posts: [
        { id: 'q1', type: 'quiz', tag: 'मराठी व्याकरण', question: "'तिचे मुख चंद्रासारखे सुंदर आहे.' या वाक्यातील अलंकार ओळखा?",
          options: ['उत्प्रेक्षा', 'अपन्हुती', 'उपमा', 'रूपक'], correct: 2, votes: [5, 9, 82, 4],
          explanation: "'सारखे' हा साम्यवाचक शब्द असल्याने हा उपमा अलंकार आहे.", views: 6300, react: { '👍': 6, '❤️': 2, '🔥': 1 }, time: Date.now() - 36e5 },
        { id: 'q2', type: 'quiz', tag: 'क्रियापद', question: "'आईने मुलाला पुस्तक वाचविले.' या वाक्यातील क्रियापदाचा प्रकार ओळखा.",
          options: ['शक्य क्रियापद', 'प्रयोजक क्रियापद', 'संयुक्त क्रियापद', 'अकर्मक क्रियापद'], correct: 1, votes: [7, 86, 6, 1],
          explanation: 'जेव्हा कर्ता स्वतः क्रिया न करता दुसऱ्याकडून करवून घेतो, तेव्हा प्रयोजक क्रियापद होते.', views: 5900, react: { '👍': 9, '❤️': 3, '🔥': 2 }, time: Date.now() - 72e5 },
        { id: 'q3', type: 'quiz', tag: 'सामान्य ज्ञान', question: 'महाराष्ट्राची राजधानी कोणती?',
          options: ['पुणे', 'नागपूर', 'मुंबई', 'नाशिक'], correct: 2, votes: [8, 10, 79, 3],
          explanation: 'मुंबई ही महाराष्ट्राची राजधानी आहे; नागपूर उपराजधानी आहे.', views: 4100, react: { '👍': 12, '❤️': 1, '🔥': 0 }, time: Date.now() - 9e6 }
      ],
      notes: [
        { id: 'n1', title: 'प्रकरण ३: अलंकार व प्रकार',
          body: 'उपमा अलंकार: दोन वस्तूंतील साम्य दाखवण्यासाठी सम, सारखा, गत, परी हे शब्द येतात. उदाहरण: तिचे मुख चंद्रासारखे सुंदर आहे.\nउत्प्रेक्षा अलंकार: उपमेय हे जणू उपमानच आहे असे मानले जाते. यात जणू, काय, गमते, भासे हे शब्द येतात.\nरूपक अलंकार: उपमेय आणि उपमान एकच आहेत असे दाखवले जाते. उदाहरण: बाळ म्हणजे घरातील दिवा आहे.\nशब्दालंकार: अनुप्रास, यमक, श्लेष हे शब्दालंकाराचे प्रकार आहेत.' }
      ]
    },
    {
      id: 'news', name: 'मराठी ताज्या बातम्या', desc: 'महाराष्ट्रातील महत्त्वाच्या घडामोडी', followers: 4200000, cat: 'बातम्या',
      verified: true, following: true, pinned: '',
      posts: [{ id: 'np1', type: 'text', text: '📰 आजच्या ठळक बातम्या लवकरच इथे दिसतील.', time: Date.now() - 18e5, views: 22000, react: { '👍': 120, '❤️': 14, '🔥': 30 } }],
      notes: []
    },
    {
      id: 'agri', name: 'कृषी सल्ला महाराष्ट्र', desc: 'बाजारभाव आणि नवीन योजना', followers: 1200000, cat: 'शेती',
      verified: true, following: false, pinned: '',
      posts: [{ id: 'ap1', type: 'text', text: '🌾 पेरणीपूर्वी माती परीक्षण करून घ्या — खताचा खर्च कमी होतो.', time: Date.now() - 5e6, views: 8800, react: { '👍': 210, '❤️': 18, '🔥': 5 } }],
      notes: []
    },
    {
      id: 'ent', name: 'मराठी कट्टा मनोरंजन', desc: 'सिनेमा, रील्स आणि विनोद', followers: 950000, cat: 'मनोरंजन',
      verified: false, following: false, pinned: '',
      posts: [{ id: 'ep1', type: 'text', text: '😄 आजचा विनोद: गुरुजी — "उशिरा का आलास?" बंड्या — "घंटा लवकर वाजली!"', time: Date.now() - 4e6, views: 15000, react: { '👍': 90, '❤️': 40, '🔥': 12 } }],
      notes: []
    }
  ];

  function load() {
    try { const d = JSON.parse(localStorage.getItem(KEY)); if (Array.isArray(d) && d.length) return d; } catch (e) {}
    return JSON.parse(JSON.stringify(DEFAULTS));
  }
  let channels = load();
  let mistakes = (() => { try { return JSON.parse(localStorage.getItem(MISS_KEY)) || []; } catch (e) { return []; } })();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(channels)); } catch (e) {} };
  const saveMiss = () => { try { localStorage.setItem(MISS_KEY, JSON.stringify(mistakes)); } catch (e) {} };

  // छोटा संदेश (टोस्ट)
  if (!window.titviToast) {
    window.titviToast = function (msg) {
      let t = document.getElementById('chnToast');
      if (!t) { t = document.createElement('div'); t.id = 'chnToast'; t.className = 'chn-toast'; document.body.appendChild(t); }
      t.textContent = msg; t.classList.add('show');
      clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 1800);
    };
  }
  const S = { view: 'directory', ch: null, cat: 'सगळे', q: '', tab: 'all', note: null, font: 15, speed: 1 };
  const find = (id) => channels.find((c) => c.id === id);
  const fmt = (n) => n >= 1e6 ? (n / 1e6).toFixed(1).replace('.0', '') + 'M' : n >= 1e3 ? (n / 1e3).toFixed(1).replace('.0', '') + 'K' : String(n);
  const ago = (t) => { const m = Math.max(1, Math.round((Date.now() - t) / 6e4)); return m < 60 ? m + ' मि.' : m < 1440 ? Math.round(m / 60) + ' तास' : Math.round(m / 1440) + ' दिवस'; };
  const initial = (n) => (n || '?').trim().charAt(0);
  const hue = (s) => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 360; return h; };
  const avatar = (c, size) => `<div class="chn-av" style="${size ? `width:${size}px;height:${size}px;font-size:${size / 2.6}px;` : ''}background:linear-gradient(135deg,hsl(${hue(c.name)},75%,60%),hsl(${(hue(c.name) + 50) % 360},70%,55%))">${esc(initial(c.name))}</div>`;

  function head() {
    const c = S.ch && find(S.ch);
    let title = 'टिटवी चॅनेल्स', sub = 'बातम्या, अभ्यास आणि क्विझ', action = `<button class="chn-grad" onclick="chnNewChannel()">+ नवीन चॅनल</button>`;
    if (S.view === 'feed' && c) {
      title = esc(c.name) + (c.verified ? ' <span class="chn-ver">✓</span>' : '');
      sub = fmt(c.followers) + ' फॉलोअर्स';
      action = c.mine ? `<button class="chn-gear" onclick="chnAdmin()" aria-label="अ‍ॅडमिन">⚙️</button><button class="chn-grad" onclick="chnNewPost()">+ पोस्ट</button>`
        : `<button class="chn-follow ${c.following ? 'on' : ''}" onclick="chnFollow(event,'${c.id}')">${c.following ? 'फॉलो केले' : '+ फॉलो'}</button>`;
    } else if (S.view === 'mistakes') {
      title = 'चुकलेले प्रश्न'; sub = 'एकूण ' + mistakes.length + ' प्रश्न सराव बाकी'; action = '';
    } else if (S.view === 'admin' && c) {
      title = esc(c.name) + (c.mine ? ' • अ‍ॅडमिन' : ''); sub = c.mine ? 'अ‍ॅनालिटिक्स, लीडरबोर्ड आणि सेटिंग्ज' : 'लीडरबोर्ड'; action = '';
    } else if (S.view === 'community' && c) {
      title = 'कम्युनिटी • ' + esc(c.name); sub = 'शंका, सदस्य, कॉलॅब आणि ऑफलाइन'; action = c.mine ? `<button class="chn-gear" onclick="chnAdmin()">अ‍ॅडमिन →</button>` : '';
    } else if (S.view === 'notes') {
      const n = c && c.notes.find((x) => x.id === S.note);
      title = n ? esc(n.title) : 'नोट्स'; sub = c ? esc(c.name) : ''; action = '';
    }
    return `<div class="chn-head">
      ${S.view !== 'directory' ? `<button class="chn-back" onclick="chnBack()" aria-label="मागे">←</button>` : ''}
      ${S.view === 'feed' && c ? avatar(c, 38) : ''}
      <div class="chn-title"><div class="t">${title}</div><div class="s">${sub}</div></div>
      ${action}
    </div>`;
  }

  function segs() {
    const it = [['directory', '📢', 'चॅनेल्स'], ['mistakes', '🎯', 'चुकलेले' + (mistakes.length ? ` (${mistakes.length})` : '')]];
    if (S.view !== 'directory' && S.view !== 'mistakes') return '';
    return `<div class="chn-seg">${it.map(([v, i, l]) => `<button class="${S.view === v ? 'on' : ''}" onclick="chnGo('${v}')">${i} ${l}</button>`).join('')}</div>`;
  }

  function directory() {
    const q = S.q.trim().toLowerCase();
    const list = channels.filter((c) => (S.cat === 'सगळे' || c.cat === S.cat || (S.cat === 'माझे' && (c.following || c.mine)))
      && (!q || c.name.toLowerCase().includes(q) || c.desc.toLowerCase().includes(q)));
    const cats = ['सगळे', 'माझे', ...CATS.slice(1)];
    return `<input class="chn-search" placeholder="🔍 चॅनेल्स किंवा विषय शोधा..." value="${esc(S.q)}" oninput="chnSearch(this.value)">
      <div class="chn-chips">${cats.map((k) => `<button class="${S.cat === k ? 'on' : ''}" onclick="chnCat('${k}')">${k}</button>`).join('')}</div>
      <div id="chnList">${list.length ? list.map((c) => {
        const last = c.posts[0];
        return `<div class="chn-card chn-row" onclick="chnOpen('${c.id}')">
          ${avatar(c)}
          <div class="chn-info"><div class="n">${esc(c.name)} ${c.verified ? '<span class="chn-ver">✓</span>' : ''}${c.mine ? ' <span class="chn-mine">माझा</span>' : ''}</div>
            <div class="m">${esc(c.desc)} • ${fmt(c.followers)}</div>
            ${last ? `<div class="m last">${last.type === 'quiz' ? '📝 क्विझ: ' + esc(last.question) : esc(last.text)}</div>` : ''}</div>
          ${c.mine ? '' : `<button class="chn-follow ${c.following ? 'on' : ''}" onclick="chnFollow(event,'${c.id}')">${c.following ? 'फॉलो केले' : '+ फॉलो'}</button>`}
        </div>`;
      }).join('') : '<div class="chn-empty">असा चॅनल सापडला नाही. <button class="chn-link" onclick="chnNewChannel()">स्वतःचा तयार करा</button></div>'}</div>`;
  }

  function quizCard(c, p, mode) {
    const answered = p.selected != null;
    const total = p.votes.reduce((a, b) => a + b, 0) || 1;
    return `<div class="chn-card" data-post="${p.id}">
      <span class="chn-badge">क्विझ • ${esc(p.tag || 'सराव')}</span>
      <div class="chn-q">${esc(p.question)}</div>
      <div class="chn-opts">${p.options.map((o, i) => {
        let cls = '';
        if (answered) { if (i === p.correct) cls = 'ok'; else if (i === p.selected) cls = 'bad'; }
        const pct = Math.round(p.votes[i] * 100 / total);
        return `<button class="chn-opt ${cls}" ${answered ? 'disabled' : ''} onclick="chnAnswer('${c.id}','${p.id}',${i})">
          ${answered ? `<i style="width:${pct}%"></i>` : ''}<span>${esc(o)}</span>${answered ? `<b>${pct}%</b>` : ''}</button>`;
      }).join('')}</div>
      ${answered ? `<div class="chn-exp">${p.selected === p.correct ? '🎉 बरोबर!' : '❌ चुकलं — योग्य उत्तर: <b>' + esc(p.options[p.correct]) + '</b>'}${p.explanation ? '<br>' + esc(p.explanation) : ''}</div>` : ''}
      ${footer(c, p)}
    </div>`;
  }

  function footer(c, p) {
    return `<div class="chn-foot">
      <div class="chn-reacts">${(c.safe || {}).comments ? '<span class="chn-mut">रिअ‍ॅक्शन्स बंद</span>' : Object.keys(p.react || {}).map((e) => `<button class="${p.my === e ? 'on' : ''}" onclick="chnReact('${c.id}','${p.id}','${e}')">${e} ${p.react[e]}</button>`).join('')}</div>
      <span>👁 ${fmt(p.views || 0)} • ${ago(p.time || Date.now())}</span>
      <button class="chn-more" onclick="chnShare('${c.id}','${p.id}')" aria-label="शेअर">↗</button>
      ${c.mine ? `<button class="chn-more" onclick="chnDelPost('${c.id}','${p.id}')" aria-label="काढा">🗑</button>` : ''}
    </div>`;
  }

  function feed() {
    const c = find(S.ch);
    if (!c) { S.view = 'directory'; return directory(); }
    const quizzes = c.posts.filter((p) => p.type === 'quiz');
    const done = quizzes.filter((p) => p.selected != null);
    const right = done.filter((p) => p.selected === p.correct).length;
    let posts = c.posts;
    if (S.tab === 'quiz') posts = quizzes;
    if (S.tab === 'text') posts = c.posts.filter((p) => p.type === 'text');
    return `${c.pinned || c.mine ? `<div class="chn-pin" ${c.mine ? `onclick="chnEditPin('${c.id}')"` : ''}><span>📌</span><div><b>पिन केलेला संदेश:</b> ${c.pinned ? esc(c.pinned) : '<i>पिन संदेश लिहा (दाबा)</i>'}</div></div>` : ''}
      ${quizzes.length ? `<div class="chn-score"><div><b>${right}/${done.length}</b> बरोबर</div><div class="bar"><i style="width:${quizzes.length ? done.length * 100 / quizzes.length : 0}%"></i></div><div>${done.length}/${quizzes.length} सोडवले</div></div>` : ''}
      <div class="chn-chips">
        ${[['all', 'सगळं'], ['quiz', '📝 क्विझ'], ['text', '💬 पोस्ट']].map(([k, l]) => `<button class="${S.tab === k ? 'on' : ''}" onclick="chnTab('${k}')">${l}</button>`).join('')}
        <button onclick="chnNotes('${c.id}')">📄 नोट्स (${c.notes.length})</button>
        <button onclick="chnCommunity()">💬 चर्चा${(c.qa || []).length ? ' (' + c.qa.length + ')' : ''}</button>
        <button onclick="chnAdmin('leaderboard')">🏆 लीडरबोर्ड</button>
        ${c.mine ? `<button onclick="chnNewQuiz()">+ नवीन क्विझ</button>` : ''}
      </div>
      ${posts.length ? posts.map((p) => p.type === 'quiz' ? quizCard(c, p) : `<div class="chn-card" data-post="${p.id}"><div class="chn-text">${esc(p.text)}</div>${footer(c, p)}</div>`).join('')
        : `<div class="chn-empty">${c.mine ? 'अजून काही पोस्ट नाही. वर "+ पोस्ट" किंवा "+ नवीन क्विझ" दाबा.' : 'अजून काही पोस्ट नाही.'}</div>`}
      ${!c.mine ? `<div class="chn-foot2"><button class="chn-link" onclick="chnMute('${c.id}')">${c.muted ? '🔕 म्यूट केलेला — सूचना चालू करा' : '🔔 सूचना म्यूट करा'}</button> · <button class="chn-link" onclick="chnReport('${c.id}')">⚠️ रिपोर्ट</button></div>` : ''}`;
  }

  function mistakesView() {
    if (!mistakes.length) return `<div class="chn-card chn-hero"><b>🔥 माझा अभ्यास संग्रह</b><div>चुकलेले प्रश्न इथे आपोआप जमा होतात. सध्या एकही नाही — छान! 👏</div></div>`;
    return `<div class="chn-card chn-hero"><b>🔥 माझा अभ्यास संग्रह</b><div>पुन्हा सोडवा. बरोबर आलं की प्रश्न यादीतून निघून जाईल.</div></div>
      ${mistakes.map((m, k) => `<div class="chn-card">
        <span class="chn-badge red">पुन्हा सराव • ${esc(m.chName || '')}</span>
        <div class="chn-q">${esc(m.question)}</div>
        <div class="chn-opts">${m.options.map((o, i) => {
          const cls = m.retry == null ? '' : i === m.correct ? 'ok' : i === m.retry ? 'bad' : '';
          return `<button class="chn-opt ${cls}" ${m.retry != null ? 'disabled' : ''} onclick="chnRetry(${k},${i})"><span>${esc(o)}</span></button>`;
        }).join('')}</div>
        ${m.retry != null ? `<div class="chn-exp">${m.retry === m.correct ? '🎉 बरोबर! हा प्रश्न पक्का झाला.' : '❌ पुन्हा चुकलं. योग्य: <b>' + esc(m.options[m.correct]) + '</b>'}${m.explanation ? '<br>' + esc(m.explanation) : ''}</div>` : ''}
      </div>`).join('')}
      <button class="chn-link center" onclick="chnClearMiss()">सगळे काढून टाका</button>`;
  }

  function summarize(body) {
    return body.split(/\n+/).map((l) => l.trim()).filter(Boolean).map((l) => {
      const [h, ...rest] = l.split(':');
      const first = (rest.join(':') || h).split(/[.।]/)[0].trim();
      return rest.length ? `• <b>${esc(h)}:</b> ${esc(first)}` : `• ${esc(first)}`;
    }).join('<br>');
  }

  function notesView() {
    const c = find(S.ch);
    if (!c) return '';
    const n = c.notes.find((x) => x.id === S.note);
    if (!n) {
      return `${c.notes.length ? c.notes.map((x) => `<div class="chn-card chn-row" onclick="chnOpenNote('${x.id}')"><div class="chn-doc">📄</div><div class="chn-info"><div class="n">${esc(x.title)}</div><div class="m">${esc(x.body.slice(0, 70))}…</div></div></div>`).join('')
        : '<div class="chn-empty">या चॅनलमध्ये अजून नोट्स नाहीत.</div>'}
        ${c.mine ? `<button class="chn-grad wide" onclick="chnNewNote()">+ नवीन नोट्स लिहा</button>` : ''}
        <button class="chn-link center" onclick="openTab('library')">📚 PDF पुस्तकं लायब्ररीमध्ये उघडा</button>`;
    }
    return `<div class="chn-ai"><div><b>✨ AI सारांश</b><div>महत्त्वाचे मुद्दे एका क्लिकवर</div></div><button class="chn-grad" onclick="chnSummary()">थोडक्यात वाचा</button></div>
      <div id="chnSum"></div>
      <div class="chn-card">
        <div class="chn-notehead"><b>${esc(n.title)}</b><div><button class="chn-sm" onclick="chnFont(-1)">A-</button><button class="chn-sm" onclick="chnFont(1)">A+</button></div></div>
        <div class="chn-note" style="font-size:${S.font}px">${n.body.split(/\n+/).map((l) => { const [h, ...r] = l.split(':'); return `<p>${r.length ? `<b>${esc(h)}:</b>${esc(r.join(':'))}` : esc(l)}</p>`; }).join('')}</div>
      </div>
      <div class="chn-audio">
        <button class="chn-grad" id="chnPlay" onclick="chnSpeak()">${speaking ? '⏸ थांबवा' : '▶ ऐका (ऑडिओ)'}</button>
        <span id="chnAudioSt">${speaking ? 'वाचत आहे…' : 'नोट्स मोठ्याने वाचून दाखवेल'}</span>
        <button class="chn-sm" onclick="chnSpeed()">${S.speed}x</button>
      </div>`;
  }

  function render() {
    const v = document.getElementById('mainView');
    if (!v) return;
    const body = S.view === 'community' ? communityView() : S.view === 'admin' ? adminView() : S.view === 'feed' ? feed() : S.view === 'mistakes' ? mistakesView() : S.view === 'notes' ? notesView() : directory();
    v.innerHTML = `<div class="chn-wrap" data-view="${S.view}">${head()}${segs()}<div class="chn-body">${body}</div></div>`;
    applySafe();
  }

  // ---------- बटणं ----------
  let speaking = false;
  function stopSpeak() { try { speechSynthesis.cancel(); } catch (e) {} speaking = false; }

  window.renderChannelsModule = function () { render(); };
  window.chnGo = (v) => { stopSpeak(); S.view = v; render(); };
  window.chnOpen = (id) => { stopSpeak(); S.ch = id; S.view = 'feed'; S.tab = 'all'; const c = find(id); if (c) { c.posts.forEach((p) => { if (!p.seen) bump(c, 'v'); p.views = (p.views || 0) + (p.seen ? 0 : 1); p.seen = true; }); save(); } render(); window.scrollTo(0, 0); };
  window.chnBack = () => {
    stopSpeak();
    if (S.view === 'notes' && S.note) { S.note = null; }
    else if (S.view === 'notes' || S.view === 'admin' || S.view === 'community') { S.view = 'feed'; }
    else { S.view = 'directory'; }
    render(); return true;
  };
  window.chnSearch = (val) => { S.q = val; const v = document.getElementById('mainView'); const tmp = document.createElement('div'); tmp.innerHTML = directory(); const nl = tmp.querySelector('#chnList'); const ol = v && v.querySelector('#chnList'); if (ol && nl) ol.innerHTML = nl.innerHTML; };
  window.chnCat = (k) => { S.cat = k; render(); };
  window.chnTab = (k) => { S.tab = k; render(); };
  window.chnFollow = (e, id) => {
    if (e) e.stopPropagation();
    const c = find(id); if (!c) return;
    c.following = !c.following; c.followers += c.following ? 1 : -1; if (c.following) bump(c, 'f');
    save(); render();
    window.titviToast && window.titviToast(c.following ? 'फॉलो केले ✓' : 'अनफॉलो केले');
  };
  window.chnAnswer = (cid, pid, i) => {
    const c = find(cid); const p = c && c.posts.find((x) => x.id === pid);
    if (!p || p.selected != null) return;
    p.selected = i; p.votes[i] = (p.votes[i] || 0) + 1;
    const pts = i === p.correct ? 10 : 2; c.myPts = (c.myPts || 0) + pts; addPoints(pts); bump(c, 'a');
    if (i !== p.correct && !mistakes.some((m) => m.id === pid)) {
      mistakes.unshift({ id: pid, ch: cid, chName: c.name, question: p.question, options: p.options, correct: p.correct, explanation: p.explanation || '' });
      saveMiss();
    }
    try { navigator.vibrate && navigator.vibrate(i === p.correct ? 30 : [40, 60, 40]); } catch (e) {}
    save(); render();
  };
  window.chnRetry = (k, i) => {
    const m = mistakes[k]; if (!m || m.retry != null) return;
    m.retry = i; render();
    if (i === m.correct) setTimeout(() => { mistakes = mistakes.filter((x) => x !== m); saveMiss(); if (S.view === 'mistakes') render(); }, 1800);
    else setTimeout(() => { delete m.retry; if (S.view === 'mistakes') render(); }, 2500);
  };
  window.chnClearMiss = () => { if (confirm('सगळे चुकलेले प्रश्न काढायचे?')) { mistakes = []; saveMiss(); render(); } };
  window.chnReact = (cid, pid, e) => {
    const c = find(cid); const p = c && c.posts.find((x) => x.id === pid); if (!p) return;
    if (p.my) p.react[p.my] = Math.max(0, p.react[p.my] - 1);
    p.my = p.my === e ? null : e;
    if (p.my) p.react[e] = (p.react[e] || 0) + 1;
    save(); render();
  };
  window.chnShare = async (cid, pid) => {
    const c = find(cid); const p = c && c.posts.find((x) => x.id === pid); if (!p) return;
    if ((c.safe || {}).lock && !c.mine) { alert('🔒 या चॅनलने फॉरवर्ड बंद केलं आहे.'); return; }
    c.shares = (c.shares || 0) + 1; bump(c, 's'); save();
    const txt = p.type === 'quiz' ? `📝 ${p.question}\n${p.options.map((o, i) => `${i + 1}) ${o}`).join('\n')}\n— ${c.name} (टिटवी)` : `${p.text}\n— ${c.name} (टिटवी)`;
    try { if (navigator.share) { await navigator.share({ text: txt }); return; } } catch (e) { return; }
    try { await navigator.clipboard.writeText(txt); window.titviToast('कॉपी झालं — कुठेही पेस्ट करा'); } catch (e) { prompt('कॉपी करा:', txt); }
  };
  window.chnDelPost = (cid, pid) => { const c = find(cid); if (!c || !confirm('ही पोस्ट काढायची?')) return; c.posts = c.posts.filter((p) => p.id !== pid); save(); render(); };
  window.chnEditPin = (cid) => { const c = find(cid); if (!c) return; const t = prompt('पिन संदेश:', c.pinned || ''); if (t == null) return; c.pinned = t.trim(); save(); render(); };
  window.chnMute = (cid) => { const c = find(cid); if (!c) return; c.muted = !c.muted; save(); render(); };
  window.chnReport = (cid) => { const r = prompt('काय चुकीचं आहे? (स्पॅम, खोटी माहिती, अपमानास्पद…)'); if (r) alert('धन्यवाद. रिपोर्ट नोंदवला. सर्व्हर जोडल्यावर तो टीमकडे जाईल.'); };
  window.chnNotes = (cid) => { stopSpeak(); S.ch = cid; S.view = 'notes'; S.note = null; render(); };
  window.chnOpenNote = (nid) => { S.note = nid; render(); window.scrollTo(0, 0); };
  window.chnFont = (d) => { S.font = Math.min(24, Math.max(12, S.font + d)); render(); };
  window.chnSpeed = () => { S.speed = S.speed === 1 ? 1.5 : S.speed === 1.5 ? 2 : 1; if (speaking) { stopSpeak(); window.chnSpeak(); } else render(); };
  window.chnSummary = () => {
    const c = find(S.ch); const n = c && c.notes.find((x) => x.id === S.note); const box = document.getElementById('chnSum'); if (!n || !box) return;
    box.innerHTML = box.innerHTML ? '' : `<div class="chn-card chn-sum">${summarize(n.body)}</div>`;
  };
  window.chnSpeak = () => {
    if (speaking) { stopSpeak(); render(); return; }
    const c = find(S.ch); const n = c && c.notes.find((x) => x.id === S.note); if (!n) return;
    if (!('speechSynthesis' in window)) { alert('या फोनमध्ये वाचून दाखवण्याची सोय नाही.'); return; }
    const u = new SpeechSynthesisUtterance(n.title + '. ' + n.body.replace(/\n+/g, '. '));
    const voices = speechSynthesis.getVoices();
    const v = voices.find((x) => /^mr/i.test(x.lang)) || voices.find((x) => /^hi/i.test(x.lang));
    if (v) u.voice = v; u.lang = v ? v.lang : 'mr-IN'; u.rate = S.speed;
    u.onend = u.onerror = () => { speaking = false; if (S.view === 'notes') render(); };
    speaking = true; speechSynthesis.speak(u); render();
  };

  // ---------- तयार करा (पत्रकं) ----------
  function sheet(title, html, onOk, okText) {
    closeSheet();
    const d = document.createElement('div');
    d.id = 'chnSheet'; d.className = 'chn-sheet open';
    d.innerHTML = `<div class="chn-modal" onclick="event.stopPropagation()"><div class="chn-mhead"><b>${title}</b><button class="chn-back" onclick="chnCloseSheet()">✕</button></div>${html}<button class="chn-grad wide" id="chnOk">${okText}</button></div>`;
    d.addEventListener('click', closeSheet);
    document.body.appendChild(d);
    d.querySelector('#chnOk').onclick = () => { if (onOk(d) !== false) closeSheet(); };
    const f = d.querySelector('input,textarea'); if (f) setTimeout(() => f.focus(), 50);
  }
  function closeSheet() { const s = document.getElementById('chnSheet'); if (s) s.remove(); }
  window.chnCloseSheet = closeSheet;
  const val = (d, id) => (d.querySelector('#' + id).value || '').trim();

  window.chnNewChannel = () => sheet('नवीन चॅनल तयार करा', `
    <label>चॅनलचे नाव</label><input id="cN" maxlength="40" placeholder="उदा. पोलीस भरती अपडेट्स">
    <label>माहिती</label><input id="cD" maxlength="80" placeholder="चॅनलविषयी थोडक्यात लिहा...">
    <label>कॅटेगरी</label><select id="cC">${CATS.slice(1).map((k) => `<option>${k}</option>`).join('')}</select>`, (d) => {
    const name = val(d, 'cN'); if (!name) { alert('चॅनलचे नाव लिहा'); return false; }
    const c = { id: 'c' + Date.now(), name, desc: val(d, 'cD') || 'नवीन चॅनल', cat: d.querySelector('#cC').value, followers: 1, verified: false, following: true, mine: true, pinned: '', posts: [], notes: [] };
    channels.unshift(c); save(); window.chnOpen(c.id);
  }, 'चॅनल तयार करा');

  window.chnNewQuiz = () => sheet('नवीन क्विझ पोस्ट करा', `
    <label>विषय</label><input id="qT" placeholder="उदा. मराठी व्याकरण">
    <label>प्रश्न</label><textarea id="qQ" rows="2" placeholder="प्रश्न लिहा..."></textarea>
    ${[1, 2, 3, 4].map((i) => `<label>पर्याय ${i}${i === 1 ? ' (बरोबर उत्तर)' : ''}</label><input id="qO${i}" placeholder="${i === 1 ? 'बरोबर पर्याय' : 'पर्याय ' + i}">`).join('')}
    <label>स्पष्टीकरण (ऐच्छिक)</label><input id="qE" placeholder="योग्य उत्तर का आहे?">`, (d) => {
    const q = val(d, 'qQ'); const opts = [1, 2, 3, 4].map((i) => val(d, 'qO' + i));
    if (!q || opts.filter(Boolean).length < 2 || !opts[0]) { alert('प्रश्न आणि किमान २ पर्याय (पहिला बरोबर) लिहा'); return false; }
    const clean = opts.filter(Boolean);
    const order = clean.map((o, i) => [Math.random(), o, i]).sort((a, b) => a[0] - b[0]);
    const c = find(S.ch);
    c.posts.unshift({ id: 'q' + Date.now(), type: 'quiz', tag: val(d, 'qT') || 'सराव', question: q, options: order.map((x) => x[1]), correct: order.findIndex((x) => x[2] === 0), votes: order.map(() => 0), explanation: val(d, 'qE'), views: 0, react: { '👍': 0, '❤️': 0, '🔥': 0 }, time: Date.now() });
    save(); S.tab = 'all'; render(); window.titviToast('क्विझ पोस्ट झाली ✓');
  }, 'पोस्ट करा');

  window.chnNewPost = () => sheet('नवीन पोस्ट', `<label>संदेश</label><textarea id="pT" rows="4" placeholder="तुमच्या फॉलोअर्ससाठी लिहा..."></textarea>
    <div class="chn-row2"><button class="chn-sm" onclick="chnCloseSheet();chnNewQuiz()">📝 त्याऐवजी क्विझ</button><button class="chn-sm" onclick="chnCloseSheet();chnNewNote()">📄 नोट्स</button></div>`, (d) => {
    const t = val(d, 'pT'); if (!t) { alert('काहीतरी लिहा'); return false; }
    find(S.ch).posts.unshift({ id: 'p' + Date.now(), type: 'text', text: t, views: 0, react: { '👍': 0, '❤️': 0, '🔥': 0 }, time: Date.now() });
    save(); render(); window.titviToast('पोस्ट झाली ✓');
  }, 'पोस्ट करा');

  window.chnNewNote = () => sheet('नवीन नोट्स', `<label>शीर्षक</label><input id="nT" placeholder="उदा. प्रकरण १: संधी">
    <label>मजकूर</label><textarea id="nB" rows="7" placeholder="प्रत्येक मुद्दा नवीन ओळीत. 'शीर्षक: माहिती' असं लिहिलं तर AI सारांश छान येईल."></textarea>`, (d) => {
    const t = val(d, 'nT'), b = val(d, 'nB'); if (!t || !b) { alert('शीर्षक आणि मजकूर लिहा'); return false; }
    const c = find(S.ch); const n = { id: 'n' + Date.now(), title: t, body: b }; c.notes.unshift(n);
    save(); S.view = 'notes'; S.note = n.id; render();
  }, 'जतन करा');


  // ---------- अ‍ॅडमिन: अ‍ॅनालिटिक्स, लीडरबोर्ड, शेड्यूल, सुरक्षितता ----------
  const dayKey = (t) => { const d = new Date(t || Date.now()); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  function bump(c, field, n) {
    c.stats = c.stats || {};
    const k = dayKey(); c.stats[k] = c.stats[k] || { v: 0, a: 0, s: 0, f: 0 };
    c.stats[k][field] = (c.stats[k][field] || 0) + (n || 1);
  }
  window.chnBump = bump;
  function myPoints() { try { return JSON.parse(localStorage.getItem('titvi_ch_points')) || { pts: 0, days: [] }; } catch (e) { return { pts: 0, days: [] }; } }
  function addPoints(n) {
    const p = myPoints(); p.pts += n; const k = dayKey(); if (!p.days.includes(k)) p.days.push(k);
    p.days = p.days.slice(-60); try { localStorage.setItem('titvi_ch_points', JSON.stringify(p)); } catch (e) {}
  }
  window.chnAddPoints = addPoints;
  function streak() {
    const p = myPoints(); let s = 0; const d = new Date();
    if (!p.days.includes(dayKey(d))) d.setDate(d.getDate() - 1);
    while (p.days.includes(dayKey(d))) { s++; d.setDate(d.getDate() - 1); }
    return s;
  }

  function analytics(c) {
    const posts = c.posts;
    const views = posts.reduce((a, p) => a + (p.views || 0), 0);
    const answers = posts.filter((p) => p.type === 'quiz').reduce((a, p) => a + p.votes.reduce((x, y) => x + y, 0), 0);
    const days = ['रवि', 'सोम', 'मं', 'बुध', 'गुरू', 'शुक्र', 'शनि'];
    const week = [];
    for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const s = (c.stats || {})[dayKey(d)] || {}; week.push({ day: days[d.getDay()], val: (s.v || 0) + (s.a || 0) + (s.s || 0) + (s.f || 0) }); }
    const max = Math.max(1, ...week.map((w) => w.val));
    const top = posts.slice().sort((a, b) => (b.views || 0) - (a.views || 0))[0];
    return `<div class="chn-grid2">
        <div class="chn-stat"><div class="l">एकूण फॉलोअर्स</div><div class="v">${fmt(c.followers)}</div><div class="g">${c.mine ? 'तुमचा चॅनल' : ''}</div></div>
        <div class="chn-stat"><div class="l">पोस्ट व्ह्यूज</div><div class="v">${fmt(views)}</div><div class="g">${posts.length} पोस्ट</div></div>
        <div class="chn-stat"><div class="l">क्विझ उत्तरे</div><div class="v">${fmt(answers)}</div><div class="g">सक्रिय सहभाग</div></div>
        <div class="chn-stat"><div class="l">शेअर्स</div><div class="v">${fmt(c.shares || 0)}</div><div class="g">फॉरवर्ड केलेले</div></div>
      </div>
      <div class="chn-card"><b>साप्ताहिक वाढ</b><div class="chn-mut">व्ह्यूज, उत्तरे, शेअर्स आणि फॉलो — गेले ७ दिवस</div>
        <div class="chn-bars">${week.map((w) => `<div class="col"><div class="num">${w.val}</div><div class="bar" style="height:${Math.round(w.val / max * 86) + 6}px"></div><div class="day">${w.day}</div></div>`).join('')}</div></div>
      ${top ? `<div class="chn-card"><b>⭐ सगळ्यात जास्त पाहिलेली पोस्ट</b><div class="chn-mut" style="margin-top:6px">${esc(top.type === 'quiz' ? top.question : top.text)}</div><div class="chn-mut">👁 ${fmt(top.views || 0)}</div></div>` : ''}
      <div class="chn-mut center">सर्व्हर जोडल्यावर सगळ्या फॉलोअर्सचे खरे आकडे इथे दिसतील.</div>`;
  }

  function leaderboard(c) {
    const me = myPoints(); const st = streak();
    const myPts = (c.myPts || 0);
    const others = [['रोहित पाटील', 1450], ['स्नेहा देशमुख', 1320], ['अमित काळे', 1240], ['प्रिया जाधव', 980], ['सागर शिंदे', 900]];
    const all = others.map(([n, p]) => ({ n, p })).concat([{ n: 'तुम्ही', p: myPts, me: true }]).sort((a, b) => b.p - a.p);
    const rank = all.findIndex((x) => x.me) + 1;
    const next = rank > 1 ? all[rank - 2].p - myPts + 1 : 0;
    const badges = [];
    if (st >= 3) badges.push('🔥 ' + st + ' दिवस स्ट्रीक');
    if (me.pts >= 50) badges.push('⭐ क्विझ मास्टर');
    if (myPts >= 30) badges.push('🏅 ' + esc(c.cat) + ' योद्धा');
    if (!mistakes.length && me.pts) badges.push('🎯 अचूक');
    const [a, b, cc] = all;
    return `<div class="chn-card chn-hero"><b>🔥 ${st} दिवस सलग स्ट्रीक</b><div>रोज किमान एक क्विझ सोडवा — स्ट्रीक वाढत राहील.</div>
        <div class="chn-pills">${badges.length ? badges.map((x) => `<span class="chn-pill">${x}</span>`).join('') : '<span class="chn-pill">पहिली क्विझ सोडवून बॅज मिळवा</span>'}</div></div>
      <div class="chn-podium">
        <div class="box"><div>🥈</div><b>${esc(b.n)}</b><div class="chn-mut">${b.p} गुण</div></div>
        <div class="box first"><div>👑</div><b>${esc(a.n)}</b><div class="chn-mut">${a.p} गुण</div></div>
        <div class="box"><div>🥉</div><b>${esc(cc.n)}</b><div class="chn-mut">${cc.p} गुण</div></div>
      </div>
      <div class="chn-card chn-myrank"><div><b>तुमचा रँक: #${rank}</b><div class="chn-mut">${rank > 1 ? 'पुढील रँकसाठी +' + next + ' गुण हवेत' : 'तुम्ही पहिले आहात! 👑'}</div></div><b class="pts">${myPts} गुण</b></div>
      <div class="chn-card">${all.slice(3).map((x, i) => `<div class="chn-lrow ${x.me ? 'me' : ''}"><span>#${i + 4}</span><b>${esc(x.n)}</b><span>${x.p} गुण</span></div>`).join('')}</div>
      <div class="chn-mut center">बरोबर उत्तर = 10 गुण, प्रयत्न = 2 गुण. बाकी खेळाडू नमुना आहेत; सर्व्हरनंतर खरे फॉलोअर्स दिसतील.</div>`;
  }

  function scheduleView(c) {
    const items = c.sched || [];
    const now = new Date(Date.now() + 36e5 - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 16);
    return `<div class="chn-card"><b>नवीन शेड्यूल्ड पोस्ट / ड्राफ्ट</b>
        <textarea id="sT" class="chn-in" rows="2" placeholder="उदा. सकाळी ७ ची चालू घडामोडी पोस्ट"></textarea>
        <input id="sW" type="datetime-local" class="chn-in" value="${now}">
        <div class="chn-row2"><button class="chn-grad" onclick="chnSched(false)">शेड्यूल करा</button><button class="chn-sm" onclick="chnSched(true)">ड्राफ्ट सेव्ह</button><button class="chn-sm" onclick="chnNewQuiz()">📝 क्विझ</button></div></div>
      ${items.length ? items.map((i) => `<div class="chn-card"><span class="chn-pill">${i.draft ? 'ड्राफ्ट' : 'शेड्यूल्ड'}</span>
          <div class="chn-text" style="margin:6px 0">${esc(i.text)}</div>
          <div class="chn-mut">🕒 ${i.draft ? 'वेळ ठरवलेली नाही' : new Date(i.at).toLocaleString('mr-IN', { dateStyle: 'medium', timeStyle: 'short' })}</div>
          <div class="chn-row2"><button class="chn-sm" onclick="chnSchedNow('${i.id}')">आत्ता पोस्ट करा</button><button class="chn-sm" onclick="chnSchedDel('${i.id}')">🗑 काढा</button></div></div>`).join('')
        : '<div class="chn-card chn-mut center">अजून कोणतीही शेड्यूल्ड पोस्ट किंवा ड्राफ्ट नाही.</div>'}`;
  }

  function safety(c) {
    const s = c.safe || {};
    const sw = (k, t, d) => `<div class="chn-srow"><div><b>${t}</b><div class="chn-mut">${d}</div></div><input type="checkbox" class="set-switch" ${s[k] ? 'checked' : ''} onchange="chnSafe('${k}',this.checked)"></div>`;
    return `<div class="chn-card">
        ${sw('lock', 'स्क्रीनशॉट व फॉरवर्ड लॉक', 'पोस्ट कॉपी/शेअर करता येणार नाहीत')}
        ${sw('saver', 'डेटा सेव्हर मोड', 'टॅप केल्यावरच मीडिया लोड करा')}
        ${sw('lite', 'लाईट रीडर मोड', 'कमी सावल्या आणि अ‍ॅनिमेशन — जलद वाचन')}
        ${sw('comments', 'रिअ‍ॅक्शन्स बंद', 'फॉलोअर्स 👍❤️🔥 देऊ शकणार नाहीत')}
        <div class="chn-srow"><div><b>लिंक एक्सपायरी</b><div class="chn-mut">खाजगी चॅनल लिंक मर्यादा</div></div>
          <select class="chn-in" style="width:auto;margin:0" onchange="chnSafe('expiry',this.value)">${[['24h', '24 तास'], ['7d', '7 दिवस'], ['never', 'कधीही नाही']].map(([v, l]) => `<option value="${v}" ${(s.expiry || 'never') === v ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
      </div>
      <button class="chn-grad wide" onclick="chnInvite()">🔗 आमंत्रण लिंक कॉपी करा</button>
      <div class="chn-card"><b>चॅनल माहिती</b>
        <input id="eN" class="chn-in" value="${esc(c.name)}" maxlength="40"><input id="eD" class="chn-in" value="${esc(c.desc)}" maxlength="80">
        <div class="chn-row2"><button class="chn-sm" onclick="chnSaveInfo()">जतन करा</button><button class="chn-sm danger" onclick="chnDeleteCh()">🗑 चॅनल काढा</button></div></div>`;
  }

  function adminView() {
    const c = find(S.ch); if (!c) return '';
    const tabs = c.mine ? [['analytics', '📊 अ‍ॅनालिटिक्स'], ['leaderboard', '🏆 लीडरबोर्ड'], ['schedule', '🗓️ शेड्यूल व ड्राफ्ट'], ['settings', '🛡️ सुरक्षितता']] : [['leaderboard', '🏆 लीडरबोर्ड']];
    if (!tabs.some((t) => t[0] === S.atab)) S.atab = tabs[0][0];
    const body = S.atab === 'analytics' ? analytics(c) : S.atab === 'schedule' ? scheduleView(c) : S.atab === 'settings' ? safety(c) : leaderboard(c);
    return `${tabs.length > 1 ? `<div class="chn-chips">${tabs.map(([k, l]) => `<button class="${S.atab === k ? 'on' : ''}" onclick="chnATab('${k}')">${l}</button>`).join('')}</div>` : ''}${body}`;
  }
  window.chnAdminView = adminView;
  window.chnAdmin = (tab) => { stopSpeak(); S.view = 'admin'; S.atab = tab || 'analytics'; render(); window.scrollTo(0, 0); };
  window.chnATab = (k) => { S.atab = k; render(); };
  window.chnSched = (draft) => {
    const c = find(S.ch); const v = document.getElementById('mainView');
    const t = (v.querySelector('#sT').value || '').trim(); const w = v.querySelector('#sW').value;
    if (!t) { alert('कृपया मजकूर लिहा.'); return; }
    const at = w ? new Date(w).getTime() : 0;
    if (!draft && (!at || at <= Date.now())) { alert('पुढची वेळ निवडा.'); return; }
    c.sched = c.sched || []; c.sched.unshift({ id: 's' + Date.now(), text: t, at, draft });
    save(); render(); window.titviToast(draft ? 'ड्राफ्ट सेव्ह झाला ✓' : 'शेड्यूल झाली ✓');
  };
  function publish(c, item) {
    c.posts.unshift({ id: 'p' + Date.now() + Math.random().toString(36).slice(2, 5), type: 'text', text: item.text, views: 0, react: { '👍': 0, '❤️': 0, '🔥': 0 }, time: Date.now() });
    c.sched = (c.sched || []).filter((x) => x !== item);
  }
  window.chnSchedNow = (id) => { const c = find(S.ch); const it = (c.sched || []).find((x) => x.id === id); if (!it) return; publish(c, it); save(); render(); window.titviToast && window.titviToast('पोस्ट झाली ✓'); };
  window.chnSchedDel = (id) => { const c = find(S.ch); c.sched = (c.sched || []).filter((x) => x.id !== id); save(); render(); };
  window.chnSafe = (k, v) => { const c = find(S.ch); c.safe = c.safe || {}; c.safe[k] = v; save(); applySafe(); };
  window.chnInvite = async () => {
    const c = find(S.ch); const exp = (c.safe || {}).expiry || 'never';
    const link = `https://titvi.app/c/${c.id}${exp !== 'never' ? '?exp=' + (Date.now() + (exp === '24h' ? 864e5 : 6048e5)) : ''}`;
    const txt = `टिटवीवर "${c.name}" चॅनल जॉइन करा: ${link}`;
    try { if (navigator.share) { await navigator.share({ text: txt }); return; } } catch (e) { return; }
    try { await navigator.clipboard.writeText(txt); alert('लिंक कॉपी झाली.'); } catch (e) { prompt('कॉपी करा:', txt); }
  };
  window.chnSaveInfo = () => { const c = find(S.ch); const v = document.getElementById('mainView'); const n = v.querySelector('#eN').value.trim(); if (!n) return; c.name = n; c.desc = v.querySelector('#eD').value.trim() || c.desc; save(); render(); window.titviToast && window.titviToast('जतन झालं ✓'); };
  window.chnDeleteCh = () => { const c = find(S.ch); if (!confirm(`"${c.name}" चॅनल कायमचा काढायचा? हे परत येणार नाही.`)) return; channels = channels.filter((x) => x !== c); save(); S.view = 'directory'; S.ch = null; render(); };
  function applySafe() {
    const c = S.ch && find(S.ch); const s = (c && S.view !== 'directory' && c.safe) || {};
    document.body.classList.toggle('chn-lite', !!s.lite);
    document.body.classList.toggle('chn-locked', !!s.lock);
  }
  window.chnApplySafe = applySafe;
  // वेळ झालेल्या शेड्यूल पोस्ट आपोआप टाका
  function deliver() {
    let changed = false;
    channels.forEach((c) => (c.sched || []).slice().forEach((it) => { if (!it.draft && it.at && it.at <= Date.now()) { publish(c, it); changed = true; } }));
    if (changed) { save(); const w = document.querySelector('#mainView .chn-wrap'); const typing = document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName); if (w && !typing) render(); }
  }
  deliver(); setInterval(deliver, 30000);


  // ---------- कम्युनिटी: शंका/चर्चा, सदस्य, कॉलॅब, ऑफलाइन कॅशे ----------
  const SAMPLE_MEMBERS = [
    { id: 'm1', name: 'रोहित पाटील', role: 'को-अ‍ॅडमिन', blocked: false },
    { id: 'm2', name: 'स्नेहा देशमुख', role: 'सदस्य', blocked: false },
    { id: 'm3', name: 'अमित काळे', role: 'सदस्य', blocked: false },
    { id: 'm4', name: 'अज्ञात युजर #49', role: 'स्पॅम संशय', blocked: true }
  ];
  function qaView(c) {
    const qa = c.qa || [];
    return `<div class="chn-card"><b>शंका विचारा</b>
        <div class="chn-row2"><input id="qaIn" class="chn-in" style="margin:0;flex:1" placeholder="तुमचा प्रश्न किंवा शंका लिहा..." onkeydown="if(event.key==='Enter')chnAsk()"><button class="chn-grad" onclick="chnAsk()">पाठवा</button></div></div>
      ${qa.length ? qa.map((q) => `<div class="chn-card">
          <div class="chn-mut">${esc(q.by || 'तुम्ही')} • ${ago(q.time)}</div>
          <div class="chn-text" style="margin:4px 0">${esc(q.text)}</div>
          ${q.ans ? `<div class="chn-exp">✅ <b>अ‍ॅडमिन:</b> ${esc(q.ans)}</div>` : `<div class="chn-mut">⏳ अ‍ॅडमिन उत्तर प्रतीक्षेत</div>`}
          <div class="chn-row2">
            <button class="chn-sm" onclick="chnQaUp('${q.id}')">👍 ${q.up || 0}</button>
            ${c.mine ? `<button class="chn-sm" onclick="chnQaAns('${q.id}')">${q.ans ? 'उत्तर बदला' : '✍️ उत्तर द्या'}</button>` : ''}
            ${c.mine || !q.by ? `<button class="chn-sm" onclick="chnQaDel('${q.id}')">🗑</button>` : ''}
          </div></div>`).join('')
        : '<div class="chn-card chn-mut center">अजून कोणतीही शंका विचारलेली नाही.</div>'}`;
  }
  function membersView(c) {
    c.members = c.members || JSON.parse(JSON.stringify(SAMPLE_MEMBERS));
    const list = c.members;
    return `<div class="chn-card"><div class="chn-mut">${fmt(c.followers)} फॉलोअर्स • खाली काही सदस्य</div>
      ${list.map((m) => `<div class="chn-srow"><div class="chn-mrow">${avatar({ name: m.name }, 34)}<div><b>${esc(m.name)}</b><div class="chn-mut">${esc(m.role)}${m.blocked ? ' • 🚫 ब्लॉक केलेले' : ''}</div></div></div>
        ${c.mine ? `<div class="chn-row2" style="margin:0"><button class="chn-sm" onclick="chnRole('${m.id}')">भूमिका</button><button class="chn-sm ${m.blocked ? '' : 'danger'}" onclick="chnBlock('${m.id}')">${m.blocked ? 'अनब्लॉक' : 'ब्लॉक'}</button></div>` : ''}
      </div>`).join('')}</div>
      ${c.mine ? '' : '<div class="chn-mut center">सदस्य सांभाळणं फक्त चॅनल अ‍ॅडमिनला शक्य.</div>'}
      <div class="chn-mut center">सर्व्हर जोडल्यावर खरे सदस्य दिसतील; आत्ता नमुना नावं.</div>`;
  }
  function collabView(c) {
    const others = channels.filter((x) => x.id !== c.id);
    const list = c.collabs || [];
    return `<div class="chn-card"><b>संयुक्त क्विझ / घोषणा (Collab)</b><div class="chn-mut" style="margin-bottom:8px">दोन्ही चॅनेल्समध्ये एकच पोस्ट जाईल.</div>
        <select id="coCh" class="chn-in">${others.map((x) => `<option value="${x.id}">${esc(x.name)}</option>`).join('')}</select>
        <textarea id="coT" class="chn-in" rows="2" placeholder="उदा. रविवारच्या मोफत सराव चाचणीसाठी दोन्ही चॅनेलचे सदस्य सहभागी होऊ शकतात."></textarea>
        <button class="chn-grad wide" onclick="chnCollab()">🤝 कॉलॅब पोस्ट करा</button></div>
      ${list.map((k) => `<div class="chn-card"><span class="chn-pill">${esc(c.name)} × ${esc(k.with)}</span><div class="chn-text" style="margin-top:6px">📌 ${esc(k.text)}</div><div class="chn-mut">${ago(k.time)}</div></div>`).join('')}`;
  }
  function cacheView(c) {
    const kb = Math.max(1, Math.round(JSON.stringify(c).length / 1024));
    const last = c.synced ? new Date(c.synced).toLocaleString('mr-IN', { dateStyle: 'medium', timeStyle: 'short' }) : 'अजून नाही';
    return `<div class="chn-card"><b>💾 ऑफलाइन पॅक</b><div class="chn-mut" style="margin:4px 0 10px">नेट नसतानाही या चॅनलच्या पोस्ट, क्विझ आणि नोट्स फोनमध्ये वाचता येतात.</div>
        <div class="chn-srow"><div><b>${esc(c.name)}</b><div class="chn-mut">${c.posts.length} पोस्ट • ${c.notes.length} नोट्स • ${kb} KB • शेवटचं सिंक: ${last}</div></div><button class="chn-grad" onclick="chnSync()">सिंक करा</button></div>
        <div class="chn-srow"><div><b>चुकलेले प्रश्न</b><div class="chn-mut">${mistakes.length} प्रश्न ऑफलाइन सरावासाठी तयार</div></div><span class="chn-ok">✓ तयार</span></div>
        <div class="chn-srow"><div><b>नेटवर्क</b><div class="chn-mut">${navigator.onLine ? 'ऑनलाइन' : 'ऑफलाइन — जतन केलेला डेटा दाखवत आहे'}</div></div><span class="chn-ok">${navigator.onLine ? '🟢' : '🟠'}</span></div>
      </div>`;
  }
  function communityView() {
    const c = find(S.ch); if (!c) return '';
    const tabs = [['qa', '💬 शंका / चर्चा'], ['members', '👥 सदस्य']].concat(c.mine ? [['collab', '🤝 कॉलॅब']] : []).concat([['cache', '💾 ऑफलाइन']]);
    if (!tabs.some((t) => t[0] === S.ctab)) S.ctab = 'qa';
    const body = S.ctab === 'members' ? membersView(c) : S.ctab === 'collab' ? collabView(c) : S.ctab === 'cache' ? cacheView(c) : qaView(c);
    return `<div class="chn-chips">${tabs.map(([k, l]) => `<button class="${S.ctab === k ? 'on' : ''}" onclick="chnCTab('${k}')">${l}</button>`).join('')}</div>${body}`;
  }
  window.chnCommunity = (tab) => { stopSpeak(); S.view = 'community'; S.ctab = tab || 'qa'; render(); window.scrollTo(0, 0); };
  window.chnCTab = (k) => { S.ctab = k; render(); };
  window.chnAsk = () => {
    const c = find(S.ch); const inp = document.getElementById('qaIn'); const t = (inp && inp.value || '').trim(); if (!t) return;
    c.qa = c.qa || []; c.qa.unshift({ id: 'a' + Date.now(), text: t, time: Date.now(), up: 0 }); save(); render();
  };
  window.chnQaUp = (id) => { const c = find(S.ch); const q = (c.qa || []).find((x) => x.id === id); if (!q) return; q.upd = !q.upd; q.up = (q.up || 0) + (q.upd ? 1 : -1); save(); render(); };
  window.chnQaAns = (id) => { const c = find(S.ch); const q = (c.qa || []).find((x) => x.id === id); if (!q) return; const a = prompt('उत्तर लिहा:', q.ans || ''); if (a == null) return; q.ans = a.trim(); save(); render(); };
  window.chnQaDel = (id) => { const c = find(S.ch); c.qa = (c.qa || []).filter((x) => x.id !== id); save(); render(); };
  window.chnBlock = (id) => { const c = find(S.ch); const m = (c.members || []).find((x) => x.id === id); if (!m) return; m.blocked = !m.blocked; save(); render(); };
  window.chnRole = (id) => {
    const c = find(S.ch); const m = (c.members || []).find((x) => x.id === id); if (!m) return;
    const roles = ['सदस्य', 'को-अ‍ॅडमिन', 'मॉडरेटर']; m.role = roles[(roles.indexOf(m.role) + 1) % roles.length]; save(); render();
  };
  window.chnCollab = () => {
    const c = find(S.ch); const v = document.getElementById('mainView');
    const o = find(v.querySelector('#coCh').value); const t = (v.querySelector('#coT').value || '').trim();
    if (!o || !t) { alert('चॅनल निवडा आणि घोषणा लिहा.'); return; }
    const mk = (by) => ({ id: 'k' + Date.now() + by.id, type: 'text', text: `🤝 ${c.name} × ${o.name}\n📌 ${t}`, views: 0, react: { '👍': 0, '❤️': 0, '🔥': 0 }, time: Date.now() });
    c.posts.unshift(mk(c)); o.posts.unshift(mk(o));
    c.collabs = c.collabs || []; c.collabs.unshift({ with: o.name, text: t, time: Date.now() });
    save(); render(); window.titviToast && window.titviToast('दोन्ही चॅनेल्समध्ये पोस्ट झाली ✓');
  };
  window.chnSync = () => { const c = find(S.ch); c.synced = Date.now(); save(); render(); window.titviToast('ऑफलाइन पॅक अपडेट झाला ✓'); };

  // बॅक बटणासाठी
  window.chnHandleBack = () => {
    if (document.getElementById('chnSheet')) { closeSheet(); return true; }
    const w = document.querySelector('#mainView .chn-wrap');
    if (w && w.dataset.view !== 'directory') return window.chnBack();
    return false;
  };
  // दुसरा टॅब उघडला की वाचन थांबवा
  document.addEventListener('click', (e) => { if (speaking && e.target.closest('[data-tab]')) stopSpeak(); }, true);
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
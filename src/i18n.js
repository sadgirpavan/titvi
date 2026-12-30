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
  // यांचे शब्द पहिल्यांदा इंटरनेटवरून येतात (तोपर्यंत इंग्रजी)
  const MORE = 'nl:Nederlands|pl:Polski|uk:Українська|fa:فارسی|ms:Bahasa Melayu|fil:Filipino|el:Ελληνικά|he:עברית|ro:Română|cs:Čeština|hu:Magyar|sv:Svenska|da:Dansk|fi:Suomi|no:Norsk|sk:Slovenčina|bg:Български|hr:Hrvatski|sr:Српски|sl:Slovenščina|lt:Lietuvių|lv:Latviešu|et:Eesti|sq:Shqip|ka:ქართული|hy:Հայերեն|az:Azərbaycan|kk:Қазақша|uz:Oʻzbekcha|mn:Монгол|si:සිංහල|my:မြန်မာ|km:ខ្មែរ|lo:ລາວ|ps:پښتو|am:አማርኛ|ha:Hausa|yo:Yorùbá|ig:Igbo|zu:isiZulu|xh:isiXhosa|so:Soomaali|af:Afrikaans|mg:Malagasy|jv:Basa Jawa|ca:Català'.split('|').map((x) => x.split(':'));
  MORE.forEach(([c, n]) => LANGS.push([c, n, 'world'])); const XL = new Set(MORE.map((x) => x[0]));

  // क्रम: news, channel, reel, post, gems, chats, groups, status, calls, ai, search, msg, send, settings, applang
  const T = {
    mr: ['बातम्या', 'चॅनेल्स', 'रील्स', 'पोस्ट', 'जेम्स', 'चॅट', 'ग्रुप्स', 'स्टेटस', 'कॉल्स', 'AI', 'संवाद किंवा व्यक्ती शोधा... (Search chats...)', 'मेसेज लिहा...', 'पाठवा', 'प्रोफाइल व सेटिंग्स', 'ॲपची भाषा'],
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
  const GAM = {"mr": "गेम्स", "hi": "गेम्स", "en": "Games", "as": "খেল", "bn": "গেম", "brx": "गेम", "doi": "खेढां", "gu": "ગેમ્સ", "kn": "ಆಟಗಳು", "ks": "گیمز", "kok": "खेळ", "mai": "खेल", "ml": "ഗെയിമുകൾ", "mni": "শান্নবা", "ne": "खेल", "or": "ଖେଳ", "pa": "ਗੇਮਾਂ", "sa": "क्रीडाः", "sat": "ᱮᱱᱮᱡ", "sd": "رانديون", "ta": "விளையாட்டு", "te": "ఆటలు", "ur": "گیمز", "es": "Juegos", "fr": "Jeux", "de": "Spiele", "pt": "Jogos", "it": "Giochi", "ru": "Игры", "ar": "الألعاب", "zh": "游戏", "ja": "ゲーム", "ko": "게임", "id": "Game", "tr": "Oyunlar", "th": "เกม", "vi": "Trò chơi", "sw": "Michezo"};
  const K = ['news', 'channel', 'reel', 'post', 'gems', 'chats', 'groups', 'status', 'calls', 'ai', 'search', 'msg', 'send', 'settings', 'applang'];
  const RTL = new Set(['ar', 'ur', 'ks', 'sd', 'fa', 'he', 'ps']), known = (c) => !!T[c] || XL.has(c);

  // भाषा निवडलेली नसेल तर: आधीपासून वापरणाऱ्यांना मराठीच, नवीन माणसाला त्याच्या फोनची भाषा.
  // भारतात फोन इंग्रजीत असला तरी टिटवी मराठीत उघडते (पहिल्याच पानावर भाषा बदलता येते). यादीत नसलेली भाषा असेल तर इंग्रजी.
  const phone = () => {
    for (const l of (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''])) { let c = String(l).toLowerCase().split('-')[0]; c = { nb: 'no', nn: 'no', iw: 'he', tl: 'fil', in: 'id' }[c] || c; if (c === 'en') break; if (known(c)) return c; }
    let z = ''; try { z = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {} return /^Asia\/(Kolkata|Calcutta)$/.test(z) ? 'mr' : 'en';
  };
  try { if (!localStorage.getItem(KEY)) { const old = Object.keys(localStorage).some((k) => /^titvi_(cloud|chats|settings|profile|groups)/.test(k)); localStorage.setItem(KEY, old ? 'mr' : phone()); } } catch (e) {}
  const getLang = () => { try { return localStorage.getItem(KEY) || 'mr'; } catch (e) { return 'mr'; } };
  const t = (key) => {
    const i = K.indexOf(key); if (XL.has(getLang())) return window.titviTr ? window.titviTr(T.mr[i]) : T.en[i];
    const row = T[getLang()] || T.mr;
    return row[i] ?? T.mr[i];
  };

  function apply() {
    const lang = getLang();
    document.documentElement.lang = lang;
    ['news', 'channel', 'reel', 'post', 'gems'].forEach((k) => {
      const el = document.querySelector(`.hub-card[data-tab="${k}"] .sub`);
      if (el) el.textContent = t(k);
    });
    const ms = document.querySelector('.hub-card[data-tab="music"] .sub');
    if (ms) ms.textContent = MUSIC[lang] || window.titviTr('गाणी');
    const ls = document.querySelector('.hub-card[data-tab="library"] .sub');
    if (ls) ls.textContent = LIB[lang] || window.titviTr('पुस्तकं');
    document.querySelectorAll('.hub-card .sub').forEach((s) => { s.style.display = lang === 'en' ? 'none' : ''; }); // इंग्रजीत नाव दोनदा दिसू नये
    const gl = document.querySelector('.bottom-nav .hex-wrap[data-tab="gems"] .lbl');
    if (gl) gl.textContent = GAM[lang] || window.titviTr('गेम्स');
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
      if (btn && btn.classList.contains('cb-send')) btn.setAttribute('aria-label', t('send')); else if (btn && btn.textContent !== t('send')) btn.textContent = t('send');
    });
    const h = view.querySelector('[data-i18n="settings"]');
    if (h && h.textContent !== t('settings')) h.textContent = t('settings');
    const lh = view.querySelector('[data-i18n="applang"]');
    if (lh && lh.textContent !== '🌐 ' + t('applang')) lh.textContent = '🌐 ' + t('applang');
  }

  // तारखा आणि वेळ निवडलेल्या भाषेत
  const LOC = { mr: 'mr-IN', hi: 'hi-IN', en: 'en-IN', zh: 'zh-CN', pt: 'pt-BR' };
  window.titviLoc = () => LOC[getLang()] || getLang();
  window.TITVI_LANGS = LANGS;
  window.titviT = t;
  window.getAppLang = getLang;
  window.setAppLang = (code) => {
    if (!known(code)) return;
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
    let q = 0; // एका फ्रेममध्ये एकदाच
    if (view) new MutationObserver(() => { if (!q) { q = 1; requestAnimationFrame(() => { q = 0; apply(); }); } }).observe(view, { childList: true, subtree: true });
  });
})();

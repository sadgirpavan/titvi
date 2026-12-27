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

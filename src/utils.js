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

// मजकुराच्या सुरुवातीची इमोजी काढून साधा मजकूर (सूचना, छोट्या खिडक्या)
window.titviPlain = (s) => (typeof s === 'string' ? s.replace(/^(?:[\p{Extended_Pictographic}\uFE0F\u200D]+\s*)+/u, '') || s : s);

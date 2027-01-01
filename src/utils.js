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

// सेटिंग्ज → वेळ: १२ किंवा २४ तास, ॲपमध्ये सगळीकडे
(function () {
  const F = () => { try { return localStorage.getItem('titvi_time_set') ? JSON.parse(localStorage.getItem('titvi_settings_v1') || '{}').timeFmt : 'auto'; } catch (e) { return 'auto'; } };
  ['toLocaleTimeString', 'toLocaleString'].forEach((k) => { const o = Date.prototype[k]; Date.prototype[k] = function (l, p) { const f = F(); return (f === '12' || f === '24') && p && (p.hour || p.timeStyle) && p.hour12 == null ? o.call(this, l, f === '24' ? { ...p, hourCycle: 'h23' } : { ...p, hour12: true }) : o.call(this, l, p); }; });
})();

// पान बदललं की माइक आणि कॅमेरा बंद (कॉल सोडून). रेकॉर्डिंग चालू असेल तर तिथपर्यंतचं जपलं जातं.
(function () {
  const M = navigator.mediaDevices, live = new Set(); if (!M || !M.getUserMedia) return; const g = M.getUserMedia.bind(M);
  M.getUserMedia = async (c) => { const s = await g(c); live.add(s); return s; };
  window.titviKeepMic = (s) => { live.delete(s); return s; };
  window.titviFreeMic = () => { live.forEach((s) => s.getTracks().forEach((t) => { if (t.readyState === 'live') { t.stop(); } })); live.clear(); };
  window.titviOn = (t) => localStorage.getItem('titvi_active_tab_v1') === t;
})();

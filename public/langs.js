/* Titvi languages: registry of 130+ languages + on-device translation system.
   Bundled, hand-written: Marathi, Hindi, English.
   Every other language is machine-translated from the English strings (all of them, not just button names), validated,
   saved on the phone and then works offline. Anything that cannot be translated stays in English. */
(function(){
"use strict";
const TI=window.TI;
/* code|native name|English name|group (in = Indian, int = international)|flags: rtl, exp (no public engine), gt=<engine code> */
const RAW=`mr|मराठी|Marathi|in
hi|हिन्दी|Hindi|in
en|English|English|in
sa|संस्कृतम्|Sanskrit|in
gu|ગુજરાતી|Gujarati|in
pa|ਪੰਜਾਬੀ|Punjabi|in
bn|বাংলা|Bengali|in
ta|தமிழ்|Tamil|in
te|తెలుగు|Telugu|in
kn|ಕನ್ನಡ|Kannada|in
ml|മലയാളം|Malayalam|in
or|ଓଡ଼ିଆ|Odia|in
as|অসমীয়া|Assamese|in
ur|اردو|Urdu|in|rtl
gom|कोंकणी|Konkani|in
ks|کٲشُر|Kashmiri|in|rtl,exp
sd|سنڌي|Sindhi|in|rtl
doi|डोगरी|Dogri|in
mai|मैथिली|Maithili|in
brx|बड़ो|Bodo|in|exp
sat|ᱥᱟᱱᱛᱟᱲᱤ|Santali|in|exp
mni|ꯃꯩꯇꯩꯂꯣꯟ|Manipuri (Meiteilon)|in|gt=mni-Mtei
ne|नेपाली|Nepali|in
bho|भोजपुरी|Bhojpuri|in
lus|Mizo ṭawng|Mizo|in
tcy|ತುಳು|Tulu|in|exp
raj|राजस्थानी|Rajasthani|in|exp
hne|छत्तीसगढ़ी|Chhattisgarhi|in|exp
mag|मगही|Magahi|in|exp
awa|अवधी|Awadhi|in|exp
fr|Français|French|int
es|Español|Spanish|int
de|Deutsch|German|int
pt|Português|Portuguese|int
it|Italiano|Italian|int
ru|Русский|Russian|int
zh|中文 (简体)|Chinese (Simplified)|int|gt=zh-CN
zht|中文 (繁體)|Chinese (Traditional)|int|gt=zh-TW
ja|日本語|Japanese|int
ko|한국어|Korean|int
ar|العربية|Arabic|int|rtl
tr|Türkçe|Turkish|int
fa|فارسی|Persian|int|rtl
th|ไทย|Thai|int
vi|Tiếng Việt|Vietnamese|int
id|Bahasa Indonesia|Indonesian|int
ms|Bahasa Melayu|Malay|int
nl|Nederlands|Dutch|int
el|Ελληνικά|Greek|int
sw|Kiswahili|Swahili|int
af|Afrikaans|Afrikaans|int
sq|Shqip|Albanian|int
am|አማርኛ|Amharic|int
hy|Հայերեն|Armenian|int
ay|Aymar aru|Aymara|int
az|Azərbaycanca|Azerbaijani|int
bm|Bamanankan|Bambara|int
eu|Euskara|Basque|int
be|Беларуская|Belarusian|int
bs|Bosanski|Bosnian|int
bg|Български|Bulgarian|int
ca|Català|Catalan|int
ceb|Cebuano|Cebuano|int
co|Corsu|Corsican|int
hr|Hrvatski|Croatian|int
cs|Čeština|Czech|int
da|Dansk|Danish|int
dv|ދިވެހި|Dhivehi|int|rtl
eo|Esperanto|Esperanto|int
et|Eesti|Estonian|int
ee|Eʋegbe|Ewe|int
fil|Filipino|Filipino|int|gt=tl
fi|Suomi|Finnish|int
fy|Frysk|Frisian|int
gl|Galego|Galician|int
ka|ქართული|Georgian|int
gn|Avañeʼẽ|Guarani|int
ht|Kreyòl ayisyen|Haitian Creole|int
ha|Hausa|Hausa|int
haw|ʻŌlelo Hawaiʻi|Hawaiian|int
he|עברית|Hebrew|int|rtl,gt=iw
hmn|Hmoob|Hmong|int
hu|Magyar|Hungarian|int
is|Íslenska|Icelandic|int
ig|Igbo|Igbo|int
ilo|Ilokano|Ilocano|int
ga|Gaeilge|Irish|int
jv|Basa Jawa|Javanese|int
kk|Қазақша|Kazakh|int
km|ខ្មែរ|Khmer|int
rw|Kinyarwanda|Kinyarwanda|int
kri|Krio|Krio|int
ku|Kurdî|Kurdish (Kurmanji)|int
ckb|کوردی سۆرانی|Kurdish (Sorani)|int|rtl
ky|Кыргызча|Kyrgyz|int
lo|ລາວ|Lao|int
la|Latina|Latin|int
lv|Latviešu|Latvian|int
ln|Lingála|Lingala|int
lt|Lietuvių|Lithuanian|int
lg|Luganda|Luganda|int
lb|Lëtzebuergesch|Luxembourgish|int
mk|Македонски|Macedonian|int
mg|Malagasy|Malagasy|int
mt|Malti|Maltese|int
mi|Māori|Maori|int
mn|Монгол|Mongolian|int
my|မြန်မာ|Myanmar (Burmese)|int
no|Norsk|Norwegian|int
ny|Chichewa|Nyanja (Chichewa)|int
om|Afaan Oromoo|Oromo|int
ps|پښتو|Pashto|int|rtl
pl|Polski|Polish|int
qu|Runasimi|Quechua|int
ro|Română|Romanian|int
sm|Gagana Sāmoa|Samoan|int
gd|Gàidhlig|Scots Gaelic|int
sr|Српски|Serbian|int
st|Sesotho|Sesotho|int
nso|Sepedi|Sepedi|int
sn|chiShona|Shona|int
si|සිංහල|Sinhala|int
sk|Slovenčina|Slovak|int
sl|Slovenščina|Slovenian|int
so|Soomaali|Somali|int
su|Basa Sunda|Sundanese|int
sv|Svenska|Swedish|int
tg|Тоҷикӣ|Tajik|int
tt|Татарча|Tatar|int
ti|ትግርኛ|Tigrinya|int
ts|Xitsonga|Tsonga|int
tk|Türkmençe|Turkmen|int
ak|Twi|Twi|int
uk|Українська|Ukrainian|int
ug|ئۇيغۇرچە|Uyghur|int|rtl
uz|Oʻzbekcha|Uzbek|int
cy|Cymraeg|Welsh|int
xh|isiXhosa|Xhosa|int
yi|ייִדיש|Yiddish|int|rtl
yo|Yorùbá|Yoruba|int
zu|isiZulu|Zulu|int`;
const BUILTIN=["mr","hi","en"];
const LANGS=RAW.split("\n").map(l=>{const p=l.split("|"),f=(p[4]||"").split(",");
  return {code:p[0],name:p[1],en:p[2],group:p[3],rtl:f.includes("rtl"),exp:f.includes("exp"),builtin:BUILTIN.includes(p[0]),gt:(f.find(x=>x.startsWith("gt="))||"").slice(3)||p[0]}});
const BY={};LANGS.forEach(l=>BY[l.code]=l);
const PK="titvi.pack.",PL="titvi.packs";
const LSget=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const LSset=(k,v)=>{try{localStorage.setItem(k,v);return true}catch(e){return false}};

/* ---------- placeholders ---------- */
function protect(s){const toks=[];
  const out=String(s).replace(/\{[A-Za-z0-9_]+\}|\n/g,m=>{toks.push(m);return "{"+(toks.length-1)+"}"});
  return {out,toks}}
function restore(s,toks){
  const seen=new Set();
  const r=String(s).replace(/[{｛]\s*(\d+)\s*[}｝]/g,(m,i)=>{i=+i;if(i>=toks.length)return m;seen.add(i);return toks[i]});
  return seen.size===toks.length?r:null}

/* ---------- http (native app bypasses CORS through Capacitor's HTTP plugin) ---------- */
async function http(url,o){
  o=o||{};const cap=window.Capacitor,nat=cap&&cap.isNativePlatform&&cap.isNativePlatform()&&cap.Plugins&&cap.Plugins.CapacitorHttp;
  if(nat){const r=await nat.request({url,method:o.method||"GET",headers:o.headers||{},data:o.body,connectTimeout:20000,readTimeout:25000});
    if(r.status<200||r.status>=300){const e=new Error("http "+r.status);e.status=r.status;throw e}
    return typeof r.data==="string"?JSON.parse(r.data):r.data}
  const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),25000);
  if(o.signal){if(o.signal.aborted)ctl.abort();else o.signal.addEventListener("abort",()=>ctl.abort(),{once:true})}
  try{const r=await fetch(url,{method:o.method||"GET",headers:o.headers,body:o.body,signal:ctl.signal});
    if(!r.ok){const e=new Error("http "+r.status);e.status=r.status;throw e}
    return await r.json()}finally{clearTimeout(to)}}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));

/* ---------- engines: each takes an array of plain strings and returns the same number of translations ---------- */
const customUrl=()=>{try{return window.TITVI_AI_ENDPOINT||localStorage.getItem("titvi.ai.endpoint")||""}catch(e){return window.TITVI_AI_ENDPOINT||""}};
const ENGINES={
  custom:{name:"Titvi AI server",ok:l=>!!customUrl(),
    async run(texts,l,sig){const j=await http(customUrl(),{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({task:"translate",target:l.code,targetName:l.en,texts}),signal:sig});
      if(!j||!Array.isArray(j.texts)||j.texts.length!==texts.length)throw new Error("bad reply");return j.texts.map(String)}},
  gtx:{name:"Google Translate",ok:l=>!l.exp,
    async run(texts,l,sig){const q=texts.join("\n");
      const j=await http("https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl="+encodeURIComponent(l.gt)+"&dt=t&q="+encodeURIComponent(q),{signal:sig});
      if(!Array.isArray(j)||!Array.isArray(j[0]))throw new Error("bad reply");
      const full=j[0].map(x=>x&&x[0]||"").join("");const parts=full.split("\n");
      if(parts.length!==texts.length)throw new Error("count");return parts}}
};
const engineOrder=l=>["custom","gtx"].filter(k=>ENGINES[k].ok(l));

/* translate one batch with splitting on mismatch; returns array (null = keep English) */
async function runBatch(eng,items,l,sig){
  if(!items.length)return [];
  try{const out=await eng.run(items.map(x=>x.p.out),l,sig);
    return out.map((t,i)=>{t=String(t||"").trim();if(!t)return null;const r=restore(t,items[i].p.toks);return r&&r.trim()?r:null})}
  catch(e){
    if(e&&e.name==="AbortError")throw e;
    if(e&&(e.status===429||e.status===403)&&!e._retried){e._retried=1;await sleep(1500);return runBatch(eng,items,l,sig)}
    if(items.length===1)throw e;
    if(e&&e.message==="count"||items.length>1&&e&&e.message==="bad reply"){const m=items.length>>1;return (await runBatch(eng,items.slice(0,m),l,sig)).concat(await runBatch(eng,items.slice(m),l,sig))}
    throw e}}
function chunks(items,maxChars,maxN){const out=[];let cur=[],n=0;
  for(const it of items){const len=it.p.out.length+1;if(cur.length&&(n+len>maxChars||cur.length>=maxN)){out.push(cur);cur=[];n=0}cur.push(it);n+=len}
  if(cur.length)out.push(cur);return out}

/* ---------- packs ---------- */
function packs(){try{return JSON.parse(LSget(PL)||"[]")}catch(e){return []}}
function savePack(code,obj){
  let list=packs().filter(c=>c!==code);list.push(code);
  while(list.length>10){const old=list.shift();if(old!==TI.lang){try{localStorage.removeItem(PK+old)}catch(e){}}else list.push(old)}
  const ok=LSset(PK+code,JSON.stringify(obj));LSset(PL,JSON.stringify(list));return ok}
function missingKeys(code){const d=TI.dict[code],en=TI.dict.en;if(!d)return Object.keys(en);return Object.keys(en).filter(k=>!(k in d))}

const TR={
  langs:LANGS,by:code=>BY[code]||null,builtin:BUILTIN,
  has:code=>!!TI.dict[code],
  stored:()=>packs(),
  engines:l=>engineOrder(l).map(k=>ENGINES[k].name),
  canTranslate:code=>{const l=BY[code];return !!l&&engineOrder(l).length>0},
  missing:code=>BUILTIN.includes(code)?0:(TI.dict[code]?missingKeys(code).length:0),
  remove(code){if(BUILTIN.includes(code)||TI.lang===code)return false;delete TI.dict[code];try{localStorage.removeItem(PK+code)}catch(e){}LSset(PL,JSON.stringify(packs().filter(c=>c!==code)));return true},
  /* translate every missing English string into `code`, then register + save the pack. opts:{onProgress(0..1), signal} */
  async translate(code,opts){
    opts=opts||{};const l=BY[code];if(!l)throw Object.assign(new Error("unknown language"),{code:"unknown"});
    const engs=engineOrder(l);if(!engs.length)throw Object.assign(new Error("no engine"),{code:"noengine"});
    const en=TI.dict.en,have=Object.assign({},TI.dict[code]||{});
    const todo=Object.keys(en).filter(k=>!(k in have)&&String(en[k]).trim()).map(k=>({k,p:protect(en[k])}));
    if(!todo.length){TI.addPack(code,have);return {done:0,kept:0,engine:null}}
    let lastErr=null;
    for(const name of engs){
      const eng=ENGINES[name],res={},groups=chunks(todo,name==="gtx"?1400:2500,name==="gtx"?60:30);
      let done=0,gi=0,failed=false;
      const worker=async()=>{while(gi<groups.length&&!failed){const g=groups[gi++];
        let out=null;for(let a=0;a<3&&!out;a++){try{out=await runBatch(eng,g,l,opts.signal)}catch(e){if(e&&e.name==="AbortError")throw e;lastErr=e;if(a===2){failed=true;return}await sleep(500*(a+1))}}
        if(!out)return;g.forEach((it,i)=>{if(out[i])res[it.k]=out[i]});done+=g.length;opts.onProgress&&opts.onProgress(Math.min(1,done/todo.length))}};
      try{await Promise.all([worker(),worker(),worker()])}catch(e){if(e&&e.name==="AbortError"){const c=new Error("cancelled");c.code="cancelled";throw c}throw e}
      if(failed&&!Object.keys(res).length)continue;
      const got=Object.keys(res).length;
      if(failed&&got<todo.length*0.9){lastErr=lastErr||new Error("incomplete");continue}
      if(got<todo.length*0.5){lastErr=new Error("too few");continue}
      const pack=Object.assign(have,res);savePack(code,pack);TI.addPack(code,pack);
      return {done:got,kept:todo.length-got,engine:eng.name}}
    const err=new Error(lastErr&&lastErr.message||"failed");err.code=lastErr&&lastErr.status?"http":"network";throw err},
  /* quick self-test for the settings page */
  async test(){const l=BY.fr,out=[];
    for(const name of engineOrder(l)){try{const r=await ENGINES[name].run(["Hello"],l);out.push({engine:ENGINES[name].name,ok:!!(r&&r[0])})}catch(e){out.push({engine:ENGINES[name].name,ok:false,err:String(e&&e.message||e)})}}
    return out},
  /* locale for dates / speech */
  locale(code){code=code||TI.lang;const m={mr:"mr-IN",hi:"hi-IN",en:"en-IN",zh:"zh-CN",zht:"zh-TW",fil:"fil-PH",he:"he-IL",gom:"kok-IN",mni:"mni-IN"};
    let c=m[code]||(BY[code]&&BY[code].group==="in"?code+"-IN":code);
    try{if(Intl.DateTimeFormat.supportedLocalesOf([c]).length)return c;if(Intl.DateTimeFormat.supportedLocalesOf([code]).length)return code}catch(e){}return "en-IN"}
};
TI.tr=TR;TI.langs=LANGS;
})();
/* UI strings of the language system (bundled in the three hand-written languages; other languages get them translated like everything else) */
(function(o){for(const l of ["mr","hi","en"])Object.assign(TI.dict[l],o[l])})({
 mr:{lgRow:"भाषा / Language",lgSearch:"भाषा शोधा",lgCurrent:"सध्याची भाषा",lgIndia:"भारतीय भाषा",lgIntl:"आंतरराष्ट्रीय भाषा",lgFull:"पूर्ण भाषांतर",lgAuto:"स्वयंचलित भाषांतर",lgSaved:"फोनमध्ये सेव्ह केलेली",lgExp:"प्रायोगिक (AI सर्व्हर लागतो)",lgNone:"अशी कोणतीही भाषा सापडली नाही.",lgTrTitle:"{name} भाषांतर होत आहे…",lgTrNote:"इंटरनेट चालू ठेवा. भाषांतर एकदाच होते आणि फोनमध्ये सेव्ह होते.",lgTrCancel:"रद्द करा",lgTrFail:"भाषांतर झाले नाही. इंटरनेट तपासा आणि पुन्हा प्रयत्न करा. आधीची भाषा तशीच आहे.",lgNoEngine:"या भाषेच्या भाषांतरासाठी Titvi AI सर्व्हर जोडावा लागतो.",lgNeedNet:"भाषांतरासाठी इंटरनेट हवे.",lgPartial:"{n} वाक्ये भाषांतरित होऊ शकली नाहीत; ती English मध्ये दिसतील.",lgUpdate:"{n} नवीन वाक्ये भाषांतरित करा",lgTest:"भाषांतर सेवा तपासा",lgTesting:"तपासत आहे…",lgSvcOk:"भाषांतर सेवा चालू आहे.",lgSvcBad:"भाषांतर सेवा पोहोचत नाही.",lgEngine:"भाषांतर सेवा",lgDelete:"{name} चे सेव्ह केलेले भाषांतर हटवा",lgDeleted:"हटवले.",lgNote:"मराठी, हिंदी आणि English हातांनी लिहिलेली पूर्ण भाषांतरे आहेत. इतर भाषा ऑनलाइन सेवेने स्वयंचलित भाषांतरित होतात, त्यात चुका असू शकतात. ज्या वाक्यांचे भाषांतर उपलब्ध नाही ती English मध्ये दिसतात."},
 hi:{lgRow:"भाषा / Language",lgSearch:"भाषा खोजें",lgCurrent:"वर्तमान भाषा",lgIndia:"भारतीय भाषाएँ",lgIntl:"अंतरराष्ट्रीय भाषाएँ",lgFull:"पूर्ण अनुवाद",lgAuto:"स्वचालित अनुवाद",lgSaved:"फ़ोन में सेव की गई",lgExp:"प्रायोगिक (AI सर्वर चाहिए)",lgNone:"ऐसी कोई भाषा नहीं मिली।",lgTrTitle:"{name} अनुवाद हो रहा है…",lgTrNote:"इंटरनेट चालू रखें। अनुवाद एक ही बार होता है और फ़ोन में सेव हो जाता है।",lgTrCancel:"रद्द करें",lgTrFail:"अनुवाद नहीं हो सका। इंटरनेट जाँचें और फिर कोशिश करें। पहले वाली भाषा वैसी ही है।",lgNoEngine:"इस भाषा के अनुवाद के लिए Titvi AI सर्वर जोड़ना होगा।",lgNeedNet:"अनुवाद के लिए इंटरनेट चाहिए।",lgPartial:"{n} वाक्यों का अनुवाद नहीं हो सका; वे English में दिखेंगे।",lgUpdate:"{n} नए वाक्यों का अनुवाद करें",lgTest:"अनुवाद सेवा जाँचें",lgTesting:"जाँच हो रही है…",lgSvcOk:"अनुवाद सेवा चालू है।",lgSvcBad:"अनुवाद सेवा तक पहुँच नहीं हो रही।",lgEngine:"अनुवाद सेवा",lgDelete:"{name} का सेव किया अनुवाद हटाएँ",lgDeleted:"हटा दिया।",lgNote:"मराठी, हिंदी और English हाथ से लिखे पूरे अनुवाद हैं। बाकी भाषाएँ ऑनलाइन सेवा से अपने आप अनूदित होती हैं, उनमें गलतियाँ हो सकती हैं। जिन वाक्यों का अनुवाद उपलब्ध नहीं, वे English में दिखते हैं।"},
 en:{lgRow:"Language",lgSearch:"Search language",lgCurrent:"Current language",lgIndia:"Indian languages",lgIntl:"International languages",lgFull:"Full translation",lgAuto:"Auto-translated",lgSaved:"Saved on this phone",lgExp:"Experimental (needs the AI server)",lgNone:"No language found.",lgTrTitle:"Translating to {name}…",lgTrNote:"Keep the internet on. This happens once and is saved on your phone.",lgTrCancel:"Cancel",lgTrFail:"Translation failed. Check the internet and try again. Your previous language is unchanged.",lgNoEngine:"This language needs the Titvi AI server to translate.",lgNeedNet:"Translating needs the internet.",lgPartial:"{n} sentences could not be translated and will show in English.",lgUpdate:"Translate {n} new sentences",lgTest:"Check translation service",lgTesting:"Checking…",lgSvcOk:"Translation service is working.",lgSvcBad:"Cannot reach the translation service.",lgEngine:"Translation service",lgDelete:"Delete saved {name} translation",lgDeleted:"Deleted.",lgNote:"Marathi, Hindi and English are complete hand-written translations. Other languages are translated automatically by an online service and may contain mistakes. Sentences that cannot be translated show in English."}
});


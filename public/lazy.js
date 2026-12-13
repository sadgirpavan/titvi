/* Titvi lazy loader: heavy optional code (all games) is fetched/parsed only when first needed.
   Single-file web build: sources sit inside <script type="text/plain" data-lazy="..."> blocks.
   APK / dev build: the same files are loaded as <script src> on demand. */
(function(){
"use strict";
const GROUPS={games:["g_art.js","g_arena.js","g_board.js","g_board2.js","g_carrom.js","g_puzzle.js","g_racing.js","g_cricket.js"]};
const done={},pend={};
function inject(src){const s=document.createElement("script");s.textContent=src;document.head.appendChild(s);s.remove()}
function loadSrc(files){
  return files.reduce((p,f)=>p.then(()=>new Promise((res,rej)=>{const s=document.createElement("script");s.src=f;s.onload=res;s.onerror=()=>rej(new Error("load "+f));document.head.appendChild(s)})),Promise.resolve())}
TA.lazy=function(name){
  if(done[name])return Promise.resolve();
  if(pend[name])return pend[name];
  const blocks=document.querySelectorAll('script[data-lazy="'+name+'"]');
  let p;
  if(blocks.length){p=Promise.resolve().then(()=>{inject([...blocks].map(b=>b.textContent).join("\n;\n"));blocks.forEach(b=>b.remove())})}
  else p=loadSrc(GROUPS[name]||[]);
  pend[name]=p.then(()=>{done[name]=true;delete pend[name]},e=>{delete pend[name];throw e});
  return pend[name]};
TA.lazy.loaded=n=>!!done[n];
TA.lazy.groups=GROUPS;
})();

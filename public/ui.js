/* Titvi UI helpers: DOM builder, icons, avatars, sheets, dialogs, sounds, images, navigation (back button). */
(function(){
"use strict";
const TU=window.TU={};
const NS="http://www.w3.org/2000/svg";

/* ---------- DOM ---------- */
function add(e,c){if(c==null||c===false)return;if(Array.isArray(c))c.forEach(x=>add(e,x));else e.append(c.nodeType?c:document.createTextNode(String(c)))}
TU.h=function(tag,attrs){
  const e=document.createElement(tag);
  if(attrs)for(const k in attrs){const v=attrs[k];if(v==null||v===false)continue;
    if(k==="class")e.className=v;else if(k==="text")e.textContent=v;
    else if(k==="style"&&typeof v==="object")Object.assign(e.style,v);
    else if(k.startsWith("on")&&typeof v==="function")e.addEventListener(k.slice(2),v);
    else e.setAttribute(k,v===true?"":v)}
  for(let i=2;i<arguments.length;i++)add(e,arguments[i]);
  return e};
const h=TU.h;
TU.$=(s,r)=>(r||document).querySelector(s);
TU.sleep=ms=>new Promise(r=>setTimeout(r,ms));
TU.clone=o=>JSON.parse(JSON.stringify(o));

/* ---------- icons (24x24, stroke) ---------- */
const P={
menu:'<path d="M4 7h16M4 12h16M4 17h10"/>',
search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
chat:'<path d="M20 12a8 8 0 01-11.6 7.1L4 20l1-4A8 8 0 1120 12z"/>',
chatplus:'<path d="M20 12a8 8 0 01-11.6 7.1L4 20l1-4A8 8 0 1120 12z"/><path d="M12 9v6M9 12h6"/>',
users:'<circle cx="9" cy="8.5" r="3.3"/><path d="M3 19.5c.6-3.4 3-5 6-5s5.4 1.6 6 5"/><circle cx="17" cy="9.5" r="2.5"/><path d="M16.5 14.6c2.6.1 4.3 1.7 4.8 4.4"/>',
userplus:'<circle cx="10" cy="8" r="3.5"/><path d="M3.5 20c.6-3.8 3.2-5.5 6.5-5.5s5.9 1.7 6.5 5.5M19 8v6M16 11h6"/>',
userminus:'<circle cx="10" cy="8" r="3.5"/><path d="M3.5 20c.6-3.8 3.2-5.5 6.5-5.5s5.9 1.7 6.5 5.5M16 11h6"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 20.5c.8-4 4-6 8-6s7.2 2 8 6"/>',
status:'<circle cx="12" cy="12" r="8.5" stroke-dasharray="3.6 2.6"/><circle cx="12" cy="12" r="3.2" fill="currentColor" stroke="none"/>',
phone:'<path d="M6 3.5h3l1.8 4.6-2.3 1.4a10.5 10.5 0 005.9 5.9l1.4-2.3 4.6 1.8v3a2.5 2.5 0 01-2.7 2.5A16.5 16.5 0 013.5 6.2 2.5 2.5 0 016 3.5z"/>',
phoneoff:'<path d="M4 4l16 16"/><path d="M8.5 9.5a10.5 10.5 0 005.9 5.9l1.4-2.3 4.6 1.8v3a2.5 2.5 0 01-2.7 2.5A16.5 16.5 0 013.5 6.2 2.5 2.5 0 016 3.5h3l1.2 3"/>',
video:'<rect x="3" y="6.5" width="12" height="11" rx="3"/><path d="M15 10.5l5.5-3v9l-5.5-3"/>',
videooff:'<rect x="3" y="6.5" width="12" height="11" rx="3"/><path d="M15 10.5l5.5-3v9l-5.5-3M3 3l18 18"/>',
mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0013 0M12 18v3"/>',
micoff:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0013 0M12 18v3M3 3l18 18"/>',
send:'<path d="M4 12l16-8-6 16-2.6-6.4z" fill="currentColor"/>',
camera:'<path d="M4 8.5h3l1.6-2.5h6.8L17 8.5h3V19H4z"/><circle cx="12" cy="13.5" r="3.4"/>',
image:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="M4 18l5-5 4 4 3-3 4 4"/>',
clip:'<path d="M20 11l-8.5 8.5a5 5 0 01-7-7L13 4a3.3 3.3 0 014.7 4.7l-8.5 8.5a1.7 1.7 0 01-2.4-2.4L14 7"/>',
smile:'<circle cx="12" cy="12" r="9"/><path d="M8 14a4.5 4.5 0 008 0M9 9.5h.01M15 9.5h.01"/>',
back:'<path d="M15 5l-7 7 7 7"/>',
chev:'<path d="M9 5l7 7-7 7"/>',
down:'<path d="M5 9l7 7 7-7"/>',
check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
checks:'<path d="M2 12.5l4.5 4.5L15 8M10 14l2 2.5L21 8"/>',
clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
close:'<path d="M6 6l12 12M18 6L6 18"/>',
dots:'<circle cx="12" cy="5.5" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="18.5" r="1.6" fill="currentColor" stroke="none"/>',
lock:'<path d="M7 11V8a5 5 0 0110 0v3"/><rect x="5.5" y="11" width="13" height="9.5" rx="2.5"/>',
shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
palette:'<path d="M12 3a9 9 0 100 18c1.6 0 2-1 1.4-2-.6-1 0-2.5 1.6-2.5H17a4 4 0 004-4c0-5-4-9.5-9-9.5z"/><circle cx="8" cy="11" r="1"/><circle cx="12" cy="7.5" r="1"/><circle cx="16" cy="11" r="1"/>',
globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
bell:'<path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15zM10 20.5a2.2 2.2 0 004 0"/>',
belloff:'<path d="M6 16V11a6 6 0 019-5.2M18 11v5l1.5 2h-15M10 20.5a2.2 2.2 0 004 0M3 3l18 18"/>',
db:'<ellipse cx="12" cy="6" rx="7.5" ry="3"/><path d="M4.5 6v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6M4.5 12v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6"/>',
help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 114 2c-.9.6-1.5 1.1-1.5 2.2M12 17h.01"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
logout:'<path d="M14 4h4a2 2 0 012 2v12a2 2 0 01-2 2h-4M10 16l-4-4 4-4M6 12h10"/>',
edit:'<path d="M4 20h4L19 9a2.8 2.8 0 00-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
trash:'<path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13M10 11v6M14 11v6"/>',
reply:'<path d="M9 7L4 12l5 5M4 12h9a7 7 0 017 7"/>',
copy:'<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2"/>',
eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
folder:'<path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>',upload:'<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',refresh:'<path d="M20 11a8 8 0 10-2.3 5.7M20 4v7h-7"/>',
eyeoff:'<path d="M3 3l18 18"/><path d="M10.6 5.2A9.8 9.8 0 0 1 12 5c5 0 8.5 4 9.5 7a11.7 11.7 0 0 1-2.6 4M6.5 6.8C4.5 8.2 3.2 10.2 2.5 12c1 3 4.5 7 9.5 7 1.5 0 2.8-.3 4-.9"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
heart:'<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0112 7.6 4.3 4.3 0 0119.5 10c0 5.4-7.5 10-7.5 10z"/>',
din:'<path d="M17 7L7 17M7 17h7M7 17v-7"/>',
dout:'<path d="M7 17L17 7M17 7h-7M17 7v7"/>',
flip:'<path d="M4 9h13l-3-3M20 15H7l3 3"/>',
play:'<path d="M8 5l11 7-11 7z" fill="currentColor"/>',
pause:'<path d="M8 5v14M16 5v14" stroke-width="3.2"/>',
share:'<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6"/>',
block:'<circle cx="12" cy="12" r="9"/><path d="M5.7 5.7l12.6 12.6"/>',
pin:'<path d="M9 4h6l-1 6 3 3H7l3-3zM12 13v7"/>',
timer:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',
finger:'<path d="M6 11a6 6 0 0112 0v2M9 21c-1-2-1-4-1-6a4 4 0 018 0c0 2 .3 4 1 6M12 12v3c0 2 .3 4 1 6M6 15c0 2 .3 4 1 6"/>',
del:'<path d="M3 12l6-7h12v14H9z"/><path d="M13 9l5 6M18 9l-5 6"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3"/>',
dial:'<circle cx="6" cy="5" r="1.4"/><circle cx="12" cy="5" r="1.4"/><circle cx="18" cy="5" r="1.4"/><circle cx="6" cy="11" r="1.4"/><circle cx="12" cy="11" r="1.4"/><circle cx="18" cy="11" r="1.4"/><circle cx="6" cy="17" r="1.4"/><circle cx="12" cy="17" r="1.4"/><circle cx="18" cy="17" r="1.4"/><circle cx="12" cy="22" r="1.4"/>',
phoneplus:'<path d="M6 3.5h3l1.8 4.6-2.3 1.4a10.5 10.5 0 005.9 5.9l1.4-2.3 4.6 1.8v3a2.5 2.5 0 01-2.7 2.5A16.5 16.5 0 013.5 6.2 2.5 2.5 0 016 3.5z"/><path d="M17 3v5M14.5 5.5h5"/>',
text:'<path d="M5 6h14M12 6v13M9 19h6"/>',
volume:'<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4 4 0 010 6M18 6.5a8 8 0 010 11"/>',
mail:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3.5 7l8.5 6 8.5-6"/>',
star:'<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.7l5.9-.8z"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>',
moon:'<path d="M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z"/>',
download:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
sticker:'<path d="M5 4h14a1 1 0 011 1v9l-6 6H5a1 1 0 01-1-1V5a1 1 0 011-1z"/><path d="M14 20v-5a1 1 0 011-1h5M8.5 9h.01M15.5 9h.01M8.5 13.2a4 4 0 003 1.3"/>',
group:'<circle cx="12" cy="8" r="3.2"/><circle cx="5.5" cy="10" r="2.4"/><circle cx="18.5" cy="10" r="2.4"/><path d="M6.5 19c.5-3 2.6-4.6 5.5-4.6s5 1.6 5.5 4.6M1.5 18c.2-2.2 1.7-3.4 4-3.5M22.5 18c-.2-2.2-1.7-3.4-4-3.5"/>'
};
TU.icon=function(n,size,sw){
  const s=document.createElementNS(NS,"svg");s.setAttribute("viewBox","0 0 24 24");
  s.setAttribute("width",size||22);s.setAttribute("height",size||22);s.setAttribute("fill","none");s.setAttribute("stroke","currentColor");
  s.setAttribute("stroke-width",sw||1.9);s.setAttribute("stroke-linecap","round");s.setAttribute("stroke-linejoin","round");s.setAttribute("aria-hidden","true");
  s.innerHTML=P[n]||"";return s};
TU.hasIcon=n=>!!P[n];
TU.addIcons=o=>Object.assign(P,o);

/* Titvi bird logo (kept from the original design) */
TU.logo=function(size){const i=document.createElement("img");i.src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAABCC0lEQVR42u29eXgT5do//pnJJE1T2ixNd6Rge8BCEZFNpEBZStkVRQQXFH31HD163I6AnqOAxw15QY7bcUMFRRZBBQpSylYWK7sgbQVb2wJtaZsm6Z5kkpnvH5OZzCSTrRQ8v/f63dfVq232zOdzr8/93A+BKxOCpDIVjPOsU3RbFEll3qgkXaNYEIOSjW09G2hjMoAUACwAgn9gO1KEJ5E6Ja6mMESPq/r6ZGtb8M9AX4ayhfa5nWZqxf/y16g51Wg5V2OKsgI4SoA9aHeUHgfQKHqswv14ptMAdv55j5DAJy4AIKnMCCXpmsCCuC3Z2Da2gTb29Aaa1Clh6N0dANAaPxDRA6KFF1MlDuIu4hAd/luEOWYN6XEjWjtHXP1JCgDg6NgMANi6IxqJsVtQajVAYb4oRwwAqFPCcZgAu9XuKP0BQL2ICIybDFedAAoAPPAJFMk8lmxsm91AG/uIAe8Xp3LV9UohiJxRUCUOIsghOgIAdCndgr6Btbr1DwHd5PAFk7YofMnRxCCpqb7T5Oh1OdbntozkDu6PA04UaRgAYFu37GB/1m7H+d/bWAAkzdSK8apXwrHVyZD/Zpxnz3pjc1UIQFKZlNvcqyJUGfMdiHhSo1XE89elV1wvpnzYVDJ6QDSpnjYOY5TcxTsVH9lpsOVAuVKRA1UOZB+xcNc2iWwMGXhe0wPJ8HYy6GMKiW9w9Mhe9vzvbYzbMvBfwqGEY63DUfISgGoApNsSsF1JAML9w0SoMnKTjO3LG2hjP7e2O41De5FEzihSPW2cXw3ngWaOWeG4fAItp1vQrf6UcH9CRTUAoJRmr9x8W2n8t4kG1ZL/3VYSANCzIQE61WCoJnRgNHtX0NcqKMjDydqtbJnK5qKZWp5h9SrYX7U7St8NxxqEQgCSDzJUqr6LldrIRe7gzWkc2ktB5IwieG331nRrdSts2/aALTgA8/lLUFsr0d7kwv8vAOhyv3elJhmQSU+FTjUYOTlTfe4f44jCPlWbLBGUcGx0OEoedweLQUkQhACPkMAnDAC9StV3nVIbmduOFIbUKRH713tkNZ4HPf7jdahoqPABXKNVQC4LCEd7APzfJZIMMfpl5OKmpinIyZmKMY4oyX08ETY2bmQBuGimlko1Wn67UB99L+M8e0zktsMlgAf8nsmp+VX0gCEAaOPQXsrId5ZAl9IN1upWgQDW6lZ0/G0R2o8eEsDhwQ4V6K4WPuWio5VA04X/E2SYYpyLu6Ys9iHCthP5+LhsP0qV551ua2AhGGduMBIQgcw+SWXqe8S35F+MGjyEsdK0euodyrh/3i4BnwfeVFAYGHR92hXn2Ax9+epcaD/k0GgVnu/RBQRSkknyOPume0GJcG/yO3h99N0+tz9e8Dx+b6xxlalsCpqpFUjgzx0Q8qRgQVL9DT3iW364GDV4CACnKmsa9af/3Cd54OUPt6DttdfR3uSSXixvwLUqsGRc4GCEaQCaHGEXXTpDCmUL7bno2h4gdUpkKKWXorjB4Qu6tgc0qO60+/FHgJDJ4EWE1CQDno9eiWmDciW3v1i4ASdrtzIAyFKqwkIwzomM8+xRcTwXgACPKIBPXCpV3wJXasZ4ALQqa5ryT/+5T1brxcCTOiVXcfMCnIiRpl1ss/8LSFiqrzoBSJ0SqqxpmDuIC1pt0ydjvEM+c6D37cShH604emQvisvKpNahC+KQYKSQJYQXEaYY5+KDnGVyJHABUJRSFfUE47yRcZ6t57M5WQLwvkKl6rvYlZqxSA78sgo7rr/zAe5iaHtIgGf1KRLAWYorERDO+tAI0GYD4Wi8auArW2guHuiZAWO8TXIfX51UJQ5CXY9EKPUu3BXFCMS4+7puqChpwNJ3tmBD3qouD0KvlAhTjHPxvnE5iIGMNwmc7YknqRpTVIHDUZIrruB6EYDT/AhVxnhKq9ll0/VkDL27K/iADwDKKuywT58LpqpcAB/6NEHjiRiFALpEq0UE+CPA500+mZqGB7LGQTkoFlkTc7BbJS0y7aNdqK1Ty75GUoINr7GMQITFby7B+u+Odn3gGi4RRCRITTKgUHtOQgJ3TOAspSooFeyL7Y7SJTzWYgIQwCMESRVRPeJbfrkYNbh3hpJgmrd9Soqj/OqJD/uAz+pTBOAjEz1mtOOy0ocA1xz8pgtQkknQjuuNOybdKgE9ENiBKoMpvR0CEdatbcOy/31E4hr+aBL0y8jFdvYrCQmmbXiBpdkLbClV4SIYZ3/GefYcn+UpRNrPqKjYhda4AXcBcLKP3aMwjr2Ry+tbHOj42yK0nTzFga9PAxITgcQUICoRkckqKLsx/xXgK1toMLZqQK3FvJl346n1i5A7KRvn+96ApTYlTtdTOH2RQEujAoSa8AGZtbM+twMAoSbA2lm0NCrwvZlClYbGi8Mjcc+s23Gh6hec/bW6ywjAsK1QENF+71cQ0VAQ0WBYdxldYeB+GAsaTOX4DXWY3DwRRBJXVY22u4hj5tNMHKOnrApTb5er4StgEAGcZPkSL0gqMzZSH3HOpuupN/TujqTNywm+fNvw6vewrV3pAV+rAnSJPlp/NcAPJRUU5/vGob0k2s5rOq/BpJaUr/OL77O4EFu/Cy2nW4T7+PigVutxcff1c+GThAgAwANzn8D6jesAZdo1swSBrMF7vddgKjlJsASPffMhKlwHXaVUhUIF+1i7o3Qf8IiC4AO/CFXGImdq38UAnCk7V1F8tA8AFzOywwafJ8DVBh8A1FPvwPQROVBPiBFu+/qS0v+Cjl7h8zdTRUB9ZAPSjuShuDTff1XS2BvM1CfhyLkT0CvwxZ9suPu6bmgxu/DE00/9V8UFlTc0cDgMZLDngBkra5e5aPaCoow6t9/hKBkDPKJQsEw9S1KZkd3j2j5qViXrVFnTiJQ5gwXt7/jbIrT/XgUy0QhWFycLfsdlJZytii4Hn2xtAyFKz1hGfuWQqS9DGUHhVHx/nGkgceY8C9bKADYWTL0CbBMh/BARDJh6BQiW+2zMOQrs1x8CHz4J58m1aDCVC0DfOXUCMvv1xzNPPYnY2JG4oXcc2i2XULd3LdhvlyNCmYrN6kz8KdqGXjYVXIoOlJ+vQ0PdMc4kXyMrIHEHvEtgLPgNdZiiyQUuE7j+FjXONjaSta3n2DqypQdJGDexzM56CgCrJF1jLkYNvh4AE5ubLaxN2rbt4Sp82h5cmkfGATKaLxf1dwX4ofp9pqoctqqVQN63MA7thdb4gcJKY2v8QNh6zwb0rPuxnJViQEF9ZAPn2rwi6ZeXvIHbps5AtMFD6vvmet7vqzWb8O2Lh7H9iyehyXsXhxbNx92PzMChN63o39+Aiobe8mki/z5huAmaqQ2JBEoyyccSbDetwSTDeEwlJwEAxhE5+IX42ZXhBFVGnXvAASxQAIBCEb+Q1cXdpMqaxnT/exbJaz/9/mrQlQ4wib2FaB9klBDweWs+4awHrM2Anb1m4AOARt0KpZoE3WRF++9VcP7yE6L+Mhemfo/BGdXfzWYCRB0LqAkQTQzw2T/g3PsawFiE11n18Uf45PMPceOAvoiI5PSgoqQB23/4AdHKOOjjuPr7jQP64u5nJ6JXjzRs3rAaJ37YiupLsci6VYctW05i1C1pOPvLAU4T6XJAYUC/9HSMGzsUzzz1JO6aakduGoHfLregsenKg0Lx47ytAEFES6zAwdIyWNkLhDr+gr6547pVFElldlNqI8bTVpqIHhCtELdEmQoKQaa6/b6osNMZfw/gqoCPpgtoF61BkKlpuG/PF/imjQSx2rcvIuLXOih23IF203mJXz+5ayt69ZWWqx+Y+wSKDuajqtYMAOiTnob58+fjvrkz3VaB+/3wo3/G518swNEjuahoqEB/GKAx9uYKSFOX4o03tdwLOrfC8toS5B8x41iTCxebeoXcwMNrdyBr4M8K3BnxAsZGGwEAk6/vRb7/20FWc/nmG0D+NpACkGnT9UyGLp1VTxsn+P7G/P3cC7pNPxGjEC6lHPh+pc3WpY2VPgUeUX2+X3o6Bu38HPtoF5g3zVABcCR5QFXVNsC+JtMnqPMHvieqNyM1yYBzZeV4+NE/S8AXk4APHk+ddOHd1+djynRWBPzPeHVXA9aW0yI34LoqAaNAAmUaQJdjs/0NjI1eDvYUiankJPwQu5v5vbFGoSRdo0kl6RoJgFJnZjDiNizHoW1c2TSI8Jovq/0i8MPN9UPJ92mmlrMATS7Mu/dRDNr5Ob4qVqD+FaldZSoIJG2r9gEfgCz4X63ZxEXzxjEAXY5VH3+E8xW/YdXHHwEAXln0AlrMLlF8MBN90jm/fs9MIwr398GUyVtAU8/CsuQVPDe6ABn/qfECv5MrxMFWDmXkrDJP8r9ONdjdfkyMJe1xSbfweS4vhtMNXFuVV6Uv3GCvs+CHKhqtAv3S0zHrg+1wLbkfa9YqoVzPpT6C5p9moVbXw1o/2+f5qz7+yAd8AFjx9rcgjUMB0z4AQMHu/ZL7q2rN2JL3neS2+fPn4940JZZ+2A5avR+K3QXYPIHBxO9tHuCvEHwxCQIRQeImlGmoqjVjb4tJuGl4Nx2pJHog3dlnAJWpNfQopVmoEgcJ5a/G/P2chum9wPZa3PkjwaeZWvSO85j8izsoQM/CPpz7jGSME47TRjAxpI/P50umvPkWS0VJA0ppVvJZ1m9ch1Mnj+JcWXnAz/TPCXFQ5zXAdCQOC3c1YG25DYCtS8EPNy7gZQ9bgLGYwylO2xAC2A8ACVQpzSYxunSYB8QRRnBM7VZ/CiYZ8x/qok4o4Ifr7+XW8ovLylCcPhJkahqMvbsLjaXN2z7FxY1qEAMYZG69H8Wm84I/5OXZZ+4IvIlED8ECAAgIfkVJA249tQQA8PS/gLXlNTIfvGvBDzdVtDqOA24CjI02YrPdid8bwVIAUtSZGTCqaIJvwe74jfRZvhWWeAOs5Yej+XK7ZsJq5PCqA5iqymGiy6F+8F3wRj32lxe4wEzm4o8YPFr2PXr1jYPxTwwaTNf5bZfqk54msR6L31yCW8rMeLtWg6pa+pqCHxIJlGn4vbEGMIowtaYBqCFIxirtwzacbgAs5T4tXH4DvSs0+1cKvndEP2vJnaitU0N9fj1MOz4T0jHvYo8x0X+lbuntwzjCD35c9v4tG7dL/n9v5b+hHjMUG3rWYs0dsUhNMgjvcy0lUGxQSlVI4gB9POffSVKnJMQBYKfkKmq+soUOCXzQ5Zg+lttilnDhMhLyF3nA99JCuSBOLPfNnYnZhlJAlwjj5Ie4bECZhn4ZubKBY7RBgZnPbcK79d0wJCECO29XY80dsVBH6YO2gF8tIgST4d24bXg+21Ycl09cVfA7E/SFlPoo0zD5tTfxD9oF6tnRaKCNaEeKbEs5ALz11ls+5V6xrF7zHnLWbMIRezIw6VYMi3DJBo1C6nzZjLXlNNb+pwY/DbdjyE29sHthL+xnB+OfLxegqrb8mrkDfwrSHnUMwCTPJSN6gGKIHsLmTACSJdBQgA8X9FDAF++gDQl8uhyzZ83BbpUSHY/9EyZ6AEidEhprpa8vdmvjubJyjB53Pwr3fOmXBPfNnYn7Qry+h48XCn/fUhSBlXYzclGCwQAO/etm7Gdj8erS4zhXhT9MilqtiG+kMLSXE5q2IQD2eyyA3z14bTYgSt0lGh8O+OEUPDTG3lAtW44dj/3Ts3hVVY72QLtwlGkoLs3HiFHDJeXdzkiL2YVXFr0gue0/zSl4+3sLsjQtwK5C5A6IwcCbJ+Ci9UTY/YSdbicPQSi+zs9vmvT2CYSjESxifW7rbGk3FLMf1hejy2HTTcCOx/6J8d06kPP+fO6ijZnoec8DBFyuH1Cwe7+ntk+XA8o0obxbsHs/csZnY8Tg0bLFoUCyJe87Yb2AD/5uzXoUn3+xAFVuk7+2vBxA8IaRUHL6QI8N5dqJg0EqlDfiAWdVsVcV/JCCPS+ZPWuOANzR6Ej5nr8bgKSEyRiTOw2jsRy2Xc3Y+91bMO34TLAg6zeuw/qN66Ax9kavuF7o398gifL9uYl1a9uE9QFe/j7xdRxuKww5FeSBpKOVcCkTJffpXSO5P7y2ozP4Xfi7VfS38Foy19FSb/HsKQ6HAJ2N8K8a+HQ5+mXkYvPafwMAXo+NwRNtJOh6haiBU+Fpf7e4UF2pwFf881P0SHlnCWbNmI8jL9+KqtrzkoyhuDQfxaVcq/XyXS/6Bb+ipAGPL5gO780a48ZOx4JnVoSk7WLQY10jhfWhCOMtaBysQiuAB6N8m1e3FTbDbvoJABDTdL1ACJ4MciuDvHQzJaLVeNlDgFptPEgLCVzDcSlXIqs+/gj3zZ2JR+rs+KaNBH1JEXhfv0xb2MWCCFTHKJBy8DRSRw5AVa2nWtgvIxfPPnNHwLigoqQBt82agnaTNL7IpLndvO189TEY8N2i4FLFQj3ofsyMUmP4YBXIUSyGtnQEdEXvQI/Ksu4oOmJD0XEHR4jyregmsgqBSCCxAElN9ajTJl4V8LuqyCPW+qPRkdD9ToO2KIMDb5EGXEwzBTLGCTLGCaaZQvURgNx0Dqkz+2D4yKGYmLsPUyep/Wo9wK0WPvzXt4Q4QvwZJ067FUUd2/x/D20PruCuTxOAv20khVcGAb366sV6KhtsimsPPdMV6JkehTn3RuEd6LFu7UN4cblJIILYNQTa+3/VNL8rizyzZ81B4Z4v8XpsDB6q1wSf8mFxScBnmikwzZT835U02uevwKmTRzF8mDqgv39g7hOCz5cUmtx+frptBtqLWL/gC/sp0gbj7qfn4fTTFL68Py7swLPF7EKL2QVLJSMQY869UTizuztmPnQfSFyPbrjeEyj6sUbUHwV+ODtjZ8+ag9Vr3sMjdXZJty+pJcFUumsGekVAredXCPm/hc/tvq2xzyRo2p5Fn8x4SWDJ5/cFu/dj694TPsBrtArEKU2oMumRauTayzTDCeDzIODfmY0v748LC3BZAGNYOJsJWJq5a6LvqcA7b+sB3IdNn30FBHEFlDHexsUA3iZZf5X9fdMF0CEWeBYvXITrv6vhevItHsCdhdxMDPImT7DHmXgp8DzQssEp/xiLC3W5S4AvnsT6745i/XdHodEul8w6uE7nAeGilQO+m24ImF97IAOAso5bYPJrAdz9FV0Fvqzhq2Sg70nitZdi0LrFgB2N1wd0BeSVgOsv1QvF9CMM8Medo1FtTQBTRYCpUoJppqDauBHq8+s58C0u4T5e2DMKEJWsxN97a783Efg1EY1WIfQY9kkFUo0WXKdz4aJVgYE3DwWlTMf0sYPQTTcEAHB9bDJuTpqO6wwcycaNnS6v/VoV1DfchVcGdQ3YAOBsJmRJEG1QIOdft6O7s5fkvkavUIk0OXrKB1KW8oAk6GyRJ5yAb/HCRcjYoIfpBwKwECAqWajPrwde4gYjOGbNEoAnKt1aZyGgzDcjom4j2J4EBzxPDIvXxbIQkh++DC5uHjlXBQwfmSuA/t7Kf6N/f4Pw+y+3zMDEabcCACZOuxV7Dpjlfa4+DdAl4raRVEB/z8cfPBH433JxibOZABXDgophZYk0dZIaNybEohuuD2ABrJf9RtE8oGRrm89PuFofTq6vMfbGgq0fY8BKJ5gKAo6kOET8Wgd21WyQee8iYvK7cOTcCeZnEhFF9Yj4tY6rUzQxYL9/D7Zfv4FtGEcSopIF0cQIv8XA8/9H/Frnuc8t7abzaG9yYfaMoVi8cJGkIDQxdymiDQqMiBqN6KzJGPHoDNySq5JovngWEi/q7npMzY4M+N0rShrQYnYh2qAQfkcbFKgoaUCjWUoEKoZF/R4nLlT5ksDZTCDaoEC32yb7vIfYCpB8Gni1CjxhF3rocrz7+nM4vIJGt50HENe6EOyq2bCvyUS/OBU6Hj4IR1IclPlmsD+zsNnihY5fdtVsEEwDiNufAFHJgt3H3c7/sFpSAJ4nDf/bnyxeuAjGRAM2r/VUA+fcy+0PmPDcHZg4IhL9BlIYN3Y64scFj6mHtnT4Nf3av3yN/sP/B8Yb70ZFSYNAggfmPoEbhk1Bn+y78dWaTcJznn/xc/R9aCRuHnUrtuR9JyGBtb1RMoPQX4mZhC5RsuHRdskSMvBdCj5dLvj9Qz9a8dGnuWi0LEfcDxeQ0aiAcfJDKL7/KzAVBJgKQgAeAOxFK7mO354ZiOj7ONifWeA0dzH4x9lvSBAAZyoIoVvYZosXHpN2RNo9u+r9+ejVNw7RBoWs2e6ZroC+J3eB0+6KQLRBAXJ8BKJ2KGQtAcuM8fH1/O8ted/BtW4DXIbroGyhsfjNJcLt6787ygHYdAEr3v4W0QYF6vc48fnajyFuZJWLBzCK8okDwqoDiIHm/+7McIZQAr4vVl3AUsVKjCyYjs/i81CZ9hOeT34XZSobIu5/hgPWLcb9m6A4eR+IjfHAb58C418Be/1iOOqNIJsZMDEk1Op6EKdeFNxDxK91AthiAvEWRLwpdPasOZ1aIRw6Xi0ZYyde+SPIfX4DPoWCW6fn5wRHam6S3M5fQ36NguzX3CXpO9XVpj4s8IWy63wMj5yGnxY2YQ/aMG4U9yX3HDChkGVxg3Mcfn3wMURF1wv+uREQRiWrH3wXLDMGjnoOeLKZAYqXw35+EyLmbAHfHu6AEYiBQBCx2Es+EOKP6WMHCX4/nFSNdxFb1d/5VgndcjQ6Er1knjvn3igUHpyGo0f2YuiwsVj493lCILfq/flY8fa36N/fgMULF6HF7IIx0SDcDgDfvPi5/Ac74AyfABxoPa54Rl8wzV/18UcYHjkNe/ZuxWv5m4SxZ+wpUliyHE0QGJ04G8/TCUgxHefuV8wBwV7EGUUhtxx8yYLYMwdg6lkHorwa7G+fggAQMfcsbLZ4pJy9hFr31+H+TuZIwmt/vAn24xwB3n39OWTdOgM90xVhf2dLJfeaJ1n5DX8dJSbk7e/A3ffLl3k//PB/0GKeJ/h+iBpTbps6wyf1u23qDEwZ5dvdbG1vhE7DLeHvK7CBYC9em1JwSODT5Zg9YyhKPjuI9iIWzz+zEADwj6UzBfABCHvZeFmmHIOnk55H/8Sb4GQO4wzzGZRkEvQRc4HC1WisfxzE0SXAb59CY+wNYuJlwR3U9khG0oUaEKefkbxm0gWufdu+40nB7N82dQZiDeE3hIgDr6NH9sqwg0urtxx0Bn0d71qApZKBs5kQfgLVAISssyeJ4lNOOLE7YMWVuqbgA3h33ocYN3Y6nn9mIaLH0lj29nJE7VCAfY2UbOMUNy3wGxsOsYtRVWuGPmIuktNOcuCVbwVwWJJ7M1OfBC5zANtNP8GiOIga01HE6p9DbY9kCfjMxbdBmPahX0Yu3lv5b785dzDQnM0EmOIYRO1QcDODxOa/6QKg7QHCUg3br9/g/i/n4Mv748Iu+oQiYu3/aE0LztQ14pLS6fdICUoyKcPiuuKJm3SAbVxLpz3LpS/PLMSyt98EACFi5keZCIUUt2y2v4HtTRzAsfpX8UByNlebhw0d5Sthsa8BlGmcJQBgYQ5ze/6xEjWidrDkvicF8A0nv4WdD8zql6JPehq+/ebLTmk9D775GB3U/8NSDgLAhs37MTV7kjBZJNxKXyDwee1ft7YNmzbvQgp7MWApmLra41Z5mT52EA63FWJE1Ggse/tNSark7ff3sAU4WbsVpVQFMpy9cG/SU6AwXnjs1sY3YWk4DCWZhNh4zndbFAehMF+ULnzQ5dAYe6Nj8AHwNslw8ltPQaT+cfRJT8OWjdtDNvvegDmbCfeF5xYg/nfni/6vD18SNtfi/id/QN6d2fhgiuGKgK+xcIqjibDAmGhAtEGBdWvbsO+lViQ31qFUeT7EIPBKtD8Q+O5If0TUaKFSJgafB34PWwCr4zi3gwXAzUnTMRTjMZogUMiycGI3NjZuBAC4DNchWf+NJ7gqXwkFLvq8L5k0Bx0D3hZMvr18KyLSpqOa2ACieClSkwxY9+WPMCYSQlnVO6IPVp+3tjeCKebA37N3K9cbGKgTyG0FWAB7/rEXj2Msvrw/DpVlLsQaOOCbnCxiDazwtz/RUgSS9SSoGBbRhjgUn3LizAtN2Fdgw8m6DbhEVQSEjSWu87UARlUlTF3k7/ulp+MvtzwvKZHy4O85YEZ71DEUtVphdRyHTjUYOtVgPJ+cI/H7y2O24/zvbXAZroNeew8ijLd4UjfTT2CafnK3T3CrXrT9EOcu4j+AecAdAvB2bTwi0qbjsmUZiNp1mD1rDpa8/G/EGoBGM6ClwluUcTYTqLEwUJd5BlMt2LYiuKJoewgkABKE0rCWIuBs5sq7seA+U6zBux3X+zNwFuDMYTuKjjtg2+JAnnM/khvrcImqEEx/IIwo3yNaegIo7BT4Gq1CaKjMGZ+N4ZHTJKCzp0jsEQV3mrYhGEcAiJCC/svln0GzF0DeoMDlxttwT2w21Lep8EWbDRHHHQL4XE/ALWCafoKFOcz5XuMYJMcvl/h6j9ZzW73mPbgUC/8+D1qKQKOZhZYiZBdZvM2xWBvbWhioyzwkeWXbcwHbwOSkdeIoURzgec9lqwh8uY6zaNNGx/g8z7bFM1S7QGeD3fQTkhu5knYKexEXlc6QwO90DOBP83vF9RIKElE7FEJKt6fF5HfLMgAfwKcm/p0r8GRzLetftNkQW9iMWBHwgh+3LBeCrtj4DxBhvMXnMTW/3QXC7Yqe//snmDpJjUazB1ABWLPo5DZJLCo1w20tLNRlLhx1ODFURWHP3q3cNBE+6ORJIBoKpdEqMH3sIKzfe1nosP5IBK6+J4nKMhdWvN+MTZt3Cbdv+izwOg3TyAF9ifJtAQtl7YXyXhMP5AKCbdooLitD34dGYop2BHeowcAogQQABF8u/QDjMTDRHeA1ST/RtkKu3OltBi2Kg2BMR4ULrI+Yi8i0pyWWQfwYDvh9uLFvBKKiCTSaQyd7W4sU/DMldk/ZV0XJm343Cfpl5KJ/fwOm5DDImdSC7QV7sHlLb7gM1+GBIQZhUanRDCxbxeDLdZckn58zY4DWLN20E6zXL5zWeirs0zdCePHtpjXYvnqNcPbNxGm3ImrXaIwmCIyNnuOT4/PkEJs1SZnWncuLQedTP9K91t1RvpKLAZhaIfqfPoNr8gSAG/tGdBp0b+DFMmPJSJ/O4Nmz5gig02quFE0D2LNdw32+bjdg9Mg5WLe2zdPR6wU8vybAAd4FG2noclm0fWOAerVP0NKZDRsaY2900/XCdqcK279aBoCbZ5/KWNBNNwQ9GxKEx1bG1UkPaqh3v3egXbV0OSwol7xf77heGDrsUagi78TwwZ4dT97gywEcSOTAH6qicNfr8ySDIzTG3vjojYHInsGBvr3dCrQDEzQ6n0zgwTdfQWzTzR5NV/g/XbQrtoDJCcFe9BDAu11Kg2pub10ovXsiUDTG3rh76lK0jbgNWw46EbvzAKC/2d108hNqzL+DNpWhGGUeZpo8frJfnHupJC4dQLr8ituwsZ46fuSdAABdstZz+GIAKToitS48OfxpuD+56/V5ktXD1CQDjhxLx3bmS+xq9zxugkaHXe1WTNDocPgwI0mbG1EuVOjESnatDr2TTQPRyVO5NFoF7p66FGP+MRt5+zuwocAAspmB+eY7hJIsqb0FMbhFNhqW2/0iJ7pkLWRP3IR/8M8abWAOECFrdzB5440xPiNjXn6dwnbme5/H7mrnjqDdta0bqmrrAaVetnbSOz0d/fsPxZQc35rt9gISv/xi9pzC5m0ZO7nlXGIBrkRmzxiKya+9ibz9HXjgUzVUtS1Qq+thA7cSZzf9JMnfAXBpmaMR80b8CcB2ODo82hyw3FnTFJbG85tDOyOlNZESkhUeXIe9+UslG0EBbjQcxl3CsTrPQs+QBOml3bOdkWYJ7t+zZwz1iRe8JWdStttHpKPgh2gAg7G9gATJFPC+Gl9v0Qadn+B9lmhACxCK9EtPx/N//wTkKBZzd0eCqFSD1ZJwIA5MBYGUs5e47OrmO4RqXA39AfQXHCDsawAAn/8mfsUFwubMocPGIj7tIQno3kQohVbGElyZ8KB7v+7O/AWeVM9L7PdfxLE6z9VtqCFwDE4JEQTzL2qAeeQfVvRO2YJd7VZsZwC0+/tU3wvuJNu9KpztWR1GVn81rnpDiLc8uuIFZE3MwQvHm1C9mwvoWC2JiF/ruGVYsKjO5E4LV6vrQf/4LGqqynGjazTOKA77fd1203kUm86juDQfGuMqaIZm4c7UF4WgrrQmUiCE2BoUHXf4uIewVtGE1/LV+g15q3zGzIl9f1zyJRwoIZChA0qtQIaOI0FcMotjdU40L+2BqlpP5rPq83hg3Gp8U+cEKnytRTiS1V/ttkjmTrkCqjNav2Drx9itUuLBQwDTnMD13VcpuSZNxEMdzxUvbPWHQBzfALtpH5QRWZgT9xRO1m4NeWZOu+k82necx0f4DPvT03BrljTC99ZWOUshJoW1pkn4X0we8e1i4H889HHQ2YCuCdU4UMK5mFIr0LwXgKhHo6GGwOZNUvCPZVai4RSBOG5xUuI6xCImBp9J8AGlFPzOxwGUT598CL7+HwSJ6kOQbMKIqK2DoxfXOGk7fQhRx1eAMJ2HMiILMRGLMTV2Fo7W/g2l7O5OfdBzZeU4V7YAwAIcysjF0GFjoYq80xMLJKsEQtSXf4bPv1ggDITMyn4fumSthAwSwJNVADpQeHAdqn75GVv3nvCr8d6i2JUCjHXPJ9wLxIzliMARgkDbwhShxHjnlg4cS67EgRICo/qyAkHEEpfMyloEPpjkZfhzjbhUG4lr1hM4795HMeYfs/HC8WbUMrFIIhtRbU3g2q/dfp898RE0P3/Faa4yDf0Vi1CjTcBUKhvHtc+gtGY3ukK4/fv5PjEDnxbGpz2EeQ8Cn+ftRHFZGSoaJkMzNAsPD1+KjOQOlNZEoiKxEVGHt6C+nOvgqWio8IDuruJJbgsizXt9/7+0OlIAv/sDHSi1cqQAIFgNgHMZPPi8BAoohz/X6H7tK59DSIUD/oNHlUgiwYFfkejupq2Hfc8HYE/nu4+M5UqzpPYWNBpvwbKmSCyPeTrgMSzimXpZmhawAzntJE5xZvo40QO2NotP9O0dM/CBJF+USVWaUAU92pGCXhXVyKu4D9/TZUHNOt9Df/fUh7kEs/1nv6Niq2rN6L5XCrxiVwou1XITxv81nAA9TYHlZJWEJDFjfd+XtwZ8ACkH/ivDEnGp1oyuEipQXs/vjPGAz3WcVFsToD6/njtfp6yMu2DuixajvQdTqWwAwOgmwi/4qUkGjBhBYlRqX0zJUMmvlsWViHJ8NYBkHKvz5O35p7m1gkPt0T7kaDedRxUAKPXoF6cSFY/GYuDNPwsRvdwwx6raQygu5dY2Vr0/H4d+vAnz52ejYPd+2UxAsSsFrgnVUOxKQZamBSPvycSUDBXUVCF+2BqDV150wjVBHnQ+dhBbAjnZccqF439J8VWCKxw7F7AQpNEqMPm1N/HC8WYkkZ5B0uShbXBdbEcNrkcsOVwYTzI9dqHw/NGEPPh90tPwzG0pmJKhAn2hCfaGMrSegACsuZLbdnasyYUhok0Vhp5Rbo3wlHWHTBBv1vCQQ0wMwMK5jLIyzLv3UWyrP4elt3MEnezcJXk94zBu0rjpCPdac78tx4q3v8Wzz9yBh//6Fn49wk0ILTqYL7FUExkWRNaDyB7JKci+Haew8Ptm95Rw7rbUXSloRrVfEgQC/si3UndypeDHkp71BUooA8sEgHdPfVgYutSYvx8J+YtgM+kRS96PiLTpQlNmd2cv3Jxwd1Dw75lpxEtxHUB7Gfbt8AB+zKvqeKg9Gt10Q7D2ZL5HQ2tZZGlawL9iIHJIiQEcq4vFS0UWHD2yF9OGjcXDf30Lq96fj/ylm4ABovX2rfzfdgxJiMC9aUqsLc0HcAf6pHIzgXPGZ2NRbCG6DbrZ62p55icRk8aDJfcgtZ0RNLaq1gysjkTqLgNcE3yJwAeFYlfgAf7qScAYoKP9Z0QuAix5q2AznUdr/AdI/hNX0cuxqpHn3I+JsQaMI3KE1bwxOWos2jUYVaXSsWn/Gk5gSJwKx+rsEtA5LYXEtM2elYuV74zG038zSEyueMbiWtBITTJwc/hON2OIVoH8SvmdzIaeUcjStGBtWRnnCuhyHPrRKrEWQ7QKCRHNIoId+tGKdOsIbN37E3LGZ+PVXQ0YcuSQ3/cakhCBwXEqdPtXX66UW+rAgaoSHD7MCETAao/7cU2oRt5egssovK5FwMpeVxGAjHGCsfgOilz/3VGA5gD482Nl+KLNhqm7OV+Q59yPqVQ2RhOEoPXk+AgOfNEXuDdNidwB3GP4s3Kkftvss4q48p3RoKlnsXJFNrbu7S0biacmGVBVaxZIISGEt7hBFvbpKdO408DLaQGEteXSz7HWa0nmrDIP7SY9Dv1odZO2RWKxhPc93SxYKewqxBCtArnDDBjtJoQPGQCOENKOlGsCfuhZwINLAXDjymxwoEBnw1SrB3wAIMdH4MGvcwDaG/wYicZ7Ts+Q/7K3Z5tBU1z7OK3ej9uzNfh6k3StfdmEBuxnY3H/Ixt8IvIqmcxC0CpjCjbkrQLochSXloembW6ycM8fIPwtfp/uD1Tj1FhPEDfZnAoA2PuqBU+ftCG11oYsTQuGHDkEQ88ovJQQ4Z8M1xB8aQzA769vcvh09Hov0uRY1QL45PgItBYdwhOr50oec2+akjPLMpF6apIBR069ju1bCbyy6AXJl/96kwmAEUs/bMeubd3w9aZ6CaArVzSBVv+IncOCL5r6XFTTPv/ldvhf4ubJokE1ikt9rRHvz/loPi6zkss39lGYmH8//vlyATdIGjRSazXI0jQI1uGlYQbgdqBQMwqaimLsJAmc+Fkrn/Z2Enx/M4KuI0gZCyAaHQtlGrKy34e4GZE39cxuO8jxESgoyMPamr/5gM9H8nKmvqqW0/Ipk7OxZxeJqk3SjzApdxyAbZgwrRWzZ82RHN2m2F2A7awea8vrca0lUFGIXwfggzh+HWBI7pc4Mul2DBvyE2c5vN2W2zoADRiiVWBizyhMvNHqPtI5Fvmnm2XT3M5KLBmGC+iXno7h7SSKNAxsWxwYk6OWmPxlRx9DcU2+TEGnxa+PFy9iHH+jAJNy78CJn48LQ5defSUH2TM8c/aWfbAFSls26J28ZSr0LK3+l0jzXiDuCRYABzwfxQ9JoLiKXsL3ePn17nh4nryVEhMCJ+WO2TNfkfZ3OgYYOmyssIYsBl9O68U+l/Pz5qDm+ak8I1asbEHOpD7uW9NBq6VDFtV5NIACKESfVLK0+l8gil0pwBOXhFKuuKTLV/ImTGvFPTONbhcXDoJpV/Xc4YAEuJnQAqxnzEhBQR7WNvzb72qe2Ez1SU/DwJuHyj6ON+mHDzOg1ftlH8MBz8kP7vx8SEIEjtXZUVXb6JM5APAZ4xZqHf9KparWjLz3CEx9gvWqPzgFAuxqt2LcCiu+3qQKOwbpKjLoY/XickVwAnz403cYOqwJ9XnF3AbNIMu44gGLwSZfCidzQuNZ8drWDXu2M24NV6OBNgr7DQCgP2UAKGDVx9mSg5/483+8t3OZLpux+M0lfhs5ulIurY5EHjqw5F/+dxZP0Ohwz0xNUCvAK0/O+Gwc+tGKjnZ36drfptMQtT/saeHFZWVBF3H4D7xl4/awxp2uXvMetu49gX2PcpR8qYhFN91ADB02FmNzgdEj54AcxWKYPRKxhvC2bPNkiDbEIWd8tiwB5j24FAv+dhsOHy/Eky8u7xJrcWl1JF7ZZcDgD6sxeaD85x23oiagFeAHYcPr1PKc8dny84nDEH28HwvAF4JYLRnYB8lYgNQkAw4fKAobIICbxvHaW29h4M1DseTVpUGHNIcrlWUuYYSKN/gffvg/7mPiPGf/dpU7qLotEsdFVb5RbdfBfv9FYKA1oBXwBh9ex9e0F7F48vO/XLtSsF8yiIiQv/3HToN239yZV3RUSyAp/8bu07rNuykefAQ5Q/BKicBX+b6GCdgUic0AUpPUGDEi+FmEslYtazI3g/gKrEDX9ASK5uqHO+X6akqL2YX6PU4s2/MlN0JNxmLJDX8SH/h0LQJG77oHAL8BM/wNfApAgnCOnbmirmDxsSrXGmiA21PHb/QoPLiOq++XlfkNVmfPmiNLWH5h6I+UooP5QSeIrvjyrS5J/a7qjKBgwF2oYnGmxC5sjPQn69a2ofCgJ3hz7OIWTH7Wek7tPP97m7AXMBTxN/qtPq/4DydAVa0Zf/nLp1j2+jwfl1r+jR2vLdiFM8xnuHrLwXo2aFOot/zyizlkwMUaOkU7AnPufTvgcwsPrhMaOyVS07kv6k/7W8wuRI+lkXrQgOEjc4Xb+UGN/lzJ1ZDPv1iAo0f2Iiv7faEC27plBzY2bhQGX3S2JuBvYDR1pc2Z3qxtMbuQ94MtoEm+4/X5QYkjO2rNC1CxyHXyrvr4I4wYPFqYneMvXVy95j2/VujzLxYgNclDjkjNTci6Vee3PQx++h0baGNIqSbX8JqOj7xOO7+Syl+gaeE+BGDJOBCdYC3fcxfMD4cSddfvcXKv4Qd4uWPcWswuPPH0UwIogVKqkMh9yolHHr8H98w04p13Snze7765M7ncPEj6yH8OPm4xXfZYzZ9OabDsfx9BcSnX+fTykjcEwvKPO3y80GfF9EplaC8n9rZ0YQzgadNGSEWjYJnDUYdTlkD80TH+NHn+MyuxfuM6pCYZrhj85XduAG0/hHETPgp4tGwgSyCeN8y/RrTB892ZYrtA9CWv/iyJi/jHydYpZMx/uMEfrnhSaCfz0FDSHXHwF0oQB6+dvmJfzh+uFMjdWCoZFJ9yovwbO9b9uQkPZH0gLHYFyxByxmeHHXTy8tqCTcI+wUBB8ZVkKWLzLx61FzwG0PYIOvsPnfBTgS5YIP8fiuUoeOl7IR5Y9+cmFBLf4OiRve5Z//LPfWrwemH8nDCMweX5Ttxn+R+/78kNwvpzyEGnOLJf2/DvoNekxezCiTXnrhh8sfmXJQAZ4wQDCkSMolNFoVDFn//nZ/P58//BLIelksFax3cAuMaNB1dfH5Q4xaecAVc3efdWWebyOzzaMEQpew1C1X5/10R8Pc4oCj2jXjtp/kkZMhC6cveJIWTnj4QNxx2kJhk67f+DWY6dhztkLVYg4pwpsYdE3kM/fodAQ5n7pafLar94+LPYFYm1n78m4seIXdbR3bZOpaE+2q+Nl/RwCsRgm10+59p0KrAIgQS8b/b+suIv7M//Bx3deiB84oT6XgW79yNo44wf7feOP1rMLon2i+MVue9WUJAXdurnDT6v/fZ639NhSYJp8D14sbPRZRASdNb/i82kX+IQ38haHH7Ovvco9hazS6guhlvw8n7/mwmtX+2H1yFOeT/YBO3nr0mL2SUZB88PpjRdNuOXyz93Te7XVC/pB2yPOiafBYjPtelqdxAo/482KHChisX539v8BoD+onlLJSNLnG66IZLDF8TPv1DFcrMKQkxzK8tcfkfIRmdNlmi/P0AtlQwXqIos1YjBo/0OhmaKYzj/H4aV9af9yTIzhy+aKZBocnD7/dy9AI6kOGGqNR2t7FyOKfNB+6SnwZhoCJiSnSmxy7YvB/Lj0QYFzMdoWeIEWqw6U2JHaZBhysHiAGczgRazSxgYOXvWHBgTDbKAUjEsdh7ukGh/n/Q06DSxsLY3+vw4m4mg/j8cXGpiEyQZQFGr1dcCkDFOsFoSpE7pE1B1ttAgBjFY30DRcYfsF+br8oECRzniBHM54QRXBbv3+2i2N+lfnrZccrsYUNNlM557IU/ynoGIbW1vlHVrndF+AJhIOUNcC9CzYHTpQFV5yBsMuir/b92yQ/a+rFt1/mfqG/wHgCMGj5b1xcJzglQsxfMAfvnF7AO6tb0ROvcg23fvex6GIUrh0Aax6DSx2PlGCxrrH/chtnjcvLdIYpQr3gY+3rc/EABJshfYjhITEi5cFgJBdWaGR0milYIruBJRKCbJ+kb+ol6oYiVLvd7FFrnnNjlZtJhdspqiMfYGoTIIoIvfq8XsAkZRAReaCvN+Qr+MXEkcwJ8Kwmu1+JSOnCezYT5GgymOkfwAgPkYjRVfvipLbH/gA/B7PUKxyBLfL5MCErpybkA3AILPBPg4gGXGeE63EBEhLFcgYqzG2BvDh8mPMuMndZ8pscv6cQCwyRRhAh2kAHAt4vxZAOLn8M8bqqJ8tCo1yYBVH3+E1Wvew87DHT4FqaKObYLGeoPsD0imOAavLdgku5bPnwnoT5hfXVe83MsLfwgXMZBBHvMDLpopwQU0A4hpzN/PKuffRTAxDOzD44GiNCgv/CrRfjpaGdrJ3/AdIy8+mEEWvAPyfrxPehqS9SQazazP2HZ/2sunbZzGsz7v12jmKnhffLgPO/MXCEu8/BFslWUun2idjwPC7R88ulua9nnPG/Yn3kfqIKwFHo/211CEMLHFOwAEwFIZSuK34ibHINslC0tZFAT0BEg4oRoxALbKffA+P5AjQXixgDga96e5RRpG1o9TynQEmuqtpUiMHjkH9XnFuOP1ERgeOQ19vxuJPqmBp4C3gcXwYWpMHPGO5PydZD2JFe83y+58OnXyaECTLScrvnwVYMq7NLX2tsJy2i+kfTLmn/f/AAjqbJPZotCwYKwqJFy4jLoeiWAsLth6zwa03/odG99VASAHCuE3AOSnivub8F1jYTB8mBrD9/8vYg3c4g7ocly09hYOVAr03m0iqxIVTWDnGy34bP2D8Deqjj8kIhTxZ/rFWt422eVX429Omh72ZDVx5F8Tm4CJlFNi/redyOf8f2MN2hNPtpKqhstFvDlozN8PpZ77QGQqDdw0xicd5IPCcNJChWISnM0Ed8G9fqKiCbhOOf1WvCrj6oL6e9cpLqLPe6FVMLftpvM482EboqKDt7dERRNQu0/reGT9XN/2K5kVx2Bm/7UFm2StiFj2qdoQtUPh19y/PvpufPHA7wGvdUDtBzCOyJEz/7xmnCEJsD8yVppFk4PsKDHBcLoBZE/O76c8PMMnGJS4ghBIoDH2xo19IwKCeNThDHi8mT/t58/sUQykUHTEhmfWL5a4kWVHH0PREVtAEqjLXCha1oqRz32Pjz7NDQg+AKyt+RuWLrD61eiju21Y/tXqoODzey2Dyca1X0o+U6BrTuJ6Afya2ASf4G/PATOsjuO4aKZYAKgxRR2iaEZxTIPqRhurNDIWsI35+wnl/LtgrwRqmViop97BHcToRQTeFQSrDfSK64WoaCLgIQ1Fxx1+L3xxaT7OfNiG4c9383kNW7qCA3A3B77FPYBa/NwVjyzG8D+/KDlAgg86izQMNm3eheamr4MCL5bVNX1x6oGH0D9RWqD65fLPXOnWFZrPX9vwb1CF4zEmR40xjiiJZWB22/H25fX4xbUkZNPvXe5dphwjPZTTfUYTzV4gS6kKqMDupRjnWTPd1PdHBvQ06MF0lJgU3U83wDwwDvZTDGzD7gZ5aBsUF9s9qWAYcUD//gZoKULia3nNs6UrUHTEhqKPXg/4Go+sn4tPsMY3dz/gDLpj+QzzGc785zN8FpHlewqHn+dojL0RpzRBHaUHpUwX4pDoseLv3YHNGgJz0I51wgbXgVBjIABgjnsWSUc759p2t0YioaIaTrrMs3OZLsfqmr74en0WbnCOw40JsfJE8lMECpT6iX2/ULjyaD8B4BLNKI5QAFgC7GYA00n2AhhGhcb8/SAG3AXoFSDhhPLWFWA2/KXT6aDY/PNmm9fefS+1Bu13p+2H8ODXObjxy9GoNg5GcmMdfqX2hLUngNfw1CQD1FF6pFtHABiBidNu9awrMBMAwEcbZTMWAE8la1GR2IjpAA53465HLcOBuNpdVCO1JJISbIh059tjlAoM2MWNzdHZDoE+0Yht9efQfOpdrK0RFS1kGkDE5l8Mvpzp3xZzl0T7XyzcwGu/CwClhKPA4SyxUgAImlHs0KC6sd2aYgDhYDtKTET30w0wD4iD3QLQuQaoyLtBy7iCYNKyVwm87FvUOVNix76XWrG6YRpC3Sd/BuVA/WfcBldX4MaTTHoqAGCSYTzYEe2IZiZIgPV8oMBBmj/w+YnjW37jS8oEt5DmHpuPKndZHSyqYxRClfVrLQn0jXUH21NhnEQjEsBo5atQb92B5oN7JCNxQpFgpn/biXzxqay8+V8DAARJZVKM86xTper7qVIb+bBN19PJ6NIp6BJBLXkMSr0L9lPcCzGffwoUrhZIEPQkMff+tS8+3IehKorr9jngFI42DdW/BcqP+6VzJnqSYTy6Dc+SBzkEEYO9r4BjhRO7sdNJSU7zEh/qFCj2UZJJ0hK6Po2bv6RLFJpuYnOzUauNF6wEAOhSumFgfQcUi9z7G4Nof3dnL8n7PpM4G2OjjQL4APB4wfMAgN8ba5hSqoJINVrOV9ZUZQKPMIR7RZAlqcw+kfqIn9uRoiR1SoLRpRPqzAwQ8+8CbVGAqaRlSRC0cZQu50bGa+9Biuk4SpXnwwq45DR7kmE8d+roKEPYIDO77ZIzDHc6KaSYjgunbYoPnr4q4u3PtT2AnhlQZ2YgNjcbdT0SBTKMUSpwYuI8zzxmLwJcR1NgiesCgv9i4Qax9rtKqQqFCvZ5dkfpFySVKZyZqgDgUqn6fqHURj7QjhQn9GkUtCrwJLBXEsIB02GR4AovZL+MXNzUNAXjiBxJSuNPxKeQ8yCfqWsEwV7kyHc1Ae6KLdvaHsBNY5Dy8AyQQ7hV0Iu3zBWszhWAL2j/hfroAYzzLA2AIUT7A1gACYTqphKNVqG16XoSjC6dYMk4RPY1Iu6ft6P6vEoggapgM5cehtJCHubFTk0yIItYLAFdToICfY329HXlICeJW+k5BimvPAXH5ROwLvw0LPC3ncjHD+bduGimQLMXUEpVuAAoVLDn2h2lu3ilF1dIFABcEaqMvzoQ8R60PZykTkkxunSISVBbp4bzDAsyxgllvhn0j8+CqSoPb9iRH5linItJhvGYSk7yC/YetuCPA/oaTu+SXLr+N0L/SyuuoynhtC8AuDEhFq/FzPGxijz4br+PUqrC6Y78v3E4SmYBjyiAT1xw54OedMITEG5SaiPvbEeKDwl8YoJmCtj8IecSOkmCKca5eN+4XAK2WKvDTfn+L4DOm3v+nOAMurfkuDc5rRebfV7zRaa/orKmaggAq9vasz4EEP2v65mceqKBNvZqR4qL1CkVYhI4Zs1CRE8W9koCTBX3lBRdHaqX/wc4nR9yWpdBjMdf/zQXmrYhwrHxf6hWd6EvDxdw76IOr+3e5/zxwMvFQjLgs6VUBcv1fDiHM86zR9zunvEG3Hu/IENSmYNZktql0Sr07UhhSJ2SZHTpwg7i7s/MhHlAnGAN+HnDEUX1sJd8AE3l7qCnj2Y4e3GNmf8f8NXXGvCLSqeQ5l1HkJiZMMsv8GKT7wU+4/b7j9odpZ/wbl5O430W8AC4SCpzCEtS+RqtQg/A1Y4UBZ/P8tYgNjebKxiJrAEAEJUsIuo2wna21EOGQEAHmUb2R4B6NQEPJDzocfF3uU9c9wTCYvD3qdpQUJAHq+O44O8BoExlY2mmVgI+797hx+TDT8OokycBAL1Gq3C2I4UidUowRA8fItT1SATTxHiI4J44QjQxUNU2wF7zLWC9DNJaBsZKcwdUh3lG8R8t4QAfTMv5YO46goQ+Xi8s3XpnPt4a7w28SOv5aJ8EQAQDPxgBvEmwBUCSmwQKAIRgDTqigSi1QIRabbynpF1F+IyeIZo8X0hV29Bl4MQed3Qp2DlWdZe9lty+PHj16/mA4wX8VvV3+CnfIfh5d22f13rQTK2Tx0wF++PBwA+FABD5jSSVqu/nNFS57tM3XO1IUYitAZocYFWxIJKioO6u58jAxHJ1cL6IxB9TL7IOcuKPGDZbvN8PSjZ7XivpQs0fAnwgoIOBLlfg2nYiH0WtVgnogqf0aD3/RDLVaPntQn30PMZ59nAw8EMlgJgEUKn6LqahegGASqNVMO1IYQGQpE5JMIR0oYhVxQJRahAxCqH+zTJjYJzELV7wZw/6/XAy5JAjhhwpxGQQnhtvCmgpOgt8qKD7A35vi0nYq8c3bMoBLgbdrfUMzdSybnyghGO9w1HyBLiBsIrAS2bhEUBcLWRJKjOTIpm3aKgmic7icbYjhXSTAd5k8Elp9CkhvzHBNABNnTPvZGtbl5hwrVkZMEW72iIy9SwAF83UKnj8Uo2Ws7UmzXy7o/QHb4XtSgL4WIMIVcYEFsTzNFRj+W1mGq0C7UhxuV+bkLMMEgsRyod0NF5z0MWAhytdRRCRtjPuyJ4UY5ZqtPxSa9KspBnFV4zzrEOspCErF9Dp2ULCG5FUZn+KZO5LNrZNqjLpMwEQ/Ald7ZDX9FCsxJWCzdCXOx/tixpewknhOksCL9Pud30g1WiprDFF7SHArrc7SveJND1kre8KAoitASNinIKkMocqSddoFsQYGqp+AJL593Jbh/+elK4TLe7XxNxzgPOtW82pRktxjSnqAAF2H80oihjn2Wav8r0rHK0Xy/8DUe7NQHCilkwAAAAASUVORK5CYII=";i.width=i.height=size||32;i.alt="";i.setAttribute("aria-hidden","true");i.draggable=false;i.style.cssText="display:block;border-radius:22%";return i};

/* ---------- avatars ---------- */
const PAL=["#7C4DDB","#C2571A","#2E7D6B","#B23A6B","#2F6FED","#A9711C","#5B4B8A","#1F8A9E"];
TU.colorFor=function(id){let k=0;for(const c of String(id||"?"))k=(k*31+c.charCodeAt(0))>>>0;return PAL[k%PAL.length]};
TU.avatar=function(o){
  o=o||{};const s=o.size||48;
  const a=h("div",{class:"av"+(o.group?" grp":"")+(o.cls?" "+o.cls:""),style:{width:s+"px",height:s+"px",fontSize:Math.round(s*.4)+"px"}});
  if(o.photo){const i=h("img",{alt:"",src:o.photo,draggable:"false"});a.append(i)}
  else if(o.group){a.style.background="linear-gradient(135deg,"+TU.colorFor(o.id)+",#4B2A9E)";a.append(TU.icon("group",Math.round(s*.55)))}
  else{a.style.background=TU.colorFor(o.id||o.name);a.append(((o.name||"?").trim().charAt(0)||"?").toUpperCase())}
  return a};

/* ---------- locale / time ---------- */
TU.loc=()=>window.TI.tr?window.TI.tr.locale():({mr:"mr-IN",hi:"hi-IN",en:"en-IN"})[window.TI.lang]||"en-IN";
TU.dkey=ts=>{const d=new Date(ts);return d.getFullYear()+"-"+d.getMonth()+"-"+d.getDate()};
TU.tm=ts=>{try{return new Date(ts).toLocaleTimeString(TU.loc(),{hour:"numeric",minute:"2-digit"})}catch(e){return ""}};
TU.dayLabel=ts=>{const t=window.TI.t,n=Date.now();if(TU.dkey(ts)===TU.dkey(n))return t("today");if(TU.dkey(ts)===TU.dkey(n-864e5))return t("yesterday");
  try{return new Date(ts).toLocaleDateString(TU.loc(),{day:"numeric",month:"short",year:"numeric"})}catch(e){return ""}};
TU.when=ts=>{if(!ts)return "";return TU.dkey(ts)===TU.dkey(Date.now())?TU.tm(ts):TU.dayLabel(ts)};
TU.ago=ts=>{const t=window.TI.t,m=Math.floor((Date.now()-ts)/60000);if(m<1)return t("agoNow");if(m<60)return t("agoM",{n:m});const hr=Math.floor(m/60);if(hr<24)return t("agoH",{n:hr});return t("agoD",{n:Math.floor(hr/24)})};
TU.dur=s=>{s=Math.max(0,Math.round(s));const m=Math.floor(s/60),x=s%60;return m+":"+String(x).padStart(2,"0")};
TU.bytes=n=>{if(n<1024)return n+" B";if(n<1048576)return (n/1024).toFixed(1)+" KB";return (n/1048576).toFixed(1)+" MB"};

/* ---------- toast ---------- */
let toastEl=null,toastT=0;
TU.toast=function(msg){if(!msg)return;const root=TU.root||document.body;
  if(!toastEl||!toastEl.isConnected){toastEl=h("div",{class:"toast",role:"status"});root.append(toastEl)}
  toastEl.textContent=msg;toastEl.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>toastEl.hidden=true,3000)};

/* ---------- navigation / hardware back ---------- */
const nav=TU.nav={enabled:false,stack:[]};
/* every open screen / sheet owns one browser-history entry so the phone's back button closes the top one.
   History changes run one at a time: a back() must finish before the next pushState. */
const hq=[];let hbusy=false,hTimer=0;
function pump(){
  if(hbusy)return;const op=hq.shift();if(!op)return;
  if(op==="push"){try{history.pushState({t:1},"")}catch(x){}pump();return}
  hbusy=true;clearTimeout(hTimer);hTimer=setTimeout(()=>{hbusy=false;pump()},500);
  try{history.back()}catch(x){hbusy=false;clearTimeout(hTimer);pump()}}
nav.push=function(fn){
  const e={fn};nav.stack.push(e);
  if(nav.enabled){hq.push("push");pump()}
  return e};
nav.close=function(e){ // closed from the UI (not by the hardware back button)
  const i=nav.stack.indexOf(e);if(i<0)return;
  nav.stack.splice(i,1);
  if(nav.enabled){hq.push("back");pump()}};
window.addEventListener("popstate",()=>{
  if(hbusy){hbusy=false;clearTimeout(hTimer);pump();return}
  const e=nav.stack.pop();if(e&&e.fn)e.fn()});

/* ---------- sheets / dialogs ---------- */
function layer(){return TU.layer||TU.root||document.body}
TU.sheet=function(o){
  o=o||{};
  const wrap=h("div",{class:"sh-wrap"});
  const box=h("div",{class:"sh",role:"dialog","aria-modal":"true"});
  let closed=false,entry=null;
  function close(fromBack){if(closed)return;closed=true;wrap.classList.add("out");setTimeout(()=>wrap.remove(),180);if(!fromBack)nav.close(entry);o.onClose&&o.onClose()}
  box.append(h("div",{class:"sh-grab"}));
  if(o.title!==false)box.append(h("div",{class:"sh-head"},h("h3",{text:o.title||""}),h("button",{type:"button",class:"ib","aria-label":window.TI.t("close"),onclick:()=>close()},TU.icon("close",20))));
  const body=h("div",{class:"sh-body"});add(body,o.body);box.append(body);
  if(o.footer){const f=h("div",{class:"sh-foot"});add(f,o.footer);box.append(f)}
  wrap.addEventListener("click",e=>{if(e.target===wrap)close()});
  wrap.append(box);layer().append(wrap);
  entry=nav.push(()=>close(true));
  return {el:box,body,close,wrap}};
TU.actionSheet=function(title,items){
  let sh;const list=h("div",{class:"sh-list"});
  items.filter(Boolean).forEach(it=>{
    list.append(h("button",{type:"button",class:"sh-item"+(it.danger?" danger":""),disabled:it.disabled?true:null,onclick:()=>{sh.close();setTimeout(()=>it.fn&&it.fn(),0)}},
      it.icon?h("span",{class:"sh-ic"},TU.icon(it.icon,20)):null,h("span",{class:"sh-tx"},h("b",null,it.label),it.sub?h("small",null,it.sub):null)))});
  sh=TU.sheet({title,body:list});return sh};
TU.confirm=function(o){
  const t=window.TI.t;
  return new Promise(res=>{
    let done=false;const fin=v=>{if(done)return;done=true;res(v)};
    const wrap=h("div",{class:"dlg-wrap"});let entry=null;
    const close=(v,fromBack)=>{wrap.classList.add("out");setTimeout(()=>wrap.remove(),150);if(!fromBack)nav.close(entry);fin(v)};
    const box=h("div",{class:"dlg",role:"alertdialog","aria-modal":"true"},
      h("h3",{text:o.title||""}),o.body?h("p",{text:o.body}):null,
      h("div",{class:"dlg-act"},h("button",{type:"button",class:"btn ghost",onclick:()=>close(false)},o.cancel||t("cancel")),
        h("button",{type:"button",class:"btn"+(o.danger?" danger":""),onclick:()=>close(true)},o.ok||t("ok"))));
    wrap.append(box);layer().append(wrap);entry=nav.push(()=>close(false,true))})};
TU.prompt=function(o){
  const t=window.TI.t;
  return new Promise(res=>{
    let done=false;const fin=v=>{if(done)return;done=true;res(v)};
    const inp=h("input",{class:"field",id:"promptIn",maxlength:o.max||60,value:o.value||"",placeholder:o.placeholder||"","aria-label":o.title||""});
    const wrap=h("div",{class:"dlg-wrap"});let entry=null;
    const close=(v,fromBack)=>{wrap.classList.add("out");setTimeout(()=>wrap.remove(),150);if(!fromBack)nav.close(entry);fin(v)};
    const ok=()=>{const v=inp.value.trim();if(!v&&!o.allowEmpty){inp.focus();return}close(v)};
    inp.addEventListener("keydown",e=>{if(e.key==="Enter")ok()});
    wrap.append(h("div",{class:"dlg"},h("h3",{text:o.title||""}),o.body?h("p",{text:o.body}):null,inp,
      h("div",{class:"dlg-act"},h("button",{type:"button",class:"btn ghost",onclick:()=>close(null)},t("cancel")),h("button",{type:"button",class:"btn",onclick:ok},o.ok||t("save")))));
    layer().append(wrap);entry=nav.push(()=>close(null,true));setTimeout(()=>inp.focus(),50)})};

/* ---------- images / files ---------- */
function loadImg(file){return new Promise((res,rej)=>{const u=URL.createObjectURL(file);const i=new Image();i.onload=()=>{URL.revokeObjectURL(u);res(i)};i.onerror=()=>{URL.revokeObjectURL(u);rej(new Error("bad"))};i.src=u})}
TU.imageToData=async function(file,maxDim,q){
  if(!file||!/^image\//.test(file.type))throw new Error("bad");
  const img=await loadImg(file),k=Math.min(1,maxDim/Math.max(img.width,img.height));
  const c=document.createElement("canvas");c.width=Math.max(1,Math.round(img.width*k));c.height=Math.max(1,Math.round(img.height*k));
  c.getContext("2d").drawImage(img,0,0,c.width,c.height);return c.toDataURL("image/jpeg",q||.72)};
TU.squareToData=async function(file,size,q){
  if(!file||!/^image\//.test(file.type))throw new Error("bad");
  const img=await loadImg(file),m=Math.min(img.width,img.height),c=document.createElement("canvas");c.width=c.height=size;
  c.getContext("2d").drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,0,0,size,size);return c.toDataURL("image/jpeg",q||.8)};
TU.pickFile=function(accept,capture){
  return new Promise(res=>{
    const i=h("input",{type:"file",accept:accept,hidden:true});if(capture)i.setAttribute("capture",capture);
    let settled=false;i.addEventListener("change",()=>{settled=true;res(i.files&&i.files[0]||null);i.remove()});
    i.addEventListener("cancel",()=>{if(!settled){settled=true;res(null);i.remove()}});
    layer().append(i);i.click()})};
TU.blobToData=b=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(b)});
TU.dataToBlob=function(d){const m=/^data:([^;,]+)[^,]*,(.*)$/.exec(d);if(!m)return null;const bin=atob(m[2]),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return new Blob([u],{type:m[1]})};

/* ---------- sounds / vibration ---------- */
let ac=null;
function ctx(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==="suspended")ac.resume();return ac}catch(e){return null}}
function tone(f,t0,d,v,type){const c=ctx();if(!c)return;const o=c.createOscillator(),g=c.createGain();o.type=type||"sine";o.frequency.value=f;
  g.gain.setValueAtTime(0,c.currentTime+t0);g.gain.linearRampToValueAtTime(v||.15,c.currentTime+t0+.02);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+t0+d);
  o.connect(g);g.connect(c.destination);o.start(c.currentTime+t0);o.stop(c.currentTime+t0+d+.05)}
TU.sfx={
  msg(){tone(880,0,.12,.12);tone(1175,.1,.16,.1)},
  sent(){tone(660,0,.08,.07)},
  vibrate(p){try{navigator.vibrate&&navigator.vibrate(p||40)}catch(e){}}
};
let ringT=0;
TU.ring={start(vib){this.stop();const once=()=>{tone(523,0,.35,.14);tone(659,.4,.35,.14);tone(784,.8,.5,.14);if(vib)TU.sfx.vibrate([300,150,300])};once();ringT=setInterval(once,2600)},
  stop(){clearInterval(ringT);ringT=0;try{navigator.vibrate&&navigator.vibrate(0)}catch(e){}}};
TU.dialtone={start(){this.stop();const once=()=>{tone(425,0,.9,.06)};once();this._t=setInterval(once,3000)},stop(){clearInterval(this._t)}};
TU.endtone=()=>{tone(480,0,.18,.1);tone(380,.2,.3,.1)};
})();

/* Titvi games hub artwork: one inline-SVG illustration per game (no image files, loads with the games group). */
(function(){
"use strict";
const A=TA.gameArt=TA.gameArt||{};
const svg=(id,body,defs)=>'<svg viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>'+(defs||"")+'</defs>'+body+'</svg>';
const lg=(id,a,b,v)=>'<linearGradient id="'+id+'" x1="0" y1="0" x2="'+(v?0:1)+'" y2="'+(v?1:0)+'"><stop offset="0" stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>';
const rg=(id,a,b)=>'<radialGradient id="'+id+'" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></radialGradient>';

A.chess=svg("c",
 '<rect width="160" height="100" fill="url(#ch1)"/>'+
 '<g transform="translate(0,62)">'+Array.from({length:14},(_,i)=>'<path d="M'+(i*14-30)+' 38l14 -38h14l-14 38z" fill="'+(i%2?"#f2e2c2":"#2a1a10")+'" opacity=".9" transform="skewX(-10)"/>').join("")+'</g>'+
 '<ellipse cx="62" cy="86" rx="26" ry="5" fill="#000" opacity=".4"/><ellipse cx="108" cy="88" rx="22" ry="4.5" fill="#000" opacity=".4"/>'+
 '<path d="M48 84c2-14 4-22 8-30h12c4 8 6 16 8 30z" fill="url(#ch2)"/><rect x="44" y="82" width="36" height="6" rx="3" fill="url(#ch2)"/>'+
 '<path d="M52 56h20l-4 -8h-12z" fill="url(#ch2)"/><circle cx="62" cy="42" r="8" fill="url(#ch2)"/><path d="M62 24v10M57 29h10" stroke="#ffd45a" stroke-width="3.2" stroke-linecap="round"/>'+
 '<path d="M96 88c-4-10 0-20 8-26 -3-8 2-16 12-20l6 6c-2 4 2 6 4 8l-4 10c-6 4-10 8-6 22z" fill="url(#ch3)"/><circle cx="118" cy="50" r="1.6" fill="#fff"/><rect x="92" y="86" width="32" height="6" rx="3" fill="url(#ch3)"/>',
 lg("ch1","#3a2616","#150c06",1)+lg("ch2","#fff3b0","#d99a14",0)+lg("ch3","#5b5f78","#10101a",0));

A.ludo=svg("l",
 '<rect width="160" height="100" fill="url(#lu0)"/>'+
 '<g transform="translate(14,52) skewX(-22)"><rect width="52" height="42" fill="#ef4444"/><rect x="52" width="52" height="42" fill="#22c55e"/><rect x="104" width="40" height="42" fill="#facc15"/><rect y="42" width="52" height="18" fill="#3b82f6"/><rect x="52" y="42" width="52" height="18" fill="#fff"/><rect x="104" y="42" width="40" height="18" fill="#a855f7"/></g>'+
 '<g transform="translate(86,10)"><path d="M0 14l22 -10 24 10v28l-24 10 -22 -10z" fill="#e5e7eb"/><path d="M0 14l22 10v28l-22 -10z" fill="#cbd5e1"/><path d="M22 24l24 -10v28l-24 10z" fill="#f8fafc"/><path d="M0 14l22 -10 24 10 -24 10z" fill="#fff"/>'+
 '<circle cx="22" cy="14" r="2.6" fill="#111"/><circle cx="14" cy="38" r="2.4" fill="#111"/><circle cx="14" cy="44" r="2.4" fill="#111" transform="translate(0,-3)"/><circle cx="34" cy="30" r="2.4" fill="#111"/><circle cx="40" cy="26" r="2.4" fill="#111"/><circle cx="37" cy="36" r="2.4" fill="#111"/></g>'+
 '<g><ellipse cx="34" cy="66" rx="10" ry="3" fill="#000" opacity=".35"/><path d="M26 66c2-10 3-16 8-16s6 6 8 16z" fill="url(#lu1)"/><circle cx="34" cy="46" r="7.5" fill="url(#lu1)"/></g>'+
 '<g><ellipse cx="60" cy="82" rx="10" ry="3" fill="#000" opacity=".35"/><path d="M52 82c2-10 3-16 8-16s6 6 8 16z" fill="url(#lu2)"/><circle cx="60" cy="62" r="7.5" fill="url(#lu2)"/></g>',
 lg("lu0","#3b1a8a","#120633",1)+rg("lu1","#ff9a9a","#c81e1e")+rg("lu2","#86efac","#15803d"));

A.snakes=svg("s",
 '<rect width="160" height="100" fill="url(#sn0)"/>'+
 '<g stroke="#e8b25a" stroke-width="3.2" stroke-linecap="round"><path d="M110 92L134 8M126 94L150 10"/><path d="M114 76l17 4M117 62l17 4M121 48l17 4M125 34l17 4M129 20l17 4"/></g>'+
 '<path d="M30 90c-24-6-20-26 6-28 24-2 32-14 18-24 -14-10 4-24 20-18" fill="none" stroke="#14532d" stroke-width="17" stroke-linecap="round"/>'+
 '<path d="M30 90c-24-6-20-26 6-28 24-2 32-14 18-24 -14-10 4-24 20-18" fill="none" stroke="url(#sn1)" stroke-width="13" stroke-linecap="round"/>'+
 '<path d="M30 90c-24-6-20-26 6-28 24-2 32-14 18-24 -14-10 4-24 20-18" fill="none" stroke="#bbf7d0" stroke-width="2.2" stroke-dasharray="3 7" stroke-linecap="round"/>'+
 '<ellipse cx="82" cy="22" rx="13" ry="10" fill="url(#sn1)"/><circle cx="78" cy="19" r="3.4" fill="#fff"/><circle cx="87" cy="19" r="3.4" fill="#fff"/><circle cx="78.6" cy="19.4" r="1.6" fill="#111"/><circle cx="87.6" cy="19.4" r="1.6" fill="#111"/><path d="M82 28v7l-3 3M82 35l3 3" stroke="#ef4444" stroke-width="1.6" fill="none" stroke-linecap="round"/>'+
 '<g transform="translate(96,60) rotate(-12)"><rect width="26" height="26" rx="5" fill="#fff"/><circle cx="7" cy="7" r="2.3" fill="#111"/><circle cx="19" cy="7" r="2.3" fill="#111"/><circle cx="13" cy="13" r="2.3" fill="#111"/><circle cx="7" cy="19" r="2.3" fill="#111"/><circle cx="19" cy="19" r="2.3" fill="#111"/></g>',
 lg("sn0","#c2410c","#6a1b09",1)+lg("sn1","#6be26b","#15803d",1));

A.cricket=svg("k",
 '<rect width="160" height="100" fill="url(#ck0)"/>'+
 '<g fill="#fff" opacity=".9"><circle cx="20" cy="14" r="3"/><circle cx="32" cy="10" r="2"/><circle cx="130" cy="12" r="3"/><circle cx="142" cy="18" r="2.4"/></g>'+
 '<path d="M0 60Q80 40 160 60V100H0z" fill="url(#ck1)"/><path d="M60 100L72 62h16l12 38z" fill="#d9c08a" opacity=".85"/>'+
 '<g fill="#e8c27a" stroke="#a06a1e" stroke-width="1.2"><rect x="108" y="46" width="4.4" height="34" rx="2"/><rect x="116" y="46" width="4.4" height="34" rx="2"/><rect x="124" y="46" width="4.4" height="34" rx="2"/></g><path d="M110 45h16" stroke="#fff" stroke-width="2.4"/>'+
 '<g transform="translate(24,92) rotate(-52)"><rect x="0" y="-9" width="62" height="18" rx="8" fill="url(#ck2)"/><rect x="-22" y="-3.5" width="24" height="7" rx="3" fill="#7a3d12"/><rect x="2" y="-9" width="6" height="18" fill="#c68a3a" opacity=".6"/></g>'+
 '<circle cx="90" cy="70" r="12" fill="url(#ck3)"/><path d="M80 66c6 4 14 4 20 0M80 74c6-4 14-4 20 0" stroke="#fff" stroke-width="1.4" fill="none" opacity=".85"/>',
 lg("ck0","#1d3d9e","#0a1550",1)+lg("ck1","#4bc85a","#157a2a",1)+lg("ck2","#f3d9a0","#c28a3c",1)+rg("ck3","#ff8a8a","#b41414"));

A.carrace=svg("r",
 '<rect width="160" height="100" fill="url(#cr0)"/><circle cx="100" cy="40" r="22" fill="url(#cr1)"/><g fill="#1c0b3d"><rect x="8" y="34" width="12" height="20"/><rect x="22" y="26" width="10" height="28"/><rect x="34" y="38" width="14" height="16"/><rect x="118" y="30" width="10" height="24"/><rect x="132" y="38" width="14" height="16"/></g>'+
 '<path d="M0 54h160v46H0z" fill="#241447"/><path d="M62 54h36l50 46H12z" fill="#2c2a4a"/><path d="M62 54L8 100M98 54l54 46" stroke="#ff4fa3" stroke-width="3"/><path d="M80 56v8M80 70v12M80 88v10" stroke="#fff" stroke-width="2.5"/>'+
 '<ellipse cx="80" cy="90" rx="34" ry="5" fill="#000" opacity=".4"/><path d="M52 88c0-8 3-14 10-16 6-8 12-12 18-12s12 4 18 12c7 2 10 8 10 16z" fill="url(#cr2)"/><path d="M66 72c4-6 9-9 14-9s10 3 14 9z" fill="#1d2b53"/><rect x="50" y="84" width="60" height="7" rx="3" fill="#7f1230"/><circle cx="64" cy="90" r="6" fill="#111"/><circle cx="96" cy="90" r="6" fill="#111"/><rect x="58" y="80" width="10" height="4" rx="2" fill="#fff6a8"/><rect x="92" y="80" width="10" height="4" rx="2" fill="#fff6a8"/>'+
 '<g transform="translate(116,6)"><path d="M0 0v30" stroke="#ddd" stroke-width="2"/><g><rect x="2" y="2" width="6" height="6" fill="#fff"/><rect x="8" y="2" width="6" height="6" fill="#111"/><rect x="14" y="2" width="6" height="6" fill="#fff"/><rect x="2" y="8" width="6" height="6" fill="#111"/><rect x="8" y="8" width="6" height="6" fill="#fff"/><rect x="14" y="8" width="6" height="6" fill="#111"/></g></g>',
 lg("cr0","#2a0c66","#ff7ab0",1)+rg("cr1","#fff2a8","#ff9a3c")+lg("cr2","#ff5b6e","#b0102e",1));

A.bikerace=svg("b",
 '<rect width="160" height="100" fill="url(#bk0)"/><path d="M0 52Q40 36 80 50T160 46V100H0z" fill="#2f8f3e"/><path d="M0 66h160v34H0z" fill="#3b3f58"/><path d="M0 66h160" stroke="#fff" stroke-width="2"/><path d="M0 84h30M50 84h30M100 84h30" stroke="#facc15" stroke-width="3"/>'+
 '<ellipse cx="82" cy="92" rx="46" ry="5" fill="#000" opacity=".35"/>'+
 '<circle cx="50" cy="80" r="14" fill="#15151f" stroke="#555" stroke-width="3"/><circle cx="116" cy="80" r="14" fill="#15151f" stroke="#555" stroke-width="3"/><circle cx="50" cy="80" r="5" fill="#bbb"/><circle cx="116" cy="80" r="5" fill="#bbb"/>'+
 '<path d="M52 78l22-20h22l14 8 -4 14H76z" fill="url(#bk1)"/><path d="M96 58l14-10 6 4-10 14z" fill="#d11"/><path d="M116 80l-4-22" stroke="#aaa" stroke-width="3"/><path d="M74 58l-4-6h-8l2 6z" fill="#b00e22"/>'+
 '<path d="M70 52l8-22 10 4-4 20z" fill="#2b2f4a"/><circle cx="86" cy="24" r="8.5" fill="#e11d2e"/><path d="M82 24h12l-2 5h-8z" fill="#1c2a44"/><path d="M82 40l16 10-2 6-16-8z" fill="#2b2f4a"/>',
 lg("bk0","#6fc3ff","#d9f0ff",1)+lg("bk1","#ff3a4e","#8d0c1c",1));

A.g2048=svg("q",
 '<rect width="160" height="100" fill="url(#q0)"/>'+
 [[18,18,"#38bdf8","2"],[56,8,"#34d399","4"],[110,26,"#22c55e","8"],[12,52,"#fb923c","8"],[100,62,"#a3e635","16"]].map(a=>'<g transform="translate('+a[0]+','+a[1]+')"><rect y="5" width="34" height="30" rx="7" fill="#000" opacity=".3"/><rect width="34" height="30" rx="7" fill="'+a[2]+'"/><rect width="34" height="12" rx="7" fill="#fff" opacity=".25"/><text x="17" y="22" text-anchor="middle" font-size="15" font-weight="800" fill="#fff" font-family="system-ui,sans-serif">'+a[3]+'</text></g>').join("")+
 '<g transform="translate(46,40)"><rect y="7" width="66" height="42" rx="10" fill="#000" opacity=".35"/><rect width="66" height="42" rx="10" fill="url(#q1)"/><rect width="66" height="16" rx="10" fill="#fff" opacity=".28"/><text x="33" y="31" text-anchor="middle" font-size="24" font-weight="900" fill="#fff" font-family="system-ui,sans-serif">2048</text></g>',
 lg("q0","#4a1f9e","#1a0842",1)+lg("q1","#ffb347","#f26a0b",1));

A.tictactoe=svg("t",
 '<rect width="160" height="100" fill="url(#tt0)"/>'+
 '<g stroke="#22e1ff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".95"><path d="M58 10v80M102 10v80M20 38h120M20 64h120"/></g>'+
 '<g stroke="#4de1ff" stroke-width="6" stroke-linecap="round"><path d="M28 14l20 18M48 14l-20 18"/><path d="M28 68l20 18M48 68l-20 18"/><path d="M108 42l20 18M128 42l-20 18"/></g>'+
 '<g stroke="#ff4f6e" stroke-width="6" fill="none"><circle cx="80" cy="50" r="10"/><circle cx="80" cy="76" r="0"/><circle cx="122" cy="24" r="10"/><circle cx="38" cy="50" r="10"/></g>',
 lg("tt0","#0b2d52","#0c1038",1));

A.carrom=svg("m",
 '<rect width="160" height="100" fill="url(#cm0)"/>'+
 '<path d="M24 22L136 22 154 90H6z" fill="#8b5a2b"/><path d="M32 28L128 28 143 84H17z" fill="#f0d9a5"/>'+
 '<g fill="#222"><circle cx="34" cy="31" r="5"/><circle cx="126" cy="31" r="5"/><circle cx="21" cy="80" r="5"/><circle cx="139" cy="80" r="5"/></g>'+
 '<ellipse cx="80" cy="56" rx="30" ry="14" fill="none" stroke="#c0392b" stroke-width="1.6"/>'+
 '<g><ellipse cx="80" cy="58" rx="8" ry="4" fill="#d33" /><ellipse cx="70" cy="52" rx="6" ry="3" fill="#111"/><ellipse cx="90" cy="52" rx="6" ry="3" fill="#f6f1e0"/><ellipse cx="72" cy="63" rx="6" ry="3" fill="#f6f1e0"/><ellipse cx="89" cy="63" rx="6" ry="3" fill="#111"/></g>'+
 '<ellipse cx="108" cy="72" rx="12" ry="6" fill="url(#cm1)"/><ellipse cx="108" cy="70" rx="12" ry="6" fill="#f4f4f4" stroke="#bbb"/>',
 lg("cm0","#7a3b05","#2b1203",1)+lg("cm1","#aaa","#555",1));

A.sudoku=svg("u",
 '<rect width="160" height="100" fill="url(#su0)"/>'+
 '<g transform="translate(34,8) skewX(-6)"><rect x="4" y="6" width="94" height="86" rx="6" fill="#000" opacity=".3"/><rect width="94" height="86" rx="6" fill="#f4f7ff"/>'+
 '<g stroke="#8fa3d1" stroke-width="1"><path d="M31 0v86M62 0v86M0 29h94M0 57h94" stroke-width="2.2" stroke="#4a5fa8"/></g>'+
 [["5",10,22],["3",42,22],["7",72,22],["6",10,50],["1",42,50],["9",72,50],["8",10,78],["4",42,78],["2",72,78]].map(a=>'<text x="'+a[1]+'" y="'+a[2]+'" font-size="20" font-weight="800" fill="'+(+a[0]%2?"#27408b":"#18a05e")+'" font-family="system-ui,sans-serif">'+a[0]+'</text>').join("")+'</g>'+
 '<g transform="translate(118,50) rotate(38)"><rect width="56" height="9" rx="2" fill="#facc15"/><path d="M56 0l12 4.5L56 9z" fill="#f3d9a0"/><path d="M64 3l4 1.5-4 1.5z" fill="#333"/><rect width="9" height="9" fill="#ef4444"/></g>',
 lg("su0","#2f7d32","#0b3a12",1));
})();

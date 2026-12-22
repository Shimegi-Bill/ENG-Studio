// 第七程場景 s37–s42（工具由 scenes2.js 傳入嚟；寫法同 scenes7.js 一樣：a(標籤, 顏色, 線)）
module.exports=({g,r,rr,many,F,star,spark,seed})=>{const S={};
const pad=()=>{const f=[],l=[];const a=(t,c,n=1,x='')=>{f.push(`<${t} fill="${c}" ${x}/>`);if(n)l.push(`<${t} ${n===1?F:''}/>`)};
  a.p=(d,c,n,x)=>a(`path d="${d}"`,c,n,x);a.c=(x,y,q,c,n,e)=>a(`circle cx="${x}" cy="${y}" r="${q}"`,c,n,e);a.e=(x,y,p,q,c,n,e)=>a(`ellipse cx="${x}" cy="${y}" rx="${p}" ry="${q}"`,c,n,e);a.r=(x,y,w,h,c,n,q=0,e='')=>a(`rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}"`,c,n,e);
  a.f=s=>f.push(s);a.l=s=>l.push(s);a.g=(t,fn)=>{f.push(`<g transform="${t}">`);l.push(`<g transform="${t}">`);fn();f.push('</g>');l.push('</g>')};a.s=(d,c,w,n=1)=>{f.push(`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`);if(n)l.push(`<path d="${d}"/>`)};
  a.out=()=>({fill:f.join(''),line:l.join('')});return a};
/* 細人仔、大人：企喺度，(0,0) 係腳底 */
const man=(a,x,y,s,{c='#3f8ad0',h='#3a2420',k='#ffc9a0',p='#3a4468',back,bag,skirt,long,arm=''})=>a.g(`translate(${x} ${y}) scale(${s})`,()=>{
  if(skirt)a.p('M-34-86h68l14 56h-96z',p);a.p('M-24-66h20v64h-20zM4-66h20v64H4z',skirt?k:p);a.p('M-30-8h28v12h-28zM2-8h28v12H2z','#2a2030');
  if(long)a.p('M-40-150c-8-76 88-76 80 0l4 40h-88z',h);
  if(arm.includes('l'))a.s('M-32-124l-34-34',c,18);if(arm.includes('r'))a.s('M32-124l34-34',c,18);
  a.p('M-38-60v-46c0-28 16-38 38-38s38 10 38 38v46c-12 8-64 8-76 0z',c);if(!arm.includes('l'))a.s('M-32-120l-6 46',c,16,0);if(!arm.includes('r'))a.s('M32-120l6 46',c,16,0);
  if(bag)a.p('M-28-138h56c8 0 10 8 10 16v44c0 8-6 12-12 12h-52c-6 0-12-4-12-12v-44c0-8 2-16 10-16z',bag);if(bag)a.l('<path d="M-22-104h44v24h-44zM-12-138v-10h24v10"/>');
  a.c(0,-172,30,k);if(back)a.p('M-32-166c-6-52 70-52 64 0-4 24-60 24-64 0z',h);else{a.p('M-32-172c-4-46 68-46 64 0-14-6-20-16-24-20-10 10-26 16-40 20z',h);a.f('<circle cx="-10" cy="-168" r="3" fill="#22160f"/><circle cx="10" cy="-168" r="3" fill="#22160f"/><path d="M-9-156c5 6 13 6 18 0" stroke="#a8443c" stroke-width="3.500" fill="none" stroke-linecap="round"/>');a.l('<path d="M-9-156c5 6 13 6 18 0" stroke-width="3"/>')}});
const cloud=(a,x,y,s,c)=>a.g(`translate(${x} ${y}) scale(${s})`,()=>a.p('M-90 24c-34 0-34-40-2-42 4-36 52-44 70-16 20-20 62-8 62 18 40-4 48 40 12 40z',c));

/* 遠處嘅雀：一筆過 */
const bird=(a,x,y,s,c='#fffdf4')=>a.g(`translate(${x} ${y}) scale(${s})`,()=>{a.p('M-60-14C-38-40-14-30 0-4 14-30 38-40 60-14 36-22 16-14 6 10 4 16-4 16-6 10-16-14-36-22-60-14z',c);a.p('M-6 8c4 8 8 8 12 0l-2 22-4-8-4 8z',c,1)});
const ivy=(a,x,y,s,q,c)=>a.g(`translate(${x} ${y}) rotate(${q}) scale(${s})`,()=>{a.p('M0 0C-8-12-34-8-36-26c12 2 12-6 6-18 14 2 24-8 30-24 6 16 16 26 30 24-6 12-6 20 6 18C34-8 8-12 0 0z',c);a.l('<path d="M0 0v-46M0-14l-18-14M0-14l18-14" stroke-width="3"/>')});


/* 杯、水壺、煙 */
const steam=(a,x,y,s=1,c='#fffdf0')=>a.g(`translate(${x} ${y}) scale(${s})`,()=>{a.s('M-14 0c-22-26 20-44 0-76',c,7);a.s('M14-6c-20-26 22-42 4-72',c,7)});
const mug=(a,x,y,s,c,t='#6a3a1c')=>a.g(`translate(${x} ${y}) scale(${s})`,()=>{a.l('<path d="M50-62c44-10 44 56-4 50" stroke-width="5"/>');a.f(`<path d="M50-62c44-10 44 56-4 50" stroke="${c}" stroke-width="13" fill="none"/>`);a.p('M-54-80H54L46 0c-2 10-90 10-92 0z',c);a.e(0,-80,54,13,t)});
/* 聲波：由 (x,y) 向 q 度射出去 */
const wave=(a,x,y,q,s,c,n=3)=>a.g(`translate(${x} ${y}) rotate(${q}) scale(${s})`,()=>{for(let i=0;i<n;i++){const k=34+i*30;a.s(`M${(k*.72).toFixed(0)} ${-k}C${(k*1.28).toFixed(0)} ${(-k*.5).toFixed(0)} ${(k*1.28).toFixed(0)} ${(k*.5).toFixed(0)} ${(k*.72).toFixed(0)} ${k}`,c,9-i)}});
/* 半身人（對住鏡頭）：(0,0) 係心口底 */
const bust=(a,x,y,s,{c,h,k='#ffc9a0',long,bun,gl,tie,m=1})=>a.g(`translate(${x} ${y}) scale(${s})`,()=>{if(long)a.p('M-50-50c-14-90 114-90 100 0l8 34H-58z',h);if(bun)a.c(0,-142,16,h);a.p('M-66 0c0-40 24-56 66-56S66-40 66 0z',c);if(tie)a.p('M-14-56L0-30l14-26zM0-36l-8 34h16z','#fffdf6');a.r(-12,-68,24,20,k,1,8);a.c(0,-92,36,k);a.p('M-38-90c-6-56 82-56 76 0-14-6-24-18-30-24-12 14-28 20-46 24z',h);a.f('<circle cx="-13" cy="-88" r="4" fill="#22160f"/><circle cx="13" cy="-88" r="4" fill="#22160f"/>');const d=m?'M-11-74c6 8 16 8 22 0':'M-8-72h16';a.f(`<path d="${d}" stroke="#a8443c" stroke-width="4" fill="none" stroke-linecap="round"/>`);a.l(`<path d="${d}" stroke-width="3"/>`);if(gl)a.l('<path d="M-24-96h20v16h-20zM4-96h20v16H4zM-4-90h8" stroke-width="3.500"/>')});
/* 對話泡泡 */
const bub=(a,x,y,w,h,c,t)=>{a.p(`M${x+26} ${y}h${w-52}a26 26 0 0 1 26 26v${h-52}a26 26 0 0 1-26 26h${t>0?-46:-(w-120)}l${t>0?20:-52} 44 ${t>0?-78:8}-44h${t>0?-(w-156):-24}a26 26 0 0 1-26-26v${-(h-52)}a26 26 0 0 1 26-26z`,c)};

/* 37 電話：大紅電話攞起咗聽筒，把聲由聽筒走出嚟變做磁石 */
S.s37=()=>{seed(371);const a=pad();
a.f(`<defs>${g('wl',0,0,0,620,[0,'#1a4a66'],[1,'#2f86a0'])}${r('lt',470,250,560,[0,'#fff3c0',.95],[.5,'#ffd98a',.35],[1,'#ffd98a',0])}${g('ds',0,620,0,900,[0,'#c8743a'],[1,'#7a3a1c'])}${g('rd',360,430,820,760,[0,'#ff7a5a'],[.55,'#e8392c'],[1,'#a01c20'])}${g('hs',120,120,560,330,[0,'#ff9a78'],[.5,'#ec4030'],[1,'#a01c20'])}${g('nt',900,560,1120,820,[0,'#fff6b8'],[1,'#f4cf58'])}</defs><rect width="1200" height="900" fill="#0f2f42"/><rect width="1200" height="630" fill="url(#wl)"/>`);
/* 牆：窗外夜雨 */
a.r(830,70,290,330,'#26407a',1,10);a.f('<g fill="#3a5aa0"><rect x="850" y="250" width="56" height="146"/><rect x="920" y="200" width="70" height="196"/><rect x="1010" y="270" width="90" height="126"/></g>');many(16,()=>a.f(`<rect x="${rr(856,1080)}" y="${rr(270,380)}" width="9" height="13" fill="#ffe08a"/>`));a.c(1052,128,30,'#fff2b8');a.l('<path d="M975 70v330M830 235h290" stroke-width="6"/>');a.f('<path d="M975 70v330M830 235h290" stroke="#f0d8a8" stroke-width="12"/>');a.r(812,398,326,24,'#f0d8a8',1,5);
many(12,()=>{const x=rr(850,1090),y=rr(90,330);a.l(`<path d="M${x} ${y}l-6 24" stroke-width="3"/>`)});
a.f('<rect width="1200" height="640" fill="url(#lt)"/>');
a.p('M0 622h1200v278H0z','url(#ds)',0);a.p('M0 622h1200','none');a.f('<g stroke="#e8a060" stroke-width="5" opacity=".5"><path d="M40 700c220 18 400-14 620 4M640 850c200-18 340 8 540-6M60 826c140 10 200-8 330 2"/></g>');a.l('<g stroke-width="3" opacity=".6"><path d="M40 700c120 10 180-2 250 2M860 862c100-10 200 6 320-4M60 846c140 10 200-8 300 2"/></g>');
/* 電話身 */
a.f('<ellipse cx="600" cy="800" rx="330" ry="40" fill="#3a160c" opacity=".55"/>');
a.p('M330 790c-6-50 26-120 66-190 26-46 40-78 60-104h290c20 26 34 58 60 104 40 70 72 140 66 190-2 16-14 22-30 22H360c-16 0-28-6-30-22z','url(#rd)');
a.p('M420 520c-6-44-8-70 18-74 24-4 34 14 38 34h250c4-20 14-38 38-34 26 4 24 30 18 74z','#ff8a68');a.p('M330 790h542','none');
a.c(600,656,116,'#fff6e2');a.c(600,656,46,'#ffd45a');a.f('<text x="600" y="670" text-anchor="middle" font-family="Lexend" font-weight="800" font-size="38" fill="#a01c20">24</text>');a.l('<text x="600" y="670" text-anchor="middle" font-family="Lexend" font-weight="800" font-size="38" stroke-width="2.500">24</text>');
for(let i=0;i<10;i++){const q=(-60+i*30)*Math.PI/180,x=600+Math.cos(q)*82,y=656+Math.sin(q)*82;a.c(x.toFixed(1),y.toFixed(1),19,'#3a4468')}
a.p('M694 736l22-24 14 34z','#fffdf0');
/* 電話線 */
{let d='M350 744';for(let i=0;i<9;i++)d+=`c-34-6-40 26-14 30 24 2 22-32-6-${28+i%2*4}`;}
a.s('M346 740c-70 30-150 10-176-40-14-30 18-54 40-34 20 22-14 58-48 40-46-26-60-90-34-130 18-26 50-14 46 14-6 30-52 26-68-10-20-48-4-96 30-120 26-16 48 6 36 28-14 24-50 8-52-28 0-40 18-76 48-96','#c22a26',15);
/* 聽筒 */
a.g('translate(350 220) rotate(-24)',()=>{a.p('M-190 18c0-56 90-96 190-96S190-38 190 18c0 16-8 26-20 34 10 22 8 62-14 72H96c-22-10-26-50-14-76-52-16-112-16-164 0 12 26 8 66-14 76h-60c-22-10-24-50-14-72-12-8-20-18-20-34z','url(#hs)');a.e(-126,120,48,17,'#ffb498');a.e(126,120,48,17,'#ffb498');a.l('<path d="M-150-6c40-34 100-46 150-46" stroke-width="6"/>');a.f('<path d="M-150-6c40-34 100-46 150-46" stroke="#ffd8c4" stroke-width="10" fill="none" stroke-linecap="round"/>');[-20,0,20].forEach(x=>a.f(`<circle cx="${126+x}" cy="120" r="5" fill="#7a1418"/>`))});
wave(a,532,290,40,1.05,'#fff2b0',4);
/* 走出嚟嘅磁石：I + will → I'll */
[[690,96,62,'I','#62b5ff',-8],[772,196,118,'will','#ff7a6b',7]].forEach(([x,y,w,t,c,q])=>a.g(`translate(${x} ${y}) rotate(${q})`,()=>{a.r(-w/2,-34,w,68,c,1,14);a.f(`<text y="15" text-anchor="middle" font-family="Lexend" font-weight="700" font-size="42" fill="#13201d">${t}</text>`);a.l(`<text y="15" text-anchor="middle" font-family="Lexend" font-weight="700" font-size="42" stroke-width="2.500">${t}</text>`)}));
/* 記事簿、鉛筆 */
a.g('translate(1010 740) rotate(9)',()=>{a.r(-104,-120,208,236,'url(#nt)',1,6);a.f('<g stroke="#8ab8d8" stroke-width="4"><path d="M-86-50h172M-86-8h172M-86 34h172M-86 76h172"/></g>');a.l('<g stroke-width="2.500" opacity=".7"><path d="M-86-50h172M-86-8h172M-86 34h172M-86 76h172"/></g>');[-70,-35,0,35,70].forEach(x=>{a.c(x,-106,8,'#5a3a1c');a.s(`M${x} -106v-30`,'#dfe6ee',6)});a.s('M-76-62c14-30 26 16 38-8s24 16 40-4 18 6 34-2M-76-20c16-24 22 12 42-6s28 8 40 0','#28489a',6);a.s('M-76 24c20-22 22 14 46-6','#28489a',6)});
a.g('translate(948 800) rotate(-38)',()=>{a.r(0,-11,170,22,'#ffb02e',1,3);a.p('M0-11l-34 11 34 11z','#ffe6b8');a.p('M-22-4l-12 4 12 4z','#2a2430');a.r(170,-11,24,22,'#ff9ab0',1,5)});
mug(a,122,800,1.06,'#6ad0b8');steam(a,122,700,.95);
a.l(`<path d="${spark(640,330,15)}"/><path d="${spark(120,90,17)}"/><path d="${spark(880,520,13)}"/>`);return a.out()};

/* 38 廣播：機場大堂，天花喇叭、電子牌，窗外架機起飛 */
S.s38=()=>{seed(382);const a=pad();
a.f(`<defs>${g('sk',0,0,0,620,[0,'#3a4ab0'],[.45,'#f08a7a'],[.8,'#ffd98a'],[1,'#fff2c0'])}${r('sn',300,520,420,[0,'#fff8d0',1],[.5,'#ffd070',.5],[1,'#ffd070',0])}${g('fl',0,640,0,900,[0,'#d8c8e8'],[1,'#6a5a98'])}${g('bd',0,60,0,320,[0,'#46546a'],[1,'#1c2434'])}${g('hn',800,60,1040,300,[0,'#fff6d8'],[.6,'#f0b84a'],[1,'#a8641c'])}</defs><rect width="1200" height="900" fill="#241c48"/><rect width="1200" height="640" fill="url(#sk)"/><rect width="1200" height="640" fill="url(#sn)"/>`);
a.c(300,540,64,'#fffbe0');cloud(a,130,330,.9,'#ffd8c8');cloud(a,560,430,.7,'#ffe6d0');cloud(a,1060,420,.8,'#ffc8b8');
/* 遠山、跑道 */
a.p('M0 610c120-50 260-30 380-12s360-50 520-14 240 6 300 0v60H0z','#6a5aa8');a.f('<rect y="600" width="1200" height="44" fill="#8a78b8"/>');many(9,i=>a.f(`<rect x="${20+i*136}" y="616" width="60" height="7" fill="#fff2c0"/>`));
/* 飛機 */
a.g('translate(610 470) rotate(-17) scale(1.5)',()=>{a.p('M-150-16c-40 2-46 38 0 40H96c46 2 74-10 74-18 0-12-30-24-74-24z','#fffdf6');a.p('M-20 12l-70 84h46L46 14z','#8ab4f0');a.p('M-10-20l-40-46h28L36-20z','#6a94e0');a.p('M-134-14l-34-62h34l46 60z','#ff5a4a');a.s('M-150 8H160','#ff5a4a',7,0);a.l('<path d="M-90-4H96" stroke-width="8" stroke-dasharray="3 14"/>');a.f('<path d="M-90-4H96" stroke="#3a5a9a" stroke-width="9" stroke-dasharray="7 10"/>');a.p('M126-14c14 2 24 6 28 10h-26z','#5a94e0')});
a.s('M270 600c60-14 90-30 120-46M230 624c80-10 130-26 180-46','#fffdf0',5);
/* 大窗框 */
[[0,0,30,640],[392,0,20,640],[796,0,20,640],[1172,0,28,640]].forEach(([x,y,w,h])=>a.r(x,y,w,h,'#8a7ab8'));a.r(0,632,1200,22,'#b8a8dc');
a.f('<rect y="654" width="1200" height="246" fill="url(#fl)"/>');a.f('<path d="M60 900L300 654h110L240 900zM560 900l40-246h100l40 246z" fill="#fff2c0" opacity=".35"/>');a.l('<g stroke-width="2.500" opacity=".45"><path d="M0 760h1200M180 654L20 900M420 654l-60 246M680 654l30 246M940 654l110 246"/></g>');
/* 天花電子牌 */
a.r(120,0,16,70,'#c8d0dc');a.r(600,0,16,70,'#c8d0dc');a.r(60,62,620,236,'url(#bd)',1,14);a.r(84,86,572,188,'#0c0a06',1,6);
[['417','SEOUL','30'],['208','OSAKA','14'],['316','BANGKOK','22']].forEach((r,i)=>{const y=134+i*56,c=i?'#ffc24a':'#fff0a0';[[104,r[0]],[244,r[1]],[572,r[2]]].forEach(([x,t])=>{a.f(`<text x="${x}" y="${y}" font-family="Lexend" font-weight="700" font-size="42" letter-spacing="3" fill="${c}">${t}</text>`);a.l(`<text x="${x}" y="${y}" font-family="Lexend" font-weight="700" font-size="42" letter-spacing="3" stroke-width="2">${t}</text>`)})});a.l('<path d="M96 152h548M96 208h548" stroke-width="2" opacity=".5"/>');
/* 喇叭 */
a.r(966,0,18,96,'#c8d0dc');a.g('translate(976 160) rotate(28)',()=>{a.p('M60-52L-120-118v236L60 52z','url(#hn)');a.e(-120,0,34,118,'#ffe6a8');a.e(-120,0,17,62,'#8a4a14');a.r(56,-58,70,116,'#e0962c',1,16);a.s('M-60-84v168','#fff2c8',6)});
wave(a,838,92,206,.98,'#fffbe0',4);
/* 旅客 */
man(a,250,886,1.5,{c:'#ffb03a',h:'#3a241c',p:'#28407a',back:1,bag:'#3fae8a'});man(a,410,880,1.4,{c:'#ff6a6a',h:'#5a2f18',p:'#7a3a78',back:1,skirt:1,long:1,arm:'r'});
const suit=(x,y,s,c)=>a.g(`translate(${x} ${y}) scale(${s})`,()=>{a.s('M-26-120v-64h52v64','#dfe6f0',8);a.r(-52,-124,104,124,c,1,14);a.l('<path d="M-26-112v100M0-112v100M26-112v100" stroke-width="3"/>');a.c(-34,6,10,'#2a2440');a.c(34,6,10,'#2a2440')});suit(545,872,1.05,'#4ab8e8');suit(120,866,.9,'#ff8a4a');
man(a,900,890,1.55,{c:'#6a8af0',h:'#22160f',p:'#2a2f58',arm:'l'});a.p('M770 560l44-16 12 40-44 14z','#fffdf0');suit(1030,880,1.2,'#e8c84a');
/* 一排凳 */
a.s('M1090 860v-96M1190 860v-96','#8a94b8',9);a.r(1070,716,140,26,'#ff7a8a',1,8);a.r(1070,742,140,24,'#c84a68',1,8);
a.l(`<path d="${spark(730,340,16)}"/><path d="${spark(740,90,14)}"/>`);return a.out()};

/* 39 閒聊：落雪朝早，巴士站兩個鄰居飲住嘢傾偈 */
S.s39=()=>{seed(393);const a=pad();
a.f(`<defs>${g('sk',0,0,0,640,[0,'#6a8ad8'],[.6,'#b8d4f4'],[1,'#ffeed0'])}${r('sn',930,170,380,[0,'#fffbe0',1],[1,'#fff0b8',0])}${g('gd',0,640,0,900,[0,'#fbfdff'],[1,'#a8c4e8'])}${g('gs',60,120,60,640,[0,'#d8f4ff',.55],[1,'#8ac8e8',.35])}${g('rf',0,70,0,150,[0,'#ff8a6a'],[1,'#c83a34'])}</defs><rect width="1200" height="900" fill="#3a5a98"/><rect width="1200" height="660" fill="url(#sk)"/><rect width="1200" height="660" fill="url(#sn)"/>`);
a.c(960,190,46,'#fff2b0');
/* 一排屋 */
[[640,360,170,290,'#f4a86a'],[800,320,150,330,'#e87a7a'],[940,370,160,280,'#8ac89a'],[1090,330,140,320,'#c8a0e0']].forEach(([x,y,w,h,c],i)=>{a.r(x,y,w,h,c);a.p(`M${x-14} ${y+6}L${x+w/2} ${y-78}L${x+w+14} ${y+6}z`,'#fbfdff');[[.2,.18],[.6,.18],[.2,.52]].forEach(([p,q])=>a.r(x+w*p,y+h*q,w*.22,h*.2,i%2?'#fff0a8':'#ffe27a'));a.r(x+w*.58,y+h*.56,w*.24,h*.44,'#6a3a2a');a.c(x+w*.76,y+h*.78,4,'#ffe08a',0)});
a.r(846,212,30,60,'#a85a4a');steam(a,860,206,.8,'#fffdf6');
a.p('M0 650c200-26 420 4 620-6s380-20 580 0v256H0z','url(#gd)');a.f('<path d="M0 800c300-30 800-20 1200 6v94H0z" fill="#8aa8d4" opacity=".5"/>');a.l('<path d="M0 796c300-26 800-18 1200 6" stroke-width="3" opacity=".6"/>');
/* 巴士站 */
a.p('M84 150h500v480H84z','url(#gs)',0);a.r(66,140,18,560,'#4a5a80');a.r(586,140,18,560,'#4a5a80');a.p('M40 146c0-50 30-76 70-76h450c40 0 70 26 70 76z','url(#rf)');a.p('M34 88c30-46 96-40 130-28 60-26 150-16 210-2 60-22 170-16 260 30-20 16-60 4-80 14-60-22-120 6-170-4-60 14-100-10-160 4-60 8-130 10-190-14z','#fdfeff');
a.r(110,190,150,220,'#fffdf0',1,6);a.p('M130 230c30-20 40 40 70 10s30 30 46 6M130 300h110M130 330h80','none');a.f('<path d="M130 230c30-20 40 40 70 10s30 30 46 6" stroke="#e8503a" stroke-width="7" fill="none"/>');a.c(152,374,13,'#4a9af0');a.c(214,374,13,'#ffc040');
a.r(100,566,470,24,'#c8844a',1,6);a.s('M140 590v90M530 590v90','#4a5a80',12);
a.r(652,200,14,500,'#5a6a90');a.r(614,186,92,92,'#ffcf3a',1,14);a.f('<text x="660" y="252" text-anchor="middle" font-family="Lexend" font-weight="800" font-size="52" fill="#1c3a78">7</text>');a.l('<text x="660" y="252" text-anchor="middle" font-family="Lexend" font-weight="800" font-size="52" stroke-width="2.500">7</text>');a.p('M610 186c20-20 80-20 100 0z','#fdfeff');
/* 兩個鄰居 */
man(a,250,856,2.05,{c:'#3fae7a',h:'#7a3f1c',p:'#3a3a68',long:0,arm:''});a.p('M196 556c30 14 78 14 108 0v30c-30 16-78 16-108 0z','#ffd040');a.p('M222 580h32v78h-32z','#ffd040');a.c(250,428,20,'#7a3f1c');mug(a,330,640,.62,'#ff7a6a','#fff0d8');steam(a,328,584,.62);a.c(306,626,15,'#ffc9a0');
man(a,480,862,2.12,{c:'#ffb52e',h:'#22160f',p:'#28406a',arm:''});a.p('M424 552c30 14 82 14 112 0v32c-30 16-82 16-112 0z','#e8503a');a.p('M500 578h34v82h-34z','#e8503a');a.p('M414 484c-6-62 138-62 132 0-34 16-98 16-132 0z','#4a7ae0');a.c(480,424,15,'#fdfeff');mug(a,398,648,.62,'#7ab8f4','#6a3a1c');steam(a,396,592,.62);a.c(424,640,15,'#ffc9a0');
/* 泡泡 */
bub(a,300,196,210,126,'#fffdf6',0);a.g('translate(404 258) scale(.9)',()=>{for(let i=0;i<3;i++)a.g(`rotate(${i*60})`,()=>a.s('M0-46V46M-12-36L0-24l12-12M-12 36L0 24l12 12','#5a9af0',7))});
/* 狗 */
a.g('translate(760 846)',()=>{a.p('M-74-60c0-26 30-34 74-32s66 6 66 34v56H40l-6-34h-52l-8 34h-26z','#c8783a');a.p('M50-72c-10-50 30-72 60-58 20 0 44 14 40 34-10 20-40 14-50 34-18 12-44 10-50-10z','#d88a48');a.p('M62-126c-20 4-26 34-12 50 16-4 24-28 12-50z','#8a4a20');a.s('M-74-56c-30-10-34-40-26-54','#c8783a',13);a.c(110,-104,5,'#22160f',0);a.c(150,-98,7,'#22160f');a.r(-30,-94,66,44,'#e8503a',1,8)});
many(34,i=>{const x=rr(10,1190),y=rr(10,860),q=rr(3,8);a.f(`<circle cx="${x}" cy="${y}" r="${q}" fill="#fff"/>`);if(i%3===0)a.l(`<circle cx="${x}" cy="${y}" r="${q}" stroke-width="2.500"/>`)});
return a.out()};

/* 40 開會：大螢幕三個人，枱上圖表、便利貼、咖啡 */
S.s40=()=>{seed(404);const a=pad();
a.f(`<defs>${g('wl',0,0,0,640,[0,'#2f3f78'],[1,'#5a78b8'])}${r('gw',600,280,620,[0,'#c8f4ff',.9],[.6,'#7ac8f0',.3],[1,'#7ac8f0',0])}${g('tb',0,620,0,900,[0,'#e8b070'],[1,'#8a4a24'])}${g('sc',240,60,960,500,[0,'#f4fcff'],[1,'#a8dcf0'])}</defs><rect width="1200" height="900" fill="#1c2650"/><rect width="1200" height="660" fill="url(#wl)"/><rect width="1200" height="760" fill="url(#gw)"/>`);
/* 便利貼牆 */
[[60,110,'#ffe04a',-6],[150,100,'#ff9ab8',4],[66,206,'#8ae07a',5],[158,200,'#7ac8ff',-4],[110,300,'#ffb04a',3]].forEach(([x,y,c,q])=>a.g(`translate(${x+36} ${y+36}) rotate(${q})`,()=>{a.r(-38,-38,76,76,c,1,3);a.s('M-22-14h44M-22 2h34M-22 18h40','#3a4468',4)}));
/* 鐘 */
a.c(1090,170,66,'#fffdf6');a.s('M1090 170v-40M1090 170l28 16','#2a3460',8);a.c(1090,170,7,'#e8503a',0);for(let i=0;i<12;i++){const q=i*Math.PI/6;a.l(`<path d="M${(1090+Math.cos(q)*52).toFixed(1)} ${(170+Math.sin(q)*52).toFixed(1)}L${(1090+Math.cos(q)*59).toFixed(1)} ${(170+Math.sin(q)*59).toFixed(1)}" stroke-width="4"/>`)}
/* 螢幕 */
a.r(262,46,676,474,'#26304e',1,20);a.r(284,68,632,430,'url(#sc)',1,8);
[[300,84,'#ffd8a0'],[610,84,'#c8f0b8'],[300,292,'#f0c8f0']].forEach(([x,y,c])=>a.r(x,y,292,192,c,1,10));a.r(610,292,292,192,'#fffdf6',1,10);
bust(a,446,276,1.32,{c:'#ff7a5a',h:'#3a2018',long:1});bust(a,756,276,1.32,{c:'#4a9af0',h:'#22160f',gl:1,tie:1});bust(a,446,484,1.32,{c:'#4ab87a',h:'#a85a28',bun:1});a.l('<rect x="604" y="78" width="304" height="204" rx="14" stroke-width="8"/>');a.f('<rect x="604" y="78" width="304" height="204" rx="14" stroke="#4ae07a" stroke-width="13" fill="none"/>');
/* 圖表 */
[[640,60,'#62b5ff'],[694,96,'#ffc845'],[748,76,'#ff7a6b'],[802,132,'#7ad06a']].forEach(([x,h,c])=>a.r(x,464-h,40,h,c,1,4));a.s('M640 392l58-40 56 14 64-52','#7a4ad0',9);a.p('M824 296l24 0-6 24z','#7a4ad0',0);a.l('<path d="M626 464h240"/>');
a.p('M566 520h68l10 84h-88z','#3a4670');a.e(600,622,120,17,'#3a4670');
/* 枱 */
a.p('M80 640h1040l80 260H0z','url(#tb)');a.l('<g stroke-width="3" opacity=".55"><path d="M160 700c200 14 300-8 420 2M620 830c180-12 300 8 460-4"/></g>');
/* 手提電腦、紙、杯 */
a.g('translate(300 730)',()=>{a.p('M-130-120h230l24 120h-278z','#dfe6f4');a.p('M-154 0h278l26 40h-330z','#aab8d4');a.l('<path d="M-120 14h210M-126 26h222" stroke-width="3"/>');a.c(-16,-60,16,'#8a9ac0')});
a.g('translate(616 770) rotate(-7)',()=>{a.r(-86,-76,180,150,'#fffdf6',1,4);[0,1,2,3].forEach(i=>{a.s(`M-68 ${-46+i*32}l8 9 14-20`,i<3?'#2a9a5a':'#c8d0dc',6);a.s(`M-30 ${-42+i*32}h${[98,74,90,60][i]}`,'#5a6a90',6)})});
a.g('translate(760 796) rotate(-52)',()=>{a.r(0,-9,150,18,'#e8503a',1,5);a.p('M0-9l-28 9 28 9z','#fffdf0')});
mug(a,470,700,.74,'#ffc845');steam(a,470,632,.7);mug(a,936,760,.98,'#ff7a8a');steam(a,936,668,.86);
/* 坐喺度嘅人（背面） */
const back=(x,y,s,c,h,ln)=>a.g(`translate(${x} ${y}) scale(${s})`,()=>{a.p('M-96 60c0-86 34-116 96-116s96 30 96 116z',c);a.r(-15,-74,30,26,'#ffc9a0',1,8);a.p(ln?'M-52-96c-6-76 110-76 104 0l6 66H-58z':'M-46-96c-8-72 100-72 92 0-2 40-90 40-92 0z',h);a.s('M-46-40c0-20 0-30 8-44M46-40c0-20 0-30-8-44',h,ln?10:0.1,0)});
back(150,866,1.18,'#7a6ae0','#2a1a18',1);back(1070,870,1.24,'#ff9a4a','#5a3018',0);
a.l(`<path d="${spark(230,560,15)}"/><path d="${spark(1010,340,15)}"/><path d="${spark(40,440,13)}"/>`);return a.out()};

/* 41 睇戲：大銀幕播緊夜火車，前排人影，爆谷 */
S.s41=()=>{seed(415);const a=pad();
a.f(`<defs>${g('fm',0,90,0,520,[0,'#141c5a'],[.6,'#3a6ac0'],[1,'#8ac8f0'])}${r('mn',820,190,330,[0,'#fff8d8',1],[.35,'#c8dcff',.5],[1,'#8ab0f0',0])}${g('ct',0,0,160,0,[0,'#a01c30'],[.5,'#ff5a5a'],[1,'#a01c30'])}${g('cu',1200,0,1040,0,[0,'#a01c30'],[.5,'#ff5a5a'],[1,'#a01c30'])}${r('fl',600,560,640,[0,'#8ac4ff',.7],[1,'#2a3a88',0])}${g('pb',430,640,760,900,[0,'#fff'],[1,'#e8d8d0'])}</defs><rect width="1200" height="900" fill="#0c0c22"/><rect y="500" width="1200" height="400" fill="#1a1a44"/><rect y="440" width="1200" height="460" fill="url(#fl)"/>`);
/* 銀幕 */
a.r(150,70,900,470,'#e8f0ff',1,10);a.f('<rect x="166" y="86" width="868" height="438" fill="url(#fm)"/><rect x="166" y="86" width="868" height="438" fill="url(#mn)"/>');
a.f('<clipPath id="sc"><rect x="166" y="86" width="868" height="438"/></clipPath><g clip-path="url(#sc)">');a.l('<clipPath id="sc"><rect x="166" y="86" width="868" height="438"/></clipPath><g clip-path="url(#sc)">');
a.c(820,186,54,'#fffbe0');[[230,140],[330,110],[440,170],[560,120],[680,150],[960,130],[1000,220]].forEach(([x,y],i)=>{a.f(`<path d="${star(x,y,i%2?9:13)}" fill="#fff6c0"/>`);a.l(`<path d="${star(x,y,i%2?9:13)}" stroke-width="3"/>`)});
a.p('M150 420c100-90 180-60 260-20 120-110 240-60 330 10 120-60 220-30 320 30v110H150z','#2a4a90');a.p('M150 470c200-30 600-30 900 0v70H150z','#1c2f68');
/* 火車 */
a.p('M170 330h500c50 0 96 40 116 92 6 18-4 30-20 30H170z','#ff6a4a');a.f('<rect x="170" y="414" width="606" height="38" fill="#a82a34"/>');a.p('M690 350c34 6 54 34 66 62h-66z','#c8f4ff');[210,300,390,480,570].forEach((x,i)=>{a.r(x,352,64,54,'#ffe88a',1,8);if(i===1||i===3){a.p(`M${x+14} 406c0-22 36-22 36 0z`,'#2a2f58',0);a.c(x+32,378,12,'#2a2f58',0)}});[230,330,470,570,700].forEach(x=>a.c(x,460,19,'#26304e'));a.p('M786 430l270-34v90l-272-30z','#fff6b8',0);a.l('<path d="M786 430l270-34M786 452l270 34" stroke-width="3"/>');a.s('M150 482h900','#c8d8f8',7);
cloud(a,300,300,.55,'#dfe8fb');cloud(a,460,290,.42,'#dfe8fb');a.f('</g>');a.l('</g>');
/* 字幕 */
a.r(394,484,412,34,'#0a0c18',0,6);a.f('<text x="600" y="511" text-anchor="middle" font-family="Lexend" font-weight="600" font-size="29" fill="#ffe96a">Did anyone follow you?</text>');a.l('<text x="600" y="511" text-anchor="middle" font-family="Lexend" font-weight="600" font-size="29" stroke-width="1.500">Did anyone follow you?</text>');
/* 布簾 */
a.p('M0 0h176c-14 200 10 420-44 600-40 20-90 20-132 0z','url(#ct)');a.p('M1200 0h-176c14 200-10 420 44 600 40 20 90 20 132 0z','url(#cu)');a.l('<g stroke-width="4"><path d="M44 0c6 200-4 420-10 604M92 0c10 220-6 420-24 606M136 0c4 200 4 400-28 600M1156 0c-6 200 4 420 10 604M1108 0c-10 220 6 420 24 606M1064 0c-4 200-4 400 28 600"/></g>');
a.p('M0 0h1200v40c-60 44-140 44-200 0-60 44-140 44-200 0-60 44-140 44-200 0-60 44-140 44-200 0-60 44-140 44-200 0-60 44-140 44-200 0z','#ff6a60');a.s('M0 44c60 40 140 40 200 0 60 40 140 40 200 0 60 40 140 40 200 0 60 40 140 40 200 0 60 40 140 40 200 0 60 40 140 40 200 0','#ffd45a',9);
/* 座位、人 */
const seat=(x,y,s,c)=>a.g(`translate(${x} ${y}) scale(${s})`,()=>a.p('M-74 80v-96c0-40 24-56 74-56s74 16 74 56v96z',c)),hd=(x,y,s,h,ln)=>a.g(`translate(${x} ${y}) scale(${s})`,()=>{a.p(ln?'M-46 0c-8-80 100-80 92 0l6 60H-52z':'M-44 0c-8-72 96-72 88 0-4 44-84 44-88 0z',h)});
[[180,650,'#4a3a8a',0],[340,640,'#6a4aa0',1],[860,640,'#4a5ab0',0],[1020,650,'#6a4aa0',1]].forEach(([x,y,h,l])=>{hd(x,y-60,.8,h,l);seat(x,y+20,.86,'#c83a58')});[260,500,700,940].forEach(x=>seat(x,664,.8,'#a82a4a'));
[[120,770,'#7a4a2a',1],[320,764,'#3a3a68',0],[900,764,'#8a5a30',0],[1090,772,'#3a3a68',1]].forEach(([x,y,h,l])=>{hd(x,y-64,1.06,h,l);seat(x,y+40,1.16,'#e8485e')});
/* 爆谷 */
a.p('M470 680h260l-34 220H504z','url(#pb)');[[470,504,496,534],[531,555,556,576],[592,600,618,622],[653,644,680,666],[712,690,730,696]].forEach(([p,q,m,n],i)=>i%2===0||1?a.f(`<path d="M${p} 680h28L${n} 900h-26z" fill="#ff4a40"/>`):0);a.l('<path d="M498 680l30 220M548 680l18 220M600 680v220M652 680l-18 220M702 680l-30 220" stroke-width="3"/>');
[[490,664],[530,640],[574,622],[620,618],[664,630],[706,656],[550,668],[600,650],[648,666],[512,610],[600,586],[690,606]].forEach(([x,y],i)=>a.g(`translate(${x} ${y}) rotate(${i*37}) scale(${i>8?.86:1.1})`,()=>a.p('M-6 22c-24 6-30-20-14-28-8-22 22-30 28-14 22-8 30 18 14 28 6 18-16 28-28 14z',i%3?'#fff6c8':'#ffe07a')));
/* 戲飛 */
a.g('translate(820 850) rotate(-14)',()=>{a.p('M-74-34H74v20a14 14 0 0 0 0 28v20H-74v-20a14 14 0 0 0 0-28z','#ffd45a');a.p(star(0,0,20),'#e8503a');a.l('<path d="M-44-30v60M44-30v60" stroke-width="3" stroke-dasharray="6 7"/>')});
return a.out()};

/* 42 清談節目：兩支咪、兩個壺、一對大耳筒 */
S.s42=()=>{seed(426);const a=pad();
a.f(`<defs>${g('wl',0,0,0,660,[0,'#4a2a88'],[1,'#a04ab0'])}${r('gw',600,330,560,[0,'#ffe6a8',.95],[.5,'#ff9a6a',.4],[1,'#ff9a6a',0])}${g('tb',0,650,0,900,[0,'#f0a868'],[1,'#8a4424'])}${g('mc',0,-150,0,60,[0,'#fbfdff'],[.5,'#b8c8e0'],[1,'#6a7aa0'])}${g('md',0,-150,0,60,[0,'#fff6d8'],[.5,'#f0b84a'],[1,'#a86420'])}${g('hp',420,60,780,420,[0,'#6af0e0'],[.5,'#1ca8b8'],[1,'#125a78'])}</defs><rect width="1200" height="900" fill="#2a1450"/><rect width="1200" height="670" fill="url(#wl)"/>`);
/* 隔音棉 */
for(let y=0;y<4;y++)for(let x=0;x<8;x++){const X=x*150,Y=y*150+20;if(X>330&&X<800&&Y<470)continue;a.p(`M${X+8} ${Y}h134v134H${X+8}z`,(x+y)%2?'#7a3aa0':'#8f48b4',0);a.l(`<path d="M${X+8} ${Y}h134v134H${X+8}zM${X+8} ${Y}l134 134M${X+142} ${Y}l-134 134" stroke-width="2.500" opacity=".5"/>`)}
a.f('<rect width="1200" height="760" fill="url(#gw)"/>');
/* 耳筒 */
a.s('M392 330C380 120 470 60 600 60S820 120 808 330','#1c8ea8',40,0);a.p('M372 330C358 100 470 38 600 38S842 100 828 330h-38C800 140 720 82 600 82S400 140 410 330z','url(#hp)');a.p('M352 300c0-22 18-34 40-34h34c16 0 26 10 26 26v130c0 16-10 26-26 26h-34c-22 0-40-12-40-34z','#ff6a5a');a.p('M848 300c0-22-18-34-40-34h-34c-16 0-26 10-26 26v130c0 16 10 26 26 26h34c22 0 40-12 40-34z','#ff6a5a');a.p('M452 290c30 0 40 20 40 66s-10 70-40 70z','#2a3460');a.p('M748 290c-30 0-40 20-40 66s10 70 40 70z','#2a3460');a.l('<path d="M424 96C480 62 540 56 600 56" stroke-width="6"/>');
/* 耳筒中間嘅聲波 */
[26,54,92,130,88,150,104,60,118,74,34].forEach((h,i)=>a.r(500+i*19,356-h/2,11,h,['#62d0ff','#ffe04a','#ff9ab0'][i%3],1,5));
/* 直播燈 */
a.r(486,118,228,84,'#2a1c30',1,14);a.r(498,130,204,60,'#ff3a34',1,8);a.f('<text x="600" y="176" text-anchor="middle" font-family="Lexend" font-weight="800" font-size="42" letter-spacing="4" fill="#fffbe0">ON AIR</text>');a.l('<text x="600" y="176" text-anchor="middle" font-family="Lexend" font-weight="800" font-size="42" letter-spacing="4" stroke-width="2.500">ON AIR</text>');a.l('<path d="M470 128l-26-14M466 160h-30M470 192l-26 14M730 128l26-14M734 160h30M730 192l26 14" stroke-width="5"/>');
/* 枱 */
a.p('M0 654h1200v246H0z','url(#tb)',0);a.p('M0 654h1200','none');a.l('<g stroke-width="3" opacity=".5"><path d="M40 740c220 14 400-10 560 4M640 860c200-14 340 8 520-6"/></g>');
/* 兩支咪 */
const mic=(x,y,s,q,c)=>{a.s(`M${x} ${y+60}v150`,'#c8d0e0',13);a.e(x,y+216,78,20,'#5a6488');a.g(`translate(${x} ${y}) rotate(${q}) scale(${s})`,()=>{a.p('M-64-92c0-84 128-84 128 0v92c0 72-128 72-128 0z',`url(#${c})`);a.l('<path d="M-64-92H64M-64-60H64M-64-28H64M-32-150v156M0-156v164M32-150v156" stroke-width="3"/>');a.r(-72,-14,144,26,'#e8503a',1,8);a.s('M-84-30c-4 70 30 100 84 100s88-30 84-100','#dfe6f4',9)})};
mic(258,560,1.12,-14,'mc');mic(942,560,1.12,14,'md');
/* 兩個壺：英國茶壺、美國水煲 */
a.g('translate(462 784)',()=>{a.l('<path d="M92-60c50-20 60 50 0 60" stroke-width="5"/>');a.f('<path d="M88-62c56-24 66 58 0 62" stroke="#3a78e0" stroke-width="16" fill="none"/>');a.p('M-86-40c-40-6-46-44-74-52l10-14c40 0 50 24 76 26z','#4a8af0');a.p('M-92-30c0-54 40-74 92-74s92 20 92 74S54 60 0 60-92 24-92-30z','#4a8af0');a.p('M-44-100c4-22 84-22 88 0z','#7ab0ff');a.c(0,-126,12,'#ffd45a');a.p('M-40-40l80 54M40-40l-80 54M0-54v84M-56-13H56','none');a.f('<path d="M-40-40l80 54M40-40l-80 54" stroke="#fffdf6" stroke-width="12"/><path d="M0-54v84M-56-13H56" stroke="#ff5a4a" stroke-width="13"/>')});steam(a,304,672,.72);
a.g('translate(736 790)',()=>{a.s('M-60-96C-66-176 66-176 60-96','#3a2430',13);a.p('M84-30c40-10 40-46 66-58l-12-14c-40 6-44 30-66 36z','#ff8a4a');a.p('M-90 50c-10-76 6-142 44-150h92c38 8 54 74 44 150z','#ff8a4a');a.r(-34,-112,68,16,'#ffb47a',1,6);a.p(star(0,-22,34),'#fffdf6');a.f('<path d="M-88 30h176" stroke="#fffdf6" stroke-width="10"/>')});steam(a,888,664,.72);
mug(a,600,872,.78,'#ffe08a');

a.l(`<path d="${spark(90,600,16)}"/><path d="${spark(1120,610,16)}"/><path d="${spark(330,90,14)}"/><path d="${spark(880,80,14)}"/>`);return a.out()};
return S};

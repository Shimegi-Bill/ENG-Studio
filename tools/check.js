// 上載前行一次：node tools/check.js（檢查教材格式同版本號）
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
global.window={};require(path.join(root,'data.js'));const D=window.ENG_DATA,html=fs.readFileSync(path.join(root,'index.html'),'utf8');
let bad=0;const err=m=>{bad++;console.log('❌ '+m)};
const v=/__ENG_VER='([^']+)'/.exec(html)[1],FILES=['data','pos','route','route2','route3','route4','route5','route6','books','dict'];
for(const f of FILES){const x=(new RegExp(`src="${f}\\.js\\?v=([^"]+)"`).exec(html)||[])[1];if(x!==v)err(`${f}.js 版本號唔一樣：${v} / ${x}`)}
if(!html.includes(`src="voice.js?v=${v}"`))err('voice.js 版本號唔一樣');
const glyphs=new Set([...html.slice(html.indexOf('const G={'),html.indexOf('const GC=')).matchAll(/(?:^|,|\(G,\{|\{|\n)([a-z]+):'/g)].map(m=>m[1]));
const flat=t=>t.split('~')[0].replace(/^\[|\]$/g,'').replace(/:[A-Z](?= |$)/g,'').replace(/_/g,' ');
let n=0;const seen=new Set();
D.stages.forEach((s,i)=>s.lessons.forEach((l,j)=>{if(l.s.length!==5)err(`${i+1}-${j+1} 唔係 5 句`);if(!(s.ex<5))err(`${i+1} 例句編號錯`);l.s.forEach((r,k)=>{n++;const id=`${i+1}-${j+1}-${k+1}`,ch=r[0].split('|'),en=ch.map(flat).join(' ');
  if(ch.length!==r[1].length)err(id+' 磁石同顏色數目唔同');if([...r[1]].some(c=>!D.roles[c]))err(id+' 有唔識嘅顏色');if(ch.some(c=>!c.includes('~')))err(id+' 有磁石冇中文');
  const [gi,ga]=[+r[3].split(':')[0],r[3].slice(r[3].indexOf(':')+1).split(',')];if(!ch[gi])err(id+' 填空位置錯');if(ga.length!==2)err(id+' 填空要 2 個錯選擇');if(ga.some(a=>a.replace(/;/g,',').toLowerCase()===flat(ch[gi]).toLowerCase()))err(id+' 錯選擇同答案一樣');
  if(r[4].replace(/[.?]$/,'').toLowerCase()===en.toLowerCase())err(id+' 錯句同啱句一樣');if(!r[5])err(id+' 冇解釋');r[6].split(' ').forEach(g=>glyphs.has(g)||err(id+' 冇圖 '+g));
  if(seen.has(en))err(id+' 重複 '+en);seen.add(en)})}));
for(const f of['A','B']){if(D.tests[f].length!==10)err('測試卷 '+f);D.tests[f].forEach((r,i)=>{const id=f+i,ch=r[0].split('|');if(ch.length!==r[1].length)err(id+' 數目唔同');if(seen.has(ch.join(' ')))err(id+' 同課堂重複');r[3].split(',').forEach(d=>ch.includes(d)&&err(id+' 多餘磁石同答案撞 '+d));r[4].split(' ').forEach(g=>glyphs.has(g)||err(id+' 冇圖 '+g))})}
/* ── 路線教材 route.js ── */
for(const f of FILES.slice(1))require(path.join(root,f+'.js'));const R=window.ENG_ROUTE,plain=t=>t.replace(/\*/g,''),need=f=>fs.existsSync(path.join(root,f))||err('冇檔案 '+f);
['fonts/kai.woff2','fonts/lexend.woff2','art/board.webp','art/wood.webp','art/grain.webp'].forEach(need);
[...html.matchAll(/url\((art\/[^)]+|fonts\/[^)]+)\)/g)].forEach(m=>need(m[1]));
const three=(o,id,k=3)=>{if(!Array.isArray(o)||o.length!==k)err(`${id} 要 ${k} 個選擇`);else if(new Set(o).size!==o.length)err(id+' 選擇重複')};
const NS=36,KIND=['slip','score','qa','line','sci','plaq','gov','step','bill','lease','pop','note','chart','sms','notice','talk','mail','letter','news','shop','pass','label','pin','story','chat','thread','cv','form','faq','forum','info','speech','tale','poem','live','abs','op'], DUO=[];
if([R.stations,R.tricks,R.texts,R.words].some(a=>a.length!==NS))err(`要 ${NS} 站`);
if(R.stations.flatMap(s=>s.st).join()!==D.stages.map((_,i)=>i+1).join())err('句型未分晒去各站');
const words=new Map();let nw=0,nt=0,ng=0;
R.stations.forEach((s,i)=>{need(`art/s${i+1}.webp`);need(`art/t${i+1}.webp`);if(!s.can||s.more.length!==3)err('站 '+(i+1)+' 冇寫學完做到乜');
  if(R.words[i].length!==4)err('站 '+(i+1)+' 要 4 組字');R.words[i].forEach((g,k)=>{if(g.w.length!==8)err(`w${i+1}-${k+1} 唔係 8 個字`);g.w.forEach(x=>{nw++;const p=x.split('|'),id=`w${i+1}-${k+1} ${p[0]}`;if(p.length!==5||p.some(y=>!y))err(id+' 欄位唔齊');if(!D.roles[p[1]]&&p[1]!=='-')err(id+' 冇呢隻顏色 '+p[1]);if(words.has(p[0].toLowerCase()))err(id+' 重複');words.set(p[0].toLowerCase(),id)})})});
R.tricks.forEach((t,i)=>{if(!/\*[^*]+\*/.test(t.ex[0]))err('招 '+(i+1)+' 例子冇標字');t.l.forEach((l,j)=>{if(l.s.length!==6)err(`t${i+1}-${j+1} 唔係 6 題`);l.s.forEach((x,k)=>{ng++;const id=`t${i+1}-${j+1}-${k+1}`;if((x[0].match(/\*[^*]+\*/g)||[]).length!==1)err(id+' 要啱啱好標一個字');three(x[2],id,l.two?2:3);if(!x[4])err(id+' 冇解釋');if(!l.two&&x[2].some(o=>o.length>14))err(id+' 選擇太長');x[3].split('|').forEach(c=>c&&!plain(x[0]).toLowerCase().includes(c.toLowerCase())&&err(`${id} 原文搵唔到線索「${c}」`))})})});
const doc=(t,id,test)=>{nt++;if(!KIND.includes(t.k))err(id+' 冇呢款文件 '+t.k);if(t.k==='pass'&&(t.cells||[]).length!==3)err(id+' 車票要 3 格');if(t.k==='step'&&(t.cells||[]).length!==2)err(id+' 步驟卡要 2 格');if(t.k==='score'&&(t.cells||[]).length!==2)err(id+' 比分要 2 隊');if((t.k==='qa'||t.k==='op')&&!t.who)err(id+' 訪問、專欄要寫 who');if(t.k==='abs'&&t.heads.length!==4)err(id+' 摘要要 4 格');if(t.k==='line'&&(!t.cap||t.pre==null))err(id+' 折線圖要 cap 同 pre');if((t.k==='sci'||t.fig)&&!html.includes(`${t.fig}:'<svg`))err(id+' 冇插圖 '+t.fig);if(t.k==='pop'&&(t.btns||[]).length!==2)err(id+' 彈出框要 2 個掣');if(t.k==='chat'&&((t.who||[]).length<3||!t.me||!t.heads))err(id+' 群組資料唔齊');if(['thread','forum','live','abs'].includes(t.k)&&(!t.heads||t.heads.length!==t.b.trim().split(/\n\s*\n/).length))err(id+' 段頭數目唔啱');if(['cv','form'].includes(t.k)&&!t.heads)err(id+' 冇段標題');if(['speech','tale','poem'].includes(t.k)&&!t.head)err(id+' 冇標題');const L=t.b.trim().split('\n').map(l=>l.trim()).filter(Boolean).map(l=>{const e=l.indexOf('=');if(e<0||!l.slice(e+1))err(id+' 冇中文：'+l);if(l.startsWith('# ')){const c=l.slice(2,e).split('|');if(c.length!=={bill:3,chart:2,line:2,plaq:2,cv:2,form:2,info:2}[t.k])err(id+' 表格行格數錯：'+l);if((t.k==='chart'||t.k==='line')&&!(+c[1]>0))err(id+' 棒形圖要數字：'+l);return{c:c.map(x=>'- '+x),en:c.join(' ')}}const c=l.slice(0,e).replace(/^[A-D]>/,'').split('|');c.forEach(x=>{if(x[1]!==' '||(x[0]!=='-'&&!D.roles[x[0]]))err(`${id} 顏色錯：${x}`)});return{c,en:c.map(x=>x.slice(2)).join(' ')}});
  const all=L.map(l=>l.en).join(' '),st=[...all.matchAll(/\*([^*]+)\*/g)].map(m=>m[1]);if(st.slice().sort().join()!==t.w.map(w=>w[0]).sort().join())err(`${id} 標咗嘅字同估字題唔夾：${st} / ${t.w.map(w=>w[0])}`);
  t.w.forEach(w=>{three(w[2],id+' '+w[0]);if(test)return;if(!(w[1]>=1&&w[1]<=NS))err(id+' '+w[0]+' 冇寫用邊招');if(!w[4])err(id+' '+w[0]+' 冇解釋');(w[3]||'').split('|').forEach(c=>c&&!L.some(l=>plain(l.en).toLowerCase().includes(c.toLowerCase()))&&err(`${id} ${w[0]} 原文搵唔到線索「${c}」`))});
  if(t.duo){(t.pic||'').split(' ').forEach(g=>g&&!glyphs.has(g)&&err(id+' 冇圖 '+g));return L}
  if(t.q.length!==3)err(id+' 要 3 條問題');t.q.forEach((q,k)=>{three(q.slice(1,4),`${id} 問題 ${k+1}`);if(!test&&!L[q[4]])err(`${id} 問題 ${k+1} 答案句編號錯`)});(t.pic||'').split(' ').forEach(g=>g&&!glyphs.has(g)&&err(id+' 冇圖 '+g))};
R.texts.forEach((a,i)=>{if(a.length!==5)err('站 '+(i+1)+' 要 5 篇');a.forEach((t,j)=>doc(t,`r${i+1}-${j+1}`))});doc(R.rt.A,'rtA',1);doc(R.rt.B,'rtB',1);
/* ── 文章骨架 maps：第 19 站開始，每站 2 課、每課 3 段 ── */
const SLOT={tree:'mddd',vs:'aabb',fix:'123',why:'1234',time:'1234',case:'ceez'};let nm=0;const segs=[];
for(let n=19;n<=24;n++){const m=(R.maps||{})[n];if(!m){err('站 '+n+' 冇骨架');continue}if(!SLOT[m.k]||!m.n||!m.idea||m.sig.length!==3||m.l.length!==2)err('骨架 '+n+' 資料唔齊');
  m.l.forEach((l,j)=>{if(l.s.length!==3)err(`b${n}-${j+1} 唔係 3 段`);l.s.forEach((g,k)=>{nm++;const id=`b${n}-${j+1}-${k+1}`,L=g.b.trim().split('\n').map(x=>x.trim()),want=SLOT[m.k]+(m.k==='fix'?'x':'');L.forEach(x=>{const e=x.lastIndexOf('=');if(e<0||!x.slice(e+1))err(id+' 冇中文：'+x);segs.push([x.slice(0,e),id])});
    const all=L.map(x=>x.slice(0,x.lastIndexOf('='))).join(' '),sg=[...all.matchAll(/\*([^*]+)\*/g)].map(x=>x[1].toLowerCase()),tx=plain(all).toLowerCase();if(!sg.length)err(id+' 冇標路牌字');if(g.c.map(x=>x[1]).sort().join('')!==[...want].sort().join(''))err(id+' 卡同格唔夾');if(new Set(g.c.map(x=>x[0])).size!==4||g.c.some(x=>x[0].length>11))err(id+' 卡重複或者太長');if((m.k==='vs')!==!!g.h)err(id+' 兩邊個名唔齊');
    three(g.q.slice(1),id+' 路牌題');if(!sg.includes(g.q[1].toLowerCase()))err(id+' 答案唔係標咗嗰啲字');g.q.slice(1).forEach(o=>tx.includes(o.toLowerCase())||err(`${id} 原文冇「${o}」`))})})}
/* ── 長文搵位 longs、對住睇 duos：長文第 25 站開始，對住睇第 25–30 站 ── */
let nl=0,nd=0;
for(let n=25;n<=NS;n++){const m=(R.longs||{})[n],id='f'+n;if(!m){err('站 '+n+' 冇長文');continue}nl++;if(!m.t||!m.head||!m.from||(m.tip||[]).length!==2||m.s.length!==5)err(id+' 資料唔齊');m.pic.split(' ').forEach(g=>glyphs.has(g)||err(id+' 冇圖 '+g));
  const S=m.s.map((s,i)=>{if(s.length!==3)err(`${id} 第 ${i+1} 段資料唔齊`);segs.push([s[0],id]);return s[2].trim().split('\n').map(x=>{x=x.trim();const e=x.lastIndexOf('=');if(e<0||!x.slice(e+1))err(id+' 冇中文：'+x);segs.push([x.slice(0,e),id]);return x})});
  if(m.q.map(q=>q[0]).join()!=='sec,sec,head,line,line,line,sum')err(id+' 題目次序錯');
  m.q.forEach((q,k)=>{const w=`${id} 題 ${k+1}`;if(q[0]==='sec'&&!S[q[2]])err(w+' 段編號錯');if(q[0]==='head'){three(q[2],w);if(q[2][0]!==m.s[q[1]][0])err(w+' 小標題同正文唔一樣')}if(q[0]==='line'&&(!(S[q[2]]||[])[q[3]]||!q[4]))err(w+' 句編號錯或者冇解釋');if(q[0]==='sum')three(q.slice(2),w)})}
for(let n=25;n<=30;n++){const m=(R.duos||{})[n],id='d'+n;if(!m){err('站 '+n+' 冇對住睇');continue}nd++;if(!m.t||m.d.length!==2||m.q.length!==3)err(id+' 資料唔齊');
  const L=m.d.map((t,i)=>{if(!t.t||t.t.length>4)err(id+' 分頁名要 1 至 4 個字');t.w=[];t.duo=1;DUO.push([t,id]);return doc(t,`${id}-${'ab'[i]}`)});nt-=2;
  m.q.forEach((q,k)=>{three(q.slice(1,4),`${id} 題 ${k+1}`);if(!L[0][q[4]]||!L[1][q[5]])err(`${id} 題 ${k+1} 句編號錯`)});if(!L[0][m.gap[1]]||!L[1][m.gap[2]]||!m.gap[3])err(id+' 唔夾嗰句編號錯')}
/* ── 拆長句 peel、限時讀 runs：第 31 站開始，每站各一份 ── */
let np=0,nr=0;const wc=t=>t.split(/\s+/).filter(x=>/[a-z0-9]/i.test(x)).length;
for(let n=31;n<=NS;n++){const m=(R.peel||{})[n],id='g'+n,u=(R.runs||{})[n],iv='v'+n;
  if(!m)err('站 '+n+' 冇拆長句');else{if(!m.t||(m.tip||[]).length!==2||m.s.length!==5)err(id+' 資料唔齊');
    m.s.forEach((x,k)=>{np++;const w=`${id}-${k+1}`,c=x[0].split('|').map(y=>{const g=/^([A-Z-])(!?) ([^~]+)~(.+)$/.exec(y);if(!g||(g[1]!=='-'&&!D.roles[g[1]])){err(`${w} 格式錯：${y}`);return{r:'-',b:'',en:''}}return{r:g[1],b:g[2],en:g[3]}}),en=c.map(y=>y.en).join(' ');segs.push([en,w]);
      if(c.filter(y=>y.b&&y.r==='S').length!==1||!c.some(y=>y.b&&y.r==='V'))err(w+' 骨架要一個主角同動詞');if(!/[.?!]$/.test(en))err(w+' 冇句號');if(wc(en)<20)err(`${w} 得 ${wc(en)} 個字，唔夠長`);if(c.filter(y=>!y.b).length<2)err(w+' 補充太少');if(!x[2]||!c[x[3]]||c[x[3]].b)err(w+' 補充題答案要係補充嗰截');three(x[4],w+' 重點')})}
  if(!u)err('站 '+n+' 冇限時讀');else{nr++;const L=u.b.trim().split('\n').map(x=>x.trim()).filter(Boolean),en=L.map(x=>{const e=x.lastIndexOf('=');if(e<0||!x.slice(e+1))err(iv+' 冇中文：'+x);segs.push([x.slice(0,e),iv]);return x.slice(0,e)}).join(' ');if(wc(en)<170||wc(en)>230)err(`${iv} 有 ${wc(en)} 個字，要 170–230`);if(!u.t||!u.head||u.q.length!==4)err(iv+' 資料唔齊');u.pic.split(' ').forEach(g=>glyphs.has(g)||err(iv+' 冇圖 '+g));u.q.forEach((q,k)=>three(q.slice(1),`${iv} 題 ${k+1}`))}}
/* ── 顏色同詞性 pos.js ── */
{require(path.join(root,'pos.js'));const P=window.ENG_POS,PK=/^[npvadictmx]$/,used=new Set();let nq=0;
  for(const r in D.roles){const x=P.role[r];if(!x||!x.en||!x.say||!x.how.length||!x.not)err('顏色 '+r+' 資料唔齊');else{const c=x.ex[0].split('|');if(c.length!==x.ex[1].length||!x.ex[1].includes(r))err('顏色 '+r+' 例句唔啱')}}
  for(const k of'npvadict'){const x=P.pos[k];if(!x||!x.ch||!x.zh||!x.en||!x.ab||!x.say||x.eg.length!==4||!x.how.length)err('詞性 '+k+' 資料唔齊')}
  for(const k in P.cmp){const c=P.cmp[k];if(c.length!==3||c[1].length!==2)err('對比 '+k+' 資料唔齊');c[1].forEach(x=>{const w=x[0].split('|');if(w.length!==x[1].length||!w[x[2]]||(x[3]&&(!w[x[2]].split('~')[0].split(' ').includes(x[3])||!P.pos[x[4]])))err('對比 '+k+' 圈錯')})}
  const tag=(t,w)=>t.split(' ').map(x=>{const m=/^(\*?)([^*/]+)(\*?)\/(.)$/.exec(x);if(!m||!PK.test(m[4])||m[1]!==m[3]){err(w+' 詞性標錯 '+x);return{}}return{t:m[2],on:!!m[1],p:m[4]}});
  if(P.les.length!==6)err('顏色同詞性要 6 課');P.les.forEach((l,i)=>l.q.forEach((q,k)=>{const w=`c${i+1}-1 第 ${k+1} 題`;if(typeof q==='string'){used.add(q);if(!P.role[q]&&!P.pos[q]&&!P.cmp[q])err(w+' 冇呢張卡 '+q);return}nq++;const[f]=q;if(!q[q.length-1])err(w+' 冇解釋');
    if(f==='r'){const c=q[1].split('|');if(c.length!==q[2].length||!q[2][q[3]]||q[4].includes(q[2][q[3]])||[...q[2]+q[4]].some(r=>!D.roles[r]))err(w+' 唔啱')}
    else if(f==='w'){if(!q[1].includes('___')||q[2]===q[3])err(w+' 唔啱')}
    else{const a=tag(q[1],w);if(f==='k'){const o=a.filter(x=>x.on);if(o.length!==1||q[2].includes(o[0].p))err(w+' 唔啱')}else if(f==='f'){if(!a.some(x=>x.p===q[2])||!P.pos[q[2]])err(w+' 冇嘢搵')}else if(f==='h'){if(!a[q[2]]||!a[q[3]]||q[2]===q[3]||!'ad'.includes(a[q[2]].p))err(w+' 唔啱')}else err(w+' 唔識呢種題 '+f)}}));
  for(const k of[...Object.keys(D.roles),...'npvadict',...Object.keys(P.cmp)])if(!used.has(k))err('冇一課教 '+k);
  const ck=(raw,g,id)=>{const t=(P.tok[g]||'').split(' ')[ck[g]=(ck[g]??-1)+1],c=raw[0].split('|').map(x=>flat(x).split(' ').filter(y=>y!=='—').length);if(!t||t.split('|').map(x=>x.length).join()!==c.join()||[...t.replace(/\|/g,'')].some(x=>!PK.test(x)))err(id+' 每個字嘅詞性唔夾（改咗句子要改埋 pos.js 嘅 tok）')};
  D.stages.forEach((s,i)=>s.lessons.forEach((l,j)=>l.s.forEach((x,k)=>ck(x,i+1,`${i+1}-${j+1}-${k+1}`))));for(const f of['A','B'])D.tests[f].forEach((x,i)=>ck(x,f,f+i));
  const W={};for(const k in P.w){if(!P.pos[k])err('冇呢種詞性 '+k);P.w[k].split(',').forEach(e=>{if(W[e])err('字卡詞性重複 '+e);W[e]=k})}R.words.flat().forEach(g=>g.w.forEach(x=>{const e=x.split('|')[0];if(!W[e])err('字卡冇詞性：'+e)}));
  console.log(`顏色同詞性：${Object.keys(P.role).length} 隻色、8 種詞性、${Object.keys(P.cmp).length} 張對比、${nq} 題、${Object.keys(W).length} 個字有詞性`)}
/* ── 書架 books.js、字典 dict.js ── */
const EMS='\n'+html.slice(html.indexOf('const EM={'),html.indexOf('const emb=')),B=window.ENG_BOOKS,X=window.ENG_DICT,ids=new Set(),nameOk=new Set('Amy Ben Kelly Ken Sam Tom Mei Chan Wong Lee Ho Lam Smith Grace Jack John Joyce Lily Marco Peter Anna Fong Cheung Tam Osaka Kyoto QuickBox Joyce Mei Marco Lion SkyTalk Spain Thailand London Tenancy Hong Kong Ebbinghaus SK QB M B Harbour Rovers Nora Kwan Grey Ivy Lok BrightTech SunnySoft MegaMart Yip Karl von Frisch Nobel Colombia Rose Billy Arthur China Europe American Taiwan Ada Fok Elisha Otis New York XK Consumer Victor Lau Bay Au Mimi Leo Fai Bob Silva Gary Dahl California Mexico Pacific Australia Caledonia Yu Windy Australian Moy Rita Helen Park Northfield Cityview Station Hill Lake Kim Chu Ng Penicillin D CHAN SIU MING Siu Ming Inky Kamikatsu Dusty ShopNest Jules Verne Fogg Sue Johnsy Behrman K L Dora Pak O Henry Della Jim Guy de Maupassant Mathilde Otsuchi Itaru Sasaki Alan Ando Momofuku Anton Chekhov Arlen Cole Daniel Gomera La Harwick Holt H Jadav Payeng Joe Karin Lind Lundo Mak Nations Ostrey Percy Spencer Reed Rosa Sorvia Velmara'.split(' '));let nb=0;
const known=(s,id)=>(s.match(X.WORD)||[]).forEach(w=>X.look(w)||nameOk.has(w.replace(/['’]s$/,''))||err(`${id} 字典冇「${w}」`));
B.forEach(b=>{if(ids.has(b.id))err('書重複 '+b.id);ids.add(b.id);if(!(b.lv>=1&&b.lv<=3)||!b.zh||!b.c||!EMS.includes(`\n${b.em}:'`))err(b.id+' 書面資料唔齊（燙金圖 '+b.em+'）');if(b.q.length!==3)err(b.id+' 要 3 條問題');b.q.forEach((q,k)=>three(q.slice(1),`${b.id} 問題 ${k+1}`));
  b.p.forEach(p=>p.trim().split('\n').forEach(l=>{const e=l.lastIndexOf('=');if(e<0||!l.slice(e+1))err(b.id+' 冇中文：'+l);const en=l.slice(0,e);nb+=en.split(' ').length;known(en,b.id)}))});
[...R.texts.flat(),R.rt.A,R.rt.B,...DUO.map(x=>x[0])].forEach(t=>t.b.split('\n').forEach(l=>{const e=l.lastIndexOf('=');if(e>0)known(l.trim().replace(/^[A-D]>/,'').split('=')[0].replace(/^# /,'- ').split('|').map((x,i)=>plain(l.trim().startsWith('# ')&&i?x:x.slice(2))).join(' '),t.t)}));
segs.forEach(([x,id])=>known(plain(x),id));
/* ── 錄音 voice.js、audio/ ── */
{require(path.join(root,'voice.js'));const V=window.ENG_VOICE,code=new Set(),dir=new Set(fs.readdirSync(path.join(root,'audio')));let k=0,mb=0,ms=0;if(!V.v)err('錄音冇版本');
  for(const n in V.p){const f=n+'.mp3',c=V.p[n];if(!dir.delete(f)){err('冇錄音檔 '+f);continue}const u=fs.readFileSync(path.join(root,'audio',f)),z=u[6]<<21|u[7]<<14|u[8]<<7|u[9];mb+=u.length/1e6;
    if(u.toString('latin1',0,3)!=='ID3')err('錄音檔頭唔啱 '+f);const H=JSON.parse(u.toString('latin1',25,10+z));let o=10+z;if(H.length*5!==c.length)err('錄音數目唔夾 '+f);
    H.forEach(([h,l,t],i)=>{const q=c.slice(i*5,i*5+5);if(code.has(q))err('錄音撞碼 '+f+' '+q);code.add(q);if(u[o]!==255||(u[o+1]&0xe0)!==0xe0)err('錄音段開頭唔係 mp3 '+f+' '+i);const s=l/4e3;ms+=s;if(s<.25||s>25)err('錄音長度怪 '+f+' '+i+' '+s);if(t&&(t[0]!==0||t.some((x,j)=>j&&x<=t[j-1])||t.at(-1)>s*1e3-60))err('磁石時間唔啱 '+f+' '+i+' '+t);o+=l;k++});if(o!==u.length)err('錄音檔長度唔啱 '+f)}
  dir.forEach(f=>err('多咗錄音檔 '+f));if(mb>110)err('錄音太大 '+mb);console.log(`錄音：${Object.keys(V.p).length} 包、${k} 段、${Math.round(ms/60)} 分鐘、${mb.toFixed(1)}MB`)}
console.log(`書架：${B.length} 本、${nb} 個字`);
console.log(`路線：${nw} 個字、${ng} 題估字、${nt} 篇文件、${nm} 段骨架、${nl} 篇長文、${nd} 套對住睇、${np} 句拆長句、${nr} 篇限時讀`);
console.log(`${n} 句、${glyphs.size} 幅圖、版本 ${v}：${bad?bad+' 個問題':'冇問題'}`);process.exit(bad?1:0);

// 上載前行一次：node tools/check.js（檢查教材格式同版本號）
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
global.window={};require(path.join(root,'data.js'));const D=window.ENG_DATA,html=fs.readFileSync(path.join(root,'index.html'),'utf8');
let bad=0;const err=m=>{bad++;console.log('❌ '+m)};
const v=/__ENG_VER='([^']+)'/.exec(html)[1],dv=/src="data\.js\?v=([^"]+)"/.exec(html)[1];const rv=(/src="route\.js\?v=([^"]+)"/.exec(html)||[])[1];if(v!==dv||v!==rv)err(`版本號唔一樣：${v} / ${dv} / ${rv}`);
const glyphs=new Set([...html.slice(html.indexOf('const G={'),html.indexOf('const GC=')).matchAll(/(?:^|,|\(G,\{|\{|\n)([a-z]+):'/g)].map(m=>m[1]));
const flat=t=>t.split('~')[0].replace(/^\[|\]$/g,'').replace(/:[A-Z](?= |$)/g,'').replace(/_/g,' ');
let n=0;const seen=new Set();
D.stages.forEach((s,i)=>s.lessons.forEach((l,j)=>{if(l.s.length!==5)err(`${i+1}-${j+1} 唔係 5 句`);l.s.forEach((r,k)=>{n++;const id=`${i+1}-${j+1}-${k+1}`,ch=r[0].split('|'),en=ch.map(flat).join(' ');
  if(ch.length!==r[1].length)err(id+' 磁石同顏色數目唔同');if([...r[1]].some(c=>!D.roles[c]))err(id+' 有唔識嘅顏色');if(ch.some(c=>!c.includes('~')))err(id+' 有磁石冇中文');
  const [gi,ga]=[+r[3].split(':')[0],r[3].slice(r[3].indexOf(':')+1).split(',')];if(!ch[gi])err(id+' 填空位置錯');if(ga.length!==2)err(id+' 填空要 2 個錯選擇');if(ga.some(a=>a.replace(/;/g,',').toLowerCase()===flat(ch[gi]).toLowerCase()))err(id+' 錯選擇同答案一樣');
  if(r[4].replace(/[.?]$/,'').toLowerCase()===en.toLowerCase())err(id+' 錯句同啱句一樣');if(!r[5])err(id+' 冇解釋');r[6].split(' ').forEach(g=>glyphs.has(g)||err(id+' 冇圖 '+g));
  if(seen.has(en))err(id+' 重複 '+en);seen.add(en)})}));
for(const f of['A','B']){if(D.tests[f].length!==10)err('測試卷 '+f);D.tests[f].forEach((r,i)=>{const id=f+i,ch=r[0].split('|');if(ch.length!==r[1].length)err(id+' 數目唔同');if(seen.has(ch.join(' ')))err(id+' 同課堂重複');r[3].split(',').forEach(d=>ch.includes(d)&&err(id+' 多餘磁石同答案撞 '+d));r[4].split(' ').forEach(g=>glyphs.has(g)||err(id+' 冇圖 '+g))})}
/* ── 路線教材 route.js ── */
require(path.join(root,'route.js'));const R=window.ENG_ROUTE,plain=t=>t.replace(/\*/g,''),need=f=>fs.existsSync(path.join(root,f))||err('冇檔案 '+f);
['fonts/kai.woff2','fonts/lexend.woff2','art/board.webp','art/wood.webp','art/grain.webp'].forEach(need);
[...html.matchAll(/url\((art\/[^)]+|fonts\/[^)]+)\)/g)].forEach(m=>need(m[1]));
const three=(o,id,k=3)=>{if(!Array.isArray(o)||o.length!==k)err(`${id} 要 ${k} 個選擇`);else if(new Set(o).size!==o.length)err(id+' 選擇重複')};
if(R.stations.length!==6||R.tricks.length!==6||R.texts.length!==6||R.words.length!==6)err('要 6 站');
if(R.stations.flatMap(s=>s.st).join()!=='1,2,3,4,5,6,7,8,9,10')err('10 種句型未分晒去 6 站');
const words=new Map();let nw=0,nt=0,ng=0;
R.stations.forEach((s,i)=>{need(`art/s${i+1}.webp`);need(`art/t${i+1}.webp`);if(!s.can||s.more.length!==3)err('站 '+(i+1)+' 冇寫學完做到乜');
  if(R.words[i].length!==4)err('站 '+(i+1)+' 要 4 組字');R.words[i].forEach((g,k)=>{if(g.w.length!==8)err(`w${i+1}-${k+1} 唔係 8 個字`);g.w.forEach(x=>{nw++;const p=x.split('|'),id=`w${i+1}-${k+1} ${p[0]}`;if(p.length!==5||p.some(y=>!y))err(id+' 欄位唔齊');if(!D.roles[p[1]]&&p[1]!=='-')err(id+' 冇呢隻顏色 '+p[1]);if(words.has(p[0].toLowerCase()))err(id+' 重複');words.set(p[0].toLowerCase(),id)})})});
R.tricks.forEach((t,i)=>{if(!/\*[^*]+\*/.test(t.ex[0]))err('招 '+(i+1)+' 例子冇標字');t.l.forEach((l,j)=>{if(l.s.length!==6)err(`t${i+1}-${j+1} 唔係 6 題`);l.s.forEach((x,k)=>{ng++;const id=`t${i+1}-${j+1}-${k+1}`;if((x[0].match(/\*[^*]+\*/g)||[]).length!==1)err(id+' 要啱啱好標一個字');three(x[2],id,l.two?2:3);if(!x[4])err(id+' 冇解釋');x[3].split('|').forEach(c=>c&&!plain(x[0]).toLowerCase().includes(c.toLowerCase())&&err(`${id} 原文搵唔到線索「${c}」`))})})});
const doc=(t,id,test)=>{nt++;const L=t.b.trim().split('\n').map(l=>l.trim()).filter(Boolean).map(l=>{const e=l.indexOf('=');if(e<0||!l.slice(e+1))err(id+' 冇中文：'+l);const c=l.slice(0,e).replace(/^[AB]>/,'').split('|');c.forEach(x=>{if(x[1]!==' '||(x[0]!=='-'&&!D.roles[x[0]]))err(`${id} 顏色錯：${x}`)});return{c,en:c.map(x=>x.slice(2)).join(' ')}});
  const all=L.map(l=>l.en).join(' '),st=[...all.matchAll(/\*([^*]+)\*/g)].map(m=>m[1]);if(st.slice().sort().join()!==t.w.map(w=>w[0]).sort().join())err(`${id} 標咗嘅字同估字題唔夾：${st} / ${t.w.map(w=>w[0])}`);
  t.w.forEach(w=>{three(w[2],id+' '+w[0]);if(test)return;if(!(w[1]>=1&&w[1]<=6))err(id+' '+w[0]+' 冇寫用邊招');if(!w[4])err(id+' '+w[0]+' 冇解釋');(w[3]||'').split('|').forEach(c=>c&&!L.some(l=>plain(l.en).toLowerCase().includes(c.toLowerCase()))&&err(`${id} ${w[0]} 原文搵唔到線索「${c}」`))});
  if(t.q.length!==3)err(id+' 要 3 條問題');t.q.forEach((q,k)=>{three(q.slice(1,4),`${id} 問題 ${k+1}`);if(!test&&!L[q[4]])err(`${id} 問題 ${k+1} 答案句編號錯`)});(t.pic||'').split(' ').forEach(g=>g&&!glyphs.has(g)&&err(id+' 冇圖 '+g))};
R.texts.forEach((a,i)=>{if(a.length!==5)err('站 '+(i+1)+' 要 5 篇');a.forEach((t,j)=>doc(t,`r${i+1}-${j+1}`))});doc(R.rt.A,'rtA',1);doc(R.rt.B,'rtB',1);
console.log(`路線：${nw} 個字、${ng} 題估字、${nt} 篇文件`);
console.log(`${n} 句、${glyphs.size} 幅圖、版本 ${v}：${bad?bad+' 個問題':'冇問題'}`);process.exit(bad?1:0);

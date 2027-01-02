// 列出 App 會讀嘅每一句，分包：node tools/voice/list.js 出.json（要 Playwright）
// 每包 {n 包名, t:[{t 交俾把聲嘅字, at 每粒磁石由第幾個字母開始, tp 特別快慢}]}；同一句淨係錄一次；「m|…」＝第二把聲（m g n 男女聲、b 英國聲，睇 gen.py）
const collect=()=>{
  const E=window.__ENG,D=window.ENG_DATA,R=window.ENG_ROUTE,W=window.ENG_DICT.WORD,packs=[],seen=new Map(),words=new Map(),spo=E.spo;let cur;
  const pk=n=>{cur=packs.find(x=>x.n===n);if(!cur)packs.push(cur={n,t:[]})};
  const tap=t=>{for(const m of t.matchAll(W)){const w=m[0],k=w.toLowerCase();if(!words.has(k)||w===k)words.set(k,w)}};
  const add=(t,at)=>{t=spo(t);const k=E.vNorm(t);if(!k||!/[a-z0-9]/.test(k))return;const o=seen.get(k);if(o){if(at&&!o.at)o.at=at;return}const x={t};if(at)x.at=at;seen.set(k,x);cur.t.push(x)};
  const row=(s,ch)=>{const{tx,at}=E.rowTx(s);const k=E.vNorm(tx),o=seen.get(k);if(o){if(!o.at){o.at=at;o.t=tx}}else{const x={t:tx,at};seen.set(k,x);cur.t.push(x)}if(ch)s.ch.forEach(c=>add(c.en))};
  const line=t=>{add(t);tap(t)},vo=(t,v,tp)=>{const n=cur.t.length;add(v?v+'|'+spo(t):t);if(tp&&cur.t.length>n)cur.t[n].tp=tp;tap(t)};
  // 句子＋磁石
  for(const id in E.SENT){pk('s'+(/^[AB]/.test(id)?id[0]:id.split('-')[0]));row(E.SENT[id],1)}
  R.words.forEach((a,i)=>a.forEach(g=>g.w.forEach(x=>{const q=x.split('|');pk('w'+(i+1));add(q[0]);add(q[3])})));
  for(const id in E.CL){pk('c');for(const q of E.CL[id].q)if(Array.isArray(q)){if(q[0]==='r')row(E.rowOf(q.slice(1)),0);else if(q[0]==='w')add(q[1].replace('___',q[2]));else{const s=q[1].replace(/\*/g,'').split(' ').map(x=>x.replace(/\/.$/,'')).join(' '),z=q[q[0]==='h'?4:3];add(s[0].toUpperCase()+s.slice(1)+(/？$/.test(z)?'?':'.'))}}}
  pk('c');for(const k in E.PO.role)row(E.rowOf(E.PO.role[k].ex),0);for(const k in E.PO.cmp)E.PO.cmp[k][1].forEach(c=>row(E.rowOf(c),0));for(const k in E.PO.pos){const g=E.PO.pos[k].eg;if(g){add(g.map(e=>e.split(' ')[0]).join(', '));g.forEach(e=>add(e.split(' ')[0]));}}
  for(const id in E.TR){pk('t'+String(id).replace(/[^0-9-]/g,'').split('-')[0]);const t=E.TR[id];if(t.en)add(t.en)}
  R.tricks.forEach((t,i)=>{pk('t'+(i+1));add(t.ex[0].replace(/\*/g,''))});
  const texts=(o,pre)=>{for(const id in o){const t=o[id];if(!t.L)continue;pk(pre?pre+id.replace(/^[a-z]+/,''):id);t.L.forEach(l=>vo(l.en,l.vo));if(t.w)t.w.forEach(w=>w.en&&add(w.en));if(t.sig)t.sig.forEach(x=>add(x[0]))}};
  texts(E.TX);texts(E.LG);texts(E.DU);texts(E.RU);
  for(const id in E.MP){const m=E.MP[id];pk('b'+id.slice(1).split('-')[0]);if(m.L)m.L.forEach(l=>line(l.en));if(m.sig)m.sig.forEach(x=>typeof x[0]==='string'&&add(x[0]))}
  for(const id in E.PE){pk('g'+id.replace(/[^0-9]/g,''));for(const s of E.PE[id].S){line(s.en);s.c.forEach(c=>add(c.en));add(s.c.filter(c=>c.b).map(c=>c.en).join(' '))}}
  for(const id in E.EA){pk(id);for(const x of E.EA[id].S){vo(x.sy[1].t,x.sy[1].vo,.95);vo(x.sy[0].t,x.sy[0].vo,x.sy[0].us?.95:0);vo(x.en)}}
  texts(E.HE);texts(E.MO);
  // 第八程：每站執錯、回信、自己寫一包（磁石一塊塊都要讀）
  for(const id in E.KX){pk('y'+id.slice(1));E.KX[id].S.forEach(s=>line(s.en))}
  for(const id in E.PX){pk('y'+id.slice(1));E.PX[id].L.forEach(l=>vo(l.en,l.vo))}
  for(const id in E.SX){pk('y'+id.slice(1));E.SX[id].S.forEach(s=>{line(s.en);if(s.ch)s.ch.forEach(c=>add(c.replace(/[.?!]$/,'')))})}
  // 第九程：每站說人話（原句、平常版、每處換字）、有冇講、剪重點一包
  for(const id in E.JX){pk('y'+id.slice(1));E.JX[id].S.forEach(s=>{line(s.en);line(s.ez);s.pt.forEach(p=>p.h&&(add(p.e),add(p.h)))})}
  for(const id in E.QX){pk('y'+id.slice(1));E.QX[id].L.forEach(l=>line(l.en));E.QX[id].S.forEach(s=>line(s.en))}
  for(const id in E.UX){pk('y'+id.slice(1));E.UX[id].L.forEach(l=>line(l.en));E.UX[id].sum.forEach(x=>line(x[0]))}
  // 第十程：每站看圖貼名（句子、部分名）、圖表說話、有多肯定一包
  for(const id in E.LX){pk('y'+id.slice(1));E.LX[id].S.forEach(s=>{line(s.en);add(s.w)})}
  for(const id in E.AX){pk('y'+id.slice(1));E.AX[id].S.forEach(s=>line(s.en))}
  for(const id in E.IX){pk('y'+id.slice(1));E.IX[id].S.forEach(s=>line(s.en))}
  // 第十一程：每站字的一家（句子、成員）、事實還是看法、論點圖一包
  for(const id in E.NX){pk('y'+id.slice(1));E.NX[id].S.forEach(s=>{line(s.en);s.m.forEach(m=>add(m[0]))})}
  for(const o of[E.OX,E.YX])for(const id in o){pk('y'+id.slice(1));o[id].S.forEach(s=>line(s.en))}
  // 第十二程：每站查字典（句子、每個英文解釋）、接線、拼段落（連外人句）一包
  for(const id in E.DX){pk('y'+id.slice(1));E.DX[id].S.forEach(s=>{line(s.en);s.m.forEach(m=>tap(m[2]))})}
  for(const o of[E.WX,E.BX])for(const id in o){pk('y'+id.slice(1));o[id].L.forEach(l=>line(l.en));(o[id].X||[]).forEach(l=>line(l.en))}
  // 第十三程：每站字的搭檔（句子、三塊字）、斷句、誰先誰後一包
  for(const id in E.CMX){pk('y'+id.slice(1));E.CMX[id].S.forEach(s=>{line(s.en);s.o.forEach(o=>{add(o[0]);tap(o[0])})})}
  for(const o of[E.ZBX,E.ODX])for(const id in o){pk('y'+id.slice(1));o[id].L.forEach(l=>line(l.en))}
  // 第十四程：每站照着做、誰對誰（句子、動作、三個人物）、隱形字（句子、補返之後）一包
  for(const id in E.ACX){pk('y'+id.slice(1));E.ACX[id].S.forEach(s=>line(s.en))}
  for(const id in E.WHX){pk('y'+id.slice(1));E.WHX[id].S.forEach(s=>{line(s.en);tap(s.v[0].replace(/…/g,' '));s.f.forEach(f=>tap(f[1]))})}
  for(const id in E.INX){pk('y'+id.slice(1));E.INX[id].S.forEach(s=>{line(s.en);tap(s.full)})}
  // 第十五程：每站一字開花、找破綻（四句連改啱嗰句）、找回問題（答句、三個問題）一包
  for(const id in E.BLX){pk('y'+id.slice(1));E.BLX[id].S.forEach(s=>line(s.en))}
  for(const id in E.FLX){pk('y'+id.slice(1));E.FLX[id].S.forEach(s=>{line(s.en);s.l.forEach(y=>line(y[0]));line(s.fix[0])})}
  for(const id in E.ASX){pk('y'+id.slice(1));E.ASX[id].S.forEach(s=>{line(s.en);s.q.forEach(q=>tap(q[0]));line(s.q[0][0]);line(s.q[0][0]+' '+s.en)})}
  // 第十六程：每站強弱尺（成句、三級字）、二合一（兩句短、合埋一句、三個選項）、重音（成句、嗰個字）一包
  for(const id in E.SCX){pk('y'+id.slice(1));E.SCX[id].S.forEach(s=>{line(s.en);s.m.forEach(y=>tap(y[0]))})}
  for(const id in E.JNX){pk('y'+id.slice(1));E.JNX[id].S.forEach(s=>{line(s.a[0]);line(s.b[0]);line(s.a[0]+' '+s.b[0]);line(s.en);s.o.forEach(y=>tap(y[0].replace(/\*/g,'')))})}
  for(const id in E.HVX){pk('y'+id.slice(1));E.HVX[id].S.forEach(s=>{line(s.en);add(s.say)})}
  // 第十七程：每站標點（有標點、冇標點兩句）、有多少（成句）、話中有話（甲句、乙句、真心話，兩個人兩把聲）、解釋頁例子一包
  for(const id in E.PUX){pk('y'+id.slice(1));E.PUX[id].S.forEach(s=>{line(s.en);line(s.b)})}
  for(const id in E.AMX){pk('y'+id.slice(1));E.AMX[id].S.forEach(s=>line(s.en))}
  for(const id in E.HNX){pk('y'+id.slice(1));const v=E.HNX[id].vo2;E.HNX[id].S.forEach(s=>{vo(s.a[0],v[0]);vo(s.b[0],v[1]);vo(s.real,v[1])})}
  E.EG21.K.forEach((g,i)=>{pk('y'+(97+i));add(g[0].replace(/\*/g,''));add(g[1]);const u=E.EG21.U[i],v=E.HNX['U'+(97+i)].vo2;vo(u[0],v[0]);vo(u[1],v[1]);vo(u[2],v[1])})
  // 第十八程：時間軸（成句）、一字多工（成句＋換句話說）、翻牌（三句都讀）、解釋頁例子一包
  for(const id in E.TLX){pk('y'+id.slice(1));E.TLX[id].S.forEach(s=>line(s.en))}
  for(const id in E.JBX){pk('y'+id.slice(1));E.JBX[id].S.forEach(s=>{line(s.en);line(s.re)})}
  for(const id in E.FPX){pk('y'+id.slice(1));E.FPX[id].S.forEach(s=>s.all.forEach(x=>line(x)))}
  E.EG22.V.forEach((g,i)=>{pk('y'+(103+i));add(g[0].replace(/\*/g,''));add(E.EG22.B[i][0].replace(/\*/g,''));add(E.EG22.B[i][3]);const y=E.EG22.Y[i];y[2].forEach(o=>add(y[0].replace('_',o)))})
  // 第十九程：走錯路（成句）、誰的聲音（成句）、越加越長（頭一句＋每步加完嘅成句）、解釋頁例子一包
  for(const id in E.GPX){pk('y'+id.slice(1));E.GPX[id].S.forEach(s=>line(s.en))}
  for(const id in E.VSX){pk('y'+id.slice(1));E.VSX[id].S.forEach(s=>line(s.en))}
  for(const id in E.GRX){pk('y'+id.slice(1));line(E.GRX[id].en0);E.GRX[id].S.forEach(s=>line(s.en))}
  E.EG23.R.forEach((g,i)=>{pk('y'+(109+i));g.forEach(x=>line(x))})
  for(const b of E.BOOKS){pk('k-'+b.id);add(b.en);b.P.flat().forEach(l=>line(l.en))}
  pk('c');add('I am ready.');
  // 句型開頭頁：錯句變啱句，讀啱嗰句
  D.stages.forEach(s=>s.cmp.forEach(c=>add(c[1])));
  for(const id in E.WD){pk('x');add(E.WD[id].en);if(E.WD[id].ex)add(E.WD[id].ex)}
  // 撳字會讀嘅單字同片語
  const ph=new Set();for(const t of[...seen.values()].map(x=>x.t.replace(/^[mgnb]\|/,''))){const w=[...t.matchAll(W)].map(m=>m[0]);for(let i=0;i<w.length;i++){const r=window.ENG_DICT.phrase(t,i);if(r)ph.add(r.at.map(i=>w[i]).join(' '))}}
  const all=[...words.values(),...ph];let q=0;for(const w of all){const k=E.vNorm(spo(w));if(seen.has(k))continue;pk('q'+E.vHash(k,7)%64);add(w)}
  return packs.filter(x=>x.t.length)};
module.exports={collect};
if(require.main===module)(async()=>{
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),http=require('http'),R=path.join(__dirname,'../..');
const srv=http.createServer((q,r)=>fs.readFile(path.join(R,q.url.split('?')[0].replace(/\/$/,'/index.html')),(e,b)=>{r.writeHead(e?404:200,{'Content-Type':/\.js/.test(q.url)?'text/javascript':'text/html'});r.end(e?'':b)}));
await new Promise(r=>srv.listen(0,'127.0.0.1',r));const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('❌',e.message));await p.goto(`http://127.0.0.1:${srv.address().port}/`);
const L=await p.evaluate(collect);
const O='swctxqrgvbfkehmy';L.sort((a,b)=>O.indexOf(a.n[0])-O.indexOf(b.n[0]));
const n=L.reduce((a,x)=>a+x.t.length,0),c=L.reduce((a,x)=>a+x.t.reduce((b,y)=>b+y.t.length,0),0);console.log(L.length,'包',n,'段',c,'字母');const g={};L.forEach(x=>{const k=x.n.replace(/[-0-9AB].*/,'')||x.n;g[k]=g[k]||[0,0,0];g[k][0]++;g[k][1]+=x.t.length;g[k][2]+=x.t.reduce((b,y)=>b+y.t.length,0)});console.log(g);
fs.writeFileSync(process.argv[2],JSON.stringify(L));await b.close();srv.close()})();

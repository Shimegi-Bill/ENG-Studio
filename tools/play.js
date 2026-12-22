// 自動玩晒成條路線、測試、溫習（要 Playwright）：node tools/play.js
// 分開並行：node tools/play.js 1/4、2/4、3/4、4/4 四個一齊行
const {chromium}=require('playwright'),path=require('path'),fs=require('fs'),http=require('http'),root=path.join(__dirname,'..');
const MIME={'.html':'text/html','.js':'text/javascript','.webp':'image/webp','.woff2':'font/woff2','.png':'image/png','.webmanifest':'application/json'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'Content-Type':MIME[path.extname(f)]||'text/plain'});r.end(e?'':b)})});
(async()=>{
await new Promise(r=>srv.listen(0,'127.0.0.1',r));const url=`http://127.0.0.1:${srv.address().port}/index.html`;
const b=await chromium.launch({args:['--blink-settings=imagesEnabled=false']}) /* 淨係試行為，唔使畫圖；圖檔喺 check.js 查 */;let bad=0;const err=m=>{bad++;if(bad<40)console.log('❌ '+m)},cnt={};
const mkp=async(w,h,store)=>{const c=await b.newContext({viewport:{width:w,height:h},reducedMotion:'reduce'});const p=await c.newPage();p.setDefaultTimeout(4000);p.on('pageerror',e=>err(e.message));p.on('response',r=>r.status()>=400&&err('載唔到 '+r.url()));
  await p.addInitScript(()=>{window.__over=()=>{const W=innerWidth,r=[];document.querySelectorAll('#v *').forEach(e=>{if(e.closest('.chips,.fx,.rg,.mur'))return;const b=e.getBoundingClientRect();if(b.width&&(b.right>W+1||b.left<-1)&&getComputedStyle(e).visibility!=='hidden')r.push((e.className.baseVal??e.className)+':'+Math.round(b.right))});if(document.documentElement.scrollWidth>W)r.push('成頁');return r.slice(0,3)}});
  await p.addInitScript(s=>{ // 假嘅讀音引擎：即刻讀完
    window.__said=[];Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[{lang:'en-US',name:'Samantha'},{lang:'en-GB',name:'Daniel'}],speaking:false,pending:false,cancel(){},speak(u){if(u.text.trim())window.__said.push(u.text);setTimeout(()=>u.onend&&u.onend(),1)}}});
    window.SpeechSynthesisUtterance=function(t){this.text=t};const st=window.setTimeout;window.setTimeout=(f,t,...a)=>st(f,Math.min(t||0,8),...a); // 快轉
    if(s&&!localStorage.getItem('engstudio.v1'))localStorage.setItem('engstudio.v1',JSON.stringify(s))},store||null);
  await p.goto(url);return p};
const over=async(p,tag)=>{const o=await p.evaluate(()=>window.__over());if(o.length)err(tag+' 闊過畫面 '+o)};
// 做一題；wrong＝特登答錯。答案由教材自己計，唔靠程式講
const answer=(p,wrong)=>p.evaluate(async wrong=>{const E=window.__ENG,z=E.DB.z;if(!z||!document.querySelector('.run header'))return null;const o1=window.__over();if(o1.length)throw Error('闊過畫面 '+o1+' '+z.q[z.i]);const[t,id,k]=z.q[z.i],s=E.SENT[id],V=document.querySelector('#v'),w=ms=>new Promise(r=>setTimeout(r,ms)),tag=`${t} ${id} ${k??''}`;
  const cl=q=>{const e=typeof q==='string'?V.querySelector(q):q;if(!e)throw Error('搵唔到 '+q+' '+tag);e.click()},same=t=>t.toLowerCase().replace(/\s/g,'');
  if(t==='intro'||t==='learn'||t==='tint'){await w(8);if(t==='tint'&&!V.querySelector('.rg'))throw Error('招式冇圈 '+tag);cl('.foot [data-a=next]');return t}
  if(t==='card'){const f=V.querySelector('#fc');cl('#fb');if(!f.classList.contains('up'))throw Error('張卡冇反 '+id);const bk=f.querySelector('.bk').innerText;if(!bk.includes(E.WD[id].zh))throw Error('卡背冇中文 '+id);const c=f.querySelector('.bk');if(c.scrollHeight>c.clientHeight+2)throw Error('卡背裝唔落 '+id);cl('#fb');return t}
  if(t==='rfull'){V.querySelector('.ln').click();const ww=[...V.querySelectorAll('.full .w')];if(ww.length<20)throw Error('全文冇得撳字 '+id);for(const e of ww){e.scrollIntoView({block:'nearest'});e.click();const c=document.querySelector('.pp');if(!c)throw Error('冇小卡 '+id+' '+e.textContent);const q=c.getBoundingClientRect();if(q.left<0||q.right>innerWidth+1||q.top<0||q.bottom>innerHeight+1)throw Error('小卡出界 '+id+' '+e.textContent);if(!e.dataset.w&&!E.look(e.textContent)&&!/^[A-Z]/.test(e.textContent))throw Error('冇解釋 '+e.textContent)}document.querySelector('.ln').click();if(document.querySelector('.pp'))throw Error('小卡閂唔到');if(V.querySelectorAll('.hl').length<4)throw Error('冇上色 '+id);cl('[data-a=playall]');await w(20);cl('.dock [data-a=next]');return t}
  const rd=V.querySelector('.rd');
  if(rd){const q=rd.querySelector('.q').getBoundingClientRect(),d=rd.querySelector('.dock');if(q.height<150)throw Error(`份文件得返 ${Math.round(q.height)}px 高 ${tag}`);if(d.scrollHeight>d.clientHeight+2)throw Error('答題板要捲先睇晒 '+tag);
    const m=rd.querySelector('.wd.on');if(t==='rword'||t==='guess'||t==='tword'){if(!m)throw Error('冇標住個字 '+tag);const r=m.getBoundingClientRect();if(r.top<q.top-2||r.bottom>q.bottom+2)throw Error('睇唔到個字 '+tag)}
    const wd=t==='rword'?E.TX[id].w[k]:t==='guess'?E.TR[id]:0;if(wd&&wd.n===2&&wd.note.includes('＋')&&!E.cuts(m.textContent,wd.note).length)throw Error('拆唔到個字 '+tag+' '+wd.note);const cn=t==='rword'?E.TX[id].w[k].cl:t==='guess'?E.TR[id].cl:'';if(cn){const c=cn.split('|');if(E.rings(cn)<c.length)throw Error('圈唔晒線索 '+tag+' '+cn);c.forEach(x=>{if(!E.rings(x))throw Error('圈唔到「'+x+'」'+tag)})}}
  if(t==='rsplit'){const T=E.TX[id],L=T.L[T.sp],bs=[...V.querySelectorAll('[data-a=split]')];if(wrong)cl(bs[L.c.findIndex(c=>c.r!=='S')]);cl(bs[L.c.findIndex(c=>c.r==='S')]);cl(bs[L.c.findIndex(c=>c.r==='V')])}
  else if(['order','final','test'].includes(t)){let en=s.ch.map((c,i)=>c.en);if(wrong){en=en.slice().reverse();if(s.ok.includes(s.key(en)))en=[en[1],en[0],...en.slice(2)]}
    for(const x of en){const e=[...V.querySelectorAll('.tray .b')].find(b=>same(b.querySelector('b').textContent)===same(x));cl(e)}cl('#chk')}
  else if(t==='paint'){for(const c of s.ch){if(wrong)cl([...V.querySelectorAll('.pal .b')].find(b=>b.dataset.k!==c.r));cl(`.pal .b[data-k=${c.r}]`)}}
  else{const W=E.WD[id],T=E.TX[id],want=t==='listen'?s.zh:t==='pick'?s.full:t==='gap'?s.ch[s.gi].en:t==='wzh'||t==='wlis'?W.zh:t==='wgap'||t==='wen'?W.en:t==='guess'?E.TR[id].o[0]:t==='rword'||t==='tword'?T.w[k].o[0]:T.q[k||0][1];
    const o=[...V.querySelectorAll('[data-a=opt]')],nm=e=>same((e.querySelector('b')||e).textContent),hit=o.filter(e=>nm(e)===same(want));if(hit.length!==1)throw Error('答案有 '+hit.length+' 個 '+tag);if(new Set(o.map(nm)).size!==o.length||o.length<2)throw Error('選擇重複／唔夠 '+tag);if(t==='wgap'&&same(V.querySelector('.gp').textContent).includes(same(want)+'.'))throw Error('題目已經有答案 '+tag);cl(wrong?o.find(e=>e!==hit[0]):hit[0])}
  if(!t.startsWith('t')){const R=()=>V.querySelector('.sheet,.dock.ok,.dock.no');for(let i=0;i<200&&!R();i++)await w(4);const sh=R();if(!sh)throw Error('冇結果 '+tag);const ok=sh.classList.contains('ok');if(ok===!!wrong)throw Error((wrong?'答錯當啱 ':'答啱當錯 ')+tag);
    if(sh.getBoundingClientRect().height>innerHeight*.8||sh.scrollHeight>sh.clientHeight+2)throw Error('結果太高 '+tag);const o2=window.__over();if(o2.length)throw Error('結果闊過畫面 '+o2+' '+tag)}
  return t},wrong).then(t=>{if(t)cnt[t]=(cnt[t]||0)+1;return t}).catch(e=>{err(e.message.split('\n')[0]);return null});
const nextB=p=>p.evaluate(()=>{const n=document.querySelector('.sheet [data-a=next],.dock.ok [data-a=next],.dock.no [data-a=next]');n&&n.click()});
const run=async(p,plan,tag)=>{for(let i=0;i<70;i++){if(!(await answer(p,plan(i))))break;await nextB(p)}
  if(!(await p.$('.done')))err(tag+' 去唔到完成畫面')};
const DB=p=>p.evaluate(()=>window.__ENG.DB),SZ=[[360,640],[390,844],[1024,768]],jobs=[];
// 每站一個視窗，三種畫面
for(const[w,h]of SZ)for(let s=1;s<=18;s++)jobs.push(async()=>{const p=await mkp(w,h,{v:1,skip:1,tests:[],les:{},sent:{},days:{},start:0,set:{},z:null}),T=w+' 第 '+s+' 站';
  const go=async()=>{await p.click(`.lgs [data-i="${(s-1)/6|0}"]`);await p.click(`[data-a=place][data-k=s${s}]`)};await go();await over(p,T);const ks=await p.$$eval('.sp',e=>e.map(x=>x.dataset.k));if(ks.length!==(s<5?17:14))err(T+' 步數 '+ks.length);
  for(const[k,key]of ks.entries()){await p.click(`.sp[data-k="${key}"]`);await run(p,i=>w===390&&i%5===1&&!key.endsWith('-5'),T+' '+key);await over(p,T+' 完成 '+key);
    if(k===ks.length-1&&!(await p.$('.pm')))err(T+' 冇過關印');await p.click('.foot [data-k=home]');if(k<ks.length-1)await go()}
  await p.click(`.lgs [data-i="${(s-1)/6|0}"]`);await over(p,T+' 路線');if(!(await p.$(`[data-k=s${s}] .pass`)))err(T+' 主頁冇過關章');const d=await DB(p);if(Object.keys(d.les).length!==ks.length)err(T+' 記錄唔齊');if(await p.evaluate(()=>[...Object.keys(window.__ENG.WD),...Object.keys(window.__ENG.DB.sent)].some(k=>k.startsWith('x:'))))err(T+' 淨係嗰篇先啱嘅字入咗字簿');await p.context().close()});
// 測試、溫習、成績、砌句機、句型頁
for(const[w,h]of SZ)jobs.push(async()=>{const p=await mkp(w,h);await over(p,w+' 主頁');
  await p.click('[data-a=test]');await run(p,i=>i===1||i===8||i>12,w+' 測試 A');let d=await DB(p);if(d.tests[0].sc!==6||d.tests[0].rd!==5||d.start!==2||d.from!==1)err('測試 A '+JSON.stringify(d.tests[0])+' start '+d.start+' from '+d.from);await over(p,w+' 測試結果');await p.click('.foot [data-k=home]');
  await p.evaluate(()=>{const E=window.__ENG;[...Object.keys(E.WD),...Object.keys(E.SENT).slice(0,40)].forEach((k,i)=>E.DB.sent[k]={b:1+i%4,d:'2020-01-01',r:1,w:0})});const all=await p.evaluate(()=>Object.keys(window.__ENG.DB.sent).length);
  await p.click('[data-k=rev]');await over(p,w+' 溫習');await p.click('.btns [data-a=review]');for(let i=0;i<Math.ceil(all/12);i++){await run(p,j=>w===390&&j===3,w+' 溫習 '+i);const m=await p.$('.foot [data-a=review]');if(m)await m.click()}
  if(await p.evaluate(()=>Object.values(window.__ENG.DB.sent).some(x=>x.d==='2020-01-01')))err(w+' 溫習未溫晒');
  await p.click('.foot [data-k=home]');await p.click('[data-k=stat]');await p.click('[data-a=test]');await run(p,()=>false,w+' 測試 B');await p.click('.foot [data-k=home]');await p.click('[data-k=stat]');await over(p,w+' 成績');
  d=await DB(p);if(d.tests[1].f!=='B'||d.tests[1].sc!==10||d.tests[1].rd!==6)err('測試 B '+JSON.stringify(d.tests[1]));
  await p.click('[data-k=mach]');for(let i=0;i<7;i++){await p.click(`[data-a=mpat][data-i="${i}"]`);await over(p,w+' 砌句機 '+i)}for(let i=1;i<=22;i++){await p.click(`[data-a=stage][data-k="${i}"]`);await over(p,w+' 句型 '+i);await p.click('.back [data-a=tab]')}await p.context().close()});
// 書架：成個書架讀晒，每隻字撳一次；讀到一半再開；自己加嘅字入到溫習
const tapPage=()=>{const E=window.__ENG,o=window.__over(),pg=document.querySelector('.bpg');if(o.length)return'闊過畫面 '+o;if(pg.scrollWidth>pg.clientWidth+1)return'頁闊過書';
  const ws=[...pg.querySelectorAll('.w')],out=q=>q.left<0||q.right>innerWidth+1||q.top<0||q.bottom>innerHeight+1;if(ws.length<8)return'字太少';
  for(const e of ws){const n=e.textContent;e.scrollIntoView({block:'nearest'});e.click();const c=document.querySelector('.pp');if(!c)return'冇小卡 '+n;const q=c.getBoundingClientRect(),r=e.getClientRects()[0];if(out(q))return'小卡出界 '+n;
    if(q.top<r.bottom-8&&q.bottom>r.top+8&&q.left<r.right&&q.right>r.left)return'小卡遮住個字 '+n;if(!c.querySelector('[data-a=padd]')&&E.look(n))return'冇字簿掣 '+n;
    c.querySelector('[data-a=pzh]').click();if(out(c.getBoundingClientRect()))return'成句出界 '+n}
  ws.find(e=>E.look(e.textContent)).click();document.querySelector('.pp [data-a=padd]').click();document.querySelector('[data-a=bsay]').click();return document.querySelector('.pp')?'小卡閂唔到':''};
const tapOpt=q=>{const B=window.__ENG.BK,o=[...document.querySelectorAll('[data-a=bopt]')],i=B.o.indexOf(B.b.q[q][1]);if(B.qi!==q||o.length!==3||new Set(B.o).size!==3)return'問題 '+q+' 唔妥';o[q===1?(i+1)%3:i].click();return o[i].classList.contains('y')?'':'冇標啱嘅答案'};
const old=b=>{const S=window.__ENG.DB.sent;for(const k in S)Object.assign(S[k],{b,d:'2020-01-01'})};
for(const[w,h]of SZ)jobs.push(async()=>{const p=await mkp(w,h);await p.click('nav [data-k=book]');await over(p,w+' 書架');const bs=await p.evaluate(()=>window.__ENG.BOOKS.map(b=>({id:b.id,n:b.P.length,wc:b.wc})));
  if(await p.evaluate(()=>[...document.querySelectorAll('.bok b')].some(e=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+2)))err(w+' 書名裝唔落書面');
  for(const[x,b]of bs.entries()){const T=w+' 書 '+b.id;await p.click(`.bc[data-k=${b.id}]`);await over(p,T);await p.click('.foot [data-a=bopen]');
    for(let i=0;i<b.n;i++){const e=await p.evaluate(tapPage);if(e)err(T+' 頁 '+(i+1)+' '+e);
      if(x===2&&i===2){await p.click('.foot [data-a=bpage]:first-child');await p.click('.foot .btn:last-child');await p.click('[data-a=bquit]');if(!(await p.$('.bc .rib')))err(T+' 冇書籤');await p.reload();await p.click('nav [data-k=book]');await p.click('.bh .btn');await p.click('.foot [data-a=bopen]');if((await p.evaluate(()=>window.__ENG.BK.i))!==2)err(T+' 續讀位置錯')}
      await p.click('.foot .btn:last-child')}
    for(let q=0;q<3;q++){const e=await p.evaluate(tapOpt,q);if(e)err(T+' '+e);await over(p,T+' 問題');await p.click('#bnx')}
    if(!(await p.$('.stmp')))err(T+' 冇蓋印');await over(p,T+' 讀完');const r=(await DB(p)).bk[b.id];if(r.n!==1||r.ok!==2||r.p!==0)err(T+' 記錄錯 '+JSON.stringify(r));await p.click('.foot [data-a=bquit]')}
  if((await p.$$('.bc .seal')).length!==bs.length)err(w+' 書架冇讀完印');const tot=bs.reduce((n,b)=>n+b.wc,0),tx=await p.textContent('.streak');if(!tx.includes(tot.toLocaleString()))err(w+' 字數錯 '+tx+' '+tot);await over(p,w+' 書架讀晒');
  await p.reload();if((await p.evaluate(()=>Object.keys(window.__ENG.DB.sent).length))<20)err(w+' 加嘅字唔夠');
  for(let b=1;b<=4;b++){await p.evaluate(old,b);await p.click('nav [data-k=rev]');await over(p,w+' 字簿');await p.click('.btns [data-a=review]');await run(p,()=>false,w+' 溫自己加嘅字');await p.click('.foot [data-k=home]')}
  // 重新開始之後再加同一隻字，下次開返要仲喺度
  const add=async()=>{await p.click('nav [data-k=book]');await p.click('.bc[data-k=n1]');await p.click('.foot [data-a=bopen]');const k=await p.evaluate(()=>{const E=window.__ENG,b=E.DB,e=[...document.querySelectorAll('.bpg .w')].find(e=>{const d=E.look(e.textContent);return d&&(!E.WD['w:'+d[0]]||E.WD['w:'+d[0]].my)});e.click();document.querySelector('.pp [data-a=padd]').click();return Object.keys(b.sent).pop()});await p.click('[data-a=bquit]');return k};
  await add();await p.click('nav [data-k=home]');await p.click('[data-a=set]');await p.click('[data-a=wipe]');await p.click('[data-a=wipe2]');const k1=await add();await p.reload();if(!(await p.evaluate(k=>!!window.__ENG.DB.my[k]&&!!window.__ENG.WD[k],k1)))err(w+' 重新開始後加嘅字唔見咗 '+k1);
  await p.context().close()});
// 上色題：每句畫 10 次，色盤一定要有晒啱嘅色（試過抽多咗干擾色，切走咗啱嗰隻）
jobs.push(async()=>{const p=await mkp(360,640);const bad=await p.evaluate(()=>{const E=window.__ENG,r=new Set(),go=(a,k)=>{const b=document.createElement('button');b.dataset.a=a;if(k)b.dataset.k=k;document.body.appendChild(b);b.click();b.remove()};
  for(const l of E.LES)for(const id of l.ids)for(let k=0;k<10;k++){go('step',l.key);E.DB.z.q[1]=['paint',id];E.DB.z.i=0;go('next');const h=[...document.querySelectorAll('.pal .b')].map(x=>x.dataset.k),n=new Set(E.SENT[id].roles);if([...n].some(x=>!h.includes(x))||h.length!==n.size+1)r.add(id)}return[...r]});if(bad.length)err('色盤唔齊 '+bad.join(' '));await p.context().close()});
// 續做、匯出匯入、過唔到關、滿分上車、舊存檔
jobs.push(async()=>{const p=await mkp(390,844);await p.click('[data-a=zero]');for(let i=0;i<6;i++){await answer(p,false);await p.evaluate(()=>{const n=document.querySelector('.sheet [data-a=next]');n&&n.click()})}const a=(await DB(p)).z.i;await p.reload();await p.click('[data-a=resume]');const c=(await DB(p)).z.i;if(a!==c||a!==6)err('續做位置 '+a+' '+c);
 await p.click('[data-a=quit]');await p.click('[data-a=drop]');await p.click('[data-a=set]');await p.click('[data-a=exp]');const j=await p.inputValue('#expt');await p.click('[data-a=close]');await p.click('[data-a=set]');await p.click('[data-a=wipe]');await p.click('[data-a=wipe2]');if(await p.evaluate(()=>Object.keys(window.__ENG.DB.sent).length))err('重新開始未清');
 await p.click('[data-a=set]');await p.click('[data-a=imp]');await p.fill('#impt',j);await p.click('[data-a=doimp]');if(!(await p.evaluate(()=>Object.keys(window.__ENG.DB.sent).length)))err('匯入唔到');
 await p.click('[data-a=place][data-k=s1]');await p.click('.sp[data-k="r1-5"]');await run(p,i=>i<2,'過唔到關');if(await p.$('.pm'))err('錯兩題都過關');if((await DB(p)).les['r1-5'].pass)err('錯兩題記咗過關');await p.click('.foot [data-a=step]');await run(p,i=>i===0,'再試');if(!(await p.$('.pm')))err('錯一題應該過關');await p.context().close()});
jobs.push(async()=>{const p=await mkp(390,844);await p.click('[data-a=test]');await run(p,()=>false,'滿分測試');const d=await DB(p);if(d.start!==10||d.from!==6)err('滿分上車 '+d.start+' '+d.from);await p.click('.foot [data-a=step]');const z=(await DB(p)).z;if(z.key!=='w7-1')err('滿分第一步係 '+z.key);await p.context().close()});
jobs.push(async()=>{const p=await mkp(390,844,{v:1,sent:{'1-1-1':{b:3,d:'2020-01-01',r:3,w:0},'冇呢句':{b:1,d:'2020-01-01',r:1,w:0}},les:{'1-1':{n:1,best:90,d:'2026-12-20'},'2-1':{n:1,best:80,d:'2026-12-20'}},days:{'2026-12-20':{n:20,ok:15,s:300}},tests:[{d:'2026-12-20',f:'A',sc:4,r:[1,0,1,1,1,0,0,0,0,0]}],start:1,skip:1,z:{kind:'lesson',key:'9-9',q:[['order','9-9-9']],i:0,ok:0,n:0,miss:{}},set:{}});
 await over(p,'舊存檔主頁');const d=await DB(p);if(d.z)err('舊嘅壞進度未清');for(const k of['rev','book','mach','stat','home']){await p.click(`nav [data-k=${k}]`);await over(p,'舊存檔 '+k)}await p.click('.hero [data-a=step]');await run(p,()=>false,'舊存檔下一步');await p.click('.foot [data-k=home]');await p.click('nav [data-k=stat]');await p.click('[data-a=test]');await run(p,()=>false,'舊存檔再測');await p.click('.foot [data-k=home]');await p.click('nav [data-k=stat]');await p.context().close()});
const[pi,pn]=(process.argv[2]||'1/1').split('/').map(Number),mine=jobs.filter((_,i)=>i%pn===pi-1);jobs.length=0;jobs.push(...mine);
const t0=Date.now();await Promise.all(Array.from({length:pn>1?4:8},async()=>{while(jobs.length)await jobs.shift()().catch(e=>err(e.message.split('\n')[0]))}));
console.log('做咗嘅題：'+Object.entries(cnt).map(([k,n])=>k+' '+n).join('、')+`（${Math.round((Date.now()-t0)/1000)} 秒）`);
console.log(bad?bad+' 個問題':'全部行到：264 步 × 3 種畫面、24 本書逐隻字撳、測試 A／B、溫習晒所有字、續做、匯出匯入、過關規則、舊存檔');await b.close();srv.close();process.exit(bad?1:0)})();

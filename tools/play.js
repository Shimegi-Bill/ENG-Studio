// 自動玩晒全部課、測試、溫習（要 Playwright）：node tools/play.js [截圖資料夾]
const {chromium}=require('playwright'),path=require('path'),url='file://'+path.join(__dirname,'..','index.html'),out=process.argv[2];
(async()=>{
const b=await chromium.launch(),errs=[];let bad=0;const err=m=>{bad++;console.log('❌ '+m)};
const mkp=async(w,h,store)=>{const c=await b.newContext({viewport:{width:w,height:h},reducedMotion:'reduce'});const p=await c.newPage();p.on('pageerror',e=>err(e.message));
  await p.addInitScript(s=>{ // 假嘅讀音引擎：即刻讀完
    window.__said=[];const q=[];Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[{lang:'en-US',name:'Samantha'},{lang:'en-GB',name:'Daniel'}],speaking:false,pending:false,cancel(){},speak(u){if(u.text.trim())window.__said.push(u.text);setTimeout(()=>u.onend&&u.onend(),1)}}});
    window.SpeechSynthesisUtterance=function(t){this.text=t};const st=window.setTimeout;window.setTimeout=(f,t,...a)=>st(f,Math.min(t||0,8),...a); // 快轉
    if(s&&!localStorage.getItem('engstudio.v1'))localStorage.setItem('engstudio.v1',JSON.stringify(s))},store||null);
  await p.goto(url);return p};
const over=async(p,tag)=>{const o=await p.evaluate(()=>{const W=innerWidth,r=[];document.querySelectorAll('#v *').forEach(e=>{if(e.closest('.chips'))return;const b=e.getBoundingClientRect();if(b.width&&(b.right>W+1||b.left<-1)&&getComputedStyle(e).visibility!=='hidden')r.push(e.className+':'+Math.round(b.right))});return r.slice(0,3)});if(o.length)err(tag+' 闊過畫面 '+o)};
// 做一題；wrong＝特登答錯
const answer=(p,wrong)=>p.evaluate(async wrong=>{const E=window.__ENG,z=E.DB.z,[t,id]=z.q[z.i],s=E.SENT[id],V=document.querySelector('#v'),w=ms=>new Promise(r=>requestAnimationFrame(()=>setTimeout(r,ms)));
  const cl=q=>{const e=typeof q==='string'?V.querySelector(q):q;if(!e)throw Error('搵唔到 '+q+' '+t+id);e.click()};
  if(t==='intro'||t==='learn'){cl('.foot [data-a=next]');return t}
  if(['order','final','test'].includes(t)){let en=s.ch.map((c,i)=>c.en);if(wrong){en=en.slice().reverse();if(s.ok.includes(s.key(en)))en=[en[1],en[0],...en.slice(2)]}
    for(const x of en){const e=[...V.querySelectorAll('.tray .b')].find(b=>(b.querySelector('b').textContent.toLowerCase().replace(/\s/g,''))===x.toLowerCase().replace(/\s/g,''));cl(e)}cl('#chk')}
  else if(t==='paint'){for(const c of s.ch){if(wrong)cl([...V.querySelectorAll('.pal .b')].find(b=>b.dataset.k!==c.r));cl(`.pal .b[data-k=${c.r}]`)}}
  else{const want=t==='listen'?s.zh:t==='pick'?s.full:s.ch[s.gi].en;const o=[...V.querySelectorAll('[data-a=opt]')],nm=e=>(e.querySelector('b')||e).textContent.toLowerCase().replace(/\s/g,'');const hit=o.find(e=>nm(e)===want.toLowerCase().replace(/\s/g,''));if(!hit)throw Error('冇答案 '+t+id);cl(wrong?o.find(e=>e!==hit):hit)}
  if(t!=='test'){for(let i=0;i<60&&!V.querySelector('.sheet');i++)await w(4);const sh=V.querySelector('.sheet');if(!sh)throw Error('冇結果 '+t+id);const ok=sh.classList.contains('ok');if(ok===!!wrong)throw Error((wrong?'答錯當啱 ':'答啱當錯 ')+t+' '+id);
    if(sh.getBoundingClientRect().height>innerHeight*.8)throw Error('結果太高 '+id);window.__sheet=1}
  return t+id},wrong).catch(e=>{err(e.message.split('\n')[0]);return null});
const run=async(p,plan,tag)=>{for(let i=0;i<60;i++){const live=await p.evaluate(()=>!!window.__ENG.DB.z&&!!document.querySelector('.run header'));if(!live)break;await over(p,tag+' '+i);if(!(await answer(p,plan(i))))break;await over(p,tag+' 結果 '+i);await p.evaluate(()=>{const n=document.querySelector('.sheet [data-a=next]');n&&n.click()})}
  if(!(await p.$('.done')))err(tag+' 去唔到完成畫面')};
await Promise.all([[360,640],[390,844],[1024,768]].map(async([w,h])=>{const p=await mkp(w,h);await over(p,w+' 主頁');
  await p.click('[data-a=test]');await run(p,i=>i===2||i>6,w+' 測試 A');let d=await p.evaluate(()=>window.__ENG.DB);if(d.tests[0].sc!==6||d.start!==2)err('測試分數 '+JSON.stringify(d.tests[0])+' start '+d.start);
  await p.click('[data-k=home]');for(let i=1;i<=10;i++){await p.click(`[data-a=stage][data-k="${i}"]`);await over(p,w+' 關 '+i);await p.click('.back [data-a=tab]')}
  const keys=await p.evaluate(()=>window.__ENG.LES.map(l=>l.key));
  for(const[k,key]of keys.entries()){await p.click(`[data-a=stage][data-k="${key.split('-')[0]}"]`);await p.click(`[data-a=lesson][data-k="${key}"]`);await run(p,i=>w===390&&i%5===1,w+' 課 '+key);await over(p,w+' 完成 '+key);await p.click('.foot [data-k=home]')}
  d=await p.evaluate(()=>window.__ENG.DB);if(Object.keys(d.les).length!==30||Object.keys(d.sent).length!==150)err('課數／句數唔啱');
  await p.evaluate(()=>{const o=window.__ENG.DB;for(const k in o.sent)o.sent[k].d='2020-01-01'});await p.click('[data-k=rev]');await over(p,w+' 溫習');await p.click('.btns [data-a=review]');await run(p,()=>false,w+' 溫習');
  await p.click('.foot [data-k=home]');await p.click('[data-k=stat]');await p.click('[data-a=test]');await run(p,()=>false,w+' 測試 B');await p.click('.foot [data-k=home]');await p.click('[data-k=stat]');await over(p,w+' 成績');
  d=await p.evaluate(()=>window.__ENG.DB);if(d.tests[1].f!=='B'||d.tests[1].sc!==10)err('測試 B '+JSON.stringify(d.tests[1]));
  await p.click('[data-k=mach]');for(let i=0;i<7;i++){await p.click(`[data-a=mpat][data-i="${i}"]`);await over(p,w+' 砌句機 '+i)}
  if(out&&w===390)await p.screenshot({path:path.join(out,'p-mach.png')});await p.context().close()}));
// 續做：做到一半閂咗再開
{const p=await mkp(390,844);await p.click('[data-a=zero]');for(let i=0;i<4;i++){await answer(p,false);await p.evaluate(()=>{const n=document.querySelector('.sheet [data-a=next]');n&&n.click()})}const a=await p.evaluate(()=>window.__ENG.DB.z.i);await p.reload();await p.click('[data-a=resume]');const c=await p.evaluate(()=>window.__ENG.DB.z.i);if(a!==c||a!==4)err('續做位置 '+a+' '+c);
 await p.click('[data-a=quit]');await p.click('[data-a=drop]');await p.click('[data-a=set]');await p.click('[data-a=exp]');const j=await p.inputValue('#expt');await p.click('[data-a=close]');await p.click('[data-a=set]');await p.click('[data-a=wipe]');await p.click('[data-a=wipe2]');if(await p.evaluate(()=>Object.keys(window.__ENG.DB.sent).length))err('重新開始未清');
 await p.click('[data-a=set]');await p.click('[data-a=imp]');await p.fill('#impt',j);await p.click('[data-a=doimp]');if(!(await p.evaluate(()=>Object.keys(window.__ENG.DB.sent).length)))err('匯入唔到');await p.context().close()}
console.log(bad?bad+' 個問題':'全部行到：30 課 × 3 種畫面、測試 A／B、溫習、續做、匯出匯入');await b.close();process.exit(bad?1:0)})();

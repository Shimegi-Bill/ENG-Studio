// 快掃：兩套文字、每一步嘅每種畫面、書架每本書、每個站同分頁，畫面唔准有 undefined、NaN、[object，亦唔准有程式錯：node tools/scan.js（要 Playwright；四核電腦大約一分鐘）
const {chromium}=require('playwright'),fs=require('fs'),http=require('http'),path=require('path'),R=path.join(__dirname,'..');
const MIME={'.html':'text/html','.js':'text/javascript','.webp':'image/webp','.woff2':'font/woff2','.png':'image/png','.webmanifest':'application/json'};
const srv=http.createServer((q,r)=>{const f=path.join(R,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'Content-Type':MIME[path.extname(f)]||'text/plain'});r.end(e?'':b)})});
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const b=await chromium.launch();let bad=0;
await Promise.all([['wr',0],['wr',1],['yue',0],['yue',1]].map(async([lang,half])=>{const c=await b.newContext({viewport:{width:390,height:844},reducedMotion:half?'reduce':'no-preference'}),p=await c.newPage();const er={};p.on('pageerror',e=>{bad++;if(!er[e.message]){er[e.message]=1;console.log('❌',lang,e.message)}});
await p.addInitScript(l=>localStorage.setItem('engstudio.v1',JSON.stringify({v:1,skip:1,tests:[],les:{},sent:{},days:{},start:60,set:{lang:l},z:null})),lang);await p.goto(`http://127.0.0.1:${srv.address().port}/index.html`);await p.waitForTimeout(400);
const r=await p.evaluate(async half=>{const go=(a,d={})=>{const b=document.createElement('button');b.dataset.a=a;Object.assign(b.dataset,d);document.body.appendChild(b);b.click();b.remove()},E=__ENG,V=document.querySelector('#v'),o=[];let n=0;
 const see=t=>{n++;const m=/undefined|NaN|\[object/.exec(V.innerHTML.replace(/<svg.*?<\/svg>/gs,s=>/undefined|NaN/.test(s)?'undefined（圖）':''));if(m)o.push(t+' '+m[0])},rest=()=>new Promise(r=>setTimeout(r));
 for(const[i,x]of E.STEPS.entries()){if(i%2!==half)continue;go('step',{k:x.key});const q=[...E.DB.z.q],c={};
  for(let k=0;k<q.length;k++){const t=q[k][0];if(c[t]>1&&/^(rword|rq|card|learn|guess|wzh|wlis|wgap)$/.test(t))continue;c[t]=(c[t]||0)+1;if(!E.DB.z||E.DB.z.q.length<q.length)go('step',{k:x.key});E.DB.z.i=k-1;try{go('next')}catch(e){o.push(x.key+' '+t+' '+e.message)}see(x.key+' '+t)}
  if(E.DB.z){E.DB.z.i=E.DB.z.q.length-1;E.DB.z.ok=6;E.DB.z.n=7;go('next');see(x.key+' 完')}if(i%8===half)await rest()}
 if(half){const S=E.STEPS.length&&document.querySelectorAll('nav [data-k]').length;for(const k of['home','book','rev','mach','stat']){go('tab',{k});see(k)}for(let i=0;i<E.FAM.length;i++){go('fam',{i});see('文法地圖 '+i)}for(let s=1;s<=108;s++){go('place',{k:'s'+s});see('站 '+s)}for(const x of E.BOOKS){go('book',{k:x.id});see('書面 '+x.id);go('bopen');for(let g=0;g<x.p.length;g++){go('bpage',{i:g});see('書 '+x.id+' 第 '+(g+1)+' 頁')}go('bquit')}}
 return[n,o]},half);bad+=r[1].length;console.log(lang,half?'後半':'前半',r[0]+' 版',r[1].slice(0,20).join('｜')||'冇問題')}));
await b.close();srv.close();if(bad)process.exitCode=1})()

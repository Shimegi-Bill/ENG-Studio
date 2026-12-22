// 上載前行一次：node tools/check.js（檢查教材格式同版本號）
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
global.window={};require(path.join(root,'data.js'));const D=window.ENG_DATA,html=fs.readFileSync(path.join(root,'index.html'),'utf8');
let bad=0;const err=m=>{bad++;console.log('❌ '+m)};
const v=/__ENG_VER='([^']+)'/.exec(html)[1],dv=/src="data\.js\?v=([^"]+)"/.exec(html)[1];if(v!==dv)err(`版本號唔一樣：${v} / ${dv}`);
const glyphs=new Set([...html.slice(html.indexOf('const G={'),html.indexOf('const glyph=')).matchAll(/(?:^|,|\{|\n)([a-z]+):'/g)].map(m=>m[1]));
const flat=t=>t.split('~')[0].replace(/^\[|\]$/g,'').replace(/:[A-Z](?= |$)/g,'').replace(/_/g,' ');
let n=0;const seen=new Set();
D.stages.forEach((s,i)=>s.lessons.forEach((l,j)=>{if(l.s.length!==5)err(`${i+1}-${j+1} 唔係 5 句`);l.s.forEach((r,k)=>{n++;const id=`${i+1}-${j+1}-${k+1}`,ch=r[0].split('|'),en=ch.map(flat).join(' ');
  if(ch.length!==r[1].length)err(id+' 磁石同顏色數目唔同');if([...r[1]].some(c=>!D.roles[c]))err(id+' 有唔識嘅顏色');if(ch.some(c=>!c.includes('~')))err(id+' 有磁石冇中文');
  const [gi,ga]=[+r[3].split(':')[0],r[3].slice(r[3].indexOf(':')+1).split(',')];if(!ch[gi])err(id+' 填空位置錯');if(ga.length!==2)err(id+' 填空要 2 個錯選擇');if(ga.some(a=>a.replace(/;/g,',').toLowerCase()===flat(ch[gi]).toLowerCase()))err(id+' 錯選擇同答案一樣');
  if(r[4].replace(/[.?]$/,'').toLowerCase()===en.toLowerCase())err(id+' 錯句同啱句一樣');if(!r[5])err(id+' 冇解釋');r[6].split(' ').forEach(g=>glyphs.has(g)||err(id+' 冇圖 '+g));
  if(seen.has(en))err(id+' 重複 '+en);seen.add(en)})}));
for(const f of['A','B']){if(D.tests[f].length!==10)err('測試卷 '+f);D.tests[f].forEach((r,i)=>{const id=f+i,ch=r[0].split('|');if(ch.length!==r[1].length)err(id+' 數目唔同');if(seen.has(ch.join(' ')))err(id+' 同課堂重複');r[3].split(',').forEach(d=>ch.includes(d)&&err(id+' 多餘磁石同答案撞 '+d));r[4].split(' ').forEach(g=>glyphs.has(g)||err(id+' 冇圖 '+g))})}
console.log(`${n} 句、${glyphs.size} 幅圖、版本 ${v}：${bad?bad+' 個問題':'冇問題'}`);process.exit(bad?1:0);

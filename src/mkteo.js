const fs=require('fs');const [,,file,sid,gl]=process.argv;global.window={};const cards={};window.libAdd=(s,o,src,l)=>{cards[o]=l;};
eval(fs.readFileSync(file,'utf8'));const T={};const clean=s=>s.replace(/§/g,' Proč: ').replace(/¶/g,' ').replace(/\|/g,' ');
for(const o in cards){const l=cards[o];T[sid+'|'+o]={gl,intro:clean(l[0][1]),sekce:[{h:'Klíčové body',b:l.slice(1).map(c=>clean(c[0]).replace(/\?$/,'')+': '+clean(c[1]))}],zasady:[],pasti:[]};}
fs.writeFileSync('teorie-'+sid+'.js','window.TEORIE=window.TEORIE||{};Object.assign(window.TEORIE,'+JSON.stringify(T)+');');
console.log(sid,Object.keys(cards).length,Object.values(cards).reduce((a,l)=>a+l.length,0));

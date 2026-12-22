// Výcuc okruhu z karet: úvod + tematické sekce (podstata, příčiny, klinika a diagnostika, léčba, ostatní).
// node mkteo2.js <lib.js> <sid> <gl>
const fs=require('fs');const [,,file,sid,gl]=process.argv;
global.window={LIBSUBJ:[]};const cards={};window.libAdd=(s,o,src,l)=>{if(s===sid)cards[o]=(cards[o]||[]).concat(l);};window.internaAdd=()=>{};
eval(fs.readFileSync(file,'utf8'));
const clean=s=>String(s||'').replace(/§/g,' Proč: ').replace(/¶/g,' ').replace(/\|/g,' ').replace(/\s+/g,' ').trim();
const SEC=[["Podstata a definice",/^(co je|co jsou|definuj|definice|jak je definov|jak se definuje|čím je|charakteri|jaký je princip|princip|co znamená|co vyjadřuje|co měří|co označuje|jak se dělí|dělení|klasifikac|jaké typy|jaké formy|jaká stadia|stadia|typy)|definice|klasifikac|dělení/i],
 ["Příčiny a mechanismus",/příčin|etiolog|patogenez|mechanism|vznik|rizikov|proč |proč$|^proč|predispo|patofyzio/i],
 ["Klinika a diagnostika",/příznak|projev|klinick|klinika|diagnost|vyšetř|nález|kritéri|pozná|marker|laborat|zobraz|rtg|ct |uz |test|screening|symptom|obraz/i],
 ["Léčba a postup",/léčb|terapi|podáv|dávk|lék|operac|výkon|postup|management|profyla|prevenc|očkov|řeš/i],
 ["Prognóza a komplikace",/komplikac|prognóz|následk|riziko/i]];
const T={};let nB=0;
for(const o in cards){const l=cards[o].filter(c=>c&&c[0]&&c[1]);if(!l.length)continue;
  const secs=SEC.map(s=>({h:s[0],b:[]})).concat([{h:"Další body",b:[]}]);
  l.slice(1).forEach(c=>{const q=clean(c[0]),a=clean(c[1]);const m=q.match(/\*\*([^*]{2,80})\*\*/);
    const full=q.replace(/\*\*/g,'').replace(/[?.:]\s*$/,'');let lead=full.length<=90||!m?full:m[1];
    const line=`**${lead.replace(/\*\*/g,'')}**: ${a}`;
    const i=SEC.findIndex(s=>s[1].test(q.replace(/\*\*/g,'')));secs[i<0?SEC.length:i].b.push(line);nB++;});
  const q0=clean(l[0][0]).replace(/\*\*/g,'');T[sid+'|'+o]={gl,intro:(/[?:.]$/.test(q0)?q0:q0+':')+' '+clean(l[0][1]),sekce:secs.filter(s=>s.b.length),zasady:[],pasti:[]};}
fs.writeFileSync('teorie-'+sid+'.js','window.TEORIE=window.TEORIE||{};Object.assign(window.TEORIE,'+JSON.stringify(T)+');');
console.log(sid,Object.keys(T).length,'okruhů',nB,'bodů');

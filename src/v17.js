/* ===== v17: Nejdřív teorie (předtest → výcuc → kontrolní otázky → karty), výběr okruhů, heatmapa konzistence ===== */
{const st=document.createElement("style");st.textContent=`
:root{--hm1:#FFE3DD;--hm2:#FFA898;--hm3:#FF5E4D;--hm4:#E0182D;--hm5:#8E0018}
.hm{display:grid;grid-template-rows:repeat(7,auto);grid-auto-flow:column;gap:3px}
.hm i{display:block;aspect-ratio:1;border-radius:3px;background:var(--fill);cursor:pointer}
.hm i.f{background:transparent;cursor:default}
.hm i.l1{background:var(--hm1)}.hm i.l2{background:var(--hm2)}.hm i.l3{background:var(--hm3)}.hm i.l4{background:var(--hm4)}.hm i.l5{background:var(--hm5)}
.hm i.td{outline:1.5px solid var(--ink);outline-offset:1px}
.hmwrap.full{overflow-x:auto;padding-bottom:4px}.hmwrap.full .hm{width:max-content;grid-auto-columns:11px}
.hmhead{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-bottom:10px;font-size:10.5px;line-height:1.25;color:var(--muted)}
.hmhead b{color:var(--ink);font-size:17px;font-family:var(--round);display:block;line-height:1.1}
.hmleg{display:flex;align-items:center;gap:3px;justify-content:flex-end;margin-top:8px;font-size:11px;color:var(--muted)}
.hmleg i{width:10px;height:10px;border-radius:2px;display:inline-block}
.hmmon{display:grid;gap:3px;font-size:10px;color:var(--muted);margin-bottom:3px}
.lockc{display:inline-flex;align-items:center;gap:4px;font-size:11px;font-weight:700;padding:3px 8px;border-radius:99px;background:var(--accent-soft);color:var(--accent);white-space:nowrap;flex:none}
.thsteps{display:flex;gap:6px;margin:4px 0 16px}.thsteps i{flex:1;height:4px;border-radius:2px;background:var(--fill)}.thsteps i.on{background:var(--accent)}
.thbox{background:var(--surface);border-radius:16px;padding:16px;margin-bottom:12px;box-shadow:var(--card-sh)}
.thbox h4{margin:14px 0 6px;font-size:13px;text-transform:uppercase;letter-spacing:.06em;color:var(--accent)}
.thbox h4:first-child{margin-top:0}
.thbox ul{margin:0;padding-left:18px}.thbox li{margin:4px 0;line-height:1.45}
.thp{padding:10px 0;border-top:1px solid var(--line)}.thp:first-child{border-top:0;padding-top:0}
.thq{font-weight:600;margin-bottom:3px}.tha{line-height:1.45}.thw{color:var(--muted);font-size:14px;margin-top:4px}
.tht{width:100%;min-height:70px;font:15px var(--font);background:var(--fill);border:0;border-radius:12px;padding:10px 12px;color:var(--ink);resize:vertical;margin:8px 0}
.thnext{background:var(--accent-soft);border-radius:16px;padding:14px 16px;margin:12px 0}
.thnext .t{font-weight:600}.thnext .row{margin-top:10px}
.rgl{max-height:46svh;overflow:auto}
.rgl label{display:flex;gap:10px;align-items:center;padding:9px 4px;border-bottom:1px solid var(--line);font-size:15px}
.rgl label input{width:18px;height:18px;accent-color:var(--accent);flex:none}
.rgin{display:flex;gap:8px;align-items:center;margin:4px 0 12px}
.rgin input{width:72px;font:16px var(--font);background:var(--fill);border:0;border-radius:10px;padding:8px 10px;color:var(--ink)}
`;document.head.appendChild(st);}

const thKey=(sid,o)=>sid+"|"+o;
const gateOn=()=>S.gate!==false;
let _ownS=null,_ownN=-1;
function isOwnO(o){const cu=S.custom||[];if(_ownN!==cu.length){_ownS=new Set(cu.map(x=>x.o));_ownN=cu.length;}return _ownS.has(o);}
function thDone(sid,o){return !gateOn()||isOwnO(o)||!!(S.th&&S.th[thKey(sid,o)]);}
function thMigrate(){S.th=S.th||{};S.path=S.path||{};if(S.thV)return;
  for(const c of CARDS){const st=S.cards[c.id];if(st&&st.s!=="new"){const k=thKey(c.subj,c.note.o);if(!S.th[k])S.th[k]={d:Date.now(),auto:1};}}
  S.thV=1;save();}
{const _m=mergeS;mergeS=function(a,b){const o=_m(a,b);o.th={...(a.th||{}),...(b.th||{})};o.thV=Math.max(a.thV||0,b.thV||0);return o;};}

/* --- fronta: nové karty jen z okruhů s prošlou teorií --- */
counts=function(sid,o,now=Date.now()){
  const P=presetOf(sid),td=dayNum(now),L=subjLog(sid);let nw=0,lr=0,rv=0;
  for(const c of cardsOf(sid,o)){const s=stOf(c);if(s.susp)continue;
    if(s.s==="new"){if(thDone(sid,c.note.o))nw++;}else if(s.s==="review"){if(s.due<=td)rv++;}else lr++;}
  return {n:Math.min(nw,Math.max(0,P.newPerDay-L.n)),l:lr,r:Math.min(rv,Math.max(0,P.maxRev-L.r))};
};
pick=function(sid,o){
  const now=Date.now(),td=dayNum(now),P=presetOf(sid),L=subjLog(sid),act=cardsOf(sid,o).filter(c=>!stOf(c).susp);
  const learn=act.filter(c=>{const s=stOf(c);return (s.s==="learn"||s.s==="relearn")&&s.due<=now;}).sort((a,b)=>stOf(a).due-stOf(b).due);
  if(learn.length)return learn[0];
  if(L.r<P.maxRev){const rev=act.filter(c=>{const s=stOf(c);return s.s==="review"&&s.due<=td;});
    if(rev.length){const mn=Math.min(...rev.map(c=>stOf(c).due)),pool=rev.filter(c=>stOf(c).due===mn);return pool[Math.floor(Math.random()*pool.length)];}}
  if(L.n<P.newPerDay){const nw=prioSort(sid,act.filter(c=>stOf(c).s==="new"&&thDone(sid,c.note.o)));if(nw.length)return P.order==="rand"?nw[Math.floor(Math.random()*nw.length)]:nw[0];}
  const ahead=act.filter(c=>{const s=stOf(c);return (s.s==="learn"||s.s==="relearn")&&s.due<=now+20*6e4;}).sort((a,b)=>stOf(a).due-stOf(b).due);
  return ahead[0]||null;
};

/* --- pomocné: okruhy předmětu, další okruh na řadě --- */
function okrsOf(sid){const m={};for(const c of CARDS){if(c.subj!==sid)continue;const b=m[c.note.o]||(m[c.note.o]={o:c.note.o,n:0,nw:0});b.n++;if(stOf(c).s==="new"&&!stOf(c).susp)b.nw++;}return Object.values(m).sort((a,b)=>a.o-b.o);}
function nextOkr(sid){
  if(!gateOn())return null;
  const all=okrsOf(sid).filter(x=>!S.off[x.o]&&!isOwnO(x.o)&&x.nw>0&&!thDone(sid,x.o));
  const path=(S.path&&S.path[sid])||[];
  for(const o of path){const x=all.find(y=>y.o===o);if(x)return x;}
  return all[0]||null;
}
const okrTitle=o=>{const n=OKR[o]||"";return (o>=1000||!/^\D/.test(n))?n:o+". "+n;};

/* --- teorie okruhu --- */
let TH=null;
const AIK="ms_th_ai";
function thAiGet(k){try{return (JSON.parse(localStorage.getItem(AIK)||"{}"))[k]||null;}catch(e){return null;}}
function thAiSet(k,v){try{const m=JSON.parse(localStorage.getItem(AIK)||"{}");m[k]=v;localStorage.setItem(AIK,JSON.stringify(m));}catch(e){}}
const splitA=a=>{const i=String(a).search(/<br><br><b>Proč:<\/b>/);return i<0?[a,""]:[a.slice(0,i),a.slice(i).replace(/^<br><br><b>Proč:<\/b>\s*/,"")];};
function thCards(sid,o){return CARDS.filter(c=>c.subj===sid&&c.note.o===o);}
function shufl(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function thOpen(sid,o){
  let cs=thCards(sid,o).filter(c=>c.note.t!=="C"&&!/Osnova ústní odpovědi/.test(c.note.q));{const tx=cs.filter(c=>!/^med-/.test(c.id));if(tx.length>=4)cs=tx;}
  const pool=shufl(cs.filter(c=>plain(c.note.a).length<420)).concat(shufl(cs));const uniq=[...new Map(pool.map(c=>[c.id,c])).values()];
  TH={sid,o,step:0,pre:uniq.slice(0,2),chk:uniq.slice(2,5),preA:{},ci:0,shown:false,res:[],ai:thAiGet(thKey(sid,o)),busy:false,err:"",t0:Date.now()};
  if(TH.chk.length<2)TH.chk=uniq.slice(0,3);
  tab="study";page="theory";ALLQ=false;sub=sid;render();window.scrollTo(0,0);
}
function thSteps(){return `<div class="thsteps">${[0,1,2,3].map(i=>`<i class="${i<=TH.step?"on":""}"></i>`).join("")}</div>`;}
function mdIn(t){return esc(t).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");}
function thAiHtml(j){if(!j)return "";
  return `${j.intro?`<p style="margin:0 0 6px;line-height:1.5">${mdIn(j.intro)}</p>`:""}${(j.sekce||[]).map(s=>`<h4>${mdIn(s.h)}</h4><ul>${(s.b||[]).map(b=>`<li>${mdIn(b)}</li>`).join("")}</ul>`).join("")}
  ${(j.zasady||[]).length?`<h4>Zásady, které musíš umět</h4><ul>${j.zasady.map(b=>`<li>${mdIn(b)}</li>`).join("")}</ul>`:""}
  ${(j.pasti||[]).length?`<h4>Pasti u zkoušky</h4><ul>${j.pasti.map(b=>`<li>${mdIn(b)}</li>`).join("")}</ul>`:""}`;}
async function thGenAi(){
  if(!SAMPLE||!TH||TH.busy)return;TH.busy=true;TH.err="";renderTheory();
  const cs=thCards(TH.sid,TH.o),su=subjOf(TH.sid);let pod="";
  for(const c of cs){const line="- "+plain(c.note.q)+" → "+plain(c.note.a)+"\n";if(pod.length+line.length>16000)break;pod+=line;}
  const prompt=`Jsi zkušený vyučující a autor skript (${su?su.name:""}). Napiš VÝCUC okruhu „${okrTitle(TH.o)}“ pro studenta medicíny, který téma čte poprvé – hned potom se ho budou zkoušet otázky a pak se začne učit kartičky.
Vycházej POUZE z faktů v podkladech níže (jsou ověřené podle aktuálních doporučení). Nic si nevymýšlej, čísla, dávky a kritéria uváděj jen z podkladů.
Cíl je pochopit logiku a souvislosti (proč to tak je), ne vyjmenovat vše. Řaď podle osnovy ústní odpovědi: definice, etiologie a patofyziologie, klinický obraz, diagnostika, léčba, komplikace a prognóza – sekce, ke kterým podklady nic nemají, vynech.
"intro": 1–2 věty, o čem okruh je, a jeden jednoduchý obraz nebo analogie. Odrážky krátké (max ~20 slov), klíčové pojmy **tučně**. "zasady": 3 věci, které musí umět každý. "pasti": 2 typické chyby u zkoušky. Česky, latinskou a odbornou terminologii zachovej. Celkem nejvýš asi 450 slov.
Vrať jen JSON: {"intro":"…","sekce":[{"h":"…","b":["…"]}],"zasady":["…"],"pasti":["…"]}

PODKLADY:
${pod}`;
  try{const j=await aiJson(prompt);if(!j||!Array.isArray(j.sekce))throw new Error("Neplatná odpověď");TH.ai=j;thAiSet(thKey(TH.sid,TH.o),j);}
  catch(e){TH.err="Výcuc se nepodařilo vytvořit. Projdi body z karet níže.";}
  TH.busy=false;if(page==="theory")renderTheory();
}
function renderTheory(){
  if(!TH){page="deck";return renderDeck();}
  const su=subjOf(TH.sid),cs=thCards(TH.sid,TH.o),nw=cs.filter(c=>stOf(c).s==="new").length;
  const head=`<div class="topbar"><button class="back" data-act="th-exit">‹ ${esc(su?su.name:"Zpět")}</button></div><div class="small muted" style="margin-top:6px">Nový okruh · ${cs.length} karet</div><h1 style="margin-top:2px">${esc(okrTitle(TH.o))}</h1>${thSteps()}`;
  if(TH.step===0){
    V.innerHTML=head+`<div class="thbox"><h4>1 · Předtest</h4><p class="muted" style="margin:0 0 6px;line-height:1.45">Zkus odpovědět dřív, než začneš číst. Nevadí, když to nevíš – samotný pokus o odpověď zlepší, co si z textu zapamatuješ. Nic se nehodnotí.</p>
    ${TH.pre.map((c,i)=>`<div style="margin-top:12px"><div class="thq">${c.note.q}</div><textarea class="tht" data-pre="${i}" placeholder="Tvůj odhad (klidně jen pár slov)">${esc(TH.preA[i]||"")}</textarea></div>`).join("")}</div>
    <button class="btn primary block" data-act="th-step" data-v="1">Pokračovat na výcuc</button>
    <button class="btn ghost block" style="margin-top:8px" data-act="th-step" data-v="1">Přeskočit předtest</button>`;
    V.querySelectorAll("[data-pre]").forEach(t=>t.oninput=()=>{TH.preA[+t.dataset.pre]=t.value;});
    return;
  }
  if(TH.step===1){
    const osn=cs.find(c=>/Osnova ústní odpovědi/.test(c.note.q));
    const pts=cs.filter(c=>c!==osn&&c.note.t!=="C").map(c=>{const [core,why]=splitA(c.note.a);return `<div class="thp"><div class="thq">${c.note.q}</div><div class="tha">${core}</div>${why?`<div class="thw"><b>Proč:</b> ${why}</div>`:""}</div>`;}).join("");
    const aiPart=TH.ai?`<div class="thbox"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span class="chip">Výcuc · AI z ověřených karet</span><button class="btn ghost" style="min-height:30px;padding:4px 10px;font-size:13px" data-act="th-ai-re">Znovu</button></div>${thAiHtml(TH.ai)}</div>`
      :SAMPLE?`<div class="thbox"><h4>2 · Výcuc</h4>${TH.busy?`<p class="muted" style="margin:0">Připravuji výcuc z karet okruhu…</p>`:`<p class="muted" style="margin:0 0 10px">${TH.err?esc(TH.err):"Souvislý přehled okruhu: definice, patofyziologie, klinika, diagnostika, léčba."}</p><button class="btn primary" data-act="th-ai">Vytvořit výcuc</button>`}</div>`:"";
    const preBack=TH.pre.length&&Object.values(TH.preA).some(x=>x&&x.trim())?`<div class="thbox"><h4>Tvoje odhady z předtestu</h4>${TH.pre.map((c,i)=>`<div class="thp"><div class="thq">${c.note.q}</div><div class="thw">Tvůj odhad: ${esc(TH.preA[i]||"–")}</div><div class="tha" style="margin-top:4px">${splitA(c.note.a)[0]}</div></div>`).join("")}</div>`:"";
    V.innerHTML=head+(osn?`<div class="thbox"><h4>Osnova</h4><div class="tha">${osn.note.a}</div></div>`:"")+aiPart+preBack+
    `<details class="thbox" ${TH.ai||!SAMPLE?"":"open"} ${!SAMPLE?"open":""}><summary style="cursor:pointer;font-weight:600">Všechny body okruhu (${cs.length})</summary><div style="margin-top:12px">${pts}</div></details>
    <button class="btn primary block" data-act="th-step" data-v="2">Mám přečteno · kontrolní otázky</button>`;
    if(SAMPLE&&!TH.ai&&!TH.busy&&!TH.err)thGenAi();
    return;
  }
  if(TH.step===2){
    const c=TH.chk[TH.ci];
    if(!c){TH.step=3;return renderTheory();}
    V.innerHTML=head+`<div class="thbox"><h4>4 · Kontrolní otázka ${TH.ci+1}/${TH.chk.length}</h4><div class="thq" style="font-size:17px;margin:6px 0">${c.note.q}</div>
    ${TH.shown?`<div class="tha" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--line)">${c.note.a}</div>`:`<textarea class="tht" id="thans" placeholder="Odpověz vlastními slovy, bez dívání"></textarea>`}</div>
    ${TH.shown?`<p class="small muted" style="margin:0 4px 8px">Jak jsi odpověděl?</p><div class="grades" style="grid-template-columns:repeat(3,1fr)"><button class="g1" data-act="th-rate" data-v="0"><b>Nevěděl</b></button><button class="g2" data-act="th-rate" data-v="0.5"><b>Částečně</b></button><button class="g3" data-act="th-rate" data-v="1"><b>Věděl</b></button></div>`
    :`<button class="btn primary block" data-act="th-show">Ukázat odpověď</button>`}`;
    return;
  }
  const sc=TH.res.reduce((a,b)=>a+b,0),need=Math.ceil(TH.chk.length*0.6),pass=sc>=need-0.01;
  if(pass)thUnlock(sc);
  const nx=pass?nextOkr(TH.sid):null;
  V.innerHTML=head+`<div class="card" style="align-items:center;justify-content:center;text-align:center;min-height:260px">
  <div style="font:700 44px var(--round);color:${pass?"var(--good)":"var(--warn)"}">${String(sc).replace(".",",")}/${TH.chk.length}</div>
  <h2 style="margin:6px 0">${pass?"Okruh odemčen":"Ještě ne úplně"}</h2>
  <p class="muted" style="margin:0;max-width:340px">${pass?`Teď už karty dávají smysl. Čeká tě ${nw} ${pl(nw,"nová karta","nové karty","nových karet")}.`:"Vrať se k výcucu, hlavně k věcem, které jsi nevěděl. Pak dostaneš jiné otázky."}</p></div>
  ${pass?`<button class="btn primary block" style="margin-top:14px" data-act="th-cards">Začít karty okruhu</button>${nx?`<button class="btn block" style="margin-top:8px" data-act="th-open" data-sid="${esc(TH.sid)}" data-o="${nx.o}">Další okruh: ${esc(okrTitle(nx.o))}</button>`:""}`
  :`<button class="btn primary block" style="margin-top:14px" data-act="th-retry">Zpět k výcucu</button><button class="btn ghost block" style="margin-top:8px" data-act="th-force">Odemknout i tak</button>`}`;
}
function thUnlock(sc){S.th=S.th||{};const k=thKey(TH.sid,TH.o);if(!S.th[k]||S.th[k].auto){S.th[k]={d:Date.now(),sc:sc+"/"+TH.chk.length,min:Math.round((Date.now()-TH.t0)/6e4)};save();}}
{const _rs=renderStudyTab;renderStudyTab=function(){if(page==="theory")return renderTheory();return _rs();};}
Object.assign(A,{
  "th-open":d=>thOpen(d.sid||sub,+d.o),
  "th-exit":()=>{TH=null;page="deck";render();window.scrollTo(0,0);},
  "th-step":d=>{TH.step=+d.v;TH.ci=0;TH.shown=false;if(TH.step===2)TH.res=[];renderTheory();window.scrollTo(0,0);},
  "th-ai":()=>thGenAi(),
  "th-ai-re":()=>{TH.ai=null;TH.err="";thGenAi();},
  "th-show":()=>{TH.shown=true;renderTheory();},
  "th-rate":d=>{TH.res.push(+d.v);TH.ci++;TH.shown=false;if(TH.ci>=TH.chk.length)TH.step=3;renderTheory();window.scrollTo(0,0);},
  "th-retry":()=>{const used=new Set(TH.chk.map(c=>c.id));const rest=shufl(thCards(TH.sid,TH.o).filter(c=>c.note.t!=="C"&&!used.has(c.id)&&!/^med-/.test(c.id)&&!/Osnova ústní/.test(c.note.q)));if(rest.length>=2)TH.chk=rest.slice(0,3);TH.step=1;TH.ci=0;TH.res=[];renderTheory();window.scrollTo(0,0);},
  "th-force":()=>{S.th=S.th||{};S.th[thKey(TH.sid,TH.o)]={d:Date.now(),sc:"ručně"};save();A["th-cards"]();},
  "th-cards":()=>{const o=TH.o;TH=null;sub=sub;okr=o;page="study";sessionDone=0;undoStack=[];ALLQ=false;next();window.scrollTo(0,0);},
  "study-okr":(f=>d=>{const o=+d.o;if(!thDone(sub,o)&&cardsOf(sub,o).some(c=>stOf(c).s==="new"))return thOpen(sub,o);f(d);})(A["study-okr"]),
  "th-range":()=>openRange(),
  "gate-tog":()=>{S.gate=!gateOn();save();render();},
  hm:d=>{const dd=+d.d,v=(S.log[dd]||{}).t||0;toast(hmDate(dd)+": "+v+" "+pl(v,"odpověď","odpovědi","odpovědí"));}
});

/* --- výběr okruhů (rozsah) --- */
function openRange(){
  const os=okrsOf(sub).filter(x=>!isOwnO(x.o)),path=new Set((S.path&&S.path[sub])||[]);
  const ov=document.createElement("div");ov.className="ov";ov.id="rgov";
  ov.innerHTML=`<div class="sheet" role="dialog" aria-modal="true"><div class="shh"><button class="btn ghost" data-x="0">Zrušit</button><h2>Co se chceš učit</h2><button class="btn primary" data-x="1">Uložit</button></div>
  <p class="small muted" style="margin:0 0 10px">Vyber okruhy, které chceš projít. Každý začne teorií a kontrolními otázkami, až potom přijdou jeho karty.</p>
  <div class="rgin"><span>Od</span><input type="number" id="rg-a" inputmode="numeric" value="${os[0]?os[0].o:1}"><span>do</span><input type="number" id="rg-b" inputmode="numeric" value="${os[0]?Math.min(os[0].o+4,os[os.length-1].o):5}"><button class="btn" data-x="r">Označit</button><button class="btn ghost" data-x="c">Nic</button></div>
  <div class="rgl">${os.map(x=>`<label><input type="checkbox" value="${x.o}" ${path.has(x.o)?"checked":""}><span style="flex:1">${esc(okrTitle(x.o))}</span><span class="small muted">${thDone(sub,x.o)?"✓ teorie":x.nw?x.nw+" nových":"–"}</span></label>`).join("")}</div></div>`;
  const close=()=>{ov.remove();document.body.style.overflow="";};
  ov.onclick=e=>{if(e.target===ov)return close();const b=e.target.closest("[data-x]");if(!b)return;const x=b.dataset.x;const boxes=[...ov.querySelectorAll(".rgl input")];
    if(x==="0")return close();
    if(x==="r"){const a=+ov.querySelector("#rg-a").value,z=+ov.querySelector("#rg-b").value;boxes.forEach(i=>{const o=+i.value;i.checked=o>=Math.min(a,z)&&o<=Math.max(a,z);});return;}
    if(x==="c"){boxes.forEach(i=>i.checked=false);return;}
    if(x==="1"){S.path=S.path||{};S.path[sub]=boxes.filter(i=>i.checked).map(i=>+i.value);save();close();const nx=nextOkr(sub);
      if(nx&&S.path[sub].includes(nx.o)){thOpen(sub,nx.o);}else{render();toast(S.path[sub].length?"Vybrané okruhy už mají teorii hotovou.":"Výběr zrušen.");}}};
  document.body.appendChild(ov);document.body.style.overflow="hidden";
}

/* --- přehled předmětu: zámky u okruhů, další okruh na řadě --- */
{const _rd=renderDeck;renderDeck=function(){_rd();
  if(!gateOn())return;
  V.querySelectorAll('[data-act="study-okr"]').forEach(b=>{const o=+b.dataset.o;if(!isOwnO(o)&&!thDone(sub,o)&&cardsOf(sub,o).some(c=>stOf(c).s==="new")){const t=b.querySelector(".small");if(t)t.insertAdjacentHTML("afterbegin",'<span style="color:var(--accent);font-weight:600">Nejdřív teorie · </span>');}});
  const nx=nextOkr(sub),row=V.querySelector('[data-act="browse"]'),anchor=row&&row.parentElement;
  const sel=((S.path||{})[sub]||[]).length;
  const html=`<div class="thnext">${nx?`<div class="small muted">Další okruh na řadě</div><div class="t">${esc(okrTitle(nx.o))}</div><div class="small muted">${nx.nw} nových karet · předtest, výcuc, 3 kontrolní otázky</div>`:`<div class="t">Všechny vybrané okruhy mají teorii hotovou</div>`}
  <div class="row">${nx?`<button class="btn primary" data-act="th-open" data-o="${nx.o}">Začít teorii</button>`:""}<button class="btn" data-act="th-range">${sel?"Vybrané okruhy ("+sel+")":"Vybrat okruhy"}</button></div></div>`;
  if(anchor)anchor.insertAdjacentHTML("afterend",html);
};}

/* --- heatmapa konzistence --- */
function hmDate(d){return new Date(d*DAY+12*36e5).toLocaleDateString("cs-CZ",{day:"numeric",month:"numeric",year:"numeric",timeZone:"UTC"});}
function hmLvl(v){return v<=0?"":v<20?"l1":v<50?"l2":v<100?"l3":v<200?"l4":"l5";}
function hmStats(){
  const td=dayNum(Date.now()),days=Object.keys(S.log||{}).map(Number).filter(d=>(S.log[d].t||0)>0).sort((a,b)=>a-b);
  let cur=0,d=td;if(!((S.log[d]||{}).t>0))d--;while((S.log[d]||{}).t>0){cur++;d--;}
  let best=0,run=0,prev=null;for(const x of days){run=(prev!=null&&x===prev+1)?run+1:1;best=Math.max(best,run);prev=x;}
  const first=days[0]??td,span=Math.max(1,Math.min(td-first+1,365)),act=days.filter(x=>x>td-span).length,tot=days.filter(x=>x>td-span).reduce((a,x)=>a+(S.log[x].t||0),0);
  return {cur,best,pct:Math.round(act/span*100),avg:act?Math.round(tot/act):0,today:(S.log[td]||{}).t||0};
}
function hmHtml(weeks,full){
  const td=dayNum(Date.now()),wd=(td+3)%7,start=td-wd-(weeks-1)*7,H=hmStats();let cells="",mons="",lastM=-1;
  for(let w=0;w<weeks;w++){const d0=start+w*7,m=new Date(d0*DAY+12*36e5).getUTCMonth();mons+=`<span>${m!==lastM&&w<weeks-1?["led","úno","bře","dub","kvě","čvn","čvc","srp","zář","říj","lis","pro"][m]:""}</span>`;lastM=m;
    for(let k=0;k<7;k++){const d=d0+k;if(d>td){cells+=`<i class="f"></i>`;continue;}const v=(S.log[d]||{}).t||0;cells+=`<i class="${hmLvl(v)}${d===td?" td":""}" data-act="hm" data-d="${d}" title="${hmDate(d)}: ${v}"></i>`;}}
  const cols=full?"":`grid-template-columns:repeat(${weeks},1fr)`;
  return `<div class="hmhead"><div><b>${H.cur}</b>${pl(H.cur,"den","dny","dní")} v řadě</div><div><b>${H.best}</b>nejdelší série</div><div><b>${H.pct} %</b>aktivních dní</div><div><b>${H.avg}</b>Ø za den</div></div>
  <div class="hmwrap ${full?"full":""}"><div class="hmmon" style="${full?`grid-auto-flow:column;grid-auto-columns:11px`:cols};${full?"":"display:grid"}">${mons}</div><div class="hm" style="${cols}">${cells}</div></div>
  <div class="hmleg">méně <i style="background:var(--fill)"></i><i style="background:var(--hm1)"></i><i style="background:var(--hm2)"></i><i style="background:var(--hm3)"></i><i style="background:var(--hm4)"></i><i style="background:var(--hm5)"></i> více</div>`;
}
{const _rh=renderHome;renderHome=function(){_rh();
  const go=V.querySelector(".go");if(!go)return;let html="";
  if(gateOn()){const s=trackSubjs().map(x=>[x,nextOkr(x.id)]).find(([,n])=>n);
    if(s){const [su,nx]=s;html+=`<button class="cell thnext" style="width:100%;border:0;text-align:left;font:inherit;color:inherit;cursor:pointer;display:block" data-act="th-open" data-sid="${esc(su.id)}" data-o="${nx.o}"><div class="small muted">Nový okruh · ${esc(su.name)}</div><div class="t">${esc(okrTitle(nx.o))}</div><div class="small" style="color:var(--accent);margin-top:2px">Nejdřív teorie, pak ${nx.nw} karet ›</div></button>`;}}
  html+=`<h3>Konzistence</h3><div class="group pad">${hmHtml(17,false)}</div>`;
  go.insertAdjacentHTML("afterend",html);
};}
{const _rst=renderStats;renderStats=function(){_rst();const h=V.querySelector(".heat");if(!h)return;const g=h.closest(".group"),t=g&&g.previousElementSibling;if(t&&t.tagName==="H3")t.textContent="Konzistence, poslední rok";g.innerHTML=hmHtml(53,true);const w=g.querySelector(".hmwrap");if(w)w.scrollLeft=w.scrollWidth;};}

/* --- přepínač v Možnostech předmětu --- */
{const _ro=renderOptions;renderOptions=function(){_ro();V.insertAdjacentHTML("beforeend",`<h3>Učení nových okruhů</h3><div class="group"><div class="cell"><div class="grow"><div class="t">Nejdřív teorie, pak karty</div><div class="small muted">Nové karty okruhu se ukážou až po předtestu, výcucu a kontrolních otázkách. Platí pro všechny předměty.</div></div><button class="switch" data-act="gate-tog" aria-pressed="${gateOn()}" aria-label="Nejdřív teorie"></button></div></div>`);};}

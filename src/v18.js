/* ===== v18: vzhledy (4 cyberpunk motivy + kompaktní písmo), Vypiš z hlavy, Míchaný trénink ===== */
const SKINS=[
 {id:"neon",name:"Neon Grid",d:"Magenta a azurová, záře, mřížka",c:["#07070D","#FF2A6D","#05D9E8"],f:"Orbitron:wght@600;800&family=JetBrains+Mono:wght@400;600;700"},
 {id:"term",name:"Ghost Terminal",d:"Fosforový terminál, čistě mono",c:["#020402","#39FF14","#C8FFC0"],f:"Share+Tech+Mono&family=IBM+Plex+Mono:wght@400;600;700"},
 {id:"holo",name:"Holo Glass",d:"Tmavá modř, skleněné panely",c:["#0A0E1F","#9B7BFF","#3EE6C4"],f:"Space+Grotesk:wght@400;500;600;700"},
 {id:"signal",name:"Signal Yellow",d:"Žlutá na černé, useknuté rohy",c:["#0B0B0B","#FCEE0A","#FF3B3B"],f:"Rajdhani:wght@500;600;700&family=Chakra+Petch:wght@400;500;600;700"},
 {id:"ios",name:"Klasický",d:"Původní světlý / tmavý vzhled",c:["#F2F2F7","#0071E3","#30D158"],f:""}
];
{const st=document.createElement("style");st.id="skins";st.textContent=`
/* kompaktnější písmo pro všechny vzhledy */
html,body{font-size:15.5px}
h1{font-size:28px}h3{font-size:17px;margin:22px 4px 8px}
.card .q{font-size:20px}.card .a{font-size:15.5px}
.btn.block{font-size:15px;min-height:48px;padding:13px}
.hero b{font-size:34px}.legend b{font-size:21px}.rings{width:128px;height:128px}
.cell{padding:10px 14px;min-height:46px}.nums{font-size:14px}
.grades b{font-size:14.5px}.grades span{font-size:12px}.grades button{min-height:56px}
/* společné pro cyber motivy */
html:root[data-skin]:not([data-skin="ios"]){color-scheme:dark;--seg:var(--fill);--glow:transparent}
html:root[data-skin]:not([data-skin="ios"]) h1{letter-spacing:.02em}
html:root[data-skin]:not([data-skin="ios"]) h3{font-size:11px;text-transform:uppercase;letter-spacing:.18em;color:var(--muted);font-weight:600}
html:root[data-skin]:not([data-skin="ios"]) .date,html:root[data-skin]:not([data-skin="ios"]) .card .eyebrow,html:root[data-skin]:not([data-skin="ios"]) .legend span,html:root[data-skin]:not([data-skin="ios"]) .hero span{text-transform:uppercase;letter-spacing:.14em;font-size:10.5px}
html:root[data-skin]:not([data-skin="ios"]) .tabbar{background:color-mix(in srgb,var(--bg) 88%,transparent);border:1px solid var(--line);box-shadow:none}
html:root[data-skin]:not([data-skin="ios"]) .tabbar button{text-transform:uppercase;letter-spacing:.08em;font-size:9px}
html:root[data-skin]:not([data-skin="ios"]) .group,html:root[data-skin]:not([data-skin="ios"]) .today,html:root[data-skin]:not([data-skin="ios"]) .card,html:root[data-skin]:not([data-skin="ios"]) .exam,html:root[data-skin]:not([data-skin="ios"]) .thbox,html:root[data-skin]:not([data-skin="ios"]) .grades button,html:root[data-skin]:not([data-skin="ios"]) .dlg,html:root[data-skin]:not([data-skin="ios"]) .sheet{border:1px solid var(--line)}
html:root[data-skin]:not([data-skin="ios"]) .btn.primary{text-transform:uppercase;letter-spacing:.12em;font-size:13px}
html:root[data-skin]:not([data-skin="ios"]) .rings .tr{opacity:.14}
/* NEON */
html:root[data-skin="neon"]{--bg:#07070D;--surface:#0E0E1A;--ink:#E8F7FF;--muted:#8A93B8;--line:rgba(5,217,232,.24);--fill:rgba(5,217,232,.11);--fill2:rgba(5,217,232,.06);--accent:#FF2A6D;--accent-ink:#07070D;--accent-soft:rgba(255,42,109,.16);--good:#2EF2A0;--warn:#FFB020;--crit:#FF4D5E;--info:#05D9E8;--rn:#05D9E8;--rl:#FF2A6D;--rr:#2EF2A0;--card-sh:0 0 28px -8px rgba(255,42,109,.35);--font:"JetBrains Mono",ui-monospace,monospace;--round:"Orbitron","JetBrains Mono",monospace;--hm1:#FFE3EC;--hm2:#FF9DBA;--hm3:#FF5C8E;--hm4:#FF2A6D;--hm5:#B3003C}
html:root[data-skin="neon"] body{background-image:linear-gradient(rgba(5,217,232,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(5,217,232,.05) 1px,transparent 1px);background-size:24px 24px}
html:root[data-skin="neon"] h1,html:root[data-skin="neon"] h2{font-family:"Orbitron",var(--font);text-transform:uppercase;text-shadow:0 0 16px rgba(255,42,109,.5)}
html:root[data-skin="neon"] .btn.primary{box-shadow:0 0 22px -4px rgba(255,42,109,.7)}
html:root[data-skin="neon"] .group,html:root[data-skin="neon"] .card,html:root[data-skin="neon"] .today,html:root[data-skin="neon"] .thbox,html:root[data-skin="neon"] .exam,html:root[data-skin="neon"] .grades button,html:root[data-skin="neon"] .btn.block,html:root[data-skin="neon"] .thnext{border-radius:6px}
/* TERMINAL */
html:root[data-skin="term"]{--bg:#020402;--surface:#030803;--ink:#C8FFC0;--muted:#64B05B;--line:rgba(57,255,20,.32);--fill:rgba(57,255,20,.10);--fill2:rgba(57,255,20,.05);--accent:#39FF14;--accent-ink:#020402;--accent-soft:rgba(57,255,20,.13);--good:#39FF14;--warn:#FFD60A;--crit:#FF5A4D;--info:#6CF0FF;--rn:#6CF0FF;--rl:#FFD60A;--rr:#39FF14;--card-sh:none;--font:"IBM Plex Mono",ui-monospace,monospace;--round:"Share Tech Mono","IBM Plex Mono",monospace;--hm1:#1F4D1A;--hm2:#2E7A24;--hm3:#39B82B;--hm4:#39FF14;--hm5:#B6FF9E}
html:root[data-skin="term"] h1,html:root[data-skin="term"] h2{font-family:"Share Tech Mono",var(--font);text-transform:uppercase}
html:root[data-skin="term"] h1::before{content:"> ";color:var(--muted)}
html:root[data-skin="term"] *{border-radius:0!important}
html:root[data-skin="term"] .btn.primary{background:transparent;color:var(--accent);border:1px solid var(--accent)}
html:root[data-skin="term"] .btn.primary::before{content:"[ "}html:root[data-skin="term"] .btn.primary::after{content:" ]"}
/* HOLO */
html:root[data-skin="holo"]{--bg:#0A0E1F;--surface:rgba(255,255,255,.055);--ink:#EEF1FF;--muted:#97A0C8;--line:rgba(170,190,255,.16);--fill:rgba(170,190,255,.11);--fill2:rgba(170,190,255,.06);--accent:#9B7BFF;--accent-ink:#0A0E1F;--accent-soft:rgba(155,123,255,.18);--good:#3EE6C4;--warn:#FFC86B;--crit:#FF6B81;--info:#7FB2FF;--rn:#7FB2FF;--rl:#FFC86B;--rr:#3EE6C4;--card-sh:0 12px 40px -14px rgba(155,123,255,.45);--font:"Space Grotesk",system-ui,sans-serif;--round:"Space Grotesk",system-ui,sans-serif}
html:root[data-skin="holo"] body{background:radial-gradient(900px 500px at 85% -10%,rgba(155,123,255,.18),transparent 60%),radial-gradient(700px 500px at -10% 30%,rgba(62,230,196,.10),transparent 60%),#0A0E1F;background-attachment:fixed}
html:root[data-skin="holo"] .group,html:root[data-skin="holo"] .card,html:root[data-skin="holo"] .today,html:root[data-skin="holo"] .thbox,html:root[data-skin="holo"] .tabbar{backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
html:root[data-skin="holo"] .sheet,html:root[data-skin="holo"] .dlg{background:#111632}
html:root[data-skin="holo"] h3,html:root[data-skin="holo"] .btn.primary{text-transform:none;letter-spacing:.04em}
/* SIGNAL */
html:root[data-skin="signal"]{--bg:#0B0B0B;--surface:#141414;--ink:#F4F4F0;--muted:#9A9A92;--line:rgba(252,238,10,.22);--fill:rgba(252,238,10,.10);--fill2:rgba(252,238,10,.05);--accent:#FCEE0A;--accent-ink:#0B0B0B;--accent-soft:rgba(252,238,10,.14);--good:#3DDC97;--warn:#FF9F1C;--crit:#FF3B3B;--info:#4FC3F7;--rn:#4FC3F7;--rl:#FF3B3B;--rr:#FCEE0A;--card-sh:none;--font:"Chakra Petch",system-ui,sans-serif;--round:"Rajdhani","Chakra Petch",sans-serif}
html:root[data-skin="signal"] h1,html:root[data-skin="signal"] h2{font-family:"Rajdhani",var(--font);text-transform:uppercase;font-weight:700;letter-spacing:.04em}
html:root[data-skin="signal"] *{border-radius:0!important}
html:root[data-skin="signal"] .card,html:root[data-skin="signal"] .btn.block,html:root[data-skin="signal"] .today,html:root[data-skin="signal"] .thnext{clip-path:polygon(0 0,calc(100% - 14px) 0,100% 14px,100% 100%,14px 100%,0 calc(100% - 14px))}
html:root[data-skin="signal"] h3{color:var(--crit)}
/* výběr vzhledu */
.skins{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.skin{border:1px solid var(--line);background:var(--surface);color:var(--ink);border-radius:14px;padding:0;overflow:hidden;cursor:pointer;text-align:left;font:inherit}
.skin[aria-pressed="true"]{outline:2px solid var(--accent);outline-offset:2px}
.skin .pv{height:74px;display:flex;align-items:flex-end;gap:6px;padding:10px}
.skin .pv i{display:block;width:20px;height:20px;border-radius:4px}
.skin .pv b{font-size:15px;margin-right:auto;letter-spacing:.04em}
.skin .tx{padding:8px 10px 10px}.skin .tx div{font-weight:600;font-size:14px}.skin .tx span{font-size:12px;color:var(--muted)}
/* míchaný trénink */
.mixq{display:inline-flex;align-items:center;gap:6px;font-weight:700;color:var(--accent)}
.rc{display:grid;gap:6px;margin-top:8px}.rc div{padding:8px 10px;border-radius:10px;background:var(--fill2);line-height:1.4}
`;document.head.appendChild(st);}
function loadSkinFont(sk){if(!sk||!sk.f||document.getElementById("sf-"+sk.id))return;const l=document.createElement("link");l.id="sf-"+sk.id;l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?family="+sk.f+"&display=swap";document.head.appendChild(l);}
function applySkin(){const id=S.skin||"ios",sk=SKINS.find(x=>x.id===id);document.documentElement.setAttribute("data-skin",id);loadSkinFont(sk);
  document.querySelectorAll('meta[name="theme-color"]').forEach(m=>{if(id!=="ios")m.setAttribute("content",sk.c[0]);else m.setAttribute("content",m.getAttribute("media")&&m.getAttribute("media").includes("dark")?"#000000":"#F2F2F7");});}
{const _at=applyTheme;applyTheme=function(){_at();applySkin();};}
function skinsHtml(){return `<div class="skins">${SKINS.map(s=>`<button class="skin" data-act="skin" data-v="${s.id}" aria-pressed="${(S.skin||"ios")===s.id}"><div class="pv" style="background:${s.c[0]}"><b style="color:${s.c[1]};font-family:${s.id==="neon"?"Orbitron":s.id==="term"?"Share Tech Mono":s.id==="signal"?"Rajdhani":s.id==="holo"?"Space Grotesk":"inherit"}">${s.id==="ios"?"Aa":"DNES"}</b><i style="background:${s.c[1]}"></i><i style="background:${s.c[2]}"></i></div><div class="tx"><div>${s.name}</div><span>${s.d}</span></div></button>`).join("")}</div>`;}
SKINS.forEach(s=>s.id!=="ios"&&loadSkinFont(s));
A.skin=d=>{S.skin=d.v;S.skinSeen=1;save();applySkin();const ov=$("#skov");if(ov){ov.querySelectorAll(".skin").forEach(b=>b.setAttribute("aria-pressed",b.dataset.v===d.v));}else render();};
A["skin-done"]=()=>{S.skinSeen=1;save();const ov=$("#skov");if(ov)ov.remove();document.body.style.overflow="";render();};
function skinPicker(){if($("#skov"))return;const ov=document.createElement("div");ov.className="ov";ov.id="skov";
  ov.innerHTML=`<div class="sheet" role="dialog" aria-modal="true" aria-label="Nový vzhled"><div class="shh"><span></span><h2>Nový vzhled</h2><button class="btn primary" data-act="skin-done">Hotovo</button></div><p class="small muted" style="margin:0 0 12px">Vyber si, jak má aplikace vypadat. Ťukni a hned uvidíš změnu, kdykoli to změníš v Nastavení.</p>${skinsHtml()}</div>`;
  document.body.appendChild(ov);document.body.style.overflow="hidden";}
{const _rm=renderMore;renderMore=function(){_rm();const g=V.querySelector('[data-act="theme"]');const grp=g&&g.closest(".group");if(grp){grp.insertAdjacentHTML("beforebegin",skinsHtml());if((S.skin||"ios")!=="ios"){grp.style.display="none";}}};}

/* ===== Vypiš z hlavy: volné vybavování po výcucu ===== */
async function thRecallEval(){
  const txt=(($("#threc")||{}).value||"").trim();TH.recTxt=txt;if(txt.length<5){toast("Napiš aspoň pár bodů.");return;}
  if(!SAMPLE){TH.rec={self:true};renderTheory();return;}
  TH.recBusy=true;renderTheory();
  const cs=thCards(TH.sid,TH.o);let pod="";for(const c of cs){const l="- "+plain(c.note.q)+" → "+plain(splitA(c.note.a)[0])+"\n";if(pod.length+l.length>12000)break;pod+=l;}
  const prompt=`Jsi přísný, ale povzbudivý zkoušející. Student si právě přečetl výcuc okruhu „${okrTitle(TH.o)}“ a pak BEZ dívání napsal, co si pamatuje. Porovnej jeho text s podklady.
Vrať jen JSON: {"skore":0-100,"ma":["co má správně, max 5 krátkých bodů"],"chybi":["nejdůležitější věci, které chybí, max 5 krátkých bodů, seřazeno podle důležitosti pro zkoušku"],"chyby":["věcné chyby nebo nepřesnosti v jeho textu, jen pokud jsou; jinak prázdné pole"],"tip":"jedna věta, na co se při čtení zaměřit"}
Hodnoť obsah, ne pravopis ani styl. Česky, odborné termíny zachovej. Fakta ber jen z podkladů.

PODKLADY:
${pod}

TEXT STUDENTA:
${txt.slice(0,4000)}`;
  try{const j=await aiJson(prompt);TH.rec=j;}catch(e){TH.rec={self:true,err:1};}
  TH.recBusy=false;if(page==="theory")renderTheory();
}
function renderRecall(head){
  const cs=thCards(TH.sid,TH.o).filter(c=>c.note.t!=="C"&&!/Osnova ústní/.test(c.note.q));
  const L=(t,arr,col)=>arr&&arr.length?`<h4 style="color:${col}">${t}</h4><div class="rc">${arr.map(x=>`<div>${mdIn(x)}</div>`).join("")}</div>`:"";
  let body;
  if(TH.recBusy)body=`<p class="muted" style="margin:0">Porovnávám s podklady…</p>`;
  else if(TH.rec&&!TH.rec.self){const r=TH.rec;body=`<div style="display:flex;align-items:baseline;gap:10px"><b style="font:700 34px var(--round);color:${r.skore>=70?"var(--good)":r.skore>=40?"var(--warn)":"var(--crit)"}">${Math.round(r.skore||0)} %</b><span class="muted small">vybavil sis z okruhu</span></div>${L("Máš správně",r.ma,"var(--good)")}${L("Chybí ti",r.chybi,"var(--warn)")}${L("Pozor, nepřesné",r.chyby,"var(--crit)")}${r.tip?`<p class="small muted" style="margin:12px 0 0">${mdIn(r.tip)}</p>`:""}`;}
  else if(TH.rec&&TH.rec.self)body=`<p class="muted" style="margin:0 0 8px">${TH.rec.err?"AI teď nejde, porovnej sám.":"Porovnej sám:"} co z toho jsi zmínil?</p><div class="rc">${cs.slice(0,14).map(c=>`<div>${c.note.q}</div>`).join("")}</div><p class="small muted" style="margin:10px 0 0">Tvůj text: ${esc(TH.recTxt||"")}</p>`;
  else body=`<p class="muted" style="margin:0 0 4px;line-height:1.45">Výcuc je schovaný. Napiš z hlavy všechno, co si z okruhu pamatuješ – stačí body a klíčová slova. Vybavování z paměti je to, co opravdu ukládá.</p><textarea class="tht" id="threc" style="min-height:150px" placeholder="např. definice…, příčiny…, dg.…, léčba…">${esc(TH.recTxt||"")}</textarea>`;
  V.innerHTML=head+`<div class="thbox"><h4>3 · Vypiš z hlavy</h4>${body}</div>
  ${TH.rec||TH.recBusy?`<div class="row"><button class="btn" style="flex:1;white-space:nowrap" data-act="th-step" data-v="1">Výcuc</button><button class="btn primary" style="flex:2;white-space:nowrap" data-act="th-step" data-v="3" ${TH.recBusy?"disabled":""}>Kontrolní otázky</button></div>`
  :`<button class="btn primary block" data-act="th-rec">${SAMPLE?"Vyhodnotit":"Porovnat"}</button><button class="btn ghost block" style="margin-top:8px" data-act="th-step" data-v="3">Přeskočit</button>`}`;
}
/* přečíslování kroků teorie: 0 předtest, 1 výcuc, 2 vypiš z hlavy, 3 kontrolní otázky, 4 výsledek */
{const _rt=renderTheory;renderTheory=function(){
  if(!TH)return _rt();
  const real=TH.step;
  if(real===2){const su=subjOf(TH.sid),cs=thCards(TH.sid,TH.o);
    const head=`<div class="topbar"><button class="back" data-act="th-exit">‹ ${esc(su?su.name:"Zpět")}</button></div><div class="small muted" style="margin-top:6px">Nový okruh · ${cs.length} karet</div><h1 style="margin-top:2px">${esc(okrTitle(TH.o))}</h1>${thSteps()}`;
    return renderRecall(head);}
  /* původní renderer zná kroky 0,1,2(otázky),3(výsledek) */
  TH._r=real;TH.step=real>=3?real-1:real;
  try{_rt();}finally{TH.step=real;TH._r=null;}
  /* tlačítko „Mám přečteno“ má vést na Vypiš z hlavy */
  if(real===1){const b=V.querySelector('[data-act="th-step"][data-v="2"]');if(b)b.textContent="Mám přečteno · vypiš z hlavy";}
  if(real===4){/* výsledek – nic */}
};}
thSteps=function(){const s=TH._r!=null?TH._r:TH.step;return `<div class="thsteps">${[0,1,2,3,4].map(i=>`<i class="${i<=s?"on":""}"></i>`).join("")}</div>`;};
A["th-step"]=d=>{const v=+d.v;TH.step=v;TH.ci=0;TH.shown=false;if(v===3)TH.res=[];if(v===2){TH.rec=null;}renderTheory();window.scrollTo(0,0);};
A["th-rec"]=()=>thRecallEval();
A["th-rate"]=d=>{TH.res.push(+d.v);TH.ci++;TH.shown=false;if(TH.ci>=TH.chk.length)TH.step=4;renderTheory();window.scrollTo(0,0);};
A["th-show"]=()=>{TH.shown=true;renderTheory();};
{const _r=A["th-retry"];A["th-retry"]=()=>{_r();TH.step=1;TH.rec=null;TH.recTxt="";renderTheory();};}
/* renderer kroku 2 (otázky) v původním kódu při TH.ci>=len přepne na 3 → pro nás 4 */
{const _rt2=renderTheory;renderTheory=function(){if(TH&&TH.step===3&&TH.ci>=TH.chk.length)TH.step=4;return _rt2();};}

/* ===== Míchaný trénink (interleaving) ===== */
let MIX=null;
function mixPool(){
  const subs=new Set(trackSubjs().map(s=>s.id)),by={};
  for(const c of CARDS){if(!subs.has(c.subj)||S.off[c.note.o]||c.note.t==="C")continue;const st=stOf(c);if(st.susp||st.s==="new"||imgMissing(c))continue;
    const k=c.subj+"|"+c.note.o;(by[k]=by[k]||[]).push(c);}
  return by;
}
function mixAvail(){return Object.keys(mixPool()).length;}
function mixStart(n){
  const by=mixPool(),keys=shufl(Object.keys(by));if(keys.length<2){toast("Míchaný trénink potřebuje aspoň 2 rozjeté okruhy.");return;}
  const td=dayNum(Date.now()),score=c=>{const s=stOf(c);const due=s.s==="review"?s.due-td:-1;return due+Math.random()*3-(s.lapses||0);};
  Object.values(by).forEach(a=>a.sort((x,y)=>score(x)-score(y)));
  const out=[];let i=0;while(out.length<n&&keys.some(k=>by[k].length)){const k=keys[i%keys.length];if(by[k].length)out.push(by[k].shift());i++;}
  for(let j=1;j<out.length;j++){if(out[j].note.o===out[j-1].note.o&&j+1<out.length){[out[j],out[j+1]]=[out[j+1],out[j]];}}
  MIX={q:out,i:0,shown:false,guess:"",res:[]};tab="study";page="mix";render();window.scrollTo(0,0);
}
function renderMix(){
  if(!MIX){page="home";return renderHome();}
  const head=`<div class="topbar"><button class="back" data-act="mix-exit">‹ Dnes</button><span class="small muted" style="margin-left:auto">${Math.min(MIX.i+1,MIX.q.length)}/${MIX.q.length}</span></div>`;
  if(MIX.i>=MIX.q.length){
    const ok=MIX.res.filter(r=>r.g>=3).length,tp=MIX.res.filter(r=>r.topic).length,bad={};
    MIX.res.filter(r=>r.g<3).forEach(r=>{const k=r.c.subj+"|"+r.c.note.o;bad[k]=(bad[k]||0)+1;});
    const weak=Object.entries(bad).sort((a,b)=>b[1]-a[1]).slice(0,4);
    S.mixH=(S.mixH||[]).concat([[Date.now(),MIX.q.length,ok,tp]]).slice(-60);save();
    V.innerHTML=head+`<h1>Míchaný trénink</h1><div class="group"><div class="hero" style="grid-template-columns:repeat(2,minmax(0,1fr))"><div class="r"><b>${ok}/${MIX.q.length}</b><span>věděl jsem</span></div><div class="n"><b>${tp}/${MIX.q.length}</b><span>poznal jsem okruh</span></div></div></div>
    ${weak.length?`<h3>Pletou se ti</h3><div class="group">${weak.map(([k,n])=>{const [sid,o]=k.split("|");return `<button class="cell" data-act="th-open" data-sid="${esc(sid)}" data-o="${o}"><div class="grow"><div class="t">${esc(okrTitle(+o))}</div><div class="small muted">${n}× nevěděl · zopakovat teorii</div></div><span class="chev">›</span></button>`;}).join("")}</div>`:""}
    <p class="small muted" style="margin:12px 4px">Proč míchat: u zkoušky nevíš, ze kterého okruhu otázka je. Trénink, kde musíš nejdřív poznat téma, zlepšuje rozlišování podobných diagnóz víc než učení po blocích.</p>
    <div class="row"><button class="btn" style="flex:1" data-act="mix-exit">Hotovo</button><button class="btn primary" style="flex:1" data-act="mix-go" data-n="${MIX.q.length}">Další kolo</button></div>`;return;}
  const c=MIX.q[MIX.i],n=c.note,su=subjOf(c.subj);
  V.innerHTML=head+`<div class="card"><div class="eyebrow"><span class="mixq">${MIX.shown?esc((su?su.name+" · ":"")+okrTitle(n.o)):"Okruh ? · poznáš, odkud to je?"}</span></div><div class="q">${n.q}</div>
  ${MIX.shown?`<div class="a">${n.a}</div>`:`<input type="text" id="mixg" placeholder="Tipni okruh / diagnózu (nepovinné)" style="width:100%;font:15px var(--font);background:var(--fill);border:0;border-radius:10px;padding:10px 12px;color:var(--ink)" value="${esc(MIX.guess)}">`}</div>
  ${MIX.shown?`<p class="small muted" style="margin:12px 4px 6px">Poznal jsi okruh? <button class="chip ${MIX.topic?"g":""}" style="border:0;cursor:pointer" data-act="mix-topic">${MIX.topic?"✓ ano":"označit ano"}</button></p>
  <div class="grades">${[1,2,3,4].map(g=>`<button class="g${g}" data-act="mix-grade" data-g="${g}"><b>${["Znovu","Těžké","Dobře","Snadné"][g-1]}</b><span>${g===1?"nevěděl":g===2?"s obtížemi":g===3?"věděl":"hned"}</span></button>`).join("")}</div>
  <p class="small muted" style="margin:8px 4px">Karty, které jsou dnes na řadě, se tím rovnou zopakují.</p>`
  :`<button class="btn primary block" style="margin-top:12px" data-act="mix-show">Ukázat odpověď</button>`}`;
  const g=$("#mixg");if(g)g.oninput=()=>{MIX.guess=g.value;};
}
{const _rs=renderStudyTab;renderStudyTab=function(){if(page==="mix")return renderMix();return _rs();};}
Object.assign(A,{
  "mix-go":d=>mixStart(+d.n||20),
  "mix-exit":()=>{MIX=null;page="home";render();window.scrollTo(0,0);},
  "mix-show":()=>{MIX.shown=true;MIX.topic=false;renderMix();},
  "mix-topic":()=>{MIX.topic=!MIX.topic;renderMix();},
  "mix-grade":d=>{const g=+d.g,c=MIX.q[MIX.i],st=stOf(c),td=dayNum(Date.now());
    if((st.s==="review"&&st.due<=td)||((st.s==="learn"||st.s==="relearn")&&st.due<=Date.now()))applyGrade(c,g,c.subj);
    MIX.res.push({c,g,topic:MIX.topic});MIX.i++;MIX.shown=false;MIX.guess="";renderMix();window.scrollTo(0,0);}
});
/* vstup na Dnes */
{const _rh=renderHome;renderHome=function(){_rh();
  const hm=[...V.querySelectorAll("h3")].find(h=>h.textContent==="Konzistence");const n=mixAvail();
  if(hm&&n>=2)hm.insertAdjacentHTML("beforebegin",`<button class="cell thnext" style="width:100%;border:0;text-align:left;font:inherit;color:inherit;cursor:pointer;display:flex;align-items:center" data-act="mix-go" data-n="20"><div class="grow"><div class="small muted">Jak u zkoušky</div><div class="t">Míchaný trénink</div><div class="small muted">20 otázek napříč ${n} okruhy, nejdřív poznej téma</div></div><span class="chev">›</span></button>`);
  if(!S.skinSeen)setTimeout(skinPicker,250);
};}

/* ===== výcuc nahlas ===== */
let thSpeaking=false;
function thSpeakText(j){const cl=s=>String(s||"").replace(/\*\*/g,"").replace(/[()]/g,", ").replace(/→/g," vede k ").replace(/≥/g," alespoň ").replace(/≤/g," nejvýš ").replace(/%/g," procent").replace(/\s+/g," ").trim();
  const out=[cl(okrTitle(TH.o))+".",cl(j.intro)];(j.sekce||[]).forEach(s=>{out.push("A teď "+cl(s.h).toLowerCase()+".");(s.b||[]).forEach(b=>out.push(cl(b)+"."));});
  if((j.zasady||[]).length){out.push("Zásady, které musíš umět.");j.zasady.forEach(b=>out.push(cl(b)+"."));}
  if((j.pasti||[]).length){out.push("A na co si dát pozor u zkoušky.");j.pasti.forEach(b=>out.push(cl(b)+"."));}
  return out.filter(Boolean);}
A["th-tts"]=()=>{if(!TTS||!TH||!TH.ai)return;try{if(thSpeaking){TTS.stop();thSpeaking=false;}else{TTS.speak(thSpeakText(TH.ai).map(t=>({text:t,voice:(typeof AU!=="undefined"&&AU.voice)||"buttery",language:"cs",rate:1.1})));thSpeaking=true;}}catch(e){toast("Přehrávání teď nejde.");thSpeaking=false;}renderTheory();};
{const _rt3=renderTheory;renderTheory=function(){_rt3();if(TH&&TH.step===1&&TH.ai&&TTS){const b=V.querySelector('[data-act="th-ai-re"]');if(b)b.insertAdjacentHTML("beforebegin",`<button class="btn ghost" style="min-height:30px;padding:4px 10px;font-size:13px;margin-left:auto;white-space:nowrap" data-act="th-tts">${thSpeaking?"■ Zastavit":"▶ Poslechnout"}</button>`);}};}
{const _ex=A["th-exit"];A["th-exit"]=()=>{if(thSpeaking){try{TTS.stop();}catch(e){}thSpeaking=false;}_ex();};}

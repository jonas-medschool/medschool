/* ================= v32: Klinika – snímky (RTG/CT/MR/UZ/angio/NM), rozšířené EKG, kazuistiky, obrazové karty v okruzích ================= */
(function(){const st=document.createElement("style");st.textContent=`
.medimg{display:block;max-width:100%;max-height:52vh;margin:4px auto 10px;border-radius:12px;background:#000;cursor:zoom-in;object-fit:contain}
.medq{margin:2px 0 10px}.medq canvas{width:100%;display:block;border-radius:10px;cursor:zoom-in}
img.rad-ld{min-height:200px;width:100%;background:var(--line);border-radius:12px;animation:radpulse 1.2s ease-in-out infinite alternate}@keyframes radpulse{from{opacity:.45}to{opacity:.9}}
.medq .ld,.medimg-err{font-size:13px;color:var(--muted);padding:18px;text-align:center;border:1px dashed var(--line);border-radius:12px;margin-bottom:10px}
.rv-wrap{position:relative;background:#000;border-radius:14px;overflow:hidden;touch-action:none;margin:6px 0 8px}
.rv-wrap img{display:block;width:100%;max-height:60vh;object-fit:contain;transform-origin:0 0;user-select:none;-webkit-user-drag:none}
.rv-tools{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:4px 0 10px}
.rv-tools label{display:flex;align-items:center;gap:6px;font-size:13px;color:var(--muted)}
.rv-tools input[type=range]{width:96px}
.rv-thumbs{display:flex;gap:6px;overflow:auto;margin-bottom:8px}.rv-thumbs button{all:unset;cursor:pointer;width:58px;height:58px;border-radius:8px;overflow:hidden;border:2px solid transparent;background:#000;flex:0 0 auto}
.rv-thumbs button[aria-pressed=true]{border-color:var(--accent)}.rv-thumbs img{width:100%;height:100%;object-fit:cover}
.rv-full{position:fixed;inset:0;background:#000;z-index:60;touch-action:none;overflow:hidden}
.rv-full img{position:absolute;left:0;top:0;transform-origin:0 0;max-width:none;user-select:none;-webkit-user-drag:none}
.rv-full .bar{position:fixed;left:0;right:0;bottom:calc(10px + env(safe-area-inset-bottom));display:flex;gap:8px;justify-content:center;flex-wrap:wrap;z-index:2;padding:0 10px}
.rv-full .bar .btn{background:rgba(30,30,30,.85);color:#fff;border-color:#555}
.rv-full .bar label{color:#ddd;font-size:13px;display:flex;align-items:center;gap:6px;background:rgba(30,30,30,.85);padding:6px 10px;border-radius:12px}
.rv-full .close{position:fixed;top:calc(12px + env(safe-area-inset-top));right:12px;z-index:3}
.rad-ex{background:var(--card,rgba(127,127,127,.06));border-radius:14px;padding:14px;margin-top:12px}
.rad-ex h4{margin:10px 0 4px;font-size:14px;text-transform:uppercase;letter-spacing:.04em;color:var(--muted)}
.rad-ex ul{margin:4px 0 0 18px;padding:0}
.chips{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 10px}.chips button{all:unset;cursor:pointer;padding:6px 12px;border-radius:999px;border:1px solid var(--line);font-size:14px}
.chips button[aria-pressed=true]{background:var(--accent);color:#fff;border-color:var(--accent)}
`;document.head.appendChild(st);})();

/* ---- EKG: nové kategorie ---- */
const EKG_NEW={
 injal:["Akutní poškození anterolaterální stěny","Elevace ST ve V3–V6, I a aVL (akutní STEMI přední a boční stěny) s reciprokými depresemi ve spodních svodech. Povodí RIA (LAD) a jejích diagonálních větví, případně RCx. Indikace k okamžité koronarografii a primární PCI."],
 injla:["Akutní poškození laterální stěny","Elevace ST v I, aVL a V5–V6 s recipročními depresemi ve II, III a aVF. Povodí ramus circumflexus nebo diagonální větve. Snadno se přehlédne, protože elevace bývají nízké."],
 injin:["Akutní poškození spodní (inferolaterální) stěny","Elevace ST ve II, III, aVF (± V5–V6), reciproční deprese v I a aVL. ST III > ST II svědčí pro RCA; vždy natočit pravostranné svody V3R–V4R (infarkt pravé komory) a V7–V9 (zadní stěna)."],
 ipmi:["Infarkt spodní a zadní stěny (proběhlý)","Patologické Q ve II, III, aVF a zrcadlový obraz zadní stěny ve V1–V2: vysoké široké R (R/S > 1) a pozitivní T. Zadní infarkt se na standardním EKG projeví jen nepřímo."],
 lmi:["Laterální infarkt (proběhlý)","Patologické Q v I, aVL a V5–V6 bez akutní elevace ST. Jizva po infarktu v povodí RCx nebo diagonály."],
 aneur:["Aneurysma levé komory po infarktu","Přetrvávající elevace ST (týdny po infarktu) spolu s Q nebo QS ve V1–V4. Riziko trombu v aneurysmatu, komorových arytmií a srdečního selhání – ověřit echokardiograficky."],
 iscant:["Ischemie přední (anteroseptální) stěny","Deprese ST nebo negativní symetrické T ve V1–V4. Hluboké negativní nebo bifázické T ve V2–V3 bez bolesti (Wellensův obraz) varuje před kritickou stenózou proximální RIA. Hodnotit s troponinem jako NSTE-AKS."],
 iscinf:["Ischemie spodní stěny","Negativní T nebo deprese ST ve II, III a aVF. Nespecifické, vždy hodnotit s klinikou, troponinem a předchozím EKG."],
 lae:["Zvětšení levé síně (P mitrale)","Vlna P širší než 120 ms, dvouhrbá ve II (P mitrale), ve V1 výrazná negativní terminální část P (≥ 1 mm × 40 ms). Mitrální vada, hypertenze, srdeční selhání; predisponuje k fibrilaci síní."],
 rae:["Zvětšení pravé síně (P pulmonale)","Vysoká hrotnatá P ve II, III a aVF (≥ 2,5 mm), ve V1 výrazná pozitivní první část P. Cor pulmonale, CHOPN, plicní hypertenze, trikuspidální vady."],
 ivcd:["Nespecifická porucha nitrokomorového vedení","QRS ≥ 110–120 ms bez typické morfologie blokády levého ani pravého raménka. Kardiomyopatie, ischemie, léky (antiarytmika třídy I), hyperkalemie."],
 irbbb:["Neúplná blokáda pravého raménka","Morfologie rSr′ ve V1–V2 s QRS 100–120 ms. Často normální varianta; u mladých myslet na defekt síňového septa."],
 lpfb:["Levý zadní hemiblok","Pravá osa (nad +90°), rS v I a aVL, qR ve II, III, aVF, QRS < 120 ms. Diagnóza až po vyloučení hypertrofie pravé komory a štíhlé postavy; často s blokádou pravého raménka (bifascikulární blok)."],
 pac:["Síňové extrasystoly","Předčasná vlna P jiného tvaru než sinusová, následovaná úzkým QRS, nekompletní kompenzační pauza. Časté, většinou benigní; četné mohou předcházet fibrilaci síní."],
 sarrh:["Sinusová arytmie","Sinusový rytmus s kolísáním intervalů RR v závislosti na dýchání (zrychlení při nádechu), vlny P stejného tvaru. Fyziologická, výrazná u mladých a sportovců."],
 lvolt:["Nízká voltáž QRS","Amplituda QRS < 5 mm ve všech končetinových nebo < 10 mm v hrudních svodech. Perikardiální výpotek, obezita, CHOPN, hypotyreóza, infiltrativní kardiomyopatie (amyloidóza), pleurální výpotek."],
 trigu:["Trigeminie","Pravidelný vzorec: dva normální stahy a jedna extrasystola (každý třetí stah). Hodnotí se původ extrasystol (síňové × komorové)."],
 brug:["Brugadův syndrom (typ 1)","Klenutá (coved) elevace ST ≥ 2 mm s negativní vlnou T ve V1–V2, obraz blokády pravého raménka. Kanálopatie (SCN5A) s rizikem náhlé srdeční smrti; zhoršuje horečka a některé léky. Symptomatickým ICD."]};
Object.assign(EKG_CAT,EKG_NEW);
[["pac","sarrh","trigu"],["ivcd","irbbb","lpfb"],["injal","injla","injin","ipmi","lmi","aneur","iscant","iscinf"],["lae","rae","lvolt","brug"]].forEach((a,i)=>a.forEach(c=>{if(!EKG_GRP[i].includes(c))EKG_GRP[i].push(c);}));
if(window.CASES2)window.CASES2.forEach(c=>{if(!CASES.some(x=>x.id===c.id))CASES.push(c);});

/* ---- načítání dat ---- */
let RAD_LOADING=false;
function radLoad(cb){if(window.RADIO){cb&&cb();return;}if(RAD_LOADING){if(cb)setTimeout(()=>radLoad(cb),300);return;}RAD_LOADING=true;const s=document.createElement("script");
  const v=(document.querySelector('script[src*="vet-lib.js"]')||{}).src||"";const q=v.includes("?")?v.slice(v.indexOf("?")):"";
  s.src="radio-db.js"+q;s.onload=()=>{RAD_LOADING=false;cb&&cb();};s.onerror=()=>{RAD_LOADING=false;toast("Snímky se nepodařilo načíst.");};document.head.appendChild(s);}
function ekgWait(cb){if(window.EKG){cb();return;}ekgLoad();const t=setInterval(()=>{if(window.EKG){clearInterval(t);cb();}},250);setTimeout(()=>clearInterval(t),30000);}

/* ---- prohlížeč snímků (zoom, posun, jas, kontrast, invert) ---- */
const RVF={b:100,c:100,inv:0};
function rvFilter(){return `brightness(${RVF.b}%) contrast(${RVF.c}%)${RVF.inv?" invert(1)":""}`;}
function rvApply(){document.querySelectorAll(".rv-wrap img,.rv-full img").forEach(i=>i.style.filter=rvFilter());}
function openViewer(src,alt){
  const ov=document.createElement("div");ov.className="rv-full";
  ov.innerHTML=`<img alt="${esc(alt||"Snímek")}" draggable="false"><button class="btn close">Zavřít</button>
  <div class="bar"><button class="btn" data-z="1.4">+</button><button class="btn" data-z="0.7">−</button><button class="btn" data-z="0">Na střed</button>
  <label>Jas <input type="range" min="40" max="220" value="${RVF.b}" data-f="b"></label><label>Kontrast <input type="range" min="40" max="300" value="${RVF.c}" data-f="c"></label><button class="btn" data-inv="1">Invertovat</button></div>`;
  document.body.appendChild(ov);const img=ov.querySelector("img");img.src=src;img.style.filter=rvFilter();
  let s=1,x=0,y=0;const set=()=>{img.style.transform=`translate(${x}px,${y}px) scale(${s})`;};
  const fit=()=>{const W=innerWidth,H=innerHeight-70,w=img.naturalWidth||W,h=img.naturalHeight||H;s=Math.min(W/w,H/h);x=(W-w*s)/2;y=(H-h*s)/2+8;set();};
  img.onload=fit;if(img.complete)fit();
  const zoomAt=(f,cx,cy)=>{const ns=Math.max(.2,Math.min(12,s*f));x=cx-(cx-x)*ns/s;y=cy-(cy-y)*ns/s;s=ns;set();};
  const P=new Map();let last=null,pd=0;
  ov.addEventListener("pointerdown",e=>{if(e.target.closest(".bar,.close"))return;ov.setPointerCapture(e.pointerId);P.set(e.pointerId,{x:e.clientX,y:e.clientY});if(P.size===2){const [a,b]=[...P.values()];pd=Math.hypot(a.x-b.x,a.y-b.y);}last={x:e.clientX,y:e.clientY};});
  ov.addEventListener("pointermove",e=>{if(!P.has(e.pointerId))return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(P.size===2){const [a,b]=[...P.values()],d=Math.hypot(a.x-b.x,a.y-b.y);if(pd){zoomAt(d/pd,(a.x+b.x)/2,(a.y+b.y)/2);}pd=d;return;}
    if(last){x+=e.clientX-last.x;y+=e.clientY-last.y;last={x:e.clientX,y:e.clientY};set();}});
  const up=e=>{P.delete(e.pointerId);if(P.size<2)pd=0;last=P.size?[...P.values()][0]:null;};ov.addEventListener("pointerup",up);ov.addEventListener("pointercancel",up);
  ov.addEventListener("wheel",e=>{e.preventDefault();zoomAt(e.deltaY<0?1.15:1/1.15,e.clientX,e.clientY);},{passive:false});
  ov.addEventListener("dblclick",e=>{if(e.target===img)zoomAt(2,e.clientX,e.clientY);});
  ov.querySelector(".close").onclick=()=>ov.remove();
  ov.querySelectorAll("[data-z]").forEach(b=>b.onclick=()=>{const z=+b.dataset.z;if(!z)fit();else zoomAt(z,innerWidth/2,innerHeight/2);});
  ov.querySelectorAll("[data-f]").forEach(r=>r.oninput=()=>{RVF[r.dataset.f]=+r.value;rvApply();});
  ov.querySelector("[data-inv]").onclick=()=>{RVF.inv=RVF.inv?0:1;rvApply();};
  const kd=e=>{if(e.key==="Escape"){ov.remove();removeEventListener("keydown",kd);}};addEventListener("keydown",kd);
}
document.addEventListener("click",e=>{const im=e.target.closest&&e.target.closest("img.medimg,.rv-wrap img");if(im){e.preventDefault();e.stopPropagation();openViewer(im.currentSrc||im.src,im.alt);return;}
  const cv=e.target.closest&&e.target.closest(".medq canvas");if(cv){e.preventDefault();e.stopPropagation();const id=+cv.parentNode.dataset.ekg,en=(window.EKG||[]).find(x=>x.id===id);if(!en)return;
    const ov=document.createElement("div");ov.className="ov ekgfull";ov.innerHTML=`<div class="ekgscroll"><canvas></canvas></div><button class="btn" style="position:fixed;top:calc(12px + env(safe-area-inset-top));right:12px">Zavřít</button>`;ov.querySelector("button").onclick=()=>ov.remove();document.body.appendChild(ov);requestAnimationFrame(()=>ekgDraw(ov.querySelector("canvas"),en));}},true);
document.addEventListener("error",e=>{const t=e.target;if(t&&t.tagName==="IMG"&&(t.classList.contains("medimg")||t.closest(".rv-wrap"))&&!t.dataset.err){t.dataset.err=1;
  const d=document.createElement("div");d.className="medimg-err";d.innerHTML=`Snímek se nepodařilo načíst (bez internetu nebo blokovaný zdroj). <a href="${t.src}" target="_blank" rel="noopener">Otevřít v novém okně</a>`;t.replaceWith(d);}},true);

/* ---- snímky z balíčků radb/bNN.json (méně souborů, funguje offline) ---- */
const RPX="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
function riA(s){if(s&&s.startsWith("rad/")){const n=s.slice(4,-4),u=RBLOB[n];return u?`src="${u}" data-rimg="${n}" data-rs="1"`:`src="${RPX}" data-rimg="${n}"`;}return `src="${esc(s||"")}"`;}
const RBLOB={},RBP={};
function radBundle(i){if(!RBP[i])RBP[i]=fetch(assetU(`radb/b${String(i).padStart(2,"0")}.json`)).then(r=>{if(!r.ok)throw 0;return r.json();}).then(o=>{for(const n in o){if(RBLOB[n])continue;const b=atob(o[n]),a=new Uint8Array(b.length);for(let k=0;k<b.length;k++)a[k]=b.charCodeAt(k);RBLOB[n]=URL.createObjectURL(new Blob([a],{type:"image/jpeg"}));}return o;}).catch(e=>{delete RBP[i];throw e;});return RBP[i];}
function radHydrate(){const els=document.querySelectorAll("img[data-rimg]:not([data-rs])");if(!els.length)return;
  els.forEach(el=>{el.dataset.rs=1;const n=el.dataset.rimg;if(RBLOB[n]){el.src=RBLOB[n];return;}const i=(window.RADB||{})[n];
    if(i===undefined){radFail(el);return;}el.classList.add("rad-ld");radBundle(i).then(()=>{el.classList.remove("rad-ld");if(RBLOB[n])el.src=RBLOB[n];else radFail(el);}).catch(()=>{el.classList.remove("rad-ld");radFail(el);});});}
function radFail(el){if(!el.isConnected)return;const d=document.createElement("div");d.className="medimg-err";d.textContent="Snímek se nepodařilo načíst. Zkontroluj připojení a otevři kartu znovu.";el.replaceWith(d);}
new MutationObserver(()=>radHydrate()).observe(document.body,{childList:true,subtree:true});
/* ---- hydratace EKG v kartách ---- */
function medHydrate(root){const els=(root||document).querySelectorAll(".medq[data-ekg]:not([data-h])");if(!els.length)return;
  els.forEach(el=>{if(!el.querySelector(".ld"))el.innerHTML='<div class="ld">Načítám EKG…</div>';});
  ekgWait(()=>{document.querySelectorAll(".medq[data-ekg]:not([data-h])").forEach(el=>{const e=EKG.find(x=>x.id===+el.dataset.ekg);if(!e){el.innerHTML='<div class="ld">EKG nenalezeno</div>';return;}
    el.dataset.h=1;el.innerHTML=`<canvas></canvas><div class="small muted" style="text-align:center;margin-top:4px">${ekgInfo(e)} · ťukni pro zvětšení</div>`;const c=el.querySelector("canvas");requestAnimationFrame(()=>ekgDraw(c,e));});});}
new MutationObserver(()=>medHydrate()).observe(document.body,{childList:true,subtree:true});

/* ---- Snímky: kvíz ---- */
let RQ=null;const RF={mod:"all",reg:"all"};
const RMODS=[["all","Vše"],["RTG","RTG"],["CT","CT"],["MR","MR"],["UZ","UZ"],["angio","Angiografie"],["NM","Nukleární"]];
const radMods=x=>{const m=new Set();x.mod.forEach(a=>{if(a==="CT/MR"){m.add("CT");m.add("MR");}else m.add(a);});return m;};
const regOf=x=>x.reg==="hlava a krk"?"hlava":x.reg==="srdce"?"hrudník":x.reg;
function radPool(){return RADIO.filter(x=>(RF.mod==="all"||radMods(x).has(RF.mod))&&(RF.reg==="all"||regOf(x)===RF.reg));}
function radOpts(x){const same=RADIO.filter(y=>y.id!==x.id&&regOf(y)===regOf(x)&&y.dx.split(" ")[0]!==x.dx.split(" ")[0]);
  const pool=(same.length>=3?same:RADIO.filter(y=>y.id!==x.id)).slice().sort(()=>Math.random()-.5);const o=[];
  for(const y of pool){if(o.length>=3)break;if(!o.some(z=>z.dx===y.dx)&&y.dx!==x.dx)o.push(y);}
  return [x,...o].sort(()=>Math.random()-.5).map(y=>y.dx);}
function radStart(list){RQ={list,i:0,ans:null,ok:0,img:0,ann:false,wrong:[]};RQ.opts=radOpts(list[0]);render();window.scrollTo(0,0);}
function renderRad(){
  if(!window.RADIO){radLoad(()=>{if(tab==="cases"&&casesMode==="rad")render();});V.innerHTML=`<h1>Klinika</h1>${klSeg()}<div class="card" style="min-height:0;text-align:center"><p class="muted">Načítám databázi snímků…</p></div>`;return;}
  S.rad=S.rad||{};
  if(!RQ){
    const pool=radPool(),regs=["all",...new Set(RADIO.map(regOf))];
    const done=Object.keys(S.rad).length,okc=Object.values(S.rad).reduce((a,r)=>a+r.ok,0),badc=Object.values(S.rad).reduce((a,r)=>a+r.bad,0);
    V.innerHTML=`<h1>Klinika</h1>${klSeg()}<p class="sub">Skutečné snímky z praxe: prohlédni si je (přiblížení, jas, kontrast), urči diagnózu a pak uvidíš, kde nález hledat a podle čeho se pozná.</p>
    <div class="chips">${RMODS.map(([k,t])=>`<button data-act="rf-mod" data-v="${k}" aria-pressed="${RF.mod===k}">${t}</button>`).join("")}</div>
    <div class="chips">${regs.map(r=>`<button data-act="rf-reg" data-v="${r}" aria-pressed="${RF.reg===r}">${r==="all"?"Všechny oblasti":r[0].toUpperCase()+r.slice(1)}</button>`).join("")}</div>
    <div class="group"><div class="pad"><div class="small muted" style="margin-bottom:10px">${pool.length} snímků ve výběru${done?` · prošel jsi ${done} · úspěšnost ${okc+badc?Math.round(okc/(okc+badc)*100):0} %`:""}</div><div class="row" style="gap:10px">
    <button class="btn primary" data-act="rad-start" data-n="10" ${pool.length?"":"disabled"}>10 snímků</button><button class="btn" data-act="rad-start" data-n="25" ${pool.length?"":"disabled"}>25 snímků</button><button class="btn" data-act="rad-start" data-w="1">Slabá místa</button><button class="btn" data-act="rad-start" data-new="1">Jen nové</button></div></div></div>
    <h3>Atlas</h3><div class="group">${pool.slice().sort((a,b)=>a.dx.localeCompare(b.dx,"cs")).map(x=>{const r=S.rad[x.id];return `<button class="cell" data-act="rad-one" data-id="${x.id}"><div class="grow"><div class="t">${esc(x.dx)}</div><div class="small muted">${[...radMods(x)].map(m=>m==="angio"?"angiografie":m).join(" · ")} · ${esc(x.reg)}</div></div>${r?`<span class="chip ${r.bad?"r":"g"}">${r.ok}/${r.ok+r.bad}</span>`:""}<span class="chev">›</span></button>`;}).join("")}</div>
    <p class="small muted" style="margin-top:12px">Zdroje snímků: MedPix® (U.S. National Library of Medicine) přes dataset MedPix 2.0; COVID-19 Chest X-ray dataset (J. P. Cohen a kol., snímky z Radiopaedia a Eurorad, CC BY-NC-SA); Wikimedia Commons (autor a licence u každého snímku). Popisy jsou zjednodušené pro výuku.</p>`;return;}
  const q=RQ,x=q.list[q.i],done=q.ans!==null,im=x.img[q.img]||x.img[0],showAnn=done&&q.ann&&x.ann;
  const meta=[x.age?(x.age+(isNaN(+x.age)?"":" let")):"",x.sex==="M"?"muž":x.sex==="Ž"?"žena":"",[...radMods(x)].map(m=>m==="angio"?"angiografie":m).join(" · ")].filter(Boolean).join(" · ");
  V.innerHTML=`<div class="topbar"><button class="back" data-act="rad-exit">‹ Snímky</button><span class="small muted">${q.i+1} / ${q.list.length}${q.list.length>1?" · správně "+q.ok:""}</span></div>
  <div class="progress"><i style="width:${(q.i+(done?1:0))/q.list.length*100}%"></i></div>
  <div class="card" style="min-height:0;margin-top:12px"><div class="eyebrow">${esc(meta)}</div><div style="font-size:17px">${x.q}</div></div>
  ${x.img.length>1&&!showAnn?`<div class="rv-thumbs" style="margin-top:10px">${x.img.map((m,k)=>`<button data-act="rad-img" data-k="${k}" aria-pressed="${k===q.img}"><img ${riA(m.s)} alt=""></button>`).join("")}</div>`:""}
  <div class="rv-wrap"><img ${riA(showAnn?x.ann:im.s)} alt="Snímek" draggable="false"></div>
  <div class="rv-tools"><label>Jas <input type="range" min="40" max="220" value="${RVF.b}" data-f="b" id="rvb"></label><label>Kontrast <input type="range" min="40" max="300" value="${RVF.c}" data-f="c" id="rvc"></label><button class="btn ghost" data-act="rv-inv">Invertovat</button><button class="btn ghost" data-act="rv-full">Celá obrazovka</button>${done&&x.ann?`<button class="btn ${q.ann?"primary":""}" data-act="rad-ann">${q.ann?"Bez značek":"Ukázat nález na snímku"}</button>`:""}</div>
  ${!done?`<p style="margin:10px 2px 4px;font-weight:600">Jaká je diagnóza?</p>`:""}${q.opts.map(d=>{let cls="";if(done){if(d===x.dx)cls="ok";else if(d===q.ans)cls="bad";}return `<button class="opt ${cls}" data-act="rad-pick" data-d="${esc(d)}" ${done?"disabled":""}>${esc(d)}</button>`;}).join("")}
  ${!done?`<div style="margin-top:8px"><button class="btn ghost" data-act="rad-pick" data-d="">Nevím – ukázat řešení</button></div>`:""}
  ${done?`<div class="rad-ex"><b style="font-size:18px">${esc(x.dx)}</b>
   <h4>Kde to hledat</h4><div>${x.kde}</div><h4>Co to je</h4><div>${x.co}</div><h4>Typické znaky</h4><ul>${x.zn.map(z=>`<li>${z}</li>`).join("")}</ul>
   <h4>Diferenciální diagnóza</h4><div>${x.dd}</div><h4>Zkoušková past</h4><div>${x.past}</div>
   ${x.img.some(m=>m.c)?`<details style="margin-top:10px"><summary class="small muted">Popis snímků od autora (anglicky)</summary>${x.img.map((m,k)=>m.c?`<p class="small">${k+1}. ${esc(m.p||"")} ${esc(m.m||"")}: ${esc(m.c)}</p>`:"").join("")}</details>`:""}
   <div class="small muted" style="margin-top:8px">Zdroj: <a href="${x.url}" target="_blank" rel="noopener">${esc(x.src)}</a></div></div>
   <div style="margin-top:12px"><button class="btn primary block" data-act="rad-next">${q.i+1<q.list.length?"Další snímek":"Výsledek"}</button></div>`:""}`;
  rvApply();const b=$("#rvb"),c=$("#rvc");if(b)b.oninput=()=>{RVF.b=+b.value;rvApply();};if(c)c.oninput=()=>{RVF.c=+c.value;rvApply();};
}
function radResult(){const q=RQ,p=q.ok/q.list.length;V.innerHTML=`<h1>Výsledek</h1><div class="group"><div class="grade-hero ${p>=.8?"g1":p>=.5?"g3":"g4"}"><b>${q.ok}/${q.list.length}</b><span>${p>=.8?"Výborně":p>=.5?"Dobrý základ":"Stojí za zopakování"}</span></div></div>
  ${q.wrong.length?`<h3>K zopakování</h3><div class="group">${q.wrong.map(x=>`<button class="cell" data-act="rad-one" data-id="${x.id}"><div class="grow"><div class="t">${esc(x.dx)}</div><div class="small muted">${esc(x.kde).slice(0,110)}…</div></div><span class="chev">›</span></button>`).join("")}</div>`:""}
  <div style="margin-top:14px"><button class="btn primary block" data-act="rad-start" data-n="10">Dalších 10 snímků</button></div><div style="text-align:center;margin-top:6px"><button class="btn ghost" data-act="rad-exit">Zpět na přehled</button></div>`;}
Object.assign(A,{
  "rf-mod":d=>{RF.mod=d.v;render();},"rf-reg":d=>{RF.reg=d.v;render();},
  "rad-start":d=>{if(!window.RADIO)return;S.rad=S.rad||{};let p=radPool();
    if(d.w){p=RADIO.filter(x=>S.rad[x.id]&&S.rad[x.id].bad>0).sort((a,b)=>(S.rad[b.id].bad-S.rad[b.id].ok)-(S.rad[a.id].bad-S.rad[a.id].ok));if(!p.length){toast("Zatím nemáš žádná slabá místa.");return;}}
    if(d.new){p=p.filter(x=>!S.rad[x.id]);if(!p.length){toast("Všechny snímky ve výběru už jsi viděl.");return;}}
    const n=+(d.n||10);radStart(p.slice().sort(()=>Math.random()-.5).slice(0,n));},
  "rad-one":d=>{const x=RADIO.find(y=>y.id===d.id);if(x)radStart([x]);},
  "rad-img":d=>{RQ.img=+d.k;render();},
  "rad-ann":()=>{RQ.ann=!RQ.ann;render();},
  "rv-inv":()=>{RVF.inv=RVF.inv?0:1;rvApply();},
  "rv-full":()=>{const i=V.querySelector(".rv-wrap img");if(i)openViewer(i.currentSrc||i.src,i.alt);},
  "rad-pick":d=>{const q=RQ;if(q.ans!==null)return;const x=q.list[q.i];q.ans=d.d||"";const ok=q.ans===x.dx;S.rad=S.rad||{};const r=S.rad[x.id]||{ok:0,bad:0,t:0};if(ok){r.ok++;q.ok++;}else{r.bad++;q.wrong.push(x);}r.t=Date.now();S.rad[x.id]=r;
    q.ann=!!x.ann;const L=S.log[dayNum(Date.now())]||(S.log[dayNum(Date.now())]={t:0});L.t=(L.t||0)+1;save();render();},
  "rad-next":()=>{const q=RQ;if(q.i+1>=q.list.length){if(q.list.length===1){RQ=null;render();return;}radResult();RQ.i=q.list.length;return;}q.i++;q.ans=null;q.img=0;q.ann=false;q.opts=radOpts(q.list[q.i]);render();window.scrollTo(0,0);},
  "rad-exit":()=>{RQ=null;render();window.scrollTo(0,0);},
  "hub-rad":()=>{tab="cases";casesMode="rad";RQ=null;render();window.scrollTo(0,0);},
  "kl-mode":d=>{casesMode=d.v;caseView=null;algoView=null;EKGQ=null;RQ=null;render();window.scrollTo(0,0);}
});
const klSeg=()=>`<div class="seg" style="margin-bottom:14px">${[["rad","Snímky"],["ekg","EKG"],["cases","Kazuistiky"],["algos","Algoritmy"]].map(([k,t])=>`<button data-act="kl-mode" data-v="${k}" aria-pressed="${casesMode===k}">${t}</button>`).join("")}</div>`;
{const _rc=renderCasesTab;renderCasesTab=function(){
  if(curTrack()!=="vet"&&casesMode==="rad"){if(RQ&&RQ.i>=RQ.list.length)return radResult();return renderRad();}
  _rc();
  if(curTrack()==="vet")return;
  const sg=V.querySelector(".seg");if(sg&&sg.querySelector('[data-act="cmode"]'))sg.outerHTML=klSeg();
  const h=V.querySelector("h1");if(h&&(h.textContent==="Kazuistiky"||h.textContent==="Algoritmy"||h.textContent==="EKG")&&V.querySelector('[data-act="kl-mode"]'))h.textContent="Klinika";
  V.querySelectorAll("p.muted,div.card p.muted").forEach(p=>{if(/Načítám 199/.test(p.textContent))p.textContent="Načítám skutečná EKG…";});
  V.querySelectorAll("p.small.muted").forEach(p=>{if(/Zdroj: PTB-XL/.test(p.textContent)&&!/Brugada/.test(p.textContent))p.innerHTML+=" Brugadův syndrom: Brugada-HUCA (PhysioNet, CC BY 4.0).";});
};}
/* ---- vstup na Dnes ---- */
{const _rh=renderHome;renderHome=function(){_rh();if(curTrack()==="vet")return;
  const h=[...V.querySelectorAll("h3")].find(x=>/Moje předměty/.test(x.textContent));
  const n=(window.RADIO?RADIO.length:264),ne=window.EKG?EKG.length:350;
  const box=document.createElement("div");box.innerHTML=`<h3>Klinika</h3><div class="group"><button class="cell" data-act="hub-rad"><div class="grow"><div class="t">Snímky: RTG, CT, MR, UZ, angiografie</div><div class="small muted">${n} případů s vysvětlením nálezu</div></div><span class="chev">›</span></button>
   <button class="cell" data-act="hub-ekg"><div class="grow"><div class="t">EKG poznávačka</div><div class="small muted">${ne} skutečných záznamů, ${Object.keys(EKG_CAT).length} diagnóz</div></div><span class="chev">›</span></button>
   <button class="cell" data-act="hub-cases"><div class="grow"><div class="t">Kazuistiky a algoritmy</div><div class="small muted">${CASES.length} případů krok za krokem</div></div><span class="chev">›</span></button></div>`;
  if(h)h.parentNode.insertBefore(box,h);else V.appendChild(box);
};}
{const _r=render;render=function(){_r();try{if(tab==="cases"&&((casesMode==="rad"&&RQ&&RQ.i<RQ.list.length)||(casesMode==="ekg"&&typeof EKGQ!=="undefined"&&EKGQ)))document.body.classList.add("focus");}catch(e){}};}
(function(){const st=document.createElement("style");st.textContent=`.rv-tools input[type=range],.rv-full input[type=range]{-webkit-appearance:auto;appearance:auto;accent-color:var(--accent);height:auto;padding:0;border:0;background:none;width:110px}`;document.head.appendChild(st);})();

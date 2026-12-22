/* ===== v25: v záhlaví rychlá dlaždice „Učení“ (karty denně, opakování, retence, teorie) ===== */
const ICON_GAUGE='<svg viewBox="0 0 24 24"><path d="M4.5 16.5a8 8 0 1115 0"/><path d="M12 16.5l4-5"/><circle cx="12" cy="16.5" r="1.3"/></svg>';
{const st=document.createElement("style");st.textContent=`
.qs .row2{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 0;border-top:1px solid var(--line)}
.qs .row2:first-of-type{border-top:0}
.stp{display:flex;align-items:center;gap:6px}.stp button{width:36px;height:36px;border-radius:10px;border:0;background:var(--fill);color:var(--ink);font:600 18px var(--font);cursor:pointer}
.stp b{min-width:44px;text-align:center;font:700 17px var(--round)}
.qs input[type=range]{width:130px;accent-color:var(--accent)}
.qs .pset{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:6px 14px;margin-bottom:12px}
html[data-skin="arcade"] .hmcal .d.l1,html[data-skin="arcade"] .hmcal .d.l2,html[data-skin="vapor"] .hmcal .d.l1,html[data-skin="vapor"] .hmcal .d.l2,html[data-skin="hud"] .hmcal .d.l1,html[data-skin="hud"] .hmcal .d.l2{color:var(--ink)}html[data-skin="hud"] .hmcal .d.l4,html[data-skin="hud"] .hmcal .d.l5,html[data-skin="arcade"] .hmcal .d.l5{color:#111}
.exam>b{white-space:nowrap;flex:none}
.qs .pset h4{margin:8px 0 2px;font-size:15px}.qs .pset .sub{font-size:12px;color:var(--muted);margin-bottom:4px}
`;document.head.appendChild(st);}
hdrBtns=function(){return `<div class="lta"><button class="hb" data-act="qs-open" aria-label="Nastavení učení" title="Učení: karty denně">${ICON_GAUGE}</button>${[["stats","Pokrok"],["more","Nastavení"]].map(([k,t])=>`<button class="hb" data-act="tab" data-v="${k}" aria-label="${t}" title="${t}" aria-current="${tab===k}">${ICON[k]}</button>`).join("")}</div>`;};
function qsHtml(){
  const subs=trackSubjs().filter(s=>!s.deck),by={};subs.forEach(s=>{const k=s.preset&&S.presets[s.preset]?s.preset:"p1";(by[k]=by[k]||[]).push(s.name);});
  const ps=Object.keys(by);
  return ps.map(k=>{const P=S.presets[k];return `<div class="pset"><h4>${esc((P.name||"Předvolba").replace(/\s*\(.*\)\s*$/,""))}</h4><div class="sub">${esc(by[k].slice(0,4).join(", "))}${by[k].length>4?" a další":""}</div>
   <div class="row2"><span>Nové karty denně</span><div class="stp"><button data-q="n" data-k="${k}" data-v="-5" aria-label="Méně">−</button><b>${P.newPerDay}</b><button data-q="n" data-k="${k}" data-v="5" aria-label="Více">+</button></div></div>
   <div class="row2"><span>Max. opakování denně</span><div class="stp"><button data-q="r" data-k="${k}" data-v="-50" aria-label="Méně">−</button><b>${P.maxRev}</b><button data-q="r" data-k="${k}" data-v="50" aria-label="Více">+</button></div></div>
   ${P.algo==="fsrs"?`<div class="row2"><span>Cílová retence</span><div class="stp"><button data-q="t" data-k="${k}" data-v="-1" aria-label="Méně">−</button><b>${P.ret||90} %</b><button data-q="t" data-k="${k}" data-v="1" aria-label="Více">+</button></div></div>`:""}</div>`;}).join("")+
  `<div class="pset"><div class="row2" style="border:0"><div><div style="font-weight:600">Nejdřív teorie, pak karty</div><div class="sub" style="margin:0">Nové karty okruhu až po předtestu a výcucu</div></div><button class="switch" data-q="gate" aria-pressed="${gateOn()}" aria-label="Nejdřív teorie"></button></div></div>
  <p class="small muted" style="margin:4px 2px 0">Vyšší retence = méně zapomínání, ale víc opakování denně. Pro státnice dává smysl 90–92 %.</p>`;
}
A["qs-open"]=()=>{if($("#qsov"))return;const ov=document.createElement("div");ov.className="ov";ov.id="qsov";
  ov.innerHTML=`<div class="sheet qs" role="dialog" aria-modal="true" aria-label="Nastavení učení"><div class="shh"><span></span><h2>Učení</h2><button class="btn primary" data-x="1">Hotovo</button></div><div id="qsb">${qsHtml()}</div></div>`;
  const close=()=>{ov.remove();document.body.style.overflow="";render();};
  ov.onclick=e=>{if(e.target===ov||e.target.closest("[data-x]"))return close();const b=e.target.closest("button[data-q]");if(!b)return;const q=b.dataset.q,k=b.dataset.k;
    if(q==="gate"){S.gate=!gateOn();}else{const P=S.presets[k];if(q==="n")P.newPerDay=Math.max(0,Math.min(500,P.newPerDay+(+b.dataset.v)));if(q==="t")P.ret=Math.max(80,Math.min(97,(P.ret||90)+(+b.dataset.v)));if(q==="r")P.maxRev=Math.max(0,Math.min(9999,P.maxRev+(+b.dataset.v)));}
    save();$("#qsb").innerHTML=qsHtml();};
  ov.oninput=e=>{const r=e.target;if(r.dataset&&r.dataset.q==="ret"){const P=S.presets[r.dataset.k];P.ret=+r.value;const l=$("#rv-"+r.dataset.k);if(l)l.textContent=r.value+" %";save();}};
  document.body.appendChild(ov);document.body.style.overflow="hidden";};
/* Konzistence na Dnes: stejné přepínání 1 rok / 6 měsíců / 1 měsíc jako v Pokroku */
HMZ="6m";
{const _rh=renderHome;renderHome=function(){_rh();const h=[...V.querySelectorAll("h3")].find(x=>x.textContent==="Konzistence");const g=h&&h.nextElementSibling;
  if(g&&g.classList.contains("group")){g.id="hmbox";g.innerHTML=hmZoomHtml();}};}
/* Dnes: zkouška z Plánu nahoru, hologram s hodností těsně nad Moje předměty */
{const _rh=renderHome;renderHome=function(){_rh();
  const h1=V.querySelector("h1"),head=h1&&(h1.closest(".lt")||h1),ex=[...V.querySelectorAll('.exam[data-act="pl-go"]')];
  if(head&&ex.length){let a=head;ex.forEach(e=>{e.style.marginTop="10px";a.insertAdjacentElement("afterend",e);a=e;});}
  const td=V.querySelector(".today.holo"),mp=[...V.querySelectorAll("h3")].find(h=>/Moje předměty/.test(h.textContent));
  if(td&&mp){mp.insertAdjacentElement("beforebegin",td);td.style.marginTop="22px";}
};}
/* Odhad času denně do zkoušky (nové karty + jejich opakování + současná zátěž opakování + teorie zamčených okruhů) */
function examLoad(ex){
  const d=Math.max(0,plDays(ex.date)||0);if(!d)return null;
  const reserve=d>=60?10:d>=21?7:d>=8?3:d>=3?1:0,learn=Math.max(1,d-reserve);
  const cs=CARDS.filter(c=>c.subj===ex.subj&&!stOf(c).susp&&!S.off[c.note.o]);let nw=0,load=0;const lockO=new Set();
  for(const c of cs){const s=stOf(c);if(s.s==="new"){nw++;if(gateOn()&&!thDone(c.subj,c.note.o))lockO.add(c.note.o);}else load+=1/Math.max(1,s.ivl||1);}
  const t=(S.rev||[]).filter(r=>r[6]>0).slice(-400).map(r=>r[6]),secRev=t.length>=50?t.reduce((a,b)=>a+b,0)/t.length/1000:SEC_REV,secNew=t.length>=50?secRev*3.5:SEC_NEW;
  const revPerNew=learn>=30?REV_PER_NEW:learn>=14?4:3;
  const npd=Math.ceil(nw/learn),rpd=Math.round(load+npd*revPerNew);
  const sec=(nw*(secNew+revPerNew*secRev))/learn+load*secRev+lockO.size*8*60/learn;
  return {min:Math.round(sec/60),npd,rpd,learn,reserve,measured:t.length>=50};
}
function loadTxt(L){return L?`≈ <b>${L.min} min denně</b> · ${L.npd} nových + ~${L.rpd} opakování`:"";}
{const _rh=renderHome;renderHome=function(){_rh();
  V.querySelectorAll('.exam[data-act="pl-go"]').forEach(b=>{const ex=(S.exams||[]).find(e=>e.id===b.dataset.id),L=ex&&examLoad(ex);if(!L)return;const sp=b.querySelector("span");if(sp)sp.insertAdjacentHTML("beforeend",`<span class="small" style="display:block;margin-top:3px;color:var(--accent)">${loadTxt(L)}</span>`);});};}
{const _rp=renderPlan;renderPlan=function(){_rp();
  V.querySelectorAll('[data-act="pl-open"][data-id]').forEach(b=>{const ex=(S.exams||[]).find(e=>e.id===b.dataset.id),L=ex&&examLoad(ex);if(!L)return;const g=b.querySelector(".grow");if(g)g.insertAdjacentHTML("beforeend",`<div class="small" style="color:var(--accent);margin-top:2px">${loadTxt(L)}</div>`);});};}
{const _rpd=renderPlanDetail;renderPlanDetail=function(ex){_rpd(ex);const L=examLoad(ex);if(!L)return;const h1=V.querySelector("h1");if(h1)(h1.closest(".lt")||h1).insertAdjacentHTML("afterend",`<div class="thnext"><div class="small muted">Odhad do zkoušky</div><div class="t" style="font-size:20px">${L.min} min denně</div><div class="small muted">${L.npd} nových karet a asi ${L.rpd} opakování denně po ${L.learn} ${pl(L.learn,"den","dny","dní")} učení${L.reserve?`, pak ${L.reserve} ${pl(L.reserve,"den","dny","dní")} jen opakování`:""}. ${L.measured?"Počítáno z tvého skutečného času na kartu.":"Zatím odhad (cca 45 s nová karta, 12 s opakování), zpřesní se, až aplikace změří tvůj čas."}</div></div>`);};}

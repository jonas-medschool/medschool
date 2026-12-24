/* ================= v36: plán s prioritami a jádrem, hledání, Moje chyby, úprava karet, výcuc ke čtení, rychlost ================= */
(function(){const st=document.createElement("style");st.textContent=`
.sbar{min-height:46px;box-sizing:border-box;flex:none;display:flex;align-items:center;gap:10px;width:100%;background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:12px 14px;margin:18px 0 0;color:var(--muted);font:inherit;text-align:left;cursor:pointer}
.sbar svg{width:18px;height:18px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}
#srov .sheet{height:92svh;display:flex;flex-direction:column}
#srov .srq{width:100%;font:16px var(--font);background:var(--fill);border:0;border-radius:12px;padding:12px 14px;color:var(--ink);box-sizing:border-box}
#srb{overflow:auto;flex:1;margin-top:6px}
#srb .det{padding:0 16px 14px;line-height:1.5}#srb .det img{max-width:100%}
.tier{flex:none;display:inline-flex;align-items:center;justify-content:center;min-width:26px;height:26px;border-radius:8px;font-weight:700;font-size:13px;background:var(--fill);color:var(--ink)}
.tier.A{background:var(--accent);color:var(--accent-ink,#fff)}
.tier.C{opacity:.6}
button.tier{border:0;font-family:inherit;cursor:pointer;min-width:44px;height:36px}
.plday{display:flex;gap:12px;padding:12px 16px;border-top:1px solid var(--line)}.plday:first-child{border-top:0}
.plday>b{flex:none;width:62px;font-weight:600}.plday ul{margin:0;padding:0;list-style:none;min-width:0}.plday li{margin:0 0 4px}
.rdr{line-height:1.55}.rdr h4{margin:18px 0 6px}.rdr ul{margin:0;padding-left:20px}.rdr li{margin:0 0 6px}
.edta{width:100%;box-sizing:border-box;font:16px/1.45 var(--font);background:var(--fill);border:0;border-radius:12px;padding:12px;color:var(--ink);resize:vertical}
.yrs{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
`;document.head.appendChild(st);})();
const ICS='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/></svg>';
function sheet36(id,title,body,onclick){const ov=document.createElement("div");ov.className="ov";ov.id=id;
  ov.innerHTML=`<div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="grab"></div><div class="shh"><h2>${esc(title)}</h2><button class="btn ghost" data-x="1">Zavřít</button></div>${body}</div>`;
  ov._close=()=>{ov.remove();if(!document.querySelector(".ov"))document.body.style.overflow="";};
  ov.addEventListener("click",e=>{if(e.target===ov||e.target.closest("[data-x]")){e.stopPropagation();return ov._close();}if(onclick)onclick(e,ov);});
  document.body.appendChild(ov);document.body.style.overflow="hidden";return ov;}
document.addEventListener("keydown",e=>{if(e.key==="Escape"){const o=[...document.querySelectorAll(".ov")].pop();if(o&&o._close){e.stopPropagation();o._close();}}},true);

/* ---------- 1) Priority okruhů (A jádro, B základ, C minimum) a rozsah karet ---------- */
const TIERQ={A:26,B:13,C:7};
const TIER0={interna:(()=>{const m={};
 [4,9,10,11,17,18,19,21,22,23,27,29,33,36,37,38,39,44,50,52,54,56,57,61,62,63,64,65,69,71,72,79,80,81,82,86,90,92,98,99,106,110,115,116].forEach(o=>m[o]="A");
 [20,31,34,35,45,46,60,70,74,76,77,85,91,102,104,105,111,113,114,118].forEach(o=>m[o]="C");return m;})()};
const tierOf=(sid,o)=>((S.tier||{})[sid]||{})[o]||(TIER0[sid]||{})[o]||"B";
const TRANK={A:0,B:1,C:2};
const scopeOf=sid=>(S.scope||{})[sid]||"all";
function examOf(sid){return (S.exams||[]).filter(e=>e.subj===sid&&plDays(e.date)>=0).sort((a,b)=>a.date<b.date?-1:1)[0]||null;}
const tiered=sid=>!!examOf(sid);
/* jádro okruhu: klíčové otázky (definice, kritéria, diagnostika, léčba…) napřed, obrázkové a okrajové nakonec */
function coreScore(c,i,n){const q=fold(plain(c.note.q));let s=1-i/Math.max(1,n);
  if(/definic|^co je|^co jsou|jak je defin|kriteri|klasifikac/.test(q))s+=3;
  if(/lecb|terapi|lek(em)? .*volby|prvni volb|postup/.test(q))s+=3;
  if(/diagnos|vysetr|priznak|projev|klinick|nalez/.test(q))s+=2.5;
  if(/pricin|etiolog|patogenez|mechanism|komplikac|indikac|kontraindik|cilov/.test(q))s+=2;
  if(/epidemiolog|incidenc|prevalenc|histori|kdo popsal|vyskyt/.test(q))s-=2;
  if(/^med-/.test(c.id))s-=1.5;return s;}
let _core={};
function coreSet(sid){const k=JSON.stringify((S.tier||{})[sid]||0)+CARDS.length;const x=_core[sid];if(x&&x.k===k)return x.set;
  const by={},set=new Set();for(const c of subjCards(sid))(by[c.note.o]||(by[c.note.o]=[])).push(c);
  for(const o in by){const l=by[o];l.map((c,i)=>[c,coreScore(c,i,l.length)]).sort((a,b)=>b[1]-a[1]).slice(0,TIERQ[tierOf(sid,+o)]).forEach(x=>set.add(x[0].id));}
  _core[sid]={k,set};return set;}
const inScope=c=>scopeOf(c.subj)!=="core"||isOwnO(c.note.o)||!!c.note.own||coreSet(c.subj).has(c.id);

counts=function(sid,o,now=Date.now()){
  const P=presetOf(sid),td=dayNum(now),L=subjLog(sid);let nw=0,lr=0,rv=0;
  for(const c of cardsOf(sid,o)){const s=S.cards[c.id];if(!s||s.s==="new"){if(!(s&&s.susp)&&thDone(sid,c.note.o)&&inScope(c))nw++;continue;}
    if(s.susp)continue;if(s.s==="review"){if(s.due<=td)rv++;}else lr++;}
  return {n:Math.min(nw,Math.max(0,P.newPerDay-L.n)),l:lr,r:Math.min(rv,Math.max(0,P.maxRev-L.r))};
};
pick=function(sid,o){
  const now=Date.now(),td=dayNum(now),P=presetOf(sid),L=subjLog(sid),act=cardsOf(sid,o).filter(c=>!stOf(c).susp&&!skipNow(c)),byDue=(a,b)=>stOf(a).due-stOf(b).due;
  const lrn=act.filter(c=>{const s=stOf(c).s;return s==="learn"||s==="relearn";}).sort(byDue);
  if(lrn.length&&stOf(lrn[0]).due<=now)return lrn[0];
  if(L.r<P.maxRev){const rev=act.filter(c=>{const s=stOf(c);return s.s==="review"&&s.due<=td;});
    if(rev.length){const mn=Math.min(...rev.map(c=>stOf(c).due)),pool=rev.filter(c=>stOf(c).due===mn);return pool[Math.floor(Math.random()*pool.length)];}}
  if(L.n<P.newPerDay){let nw=act.filter(c=>stOf(c).s==="new"&&thDone(sid,c.note.o)&&inScope(c));
    if(nw.length){if(P.order==="rand")return nw[Math.floor(Math.random()*nw.length)];
      if(S.prio&&S.prio[sid])nw=prioSort(sid,nw);else if(tiered(sid))nw=nw.map((c,i)=>[c,i]).sort((a,b)=>TRANK[tierOf(sid,a[0].note.o)]-TRANK[tierOf(sid,b[0].note.o)]||a[1]-b[1]).map(x=>x[0]);
      return nw[0];}}
  return lrn.length&&stOf(lrn[0]).due<=now+20*6e4?lrn[0]:null;
};
okrsOf=function(sid){const m={};for(const c of subjCards(sid)){const b=m[c.note.o]||(m[c.note.o]={o:c.note.o,n:0,nw:0});b.n++;const s=S.cards[c.id];if((!s||(s.s==="new"&&!s.susp))&&inScope(c))b.nw++;}return Object.values(m).sort((a,b)=>a.o-b.o);};
function okrOrder(sid){ /* pořadí okruhů, které ještě čekají na teorii */
  const all=okrsOf(sid).filter(x=>!S.off[x.o]&&!isOwnO(x.o)&&x.nw>0&&!thDone(sid,x.o));
  const path=(S.path&&S.path[sid])||[],pi=o=>{const i=path.indexOf(o);return i<0?9999:i;},pr=(S.prio||{})[sid],t=tiered(sid);
  return all.sort((a,b)=>pi(a.o)-pi(b.o)||(pr?((pr[a.o]??9999)-(pr[b.o]??9999)):0)||(t?TRANK[tierOf(sid,a.o)]-TRANK[tierOf(sid,b.o)]:0)||a.o-b.o);}
nextOkr=function(sid){return gateOn()?okrOrder(sid)[0]||null:null;};

/* ---------- 2) Plán: kolik se opravdu stihne a co který den ---------- */
function planCalc(ex,scope){
  const d=Math.max(0,plDays(ex.date)||0);if(!d)return null;const sid=ex.subj,old=scopeOf(sid);
  if(scope&&scope!==old){S.scope=S.scope||{};S.scope[sid]=scope;try{return planCalc(ex);}finally{if(old==="all")delete S.scope[sid];else S.scope[sid]=old;}}
  const reserve=d>=60?10:d>=21?7:d>=8?3:d>=3?1:0,learn=Math.max(1,d-reserve);let load=0,openN=0;const lock={};
  for(const c of subjCards(sid)){if(S.off[c.note.o])continue;const s=stOf(c);if(s.susp)continue;if(s.s!=="new"){load+=1/Math.max(1,s.ivl||1);continue;}
    if(!inScope(c))continue;if(thDone(sid,c.note.o))openN++;else lock[c.note.o]=(lock[c.note.o]||0)+1;}
  const t=(S.rev||[]).filter(r=>r[6]>0).slice(-400).map(r=>r[6]),meas=t.length>=50,secRev=meas?t.reduce((a,b)=>a+b,0)/t.length/1000:SEC_REV,secNew=meas?secRev*3.5:SEC_NEW;
  const rpn=learn>=30?REV_PER_NEW:learn>=14?4:3,cc=secNew+rpn*secRev,TH8=480;
  const ord=okrOrder(sid).filter(x=>lock[x.o]),nw=openN+ord.reduce((a,x)=>a+lock[x.o],0);
  const needSec=(nw*cc+ord.length*TH8)/learn+load*secRev,budget=Math.max(0,(ex.min*60-load*secRev)*learn);
  let left=budget-openN*cc,fitN=openN;const fit=[],miss=[];
  if(left<0){fitN=Math.max(0,Math.floor(budget/cc));}
  for(const x of ord){const cost=lock[x.o]*cc+TH8;if(left>=cost&&!miss.length){left-=cost;fit.push(x.o);fitN+=lock[x.o];}else miss.push(x.o);}
  const full=needSec<=ex.min*60*1.02;
  const npd=full?Math.ceil(nw/learn):Math.max(1,Math.floor(fitN/learn)),rpd=Math.round(load+npd*rpn);
  /* rozpis po dnech */
  const list=full?ord.map(x=>x.o):fit,W=o=>lock[o]*cc+TH8,tot=openN*cc+list.reduce((a,o)=>a+W(o),0),per=tot/learn,days=[];let acc=Math.min(openN*cc,tot);
  for(const o of list){const day=Math.min(learn-1,per?Math.floor(acc/per):0);(days[day]||(days[day]=[])).push(o);acc+=W(o);}
  return {d,reserve,learn,nw,need:Math.round(needSec/60),full,npd,rpd,fit:list,miss:full?[]:miss,days,measured:meas,load,perOkr:list.length/learn};
}
examLoad=function(ex){const c=planCalc(ex);if(!c)return null;return {min:c.need,npd:c.npd,rpd:c.rpd,learn:c.learn,reserve:c.reserve,measured:c.measured,full:c.full,miss:c.miss.length,my:ex.min};};
loadTxt=function(L){return L?(L.full===false?`${L.my} min denně · ${L.npd} nových + ~${L.rpd} opakování · ${L.miss} ${pl(L.miss,"okruh","okruhy","okruhů")} se zatím nevejde`:`≈ ${L.min} min denně · ${L.npd} nových + ~${L.rpd} opakování`):"";};
/* kolik okruhů s teorií připadá na dnešek (cíl se ráno zafixuje) */
function okrToday(ex){if(!gateOn())return null;const t=plToday(),td=dayNum(Date.now()),done=Object.keys(S.th||{}).filter(k=>k.startsWith(ex.subj+"|")&&!S.th[k].auto&&dayNum(S.th[k].d)===td).length;
  const key=t+scopeOf(ex.subj)+ex.min+ex.date;if(!ex.okD||ex.okD.k!==key){const c=planCalc(ex);ex.okD={k:key,n:done+(c&&c.days[0]?c.days[0].length:0)};}return {n:ex.okD.n,done};}
{const _pt=plTasks;plTasks=function(ex){const r=_pt(ex),o=(plDays(ex.date)||0)>plEff(ex).reserveDays?okrToday(ex):null;if(o&&o.n)r.out.unshift({k:"okr",t:`Teorie nových okruhů: ${Math.min(o.done,o.n)} / ${o.n}`,auto:true,done:o.done>=o.n});return r;};}
/* Služba: nový okruh vždy podle plánu nejbližší zkoušky */
{const _sh=shiftToday;shiftToday=function(){const sh=_sh(),x=sh.t.find(y=>y.k==="th");if(!x||sh.done)return sh;const th=S.th&&S.th[thKey(x.sid,x.o)];if(th&&!th.auto)return sh;
  const ex=trackExams().filter(e=>plDays(e.date)>=0).sort((a,b)=>a.date<b.date?-1:1).find(e=>nextOkr(e.subj)),sid=ex?ex.subj:((S.mine&&!S.mine[x.sid])||!nextOkr(x.sid)?(trackSubjs().find(s=>nextOkr(s.id))||{}).id:x.sid),nx=sid&&nextOkr(sid);
  if(nx&&(nx.o!==x.o||sid!==x.sid)){x.sid=sid;x.o=nx.o;}return sh;};}
{const _pl=plLocal;plLocal=function(ex){const p=_pl(ex),c=planCalc(ex);if(!c)return p;p.newPerDay=c.nw?c.npd:0;p.maxRev=Math.max(200,c.npd*12);p.risks=[];p.check.needed=c.nw;p.check.minutes=c.need;
  if(p.phases[0])p.phases[0].goal=`Každý den asi ${c.npd} nových karet, ${c.perOkr>=1.05?"zhruba "+Math.round(c.perOkr)+" "+pl(Math.round(c.perOkr),"okruh","okruhy","okruhů"):"jeden okruh"} s teorií a všechna opakování.`;return p;};}
/* po prvním „Nastavit“ se tempo každý den přepočítá samo */
function planAuto(){const t=plToday();let ch=false;for(const ex of (S.exams||[])){if(!ex.applied||ex.plan||ex.autoD===t||!(plDays(ex.date)>=0))continue;const s=subjOf(ex.subj);if(!s)continue;
  const n=plLocal(ex).newPerDay,rest=plDays(ex.date)<=plLocal(ex).reserveDays?0:n;ex.autoD=t;const shared=S.subjects.some(x=>x.id!==s.id&&x.preset===s.preset);if(shared)continue;S.presets[s.preset].newPerDay=rest;ex.applied.n=rest;ch=true;}if(ch)save();}
const okShort=(o,n)=>{const t=plain(okrTitle(o));return esc(t.length>n?t.slice(0,n-1)+"…":t);};
{const _rpd=renderPlanDetail;renderPlanDetail=function(ex){_rpd(ex);const c=planCalc(ex);if(!c)return;const sid=ex.subj,sc=scopeOf(sid);
  const box=V.querySelector(".thnext");if(!box)return;{const p=V.querySelector("p.sub");if(p)p.remove();}const other=planCalc(ex,sc==="core"?"all":"core"),core=sc==="core"?c:other,all=sc==="core"?other:c;
  const cntT=l=>["A","B","C"].map(t=>[t,l.filter(o=>tierOf(sid,o)===t).length]).filter(x=>x[1]).map(x=>`${x[1]}× ${x[0]}`).join(", ");
  box.innerHTML=`<div class="small muted">Zkouška ${plDate(ex.date)}, za ${c.d} ${dny(c.d)}, z toho ${c.learn} na učení${c.reserve?` a ${c.reserve} jen na opakování`:""}</div>
   <div class="t" style="font-size:20px">${c.full?`Stihneš to: ${c.need} min denně`:`Chybí čas: potřeba ${c.need} min denně, máš ${ex.min}`}</div>
   <div class="small muted" style="margin-top:4px">${c.full?`${c.npd} nových karet a asi ${c.rpd} opakování denně.`:`Při ${ex.min} min denně zvládneš ${c.fit.length} nových okruhů${c.fit.length?` (${cntT(c.fit)})`:""}. Nevejde se ${c.miss.length} (${cntT(c.miss)}), proto jdou nejdůležitější první.`} ${c.measured?"Počítáno z tvého skutečného času na kartu.":"Zatím odhad (45 s nová karta, 12 s opakování, 8 min teorie okruhu)."}</div>
   <div class="seg" style="margin-top:12px"><button data-act="pl-scope" data-v="core" aria-pressed="${sc==="core"}">Jádro · ${fmtN(core.nw)}</button><button data-act="pl-scope" data-v="all" aria-pressed="${sc!=="core"}">Všechny karty · ${fmtN(all.nw)}</button></div>
   <div class="small muted" style="margin-top:8px">${sc==="core"?`Jádro bere z každého okruhu nejdůležitější karty: až ${TIERQ.A} u A, ${TIERQ.B} u B, ${TIERQ.C} u C. Zbytek zůstane v aplikaci a odemkneš ho přepnutím.`:core.need<all.need?`S jádrem by stačilo ${core.need} min denně místo ${all.need}.`:""}</div>
   <div class="row" style="margin-top:10px"><button class="btn" data-act="pl-tiers">Priority okruhů</button></div>`;
  if(!gateOn()||!c.fit.length)return;
  const h=[...V.querySelectorAll("h3")].find(x=>/^Plán/.test(x.textContent));if(!h)return;let rows="",shown=0;const ot=okrToday(ex),off=ot&&ot.n&&ot.done>=ot.n?1:0;
  for(let i=0;i<c.days.length&&shown<7;i++){const l=c.days[i];if(!l)continue;shown++;
    rows+=`<div class="plday"><b>${i+off===0?"Dnes":i+off===1?"Zítra":plDate(plAdd(plToday(),i+off))}</b><ul>${l.map(o=>`<li>${i===0?`<button data-act="th-open" data-sid="${esc(sid)}" data-o="${o}" style="all:unset;cursor:pointer;color:var(--accent);font-weight:600">${okShort(o,60)} · ${tierOf(sid,o)}</button>`:okShort(o,60)+` <span class="small muted">· ${tierOf(sid,o)}</span>`}</li>`).join("")}</ul></div>`;}
  const last=t=>{let r=-1;c.days.forEach((l,i)=>{if(l&&l.some(o=>tierOf(sid,o)===t))r=i;});return r;};
  const ms=["A","B","C"].map(t=>[t,last(t)]).filter(x=>x[1]>=0&&!c.miss.some(o=>tierOf(sid,o)===x[0])).map(([t,i])=>`${t} do ${plDate(plAdd(plToday(),i))}`).join(" · ");
  h.insertAdjacentHTML("beforebegin",`<h3>Které okruhy kdy</h3><div class="group">${rows}</div>${ms?`<p class="small muted" style="margin:8px 4px 0">Teorie okruhů: ${ms}. Rozpis se každý den přepočítá podle toho, co máš hotové.</p>`:""}`);
};}
{const _rp=renderPlan;renderPlan=function(){planAuto();return _rp.apply(this,arguments);};}
{const _pa=plApplyEff;plApplyEff=function(ex){_pa(ex);ex.autoD=plToday();save();};}
Object.assign(A,{
  "pl-scope":d=>{const e=S.exams.find(x=>x.id===PL.sel);if(!e)return;S.scope=S.scope||{};if(d.v==="core")S.scope[e.subj]="core";else delete S.scope[e.subj];
    if(e.applied&&!e.plan)e.autoD="";save();const y=scrollY;renderPlan();scrollTo(0,y);},
  "pl-tiers":()=>{const e=S.exams.find(x=>x.id===PL.sel);if(!e)return;const sid=e.subj,os=okrsOf(sid).filter(x=>!isOwnO(x.o));
    const has=!!TIER0[sid];sheet36("tov","Priority okruhů",`<p class="small muted" style="margin:0 4px 10px">Ťuknutím změníš prioritu. A se učí první a do hloubky, C naposled a jen základ.${has?" Výchozí rozdělení je odhad podle klinické váhy, ne oficiální seznam fakulty.":" U tohoto předmětu je zatím všude B, nastav si, co je u zkoušky nejdůležitější."}</p>
     <div class="group">${os.map(x=>`<div class="cell"><div class="grow t">${okShort(x.o,90)}</div><button class="tier ${tierOf(sid,x.o)}" data-to="${x.o}" aria-label="Priorita ${esc(plain(okrTitle(x.o)))}">${tierOf(sid,x.o)}</button></div>`).join("")}</div>`,
     ev=>{const b=ev.target.closest("[data-to]");if(!b)return;const o=+b.dataset.to,n={A:"B",B:"C",C:"A"}[tierOf(sid,o)];S.tier=S.tier||{};(S.tier[sid]=S.tier[sid]||{})[o]=n;b.textContent=n;b.className="tier "+n;save();clearTimeout(A._tt);A._tt=setTimeout(()=>{if(tab==="plan"){const y=scrollY;renderPlan();scrollTo(0,y);}},400);});},
});

/* ---------- 3) Hledání ve všem ---------- */
let SRQ="";
function openSearch(q){if($("#srov"))return;if(q!=null)SRQ=q;
  const ov=sheet36("srov","Hledat",`<input class="srq" id="srq" type="search" placeholder="Pojem, lék, nemoc, okruh…" autocomplete="off" aria-label="Hledat" value="${esc(SRQ)}"><div id="srb"></div>`,(e,ov)=>{
    const b=e.target.closest("[data-s]");if(!b)return;const k=b.dataset.s,v=b.dataset.v;
    if(k==="card"){const n=b.nextElementSibling;if(n&&n.classList.contains("det")){n.remove();return;}const c=CARDS.find(x=>x.id===v);if(!c)return;
      b.insertAdjacentHTML("afterend",`<div class="det">${c.note.a}<div class="small muted" style="margin-top:8px">${esc((subjOf(c.subj)||{}).name||"")} · ${okShort(c.note.o,80)}</div><div class="row" style="margin-top:8px"><button class="btn" data-s="read" data-v="${esc(c.subj)}|${c.note.o}">Výcuc okruhu</button></div></div>`);try{radHydrate(b.parentElement);}catch(_){}return;}
    if(k==="read"){const i=v.lastIndexOf("|");return readOkr(v.slice(0,i),+v.slice(i+1));}
    ov._close();
    if(k==="subj"){tab="study";sub=v;okr=null;page="deck";render();scrollTo(0,0);}
    if(k==="rad"){A.tab({v:"cases"});A["rad-one"]({id:v});}
    if(k==="case"){tab="cases";casesMode="cases";render();A["open-case"]({i:v});}
  });
  const inp=$("#srq");let t=null;inp.oninput=()=>{SRQ=inp.value;clearTimeout(t);t=setTimeout(drawSearch,160);};drawSearch();inp.focus();}
function drawSearch(){const box=$("#srb");if(!box)return;const ws=fold(SRQ).split(/\s+/).filter(Boolean);
  if(fold(SRQ).trim().length<2){box.innerHTML=`<p class="small muted" style="padding:12px 4px">Prohledá okruhy, karty, snímky i kazuistiky ve všech předmětech.</p>`;return;}
  const hit=s=>ws.every(w=>s.includes(w)),tr=curTrack(),okS=sid=>{const x=subjOf(sid);return !!x&&(x.deck||trackOf(x)===tr);};
  const subs=S.subjects.filter(s=>okS(s.id)&&hit(fold(s.name))&&subjCards(s.id).length).slice(0,4);
  const os=new Map(),cq=[],ca=[];for(const c of CARDS){if(!okS(c.subj))continue;const k=c.subj+"|"+c.note.o;if(!os.has(k))os.set(k,hit(fold(plain(OKR[c.note.o]||""))));
    if(hit(c._q||(c._q=fold(plain(c.note.q)))))cq.push(c);else if(ca.length<400&&hit(srchOf(c)))ca.push(c);}
  const mine=c=>stOf(c).s!=="new"?0:1,cards=cq.sort((a,b)=>mine(a)-mine(b)||a.note.q.length-b.note.q.length).concat(ca),okL=[...os].filter(x=>x[1]).map(x=>x[0]).slice(0,8);
  const rad=tr==="med"&&window.RADIO?RADIO.filter(x=>hit(fold(x.dx))).slice(0,5):[],cs=tr==="med"?CASES.map((c,i)=>[c,i]).filter(([c])=>hit(fold(c.t))).slice(0,5):[];
  const sec=(h,l)=>l.length?`<h3>${h}</h3><div class="group">${l.join("")}</div>`:"",cell=(k,v,t,s)=>`<button class="cell" data-s="${k}" data-v="${esc(v)}"><div class="grow"><div class="t">${t}</div>${s?`<div class="small muted">${s}</div>`:""}</div></button>`;
  box.innerHTML=(sec("Předměty",subs.map(s=>cell("subj",s.id,esc(s.name),"")))+sec("Okruhy",okL.map(k=>{const i=k.lastIndexOf("|"),sid=k.slice(0,i),o=+k.slice(i+1);return cell("read",k,okShort(o,90),esc((subjOf(sid)||{}).name||"")+" · otevřít výcuc");}))
   +sec("Snímky",rad.map(x=>cell("rad",x.id,esc(x.dx),esc(x.reg||""))))+sec("Kazuistiky",cs.map(([c,i])=>cell("case",i,esc(c.t),"")))
   +sec(`Karty${cards.length>40?" (prvních 40)":""}`,cards.slice(0,40).map(c=>cell("card",c.id,plain(c.note.q)?esc(plain(c.note.q)):"Karta",esc((subjOf(c.subj)||{}).name||"")))))||`<p class="small muted" style="padding:12px 4px">Nic jsem nenašel. Zkus kratší slovo nebo jeho základ.</p>`;}
A["search"]=()=>openSearch();
document.addEventListener("keydown",e=>{if(e.key==="/"&&!e.ctrlKey&&!e.metaKey&&!/^(INPUT|TEXTAREA|SELECT)$/.test((e.target||{}).tagName||"")&&!document.querySelector(".ov")){e.preventDefault();openSearch();}});
const SBAR=()=>`<button class="sbar" data-act="search">${ICS}<span>Hledat pojem, lék nebo okruh</span></button>`;

/* ---------- 4) Výcuc okruhu ke čtení, bez kroků ---------- */
async function readOkr(sid,o){const ov=sheet36("rov",plain(okrTitle(o)),`<div class="rdr" id="rdb"><p class="small muted">Načítám výcuc…</p></div>`,(e,ov)=>{const b=e.target.closest("[data-r]");if(!b)return;document.querySelectorAll(".ov").forEach(x=>x._close?x._close():x.remove());
    if(b.dataset.r==="th")A["th-open"]({sid,o:String(o)});});
  await loadTeorie(sid);const b=ov.querySelector("#rdb");if(!b)return;const t=teoGet(sid,o);
  b.innerHTML=(t?thAiHtml(t):`<ul>${thCards(sid,o).slice(0,60).map(c=>`<li><b>${esc(plain(c.note.q))}</b> ${esc(plain(splitA(c.note.a)[0]))}</li>`).join("")}</ul>`)
   +`<div class="row" style="margin-top:18px"><button class="btn primary" style="flex:1" data-r="th">${thDone(sid,o)?"Projít znovu s otázkami":"Začít teorii s otázkami"}</button></div>`;}
A["read-okr"]=d=>readOkr(d.sid||sub,+d.o);
{const _rs=renderCard;renderCard=function(){_rs.apply(this,arguments);if(!cur||!revealed)return;const r=V.querySelector('[data-act="suspend"]');if(!r||r.dataset.v36)return;r.dataset.v36=1;r.textContent="Pozastavit";
  r.insertAdjacentHTML("afterend",`<button class="btn ghost" data-act="card-edit" data-id="${esc(cur.id)}">Upravit</button>${cur.note.own?"":`<button class="btn ghost" data-act="read-okr" data-sid="${esc(cur.subj)}" data-o="${cur.note.o}">Výcuc</button>`}`);r.parentElement.style.flexWrap="nowrap";r.parentElement.querySelectorAll(".btn").forEach(b=>{b.style.padding="8px 9px";b.style.whiteSpace="nowrap";});};}
{const _rb=renderBrowse;renderBrowse=function(){_rb.apply(this,arguments);const r=V.querySelector('.detail [data-act="reset-card"]');if(r)r.insertAdjacentHTML("beforebegin",`<button class="btn" data-act="card-edit" data-id="${esc(r.dataset.id)}">Upravit</button>`);};}

/* ---------- 5) Úprava karty (původní znění jde vrátit) ---------- */
const H2T=h=>String(h||"").replace(/<br\s*\/?>/gi,"\n").replace(/<\/?(b|strong)>/gi,"**").replace(/<\/?(i|em|u)>/gi,"").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&nbsp;/g," ").replace(/&quot;/g,'"').replace(/&amp;/g,"&");
const simple=h=>!/<(?!\/?(b|strong|i|em|u|br)\b)[a-z]/i.test(h||"");
function applyEdits(){const E=S&&S.edit;if(!E)return;for(const c of CARDS){const e=E[c.id];if(!e)continue;const n=c.note;if(n._q0==null){n._q0=n.q;n._a0=n.a;}if(!e.del){n.q=fmtOwn(e.q);n.a=fmtOwn(e.a);}else{n.q=n._q0;n.a=n._a0;}delete c._s;delete c._q;}}
{const _bc=buildCards;buildCards=function(){const r=_bc.apply(this,arguments);_core={};applyEdits();return r;};}

A["card-edit"]=d=>{const c=CARDS.find(x=>x.id===d.id);if(!c)return;const n=c.note;if(!simple(n.q)||!simple(n.a)||n.t==="C"){toast("Kartu s obrázkem nebo tabulkou tady upravit nejde.");return;}
  const own=(S.custom||[]).find(x=>x.id===c.id),ed=(S.edit||{})[c.id],on=ed&&!ed.del;
  const done=ov=>{ov._close();rebuild();cur=cur&&CARDS.find(x=>x.id===cur.id)||null;if(cur)delete cur._s;render();};
  sheet36("edov","Upravit kartu",`<label class="small muted" for="edq">Otázka</label><textarea class="edta" id="edq" rows="3">${esc(H2T(n.q))}</textarea><label class="small muted" for="eda" style="display:block;margin-top:12px">Odpověď</label><textarea class="edta" id="eda" rows="8">${esc(H2T(n.a))}</textarea>
   <p class="small muted" style="margin:8px 2px">**text** = tučně. Tvoje úprava platí jen pro tebe a postup v učení zůstane.</p><div class="row"><button class="btn primary" style="flex:1" data-e="ok">Uložit</button>${on?`<button class="btn" data-e="re">Vrátit původní</button>`:""}</div>`,(e,ov)=>{const b=e.target.closest("[data-e]");if(!b)return;
    if(b.dataset.e==="re"){S.edit[c.id]={del:1,t:Date.now()};applyEdits();save();done(ov);toast("Původní znění vráceno");return;}
    const q=$("#edq").value.trim(),a=$("#eda").value.trim();if(!q||!a){toast("Otázka i odpověď musí být vyplněné.");return;}
    if(own&&own.own){own.q=q;own.a=a;}else{S.edit=S.edit||{};S.edit[c.id]={q,a,t:Date.now()};}save();done(ov);toast("Karta upravena");});};

/* ---------- 6) Moje chyby: špatně zodpovězené se vrací, dokud je 2× nedáš správně ---------- */
function errInit(){if(S.err)return;S.err={};for(const id in S.mcq||{}){const r=S.mcq[id];if(r.bad>r.ok)S.err[id]=2;}for(const id in S.rad||{}){const r=S.rad[id];if(r.bad>r.ok)S.err["r:"+id]=2;}}

function errMark(k,ok){errInit();if(!ok)S.err[k]=2;else if(S.err[k]>0)S.err[k]--;}
{const _p=A.pick;A.pick=d=>{const it=test&&test.qs[test.i],was=it?it.ans:0;_p(d);if(it&&was===null&&it.ans!==null){errMark(it.m.id,it.ans===0);save();}};}
{const _p=A["rad-pick"];A["rad-pick"]=d=>{const q=RQ,x=q&&q.ans===null?q.list[q.i]:null;_p(d);if(x){errMark("r:"+x.id,q.ans===x.dx);save();}};}
const errMcq=sid=>MCQ.filter(m=>(S.err||{})[m.id]>0&&(!sid||oSubj(m.o)===sid)),errRad=()=>window.RADIO?RADIO.filter(x=>(S.err||{})["r:"+x.id]>0):[];
function errCards(sid){return CARDS.filter(c=>{const s=S.cards[c.id];return s&&!s.susp&&(s.lapses||0)>=2&&(!sid||c.subj===sid)&&inTrack(c.subj);}).sort((a,b)=>stOf(b).lapses-stOf(a).lapses);}
{const _rs=renderTestSetup;renderTestSetup=function(){_rs.apply(this,arguments);if(TV||curTrack()==="vet")return;errInit();const h=[...V.querySelectorAll("h3")].find(x=>x.textContent==="Další"),sid=TW.sid||null,m=errMcq(sid).length,r=sid?0:errRad().length,c=errCards(sid).length,n=m+r+c;
  const html=`<button class="cell" data-act="err-open"><div class="grow"><div class="t">Moje chyby</div><div class="small muted">${n?[m&&m+" "+pl(m,"testová otázka","testové otázky","testových otázek"),r&&r+" "+pl(r,"snímek","snímky","snímků"),c&&c+" "+pl(c,"zapomínaná karta","zapomínané karty","zapomínaných karet")].filter(Boolean).join(" · "):"Sem se ukládá, co pokazíš, dokud to 2× nedáš správně"}</div></div><span class="chev">›</span></button>`;
  if(h&&h.nextElementSibling)h.nextElementSibling.insertAdjacentHTML("afterbegin",html);
  const sim=V.querySelector('[data-act="start-sim"] .small');if(sim&&sid){const k=MCQ.filter(x=>oSubj(x.o)===sid).length;if(k){const q=Math.min(40,k);sim.textContent=`${q} ${pl(q,"otázka","otázky","otázek")} ze všech okruhů předmětu, 40 minut`;}else sim.closest("button").remove();}};}
A["err-open"]=()=>{const sid=TW.sid||null,m=errMcq(sid),r=sid?[]:errRad(),cs=errCards(sid).slice(0,30);
  sheet36("erov","Moje chyby",m.length||r.length||cs.length?`${m.length||r.length?`<div class="group">${m.length?`<button class="cell" data-g="m"><div class="grow"><div class="t" style="color:var(--accent)">Procvičit testové otázky</div><div class="small muted">${m.length} · zmizí po 2 správných odpovědích</div></div><span class="chev">›</span></button>`:""}${r.length?`<button class="cell" data-g="r"><div class="grow"><div class="t" style="color:var(--accent)">Procvičit snímky</div><div class="small muted">${r.length}</div></div><span class="chev">›</span></button>`:""}</div>`:""}
   ${cs.length?`<h3>Karty, které zapomínáš</h3><p class="small muted" style="margin:0 4px 8px">Když se karta nedrží, pomůže znovu pochopit téma. Ťuknutím otevřeš výcuc okruhu.</p><div class="group">${cs.map(c=>`<button class="cell" data-c="${esc(c.subj)}|${c.note.o}"><div class="grow"><div class="t">${esc(plain(c.note.q))}</div><div class="small muted">zapomenuto ${stOf(c).lapses}× · ${okShort(c.note.o,60)}</div></div><span class="chev">›</span></button>`).join("")}</div>`:""}`:`<p class="muted" style="padding:8px 4px 20px">Zatím žádné chyby. Jakmile v testu nebo u snímku odpovíš špatně, objeví se tady.</p>`,(e,ov)=>{
    const c=e.target.closest("[data-c]");if(c){const v=c.dataset.c,i=v.lastIndexOf("|");return readOkr(v.slice(0,i),+v.slice(i+1));}
    const g=e.target.closest("[data-g]");if(!g)return;ov._close();if(g.dataset.g==="r"){A.tab({v:"cases"});radStart(shufl(r).slice(0,20));}
    else{clearInterval(testTmr);test={qs:shufl(m).slice(0,30).map(q=>({m:q,order:shufl([0,1,2,3]),ans:null})),i:0,done:false,sim:false,end:0};tab="test";render();scrollTo(0,0);}});};

/* ---------- 7) Dnes: bez duplicit, výběr předmětů pro nového uživatele, hledání ---------- */
const fresh36=()=>!S.yr&&!Object.keys(S.cards).length&&!(S.exams||[]).length;
{const _rh=renderHome;renderHome=function(){_rh.apply(this,arguments);
  const kl=[...V.querySelectorAll("h3")].find(h=>h.textContent.trim()==="Klinika");if(kl){const g=kl.nextElementSibling;kl.remove();if(g&&g.classList.contains("group"))g.remove();}
  const mp=[...V.querySelectorAll("h3")].find(h=>/Moje předměty/.test(h.textContent));if(mp)mp.insertAdjacentHTML("beforebegin",SBAR());
  if(fresh36()&&curTrack()==="med"){const h1=V.querySelector("h1"),a=h1&&(h1.closest(".lt")||h1);if(a)a.insertAdjacentHTML("afterend",`<div class="thnext"><div class="t">Co se teď učíš?</div><div class="small muted">Vyber ročník a na Dnes uvidíš jen jeho předměty. Ostatní najdeš v Knihovně.</div><div class="yrs">${[1,2,3,4,5,6].map(y=>`<button class="btn" data-act="pick-year" data-y="${y}">${y}. ročník</button>`).join("")}</div></div>`);}
};}
A["pick-year"]=d=>{const y=+d.y,cnt=subjCounts();S.mine={};S.yr=y;for(const it of libItems("med",y))if(cnt[it.id]&&subjOf(it.id))S.mine[it.id]=true;S.subjects.forEach(s=>{if(trackOf(s)==="vet"||s.deck)S.mine[s.id]=true;});
  const sh=S.shift||{};delete sh[dayNum(Date.now())];save();render();scrollTo(0,0);toast(`${y}. ročník nastaven`);};
{const _rl=renderLib;renderLib=function(){_rl.apply(this,arguments);if(LIBY||LIBS)return;const y=V.querySelector(".years");if(y){y.insertAdjacentHTML("beforebegin",SBAR());const b=V.querySelector(".sbar");b.style.margin="0 0 16px";}};}

/* ---------- 8) Bezpečné ukládání a sloučení mezi zařízeními ---------- */
let _svW=0;saveRaw=function(){const s=JSON.stringify(S);mem=s;try{localStorage.setItem(KEY,s);}catch(e){
  try{localStorage.removeItem("ms_th_ai");localStorage.setItem(KEY,s);}catch(e2){if(Date.now()-_svW>6e4){_svW=Date.now();toast("Pokrok se nevešel do úložiště prohlížeče. Udělej si zálohu v Nastavení.");}}}};
{const _m=mergeS;mergeS=function(a,b){const o=_m(a,b),n=(a.mod||0)>=(b.mod||0)?a:b;
  for(const k of ["rad","ekg"]){o[k]={};for(const id of new Set([...Object.keys(a[k]||{}),...Object.keys(b[k]||{})])){const x=(a[k]||{})[id]||{},y=(b[k]||{})[id]||{};o[k][id]={...y,...x,ok:Math.max(x.ok||0,y.ok||0),bad:Math.max(x.bad||0,y.bad||0)};if(x.t||y.t)o[k][id].t=Math.max(x.t||0,y.t||0);}}
  o.edit={};for(const id of new Set([...Object.keys(a.edit||{}),...Object.keys(b.edit||{})])){const x=(a.edit||{})[id],y=(b.edit||{})[id];o.edit[id]=!x?y:!y?x:(x.t>=y.t?x:y);}
  o.err=n.err||a.err||b.err;if(!o.err)delete o.err;return o;};}
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});}catch(e){}
/* záloha do souboru (samostatná verze) */
{const _rm=renderMore;renderMore=function(){_rm.apply(this,arguments);if(!document.querySelector('script[src*="shim.js"]'))return;const r=V.querySelector('[data-act="bk-make"]');if(r)r.insertAdjacentHTML("beforebegin",`<button class="btn primary" data-act="bk-file">Uložit do souboru</button><button class="btn" data-act="bk-open">Načíst ze souboru</button>`);};}
A["bk-file"]=()=>{const u=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:"application/json"})),a=document.createElement("a");a.href=u;a.download="medschool-zaloha-"+plToday()+".json";a.click();setTimeout(()=>URL.revokeObjectURL(u),5000);};
A["bk-open"]=()=>{const i=document.createElement("input");i.type="file";i.accept=".json,application/json";i.onchange=async()=>{const f=i.files[0];if(!f)return;const t=$("#bk");if(!t)return;t.value=await f.text();A["bk-load"]({});};i.click();};

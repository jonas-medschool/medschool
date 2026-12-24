/* ================= v37: obrázky offline (stažení předem) + přeskočení karty ================= */
{const st=document.createElement("style");st.textContent=`.imgfail b{display:block;color:var(--ink);font-size:14px;margin-bottom:4px}.imgfail .row{justify-content:center;gap:8px;margin-top:10px;flex-wrap:wrap}`;document.head.appendChild(st);}
const SKIP=new Map(),IMG_BAD={},IMG_HAVE=new Set();let IMG_DL=null;
const radFile=n=>{const i=(window.RADB||{})[n];return i===undefined?null:`radb/b${String(i).padStart(2,"0")}.json`;};
function imgNeed(c){if(c._img)return c._img;const s=(c.note.q||"")+(c.note.a||""),r={ekg:/data-ekg=/.test(s),rad:[]};for(const m of s.matchAll(/data-rimg="([^"]+)"/g))r.rad.push(m[1]);r.any=r.ekg||r.rad.length>0;return c._img=r;}
const fileGone=f=>!IMG_HAVE.has(f)&&(navigator.onLine===false||(IMG_BAD[f]||0)>Date.now()-12e4);
const radGone=n=>{if(RBLOB[n])return false;const f=radFile(n);return !!f&&fileGone(f);};
function imgMissing(c){const n=imgNeed(c);if(!n.any)return false;return (n.ekg&&!window.EKG&&fileGone("ekg.js"))||n.rad.some(radGone);}
function skipNow(c){return SKIP.has(c.id)||imgMissing(c);}
/* ---- co je stažené a stažení zbytku (jen samostatná aplikace) ---- */
const imgFiles=()=>Object.keys(window.ASSETV||{}).filter(f=>f==="ekg.js"||f==="radio-db.js"||f.startsWith("radb/"));
async function imgScan(){if(!window.caches)return;for(const f of imgFiles()){try{if(await caches.match(assetU(f)))IMG_HAVE.add(f);else IMG_HAVE.delete(f);}catch(e){}}}
async function imgDownload(manual){
  if(IMG_DL||!window.caches||!imgFiles().length)return;await imgScan();if(IMG_DL)return;
  const todo=imgFiles().filter(f=>!IMG_HAVE.has(f)).sort((a,b)=>(b==="ekg.js")-(a==="ekg.js"));if(!todo.length)return;
  IMG_DL={err:false};imgStat();
  try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});}catch(e){}
  for(const f of todo){try{const r=await fetch(assetU(f));if(!r.ok)throw 0;const k=(await caches.keys()).filter(x=>x.startsWith("ms-")).pop();if(!k)throw 0;
      await (await caches.open(k)).put(assetU(f),r);IMG_HAVE.add(f);delete IMG_BAD[f];imgStat();}catch(e){IMG_DL.err=true;break;}}
  const err=IMG_DL.err;IMG_DL=null;imgStat();if(manual)toast(err?"Stahování se přerušilo, zkus to znovu na lepším připojení.":"Obrázky jsou stažené, fungují i bez internetu");}
function imgStat(){const e=document.getElementById("imgstat");if(!e)return;const all=imgFiles(),h=all.filter(f=>IMG_HAVE.has(f)).length;
  e.innerHTML=`<div class="grow"><div class="t">Obrázky a EKG offline</div><div class="small muted">${h===all.length?"Staženo, fungují i bez internetu":IMG_DL?`Stahuji… ${h} z ${all.length}`:`Staženo ${h} z ${all.length} balíčků (celkem asi 35 MB)`}</div></div>${h<all.length&&!IMG_DL?`<button class="btn primary" data-act="img-dl">Stáhnout</button>`:""}`;}
A["img-dl"]=()=>imgDownload(true);
{const _rm=renderMore;renderMore=function(){_rm.apply(this,arguments);if(!imgFiles().length||!window.caches)return;const h=[...V.querySelectorAll("h3")].find(x=>x.textContent==="Záloha pokroku");if(!h)return;
  h.insertAdjacentHTML("beforebegin",`<h3>Offline</h3><div class="group"><div class="cell" id="imgstat"></div></div>`);imgStat();imgScan().then(imgStat);};}
function imgAuto(){const c=navigator.connection||{};if(navigator.onLine===false||c.saveData||c.type==="cellular"||curTrack()!=="med")return;imgDownload(false);}
/* ---- hláška místo obrázku ---- */
const inCards=()=>tab==="study"&&(page==="study"||page==="mix");
const failBox=what=>`<b>${what} se nepodařilo načíst</b>Bez internetu fungují jen stažené obrázky.<div class="row">${inCards()?`<button class="btn primary" data-act="card-skip">Přeskočit kartu</button>`:""}<button class="btn" data-act="img-retry">Zkusit znovu</button></div>`;
function ekgFail(){IMG_BAD["ekg.js"]=Date.now();
  document.querySelectorAll(".medq[data-ekg]:not([data-h])").forEach(el=>{el.dataset.f=1;el.innerHTML=`<div class="ld imgfail">${failBox("EKG")}</div>`;});
  if(tab==="cases"&&casesMode==="ekg"&&!window.EKG){const p=V.querySelector(".card p.muted");if(p)p.outerHTML=`<div class="imgfail muted">${failBox("EKG")}</div>`;}}
radFail=function(el){if(!el.isConnected)return;const f=radFile(el.dataset.rimg);if(f)IMG_BAD[f]=Date.now();const d=document.createElement("div");d.className="medimg-err imgfail";d.innerHTML=failBox("Snímek");el.replaceWith(d);};
function imgRetry(){for(const k in IMG_BAD)delete IMG_BAD[k];if(document.querySelector(".imgfail"))render();}
A["img-retry"]=imgRetry;
window.addEventListener("online",()=>{imgRetry();setTimeout(imgAuto,3000);});
/* ---- přeskočení: karta se nehodnotí, plán opakování se nemění ---- */
A["card-skip"]=()=>{
  if(page==="mix"&&MIX&&MIX.q[MIX.i]){MIX.q.splice(MIX.i,1);MIX.shown=false;MIX.guess="";if(!MIX.q.length){MIX=null;page="home";render();}else renderMix();window.scrollTo(0,0);return;}
  if(page!=="study"||!cur)return;SKIP.set(cur.id,cur);next();window.scrollTo(0,0);};
A["skip-back"]=()=>{const c=[...SKIP.values()].find(x=>!imgMissing(x));SKIP.clear();if(c&&okr==null)sub=c.subj;next();window.scrollTo(0,0);};
["go","study-all","study-okr","weak-go","th-cards"].forEach(k=>{const f=A[k];if(f)A[k]=function(){SKIP.clear();return f.apply(this,arguments);};});
next=function(){cur=pick(sub,okr);
  if(!cur&&ALLQ&&okr==null)for(const s of trackSubjs()){if(s.id===sub)continue;const k=counts(s.id);if(k.n+k.l+k.r<=0)continue;const c=pick(s.id,null);if(c){sub=s.id;cur=c;toast("Pokračuješ předmětem "+s.name);break;}}
  revealed=false;ask=null;render();};
function waiting(){const td=dayNum(Date.now()),ids=ALLQ&&okr==null?trackSubjs().map(s=>s.id):[sub];let n=0;
  for(const sid of ids)for(const c of cardsOf(sid,okr)){const s=stOf(c);if(s.susp||s.s==="new"||(s.s==="review"&&s.due>td))continue;if(!SKIP.has(c.id)&&imgMissing(c))n++;}return n;}
const kart=n=>n===1?"karta":n<5?"karty":"karet";
{const _rc=renderCard;renderCard=function(){_rc.apply(this,arguments);
  if(!cur){const sk=[...SKIP.values()].filter(c=>!imgMissing(c)).length,w=waiting(),p=V.querySelector(".card p.muted");
    if(p&&w)p.insertAdjacentHTML("afterend",`<p class="small muted" style="max-width:360px">${w} ${kart(w)} s obrázkem ${w>1&&w<5?"počkají":"počká"}, až budeš online.</p>`);
    const b=V.querySelector('[data-act="deck"]');if(b&&sk)b.insertAdjacentHTML("beforebegin",`<button class="btn block" style="margin-bottom:10px" data-act="skip-back">Vrátit se k přeskočeným (${sk})</button>`);return;}
  const u=V.querySelector('.row [data-act="undo"]');if(!u||(revealed&&!imgNeed(cur).any))return;
  u.insertAdjacentHTML("afterend",`<button class="btn ghost" data-act="card-skip">Přeskočit</button>`);if(revealed){const r=u.parentElement;r.style.flexWrap="wrap";const k=r.querySelector('[data-act="card-skip"]');k.style.padding="8px 9px";}};}
{const _rx=renderMix;renderMix=function(){_rx.apply(this,arguments);if(!MIX||!MIX.q[MIX.i])return;V.insertAdjacentHTML("beforeend",`<div class="row" style="margin-top:10px;justify-content:center"><button class="btn ghost" data-act="card-skip">Přeskočit</button></div>`);};}
document.addEventListener("keydown",e=>{if(/INPUT|TEXTAREA|SELECT/.test((e.target||{}).tagName||"")||$("#sheet")||e.ctrlKey||e.metaKey||e.altKey)return;if(e.key.toLowerCase()==="s"&&inCards()){e.preventDefault();A["card-skip"]();}});
if(window.caches&&imgFiles().length){imgScan();setTimeout(imgAuto,8000);}

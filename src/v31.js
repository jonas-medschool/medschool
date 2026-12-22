/* ===== v31: zjednodušení – soustředění při učení, aktivní předměty nahoře, jeden odznak místo tří čísel ===== */
(function(){const st=document.createElement("style");st.textContent=`
body.focus #tabs{display:none!important}body.focus #app,body.focus main{padding-bottom:24px!important}
.sbdg{flex:none;font-size:12px;font-weight:700;padding:3px 8px;border-radius:8px;white-space:nowrap}
.sbdg.r{color:var(--good);background:color-mix(in srgb,var(--good) 14%,transparent)}
.sbdg.n{color:var(--info);background:color-mix(in srgb,var(--info) 14%,transparent)}
.more-rows{width:100%;text-align:left;font:inherit;color:var(--accent);background:none;border:0;padding:14px 16px;cursor:pointer;display:flex;justify-content:space-between}
`;document.head.appendChild(st);})();
const MOREOPEN={};
function subjActive(id){if(trackExams().some(e=>e.subj===id&&plDays(e.date)>=0))return true;
  for(const c of subjCards(id)){if(stOf(c).s!=="new")return true;}return (S.custom||[]).some(c=>c.subj===id);}
const _actCache={};function subjActiveC(id){const k=id+"|"+Object.keys(S.cards||{}).length;if(!(k in _actCache))_actCache[k]=subjActive(id);return _actCache[k];}
function subjBadge(id){const c=counts(id),due=c.r+c.l;if(due)return `<span class="sbdg r">${due} dnes</span>`;if(c.n)return `<span class="sbdg n">${c.n} nových</span>`;return "";}
/* rows: [element, subjId]; nechá aktivní nahoře, zbytek schová pod tlačítko */
function collapseRows(rows,key,label){
  const act=rows.filter(r=>subjActiveC(r[1])),rest=rows.filter(r=>!subjActiveC(r[1]));
  if(!rest.length||!act.length)return;
  const par=rows[0][0].parentElement;act.forEach(r=>par.insertBefore(r[0],rows[0][0]));
  const last=act[act.length-1][0];rest.forEach(r=>{last.after(r[0]);});
  const open=!!MOREOPEN[key];rest.forEach(r=>{r[0].style.display=open?"":"none";});
  const b=document.createElement("button");b.className="more-rows";b.dataset.act="more-rows";b.dataset.k=key;
  b.innerHTML=`<span>${open?"Skrýt":label+" ("+rest.length+")"}</span><span class="chev">${open?"‹":"›"}</span>`;
  (rest[rest.length-1][0]).after(b);if(!open)last.after(b);
}
A["more-rows"]=d=>{MOREOPEN[d.k]=!MOREOPEN[d.k];render();};
{const _r=render;render=function(){_r();try{
  const foc=tab==="study"&&["study","mix","theory"].includes(page)&&!(typeof TH!=="undefined"&&page==="theory"&&TH&&TH.step===4);
  document.body.classList.toggle("focus",!!foc);
  if(tab==="study"&&page==="home"){
    const h=[...V.querySelectorAll("h3")].find(x=>/Moje předměty/i.test(x.textContent)),g=h&&h.nextElementSibling;
    if(g){const rows=[...g.querySelectorAll('[data-act="open-deck"]')].map(b=>[b,b.dataset.id]);
      rows.forEach(([b,id])=>{const n=b.querySelector(".nums");if(n)n.outerHTML=subjBadge(id);});
      if(rows.length>4)collapseRows(rows,"home","Další předměty");}}
  if(tab==="test"&&!exam&&!TV&&!TW.sid){
    const rows=[...V.querySelectorAll('[data-act="tw-sid"][data-v]')].filter(b=>b.dataset.v).map(b=>[b,b.dataset.v]);
    if(rows.length>4)collapseRows(rows,"test","Další předměty");}
  /* v kartě: + je v liště; při soustředění ho necháme v hlavičce */
}catch(e){console.warn(e);}};}
/* Služba: opakování počítá živě (když přibydou karty během dne) */
{const _ti=taskInfo;taskInfo=function(x){if(x.k==="rev"){const c=sumCounts(),dn=revDoneToday(),left=c.r+c.l,N=Math.max(x.n,dn.r+left);
  return {done:!left,t:"Opakování",s:N?`${Math.min(dn.r,N)} z ${N} · zbývá ${left}`:"Dnes nic k opakování",act:left?`data-act="go"`:""};}return _ti(x);};}
/* Nastavení: vzhled sbalený do jednoho řádku */
let SKOPEN=false;
{const _rm=renderMore;renderMore=function(){_rm();const sk=V.querySelector(".skins");if(!sk||SKOPEN)return;
  const cur=SKINS.find(s=>s.id===(S.skin||"ios"))||SKINS[0];
  sk.insertAdjacentHTML("beforebegin",`<div class="group"><button class="cell" data-act="sk-open"><div class="grow"><div class="t">${esc(cur.name)}</div><div class="small muted">${esc(cur.d)}</div></div><span class="small" style="color:var(--accent)">Změnit</span><span class="chev">›</span></button></div>`);sk.style.display="none";};}
A["sk-open"]=()=>{SKOPEN=true;render();};
{const _sk=A.skin;A.skin=d=>{SKOPEN=false;_sk(d);};}
/* názvy okruhů bez opakovaného názvu předmětu („Psychiatrie – A1 …“ → „A1 …“) */
{const _bo=buildOkr;buildOkr=function(){_bo();const names=(S&&S.subjects||[]).map(s=>s.name).filter(Boolean).concat((window.LIBSUBJ||[]).map(s=>s.name));
  for(const k in OKR){if(+k<1000)continue;const v=OKR[k];const i=v.indexOf(" – ");if(i>0&&names.some(n=>v.slice(0,i)===n||n.startsWith(v.slice(0,i))))OKR[k]=v.slice(i+3);}};}

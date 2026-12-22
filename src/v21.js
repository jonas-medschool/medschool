/* ===== v21: šipka zpět v Pokroku a Nastavení, kalendář konzistence s měřítkem 1 rok / 6 měsíců / 1 měsíc ===== */
{const st=document.createElement("style");st.textContent=`
.hmz{display:flex;gap:4px;background:var(--fill);border-radius:10px;padding:3px;margin-bottom:12px}
.hmz button{flex:1;border:0;background:transparent;color:var(--muted);font:600 13px var(--font);padding:7px 0;border-radius:8px;cursor:pointer}
.hmz button[aria-pressed="true"]{background:var(--surface);color:var(--ink);box-shadow:0 1px 3px rgba(0,0,0,.15)}
.hmcal{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px}
.hmcal .wd{font-size:10px;color:var(--muted);text-align:center;text-transform:uppercase;letter-spacing:.06em}
.hmcal .d{aspect-ratio:1;border-radius:8px;background:var(--fill);display:flex;flex-direction:column;justify-content:space-between;padding:4px 5px;cursor:pointer;font-size:11px;color:var(--ink);border:0;font-family:var(--font);text-align:left}
.hmcal .d b{font-size:13px;font-weight:700;align-self:flex-end}
.hmcal .d.l1{background:var(--hm1);color:#3a0a00}.hmcal .d.l2{background:var(--hm2);color:#3a0a00}.hmcal .d.l3{background:var(--hm3);color:#fff}.hmcal .d.l4{background:var(--hm4);color:#fff}.hmcal .d.l5{background:var(--hm5);color:#fff}
.hmcal .d.e{background:transparent;cursor:default}.hmcal .d.fu{opacity:.35;cursor:default}
.hmcal .d.td{outline:2px solid var(--ink);outline-offset:1px}
.hmnav{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-weight:600}
.hmnav button{border:0;background:var(--fill);color:var(--ink);width:34px;height:34px;border-radius:10px;font-size:18px;cursor:pointer}
.hmwrap.mid .hm{grid-auto-columns:auto}
html[data-skin="term"] .hmcal .d.l1,html[data-skin="term"] .hmcal .d.l2{color:var(--ink)}html[data-skin="term"] .hmcal .d.l3,html[data-skin="term"] .hmcal .d.l4,html[data-skin="term"] .hmcal .d.l5{color:#020402}
#hmbox .hm i{border-radius:2px}
`;document.head.appendChild(st);}
let HMZ="1r",HMM=0,PREVTAB="study";
{const _t=A.tab;A.tab=d=>{if((d.v==="stats"||d.v==="more")&&tab!=="stats"&&tab!=="more")PREVTAB=tab;_t(d);};}
A["hb-back"]=()=>{tab=PREVTAB||"study";if(tab==="study")page="home";render();window.scrollTo(0,0);};
A.hmz=d=>{HMZ=d.v;HMM=0;const g=$("#hmbox");if(g)g.innerHTML=hmZoomHtml();if(HMZ==="1r"){const w=g&&g.querySelector(".hmwrap");if(w)w.scrollLeft=w.scrollWidth;}};
A.hmm=d=>{HMM=Math.min(0,HMM+(+d.v));const g=$("#hmbox");if(g)g.innerHTML=hmZoomHtml();};
function hmMonthHtml(){
  const now=new Date(),m=new Date(now.getFullYear(),now.getMonth()+HMM,1),td=dayNum(Date.now());
  const first=dayNum(m.getTime()+12*36e5),days=new Date(m.getFullYear(),m.getMonth()+1,0).getDate(),lead=(first+3)%7;
  let cells=["Po","Út","St","Čt","Pá","So","Ne"].map(x=>`<div class="wd">${x}</div>`).join("");
  for(let i=0;i<lead;i++)cells+=`<div class="d e"></div>`;
  let sum=0,act=0;
  for(let k=0;k<days;k++){const d=first+k,v=(S.log[d]||{}).t||0;if(d<=td&&v>0){sum+=v;act++;}
    cells+=d>td?`<div class="d fu"><span>${k+1}</span></div>`:`<button class="d ${hmLvl(v)}${d===td?" td":""}" data-act="hm" data-d="${d}" aria-label="${k+1}. den: ${v} odpovědí"><span>${k+1}</span><b>${v||""}</b></button>`;}
  const name=m.toLocaleDateString("cs-CZ",{month:"long",year:"numeric"});
  return `<div class="hmnav"><button data-act="hmm" data-v="-1" aria-label="Předchozí měsíc">‹</button><span style="text-transform:capitalize">${name}</span><button data-act="hmm" data-v="1" aria-label="Další měsíc" ${HMM>=0?"disabled style='opacity:.3'":""}>›</button></div>
  <div class="hmcal">${cells}</div><p class="small muted" style="margin:10px 2px 0">${act} ${pl(act,"aktivní den","aktivní dny","aktivních dní")} · ${fmtN(sum)} odpovědí${act?` · Ø ${Math.round(sum/act)} za aktivní den`:""}</p>`;
}
function hmZoomHtml(){
  const seg=`<div class="hmz" role="group" aria-label="Měřítko kalendáře">${[["1r","1 rok"],["6m","6 měsíců"],["1m","1 měsíc"]].map(([k,t])=>`<button data-act="hmz" data-v="${k}" aria-pressed="${HMZ===k}">${t}</button>`).join("")}</div>`;
  if(HMZ==="1m")return seg+hmMonthHtml();
  if(HMZ==="6m")return seg+hmHtml(26,false);
  return seg+hmHtml(53,false);
}
{const _rst=renderStats;renderStats=function(){_rst();
  const h1=V.querySelector("h1");if(h1&&!V.querySelector('[data-act="hb-back"]'))(h1.closest(".lt")||h1).insertAdjacentHTML("beforebegin",`<div class="topbar"><button class="back" data-act="hb-back">‹ Zpět</button></div>`);
  const w=V.querySelector(".hmwrap");const g=w&&w.closest(".group");if(g){g.id="hmbox";const t=g.previousElementSibling;if(t&&t.tagName==="H3")t.textContent="Konzistence";g.innerHTML=hmZoomHtml();const ww=g.querySelector(".hmwrap.full");if(ww)ww.scrollLeft=ww.scrollWidth;}};}
{const _rm=renderMore;renderMore=function(){_rm();const h1=V.querySelector("h1");if(h1&&!V.querySelector('[data-act="hb-back"]'))(h1.closest(".lt")||h1).insertAdjacentHTML("beforebegin",`<div class="topbar"><button class="back" data-act="hb-back">‹ Zpět</button></div>`);};}

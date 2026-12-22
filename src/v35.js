/* ================= v35: audit 21. 12. 2026 – opravy a vylepšení ================= */
(function(){const st=document.createElement("style");st.textContent=`
details.stsub>summary{list-style:none;cursor:pointer}details.stsub>summary::-webkit-details-marker{display:none}
details.stsub>summary .chev{transition:transform .2s;color:var(--muted);font-size:20px;margin-left:8px}
details.stsub[open]>summary .chev{transform:rotate(90deg)}
details.stsub .stokr{border-top:1px solid var(--line);padding-left:10px;background:color-mix(in srgb,var(--fill) 50%,transparent)}
details.stsub+details.stsub{border-top:1px solid var(--line)}
.chips button[aria-pressed=true]{color:var(--accent-ink,#fff)!important}
.atl-more{display:block;width:100%;text-align:center;padding:12px;color:var(--accent);font-weight:600;background:none;border:0;border-top:1px solid var(--line);cursor:pointer;font:inherit}
`;document.head.appendChild(st);})();

/* 1) Odpovědi celé tučně → normální text, tučně jen nadpisy úseků („UC:“, „benzen:“) */
function normBold(a){
  if(typeof a!=="string")return a;
  const m=a.match(/^(\s*)<b>((?:[^<]|<(?=[\s\d=]))+)<\/b>/);if(m&&m[2].length<41)return a;if(!m)return a;
  let x=m[2];
  x=x.replace(/(^|[.;]\s+|\)\s+)([A-ZÁ-Žа-я0-9a-zá-ž][^.;:()<>]{0,34}?):(\s)/g,(w,p,l,s)=>/\d\s*$/.test(l)&&/^\d/.test(s)?w:p+"<b>"+l+"</b>:"+s);
  if(!/<b>/.test(x)){const d=x.match(/^([^–(;:]{3,45}?)\s+–\s+/);if(d)x="<b>"+d[1]+"</b> – "+x.slice(d[0].length);}
  return m[1]+x+a.slice(m[0].length);
}
/* 2) Otázky bez kontextu → doplnit téma */
const QFIX={
 "interna-o44-042":"Jaká je <b>prognóza karcinomu plic</b>?","interna-o51-022":"Jaká je <b>prognóza karcinomu žaludku</b>?",
 "interna-o55-018":"Jaké jsou <b>rizikové faktory divertikulózy</b>?","interna-o56-022":"Jaká je <b>základní diagnostika kolorektálního karcinomu</b>?",
 "interna-o58-002":"Jaké jsou <b>hlavní příčiny chronické pankreatitidy</b>?","interna-o58-004":"Jaký je <b>klinický obraz chronické pankreatitidy</b>?",
 "interna-o58-011":"Jaké jsou <b>komplikace chronické pankreatitidy</b>?","interna-o59-002":"Jaké jsou <b>rizikové faktory karcinomu pankreatu</b>?",
 "interna-o59-003":"Jaké jsou <b>typické příznaky karcinomu pankreatu</b>?","interna-o83-032":"Jaké jsou <b>infekční komplikace diabetu</b>?",
 "interna-o106-019":"Jaké jsou <b>infekční komplikace nefrotického syndromu</b>?",
 "lib-med-3-patologicka-fyziologie-o35080-003":"Jaké jsou <b>projevy pravostranného srdečního selhání</b>?",
 "lib-med-4-neurologie-o38116-002":"Jaká je <b>prognóza intracerebrální hemoragie</b>?","lib-med-4-neurologie-o38118-003":"Jaké jsou <b>komplikace SAK</b>?",
 "lib-med-4-neurologie-o38138-002":"Jaké jsou <b>příčiny myoklonu</b>?","lib-med-4-neurologie-o38185-001":"Jaké jsou <b>nejčastější příčiny polyneuropatie</b>?",
 "lib-med-4-radiologie-a-nuklearni-medicina-o39107-002":"Jaké jsou <b>indikace scintigrafie skeletu</b>?",
 "lib-med-4-radiologie-a-nuklearni-medicina-o39109-002":"Jaké jsou <b>indikace statické scintigrafie ledvin</b>?"};
function v35Data(){const seen=new Set();for(const c of CARDS){const n=c.note;if(!n||seen.has(n))continue;seen.add(n);
  if(QFIX[n.id||c.id])n.q=QFIX[n.id||c.id];n.a=normBold(n.a);}}
try{v35Data();}catch(e){console.warn("v35Data",e);}
{const _bc=buildCards;buildCards=function(){const r=_bc.apply(this,arguments);try{v35Data();}catch(e){console.warn(e);}return r;};}

/* 3) Klepnutí na aktivní záložku ve spodní liště = návrat na její začátek */
{const _t=A.tab;A.tab=function(d){if(d&&d.v===tab&&(page==="theory"||page==="mix"||page==="study"||page==="okr"||page==="browse")&&d.v==="study"&&!d.keep){page="home";}return _t.apply(this,arguments);};}

/* 4) Dnes / předmět: když nic není k opakování, ale čeká teorie nového okruhu, hlavní tlačítko ji spustí */
function v35Go(){try{
  const go=[...V.querySelectorAll('button.primary[disabled]')].find(b=>/Na dnes hotovo/.test(b.textContent));if(!go)return;
  const th=[...V.querySelectorAll('[data-act="th-open"]')].find(e=>!e.querySelector(".chk.on"));if(!th)return;
  let nm=(th.closest(".cell,.card,.group")||th).querySelector(".t,b");nm=nm?nm.textContent:"";nm=nm.replace(/^Nový okruh:\s*/,"").trim();
  if(!th.dataset.sid){go.style.display="none";return;}go.disabled=false;go.dataset.act="th-open";go.dataset.sid=th.dataset.sid;go.dataset.o=th.dataset.o;
  go.textContent=nm?"Začít nový okruh: "+(nm.length>34?nm.slice(0,33)+"…":nm):"Začít teorii dalšího okruhu";}catch(e){}}
{const _r=render;render=function(){const x=_r.apply(this,arguments);v35Go();return x;};}

/* 5) Klinika: přepínač režimů vždy hned pod nadpisem; atlas snímků zkrácený */
let ATL_ALL=false;
{const _rc=renderCasesTab;renderCasesTab=function(){_rc.apply(this,arguments);try{
  if(curTrack()==="vet")return;const h=V.querySelector("h1"),sg=V.querySelector(".seg [data-act=kl-mode]");
  if(h&&sg){const seg=sg.closest(".seg");if(seg.previousElementSibling!==h)h.after(seg);}
  if(casesMode==="rad"&&!ATL_ALL){const hs=[...V.querySelectorAll("h3,h2")].find(x=>/^Atlas/.test(x.textContent.trim()));const g=hs&&hs.nextElementSibling;
    if(g&&g.children.length>15){const n=g.children.length;[...g.children].slice(12).forEach(e=>e.style.display="none");
      g.insertAdjacentHTML("beforeend",`<button class="atl-more" data-act="atl-all">Zobrazit celý atlas (${n})</button>`);}}
}catch(e){}};}
A["atl-all"]=()=>{ATL_ALL=true;render();};
{const _km=A["kl-mode"];if(_km)A["kl-mode"]=function(d){ATL_ALL=false;return _km.apply(this,arguments);};}

/* 6) Testové otázky dalších předmětů (mcq-*.js) */
try{if(window.MCQX){const ids=new Set(MCQ.map(m=>m.id));window.MCQX.forEach(m=>{if(!ids.has(m.id))MCQ.push(m);});}}catch(e){console.warn(e);}

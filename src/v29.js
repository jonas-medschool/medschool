/* ===== v29: zjednodušení (předmět, audio, Dnes) + animace ===== */
{const st=document.createElement("style");st.textContent=`
/* --- zjednodušení --- */
.okb{font:700 12px var(--round);padding:3px 9px;border-radius:99px;white-space:nowrap;flex:none}
.okb.r{background:color-mix(in srgb,var(--good) 16%,transparent);color:var(--good)}
.okb.n{background:color-mix(in srgb,var(--info) 14%,transparent);color:var(--info)}
.okb.d{color:var(--muted);font-weight:500}
.deck-noedit [data-act="toggle-okr"]{display:none}
.h3a{display:flex;justify-content:space-between;align-items:baseline}.h3a button{border:0;background:none;color:var(--accent);font:600 13px var(--font);cursor:pointer;text-transform:none;letter-spacing:0}
.vhide .vrow{display:none!important}
.ausel{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 8px}.ausel span{background:var(--accent-soft);color:var(--accent);border-radius:99px;padding:4px 10px;font-size:12.5px;font-weight:600}
.twset summary::-webkit-details-marker{display:none}
/* --- animace --- */
@keyframes pgIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.anim-in>*{animation:pgIn .34s cubic-bezier(.2,.8,.2,1) both}
.anim-in>*:nth-child(1){animation-delay:0s}.anim-in>*:nth-child(2){animation-delay:.03s}.anim-in>*:nth-child(3){animation-delay:.06s}.anim-in>*:nth-child(4){animation-delay:.09s}.anim-in>*:nth-child(5){animation-delay:.12s}.anim-in>*:nth-child(6){animation-delay:.15s}.anim-in>*:nth-child(7){animation-delay:.18s}.anim-in>*:nth-child(n+8){animation-delay:.21s}
.btn,.cell,.hb,.seg button,.grades button,.tabbar button,.skin,.typ button,.auq button,.okn{transition:transform .16s cubic-bezier(.3,1.6,.5,1),filter .16s;-webkit-tap-highlight-color:transparent}
.btn:active,.hb:active,.seg button:active,.grades button:active,.skin:active,.typ button:active,.auq button:active,.okn:active{transform:scale(.95)}
.cell:active{transform:scale(.985)}
.tabbar button.tabadd{transition:transform .3s cubic-bezier(.3,1.6,.5,1)}
.tabbar button.tabadd:active{transform:scale(.9) rotate(90deg)}
@keyframes tabPop{0%{transform:scale(1)}40%{transform:scale(1.18) translateY(-2px)}100%{transform:scale(1)}}
.tabbar button[aria-current="true"] svg{animation:tabPop .38s cubic-bezier(.3,1.6,.5,1)}
.rip{position:absolute;border-radius:50%;background:currentColor;opacity:.18;transform:scale(0);animation:rip .5s ease-out forwards;pointer-events:none}
@keyframes rip{to{transform:scale(1);opacity:0}}
@keyframes ansIn{from{opacity:0;transform:translateY(8px);filter:blur(3px)}to{opacity:1;transform:none;filter:none}}
.card .a{animation:ansIn .32s cubic-bezier(.2,.8,.2,1) both}
@keyframes cardIn{from{opacity:0;transform:translateX(26px) rotate(1.5deg)}to{opacity:1;transform:none}}
.card.c-in{animation:cardIn .28s cubic-bezier(.2,.8,.2,1) both}
@keyframes outL{to{opacity:0;transform:translateX(-60px) rotate(-5deg)}}@keyframes outR{to{opacity:0;transform:translateX(60px) rotate(5deg)}}@keyframes outU{to{opacity:0;transform:translateY(-40px) scale(.96)}}
.card.o1{animation:outL .17s ease-in forwards}.card.o3{animation:outR .17s ease-in forwards}.card.o4{animation:outU .17s ease-in forwards}.card.o2{animation:outR .17s ease-in forwards}
@keyframes shake{0%,100%{transform:none}20%{transform:translateX(-6px)}40%{transform:translateX(6px)}60%{transform:translateX(-4px)}80%{transform:translateX(3px)}}
.cf{position:fixed;width:8px;height:8px;border-radius:2px;pointer-events:none;z-index:9999;will-change:transform,opacity}
@keyframes chkPop{0%{transform:scale(.4)}60%{transform:scale(1.25)}100%{transform:scale(1)}}
.shift .chk.on.pop{animation:chkPop .45s cubic-bezier(.3,1.6,.5,1)}
@keyframes orgIn{from{opacity:0}}
.holo .org{animation:orgIn .6s ease both}
.holo .org:nth-of-type(2){animation-delay:.05s}.holo .org:nth-of-type(3){animation-delay:.1s}.holo .org:nth-of-type(4){animation-delay:.15s}.holo .org:nth-of-type(5){animation-delay:.2s}.holo .org:nth-of-type(6){animation-delay:.25s}.holo .org:nth-of-type(7){animation-delay:.3s}.holo .org:nth-of-type(8){animation-delay:.35s}.holo .org:nth-of-type(n+9){animation-delay:.4s}
@keyframes barGrow{from{transform:scaleX(0)}}
.meter i{transform-origin:left;animation:barGrow .6s cubic-bezier(.2,.8,.2,1) both}
.hm i:not(.f){animation:pgIn .4s both}
@media (prefers-reduced-motion:reduce){.anim-in>*,.card .a,.card.c-in,.card.o1,.card.o2,.card.o3,.card.o4,.meter i,.hm i,.holo .org,.tabbar button svg,.shift .chk.pop{animation:none!important}.btn,.cell{transition:none}}
`;document.head.appendChild(st);}
const RM=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;

/* --- přechod mezi obrazovkami: obsah najede jen při změně stránky --- */
let _lastKey="";
{const _r=render;render=function(){const r=_r.apply(this,arguments);const key=tab+"|"+(typeof page!=="undefined"?page:"")+"|"+(typeof TV!=="undefined"?TV:"")+"|"+(tab==="study"&&page==="deck"?sub:"");
  if(key!==_lastKey&&!RM()){V.classList.remove("anim-in");void V.offsetWidth;V.classList.add("anim-in");clearTimeout(V._at);V._at=setTimeout(()=>V.classList.remove("anim-in"),700);}
  _lastKey=key;return r;};}

/* --- ripple při kliknutí --- */
document.addEventListener("pointerdown",e=>{if(RM())return;const b=e.target.closest(".btn,.cell,.hb,.skin,.typ button");if(!b||b.disabled)return;
  const r=b.getBoundingClientRect(),s=Math.max(r.width,r.height)*2,cs=getComputedStyle(b);if(cs.position==="static")b.style.position="relative";if(cs.overflow!=="hidden"&&!b.classList.contains("cell"))b.style.overflow="hidden";
  const d=document.createElement("span");d.className="rip";d.style.cssText=`width:${s}px;height:${s}px;left:${e.clientX-r.left-s/2}px;top:${e.clientY-r.top-s/2}px`;b.appendChild(d);setTimeout(()=>d.remove(),520);},{passive:true});

/* --- konfety a jiskry --- */
function burst(x,y,colors,n=14,spread=1){if(RM())return;for(let i=0;i<n;i++){const p=document.createElement("i");p.className="cf";p.style.background=colors[i%colors.length];p.style.left=x+"px";p.style.top=y+"px";document.body.appendChild(p);
  const a=Math.random()*Math.PI*2,v=(60+Math.random()*90)*spread,dx=Math.cos(a)*v,dy=Math.sin(a)*v-50*spread;
  p.animate([{transform:"translate(0,0) rotate(0)",opacity:1},{transform:`translate(${dx}px,${dy+120*spread}px) rotate(${Math.random()*540}deg)`,opacity:0}],{duration:700+Math.random()*400,easing:"cubic-bezier(.2,.7,.3,1)"}).onfinish=()=>p.remove();}}
function confetti(){if(RM())return;const c=["var(--accent)","var(--good)","var(--warn)","var(--info)","var(--crit)"].map(v=>getComputedStyle(document.documentElement).getPropertyValue(v.slice(4,-1)).trim()||"#0071E3");
  for(let k=0;k<4;k++)setTimeout(()=>burst(innerWidth*(.2+.6*Math.random()),innerHeight*.35,c,22,1.6),k*120);}
window.burst=burst;window.confetti=confetti;

/* --- karta: příjezd nové karty, odjezd po hodnocení, jiskry z tlačítka --- */
{const _rc=renderCard;let lastId=null;renderCard=function(){const r=_rc.apply(this,arguments);const c=V.querySelector(".card");if(c&&typeof cur!=="undefined"&&cur&&cur.id!==lastId&&!RM()){c.classList.add("c-in");}lastId=typeof cur!=="undefined"&&cur?cur.id:null;return r;};}
{const _ans=answer;let busy=false;answer=function(g){if(busy)return;const c=V.querySelector(".card");
  if(!c||RM()){return _ans(g);}
  const btn=V.querySelector(`.grades .g${g}`);if(btn){const r=btn.getBoundingClientRect();const col=getComputedStyle(btn).color;burst(r.left+r.width/2,r.top+r.height/2,[col,col,"#fff"],g===1?6:g===4?18:10,.8);}
  if(g===1){c.style.animation="shake .3s";}
  busy=true;setTimeout(()=>{c.classList.add("o"+g);},g===1?220:0);setTimeout(()=>{busy=false;_ans(g);},g===1?390:170);};}

/* --- Služba: odfajfnutí s pop efektem, celá služba = konfety --- */
let _doneSet=null;
{const _rh=renderHome;renderHome=function(){_rh();const ch=[...V.querySelectorAll(".shift .chk")];const now=ch.map(x=>x.classList.contains("on"));
  if(_doneSet&&_doneSet.length===now.length){now.forEach((on,i)=>{if(on&&!_doneSet[i]){ch[i].classList.add("pop");const r=ch[i].getBoundingClientRect();burst(r.left+11,r.top+11,[getComputedStyle(ch[i]).backgroundColor],10,.6);}});
    if(now.every(Boolean)&&!_doneSet.every(Boolean))setTimeout(confetti,250);}
  _doneSet=now;
  /* zjednodušení Dnes: pryč legenda dole */
  V.querySelectorAll("p,div").forEach(e=>{if(e.children.length<=4&&/^\s*nové\s*·\s*učím se\s*·\s*opakovat\s*$/.test(e.textContent))e.remove();});
};}

/* --- Předmět: jeden odznak místo tří čísel, přepínače okruhů až v režimu Upravit --- */
let DECKEDIT=false;
A["deck-edit"]=()=>{DECKEDIT=!DECKEDIT;const y=scrollY;render();scrollTo(0,y);};
{const _rd=renderDeck;renderDeck=function(){_rd();
  V.classList.toggle("deck-noedit",!DECKEDIT);
  V.querySelectorAll('[data-act="study-okr"]').forEach(b=>{const row=b.parentElement,n=row&&row.querySelector(".nums");if(!n)return;const o=+b.dataset.o,c=counts(sub,o),due=c.r+c.l;
    const lockd=!thDone(sub,o)&&cardsOf(sub,o).some(x=>stOf(x).s==="new");n.outerHTML=due?`<span class="okb r">${due}</span>`:c.n?`<span class="okb n">${c.n} nových</span>`:lockd?`<span class="okb n">teorie</span>`:`<span class="okb d">✓</span>`;});
  const h=[...V.querySelectorAll("h3")].find(x=>x.textContent==="Okruhy");if(h){h.classList.add("h3a");h.innerHTML=`Okruhy<button data-act="deck-edit">${DECKEDIT?"Hotovo":"Upravit"}</button>`;}
  const add=V.querySelector('.row [data-act="add-open"]');if(add)add.remove();
};}

/* --- Audio: místo 137 bublin výběr přes seznam, hlasy schované --- */
let AUV_OPEN=false;
A["au-vopen"]=()=>{AUV_OPEN=!AUV_OPEN;renderAudio();};
A["au-pick"]=()=>{const all=twOkrs(AU.subj).map(x=>x.o);const sel=new Set(AU.sel);
  const ov=document.createElement("div");ov.className="ov";ov.innerHTML=`<div class="sheet" role="dialog" aria-modal="true" aria-label="Okruhy do epizody"><div class="shh"><button class="btn ghost" data-x="0">Zrušit</button><h2>Okruhy</h2><button class="btn primary" data-x="1">Hotovo</button></div>
   <p class="small muted" style="margin:0 0 8px">Do jedné epizody nejvýš ${AU_MAX}. Pro poslech karet může být víc.</p><div class="okl" style="max-height:60svh">${all.map(o=>`<label><input type="checkbox" value="${o}" ${sel.has(o)?"checked":""}><span style="flex:1">${esc(okrTitle(o))}</span></label>`).join("")}</div></div>`;
  const close=()=>{ov.remove();document.body.style.overflow="";};
  ov.onclick=e=>{if(e.target===ov)return close();const b=e.target.closest("[data-x]");if(!b)return;if(b.dataset.x==="1"){AU.sel=[...ov.querySelectorAll("input:checked")].map(i=>+i.value).slice(0,30);}close();renderAudio();};
  document.body.appendChild(ov);document.body.style.overflow="hidden";};
{const _rAx=renderAudio;renderAudio=function(){_rAx();
  const chips=V.querySelector('[data-act="au-sel"]')&&V.querySelector('[data-act="au-sel"]').closest(".chips");
  if(chips){const names=AU.sel.slice(0,12).map(o=>`<span>${esc(okrTitle(o).replace(/^(\d+)\.\s*/,"$1. ").slice(0,38))}</span>`).join("");
    chips.outerHTML=`<div class="ausel">${names||`<span style="background:var(--fill);color:var(--muted)">Zatím nic – vyber rychle nahoře nebo ze seznamu</span>`}${AU.sel.length>12?`<span>+${AU.sel.length-12}</span>`:""}</div><button class="btn block" data-act="au-pick">Vybrat okruhy ze seznamu</button>`;}
  /* hlasy do rozbalovacího řádku */
  const vsel=V.querySelector("#auv,#auv1");const grp=vsel&&vsel.closest(".group");
  if(grp){const rows=[...grp.children].filter(el=>el.querySelector("#auv,#auv1,#auv2,#auv2c,[data-act='au-vtry'],[data-act='au-try']")||/český hlas|Nejkvalitnější hlasy/.test(el.textContent||""));
    rows.forEach(r=>r.classList.add("vrow"));grp.classList.toggle("vhide",!AUV_OPEN);
    if(rows.length){const nm=(AU_VOICES.find(v=>v[0]===AU.voice)||[0,""])[1];rows[0].insertAdjacentHTML("beforebegin",`<button class="cell" data-act="au-vopen" style="width:100%;border:0;background:none;font:inherit;color:inherit;text-align:left;cursor:pointer"><div class="grow"><div class="t">Hlas</div><div class="small muted">${AUV_OPEN?"Skrýt nastavení hlasu":esc(nm||"Nastavit hlasy")}</div></div><span class="chev" style="transform:rotate(${AUV_OPEN?90:0}deg);transition:transform .2s">›</span></button>`);}}
};}

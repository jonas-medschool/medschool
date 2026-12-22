/* ================= v33: obtažení nálezu na snímku, popis po ťuknutí, další nálezy, lišta s Klinikou ================= */
(function(){const st=document.createElement("style");st.textContent=`
.rv-wrap{text-align:center}
.rv-stage{position:relative;display:inline-block;max-width:100%;line-height:0;vertical-align:top}
.rv-wrap .rv-stage img{width:auto;max-width:100%;max-height:60vh;display:block}
.rv-stage img.medimg{margin:0}
svg.rv-ov{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;pointer-events:none}
svg.rv-ov ellipse{fill:transparent;stroke:#ffd23f;stroke-width:1.6;vector-effect:non-scaling-stroke;pointer-events:all;cursor:pointer;filter:drop-shadow(0 0 1.5px rgba(0,0,0,.9));stroke-dasharray:400;stroke-dashoffset:400;animation:rvdraw .9s ease-out forwards}
svg.rv-ov ellipse.v{stroke:#5ad1ff;stroke-dasharray:5 4;stroke-dashoffset:0;animation:rvfade .6s ease-out}
svg.rv-ov ellipse.on{stroke-width:2.6}
@keyframes rvdraw{to{stroke-dashoffset:0}}@keyframes rvfade{from{opacity:0}to{opacity:1}}
.rv-tip{position:absolute;left:6px;right:6px;max-height:38%;overflow:auto;background:rgba(8,10,14,.84);color:#f2f2f2;font:11.5px/1.38 var(--font,system-ui);padding:8px 30px 8px 10px;border-radius:10px;text-align:left;backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);z-index:2;box-shadow:0 4px 18px rgba(0,0,0,.4)}
.rv-tip.t{top:6px}.rv-tip.b{bottom:6px}
.rv-tip b{color:#ffd23f}.rv-tip.vv b{color:#5ad1ff}.rv-tip div+div{margin-top:3px}
.rv-tip .x{position:absolute;top:4px;right:6px;background:none;border:0;color:#bbb;font-size:18px;line-height:1;padding:2px 4px;cursor:pointer}
.rv-hint{font-size:12.5px;color:var(--muted);margin:-2px 2px 8px;display:flex;gap:12px;flex-wrap:wrap;align-items:center}
.rv-hint i{display:inline-block;width:18px;height:10px;border-radius:50%;border:1.6px solid #ffd23f;vertical-align:-1px;margin-right:5px}
.rv-hint i.v{border:1.6px dashed #5ad1ff}
.rv-full .rv-fst{position:absolute;left:0;top:0;transform-origin:0 0;line-height:0}
.rv-full .rv-fst img{position:static;width:100%;height:100%;transform:none!important}
.rv-full .rv-tip{position:fixed;left:12px;right:12px;top:calc(58px + env(safe-area-inset-top));bottom:auto;max-height:40vh;font-size:14px;max-width:560px;margin:0 auto}
.rad-vn{margin-top:8px;padding:8px 10px;border-left:3px solid #5ad1ff;background:color-mix(in srgb,#5ad1ff 8%,transparent);border-radius:6px;font-size:14px}
.msheet .mrow{display:flex;gap:14px;align-items:center;width:100%;text-align:left;padding:14px 12px;border-radius:14px;background:var(--surface);border:1px solid var(--line);margin-top:10px;cursor:pointer;color:inherit;font:inherit}
.msheet .mrow svg{width:26px;height:26px;flex:0 0 26px;stroke:var(--accent);fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.msheet .mrow b{display:block;font-size:16px}.msheet .mrow span{font-size:13px;color:var(--muted)}
`;document.head.appendChild(st);})();

/* --- overlay: obtažení nálezu --- */
function radEsc(s){return String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function radOverlay(img,marks,info){
  if(!img||!marks||!marks.length)return;
  let stg=img.parentElement;
  if(!stg||!stg.classList.contains("rv-stage")){stg=document.createElement("span");stg.className="rv-stage";img.parentNode.insertBefore(stg,img);stg.appendChild(img);}
  if(stg.querySelector("svg.rv-ov"))return;
  stg._mk=marks;stg._info=info;
  const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("class","rv-ov");svg.setAttribute("preserveAspectRatio","xMidYMid meet");
  /* souřadnice v pixelech obrázku + „meet“ = přesně jako object-fit:contain, sedí i při jiném poměru stran rámečku */
  const draw=()=>{const W=img.naturalWidth>2?img.naturalWidth:100,H=img.naturalWidth>2?img.naturalHeight:100,u=Math.min(W,H);
    svg.setAttribute("viewBox",`0 0 ${W} ${H}`);
    svg.innerHTML=marks.map((m,i)=>`<ellipse class="${m[4]==="v"?"v":"p"}" data-i="${i}" cx="${m[0]*W}" cy="${m[1]*H}" rx="${Math.max(u*.012,m[2]*W)}" ry="${Math.max(u*.012,m[3]*H)}" style="animation-delay:${i*.12}s"><title>${radEsc(m[4]==="v"?(m[5]||"Další nález"):(info&&info.dx)||"Nález")}</title></ellipse>`).join("");};
  draw();img.addEventListener("load",draw);
  stg.appendChild(svg);
}
function radTipHtml(m,info){
  if(m[4]==="v")return `<b>Další nález</b><div>${radEsc(m[5]||"")}</div>`;
  if(!info)return "";
  return `<b>${radEsc(info.dx)}</b>${info.kde?`<div>${info.kde}</div>`:""}${info.co?`<div style="opacity:.85">${info.co}</div>`:""}`;
}
function radShowTip(host,m,info,el){
  host.querySelectorAll(".rv-tip").forEach(t=>t.remove());
  host.querySelectorAll("ellipse.on").forEach(e=>e.classList.remove("on"));
  if(el&&el.classList.contains("on"))return;
  const t=document.createElement("div");t.className="rv-tip "+(m[1]>.55?"t":"b")+(m[4]==="v"?" vv":"");
  t.innerHTML=`<button class="x" aria-label="Zavřít">×</button>`+radTipHtml(m,info);
  host.appendChild(t);if(el)el.classList.add("on");
}
document.addEventListener("click",e=>{
  const x=e.target.closest&&e.target.closest(".rv-tip .x");
  if(x){e.preventDefault();e.stopPropagation();const h=x.closest(".rv-stage,.rv-full");x.parentElement.remove();h&&h.querySelectorAll("ellipse.on").forEach(q=>q.classList.remove("on"));return;}
  const el=e.target.closest&&e.target.closest("svg.rv-ov ellipse");if(!el)return;
  e.preventDefault();e.stopPropagation();
  const stg=el.closest(".rv-stage,.rv-fst");const full=el.closest(".rv-full");
  const mk=stg._mk||[],info=stg._info,m=mk[+el.dataset.i];if(!m)return;
  const wasOn=el.classList.contains("on");
  (full||stg).querySelectorAll(".rv-tip").forEach(t=>t.remove());(full||stg).querySelectorAll("ellipse.on").forEach(q=>q.classList.remove("on"));
  if(wasOn)return;
  radShowTip(full||stg,m,info,el);
},true);

/* --- fullscreen prohlížeč se značkami --- */
openViewer=function(src,alt,marks,info){
  const ov=document.createElement("div");ov.className="rv-full";
  ov.innerHTML=`<div class="rv-fst"><img alt="${esc(alt||"Snímek")}" draggable="false"></div><button class="btn close">Zavřít</button>
  <div class="bar"><button class="btn" data-z="1.4">+</button><button class="btn" data-z="0.7">−</button><button class="btn" data-z="0">Na střed</button>
  <label>Jas <input type="range" min="40" max="220" value="${RVF.b}" data-f="b"></label><label>Kontrast <input type="range" min="40" max="300" value="${RVF.c}" data-f="c"></label><button class="btn" data-inv="1">Invertovat</button>${marks&&marks.length?`<button class="btn" data-mk="1">Skrýt značky</button>`:""}</div>`;
  document.body.appendChild(ov);const stg=ov.querySelector(".rv-fst"),img=stg.querySelector("img");img.src=src;img.style.filter=rvFilter();
  if(marks&&marks.length){radOverlay(img,marks,info);const sv=stg.querySelector("svg.rv-ov");if(sv){stg.appendChild(sv);}stg._mk=marks;stg._info=info;}
  let s=1,x=0,y=0;const set=()=>{stg.style.transform=`translate(${x}px,${y}px) scale(${s})`;};
  const fit=()=>{const W=innerWidth,H=innerHeight-70,w=img.naturalWidth||W,h=img.naturalHeight||H;stg.style.width=w+"px";stg.style.height=h+"px";s=Math.min(W/w,H/h);x=(W-w*s)/2;y=(H-h*s)/2+8;set();};
  img.onload=fit;if(img.complete)fit();
  const zoomAt=(f,cx,cy)=>{const ns=Math.max(.2,Math.min(12,s*f));x=cx-(cx-x)*ns/s;y=cy-(cy-y)*ns/s;s=ns;set();};
  const P=new Map();let last=null,pd=0;
  ov.addEventListener("pointerdown",e=>{if(e.target.closest(".bar,.close,.rv-tip,ellipse"))return;ov.setPointerCapture(e.pointerId);P.set(e.pointerId,{x:e.clientX,y:e.clientY});if(P.size===2){const [a,b]=[...P.values()];pd=Math.hypot(a.x-b.x,a.y-b.y);}last={x:e.clientX,y:e.clientY};});
  ov.addEventListener("pointermove",e=>{if(!P.has(e.pointerId))return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(P.size===2){const [a,b]=[...P.values()],d=Math.hypot(a.x-b.x,a.y-b.y);if(pd){zoomAt(d/pd,(a.x+b.x)/2,(a.y+b.y)/2);}pd=d;return;}
    if(last){x+=e.clientX-last.x;y+=e.clientY-last.y;last={x:e.clientX,y:e.clientY};set();}});
  const up=e=>{P.delete(e.pointerId);if(P.size<2)pd=0;last=P.size?[...P.values()][0]:null;};ov.addEventListener("pointerup",up);ov.addEventListener("pointercancel",up);
  ov.addEventListener("wheel",e=>{e.preventDefault();zoomAt(e.deltaY<0?1.15:1/1.15,e.clientX,e.clientY);},{passive:false});
  ov.addEventListener("dblclick",e=>{if(e.target===img)zoomAt(2,e.clientX,e.clientY);});
  const kd=e=>{if(e.key==="Escape")close();};const close=()=>{ov.remove();removeEventListener("keydown",kd);};addEventListener("keydown",kd);
  ov.querySelector(".close").onclick=close;
  ov.querySelectorAll("[data-z]").forEach(b=>b.onclick=()=>{const z=+b.dataset.z;if(!z)fit();else zoomAt(z,innerWidth/2,innerHeight/2);});
  ov.querySelectorAll("[data-f]").forEach(r=>r.oninput=()=>{RVF[r.dataset.f]=+r.value;rvApply();});
  ov.querySelector("[data-inv]").onclick=()=>{RVF.inv=RVF.inv?0:1;rvApply();};
  const mb=ov.querySelector("[data-mk]");if(mb)mb.onclick=()=>{const sv=stg.querySelector("svg.rv-ov");if(!sv)return;const h=sv.style.display==="none";sv.style.display=h?"":"none";mb.textContent=h?"Skrýt značky":"Ukázat značky";ov.querySelectorAll(".rv-tip").forEach(t=>t.remove());};
};
/* klik na snímek → celá obrazovka i se značkami (předbíhá původní handler) */
document.addEventListener("click",e=>{
  const im=e.target.closest&&e.target.closest("img.medimg,.rv-wrap img");if(!im||im.closest(".rv-thumbs"))return;
  e.preventDefault();e.stopImmediatePropagation();
  const stg=im.closest(".rv-stage");openViewer(im.currentSrc||im.src,im.alt,stg&&stg.querySelector("svg.rv-ov")&&stg._mk,stg&&stg._info);
},true);

/* --- kvíz snímků: značky po odpovědi, další nálezy, oprava „Výsledek“ --- */
{const _rr=renderRad;renderRad=function(){
  if(RQ&&RQ.fin){radResult();return;}
  _rr();
  if(!RQ||!window.RADIO)return;const q=RQ,x=q.list[q.i];if(!x)return;const done=q.ans!==null;
  if(!done)return;
  const showAnn=q.ann&&x.ann,im=x.img[q.img]||x.img[0];
  const wrap=V.querySelector(".rv-wrap"),img=wrap&&wrap.querySelector("img");
  if(img&&!showAnn&&im.mk&&im.mk.length&&!q.nomk){
    radOverlay(img,im.mk,x);
    const has=t=>im.mk.some(m=>m[4]===t);
    const h=document.createElement("div");h.className="rv-hint";
    h.innerHTML=`${has("p")?`<span><i></i>nález</span>`:""}${has("v")?`<span><i class="v"></i>další věci na snímku</span>`:""}<span>Ťukni na obtaženou oblast pro popis.</span>`;
    wrap.after(h);
  }
  /* přepínač značek */
  const tools=V.querySelector(".rv-tools");
  if(tools&&!showAnn&&im.mk&&im.mk.length){const b=document.createElement("button");b.className="btn ghost";b.dataset.act="rad-mk";b.textContent=q.nomk?"Ukázat obtažení":"Skrýt obtažení";tools.appendChild(b);}
  /* další nálezy do vysvětlení */
  const ex=V.querySelector(".rad-ex");
  if(ex&&x.vn&&!ex.querySelector(".rad-vn-h")){const hs=[...ex.querySelectorAll("h4")];const pastH=hs.find(h=>/past/i.test(h.textContent));
    const blk=document.createElement("div");blk.innerHTML=`<h4 class="rad-vn-h">Další nálezy na snímku</h4><div>${x.vn}</div>`;
    const after=pastH&&pastH.nextElementSibling;if(after)after.after(...blk.childNodes);else ex.appendChild(blk);}
  /* jeden snímek z atlasu: místo „Výsledek“ dvě jasné volby */
  if(q.list.length===1){const nb=V.querySelector('[data-act="rad-next"]');if(nb){nb.textContent="Další snímek ze stejné oblasti";nb.dataset.act="rad-similar";
    const back=document.createElement("div");back.style.cssText="text-align:center;margin-top:6px";back.innerHTML=`<button class="btn ghost" data-act="rad-exit">Zpět na atlas</button>`;nb.parentElement.after(back);}}
};}
Object.assign(A,{
  "rv-full":()=>{const i=V.querySelector(".rv-wrap img");if(!i)return;const stg=i.closest(".rv-stage"),on=stg&&stg.querySelector("svg.rv-ov");openViewer(i.currentSrc||i.src,i.alt,on&&stg._mk,on&&stg._info);},
  "rad-mk":()=>{if(RQ){RQ.nomk=!RQ.nomk;render();}},
  "rad-next":()=>{const q=RQ;if(!q)return;if(q.i+1>=q.list.length){q.fin=true;render();window.scrollTo(0,0);return;}q.i++;q.ans=null;q.img=0;q.ann=false;q.opts=radOpts(q.list[q.i]);render();window.scrollTo(0,0);},
  "rad-similar":()=>{const x=RQ&&RQ.list[0];if(!x)return;S.rad=S.rad||{};const r=regOf(x);let p=RADIO.filter(y=>y.id!==x.id&&regOf(y)===r);const nw=p.filter(y=>!S.rad[y.id]);if(nw.length)p=nw;if(!p.length)p=RADIO.filter(y=>y.id!==x.id);radStart([p[Math.floor(Math.random()*p.length)]]);window.scrollTo(0,0);}
});
{const _ex=A["rad-exit"];A["rad-exit"]=d=>{if(RQ)RQ.fin=false;RQ=null;render();window.scrollTo(0,0);};}

/* --- kartičky se snímkem: po odhalení obtažení + další nálezy --- */
function medMarkCards(){
  if(!window.RADIO){if(document.querySelector(".card .a img, .card img.medimg[data-rad]")&&document.querySelector(".card .a"))radLoad(()=>medMarkCards());return;}
  document.querySelectorAll(".card").forEach(c=>{
    const a=c.querySelector(".a");if(!a)return;
    c.querySelectorAll("img.medimg[data-rimg]").forEach(img=>{
      const id=img.dataset.rad||img.dataset.rimg.split("_")[0],x=RADIO.find(r=>r.id===id);if(!x)return;
      const k=img.dataset.rimg,m=x.img.find(q=>q.s==="rad/"+k+".jpg");
      if(m&&m.mk&&m.mk.length)radOverlay(img,m.mk,x);
      if(x.vn&&!a.querySelector(".rad-vn")){const d=document.createElement("div");d.className="rad-vn";d.innerHTML=`<b>Další nálezy na snímku:</b> ${x.vn}`;const src=a.querySelector(".small.muted:last-child");if(src)src.before(d);else a.appendChild(d);}
    });
  });
}
new MutationObserver(()=>{if(document.querySelector(".card .a")&&document.querySelector(".card img.medimg[data-rimg]"))medMarkCards();}).observe(document.body,{childList:true,subtree:true});

/* --- spodní lišta: Studium, Testy, +, Klinika, Plán; Audio pod + --- */
ICON.cases='<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M12 7v10M9 9.5c1 .8 5 .8 6 0M8.5 12.5c1.2 1 5.8 1 7 0M9 15.5c1 .7 5 .7 6 0"/></svg>';
drawTabs=function(){const list=[["study","Studium"],["test","Testy"],["cases","Klinika"],["plan","Plán"]],b=([k,t])=>`<button data-act="tab" data-v="${k}" aria-current="${tab===k}">${ICON[k]}${t}</button>`;
  $("#tabs").innerHTML=list.slice(0,2).map(b).join("")+`<button class="tabadd" data-act="add-open" aria-label="Vytvořit" title="Vytvořit">${ICON.add}</button>`+list.slice(2).map(b).join("");};
{const _hl=hdrLead;hdrLead=function(){const h=_hl();return tab==="cases"?h.replace('title="Knihovna" aria-current="true"','title="Knihovna" aria-current="false"'):h;};window.hdrLead=hdrLead;}
{const _openAdd=openAdd;
A["add-open"]=()=>{if($("#mkov"))return;const ov=document.createElement("div");ov.className="ov";ov.id="mkov";
  ov.innerHTML=`<div class="sheet msheet" role="dialog" aria-modal="true" aria-label="Vytvořit"><div class="grab"></div><div class="shh"><span></span><h2>Vytvořit</h2><button class="btn ghost" data-x="1">Zavřít</button></div>
  <button class="mrow" data-m="card">${'<svg viewBox="0 0 24 24"><rect x="4" y="6" width="16" height="13" rx="2.5"/><path d="M7 3.5h10M12 9.5v6M9 12.5h6"/></svg>'}<div><b>Nová kartička</b><span>Ručně, z obrázku nebo z textu pomocí AI</span></div></button>
  <button class="mrow" data-m="audio">${ICON.audio}<div><b>Audio</b><span>Podcast k okruhům do auta, poslech karet</span></div></button></div>`;
  const close=()=>{ov.remove();document.body.style.overflow="";};
  ov.onclick=e=>{if(e.target===ov||e.target.closest("[data-x]"))return close();const b=e.target.closest("[data-m]");if(!b)return;close();
    if(b.dataset.m==="card")_openAdd();else{A.tab({v:"audio"});}};
  document.body.appendChild(ov);};}
try{casesMode="rad";}catch(e){}

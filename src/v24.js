/* ===== v24: Přidat kartu = velké + uprostřed spodní lišty; Medicína/Veterina jen v Nastavení ===== */
{const st=document.createElement("style");st.textContent=`
.tabbar{overflow:visible;align-items:center}
.tabbar button.tabadd{flex:0 0 52px;width:52px;height:52px;padding:0;margin:-20px 4px 0;border-radius:50%;background:var(--accent);color:var(--accent-ink);display:grid;place-items:center;box-shadow:0 8px 20px -6px color-mix(in srgb,var(--accent) 70%,transparent),0 0 0 5px var(--bg)}
.tabbar button.tabadd svg{width:26px;height:26px;margin:0;stroke-width:2.4}
.tabbar button.tabadd:active{transform:scale(.94)}
.trkset{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.trkset button{border:1px solid var(--line);background:var(--surface);color:var(--ink);border-radius:14px;padding:12px;font:600 15px var(--font);cursor:pointer;text-align:left}
.trkset button span{display:block;font-size:12px;color:var(--muted);font-weight:400;margin-top:2px}
.trkset button[aria-pressed="true"]{outline:2px solid var(--accent);outline-offset:1px}
`;document.head.appendChild(st);}
hdrBtns=function(){return `<div class="lta">${[["stats","Pokrok"],["more","Nastavení"]].map(([k,t])=>`<button class="hb" data-act="tab" data-v="${k}" aria-label="${t}" title="${t}" aria-current="${tab===k}">${ICON[k]}</button>`).join("")}</div>`;};
drawTabs=function(){const act=tab==="cases"?"lib":tab,b=([k,t])=>`<button data-act="tab" data-v="${k}" aria-current="${act===k}">${ICON[k]}${t}</button>`;
  const h=Math.ceil(TABS.length/2);
  $("#tabs").innerHTML=TABS.slice(0,h-(TABS.length%2?1:0)).map(b).join("")+`<button class="tabadd" data-act="add-open" aria-label="Přidat kartu" title="Přidat kartu">${ICON.add}</button>`+TABS.slice(h-(TABS.length%2?1:0)).map(b).join("");};
{const _rm=renderMore;renderMore=function(){_rm();const sk=V.querySelector(".skins");const html=`<h3>Obor</h3><div class="trkset">${[["med","Medicína","LF, státnice"],["vet","Veterina","FVL, 1. ročník"]].map(([k,n,d])=>`<button data-act="track" data-v="${k}" aria-pressed="${curTrack()===k}">${n}<span>${d}</span></button>`).join("")}</div>`;
  if(sk){const h=sk.previousElementSibling&&sk.previousElementSibling.tagName==="H3"?sk.previousElementSibling:sk;h.insertAdjacentHTML("beforebegin",html);}else{const h1=V.querySelector("h1");(h1&&(h1.closest(".lt")||h1)||V.firstChild).insertAdjacentHTML("afterend",html);}};}
A.track=(f=>d=>{f(d);if(tab==="more")render();})(A.track);

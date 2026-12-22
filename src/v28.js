/* ===== v28: Knihovna do záhlaví, spodní lišta 2 | + | 2, sdílené tlačítka záhlaví i pro aplikaci z GitHubu ===== */
function hdrLead(){return `<button class="hb" data-act="tab" data-v="lib" aria-label="Knihovna" title="Knihovna" aria-current="${tab==="lib"||tab==="cases"}">${ICON_LIB}</button><button class="hb" data-act="qs-open" aria-label="Nastavení učení" title="Učení: karty denně">${ICON_GAUGE}</button>`;}
window.hdrLead=hdrLead;
hdrBtns=function(){return `<div class="lta">${hdrLead()}${[["stats","Pokrok"],["more","Nastavení"]].map(([k,t])=>`<button class="hb" data-act="tab" data-v="${k}" aria-label="${t}" title="${t}" aria-current="${tab===k}">${ICON[k]}</button>`).join("")}</div>`;};
drawTabs=function(){const act=tab==="cases"?"lib":tab,list=TABS.filter(([k])=>k!=="lib"),h=Math.floor(list.length/2),b=([k,t])=>`<button data-act="tab" data-v="${k}" aria-current="${act===k}">${ICON[k]}${t}</button>`;
  $("#tabs").innerHTML=list.slice(0,h).map(b).join("")+`<button class="tabadd" data-act="add-open" aria-label="Přidat kartu" title="Přidat kartu">${ICON.add}</button>`+list.slice(h).map(b).join("");};
loadTxt=function(L){return L?`≈ <strong style="font-weight:700">${L.min} min denně</strong> · ${L.npd} nových + ~${L.rpd} opakování`:"";};
{const st=document.createElement("style");st.textContent=`.tabbar button.tabadd{margin:-20px 8px 0}.exam>span .small{font-size:12px!important;font-family:var(--font)!important;letter-spacing:0!important}.exam>span .small strong{font-size:14px}`;document.head.appendChild(st);}

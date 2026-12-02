/* Medschool – samostatná verze: nastavení AI, instalace, offline */
(function(){
  if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
  let installEvt=null;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installEvt=e;if(tab==="more")render();});
  const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent),standalone=matchMedia("(display-mode: standalone)").matches||navigator.standalone;
  const g=k=>{try{return localStorage.getItem(k)||"";}catch(e){return "";}},s=(k,v)=>{try{v?localStorage.setItem(k,v):localStorage.removeItem(k);}catch(e){}};
  const _rm=renderMore;
  renderMore=function(){_rm();
    const u=JSON.parse(g("ms_usage")||"{}"),key=g("ms_api_key");
    const html=`<h3>AI funkce</h3><div class="group">
      <label class="f"><span class="t">Jméno<small>zobrazí se v účtu</small></span><input type="text" id="ms-name" class="w" style="width:55%;text-align:left" value="${esc(g("ms_name"))}" placeholder="Jonáš"></label>
      <label class="f"><span class="t">Claude API klíč<small>${key?"uložen v tomto zařízení":"bez klíče fungují karty, testy, EKG a audio z hotových epizod"}</small></span><input type="password" id="ms-key" class="w" style="width:55%;text-align:left" value="${key?"••••••••":""}" placeholder="sk-ant-…" autocomplete="off"></label>
      ${key?`<div class="kv"><span>Dotazů na AI</span><b>${u.n||0}</b></div><div class="kv"><span>Spotřeba (tokeny vstup / výstup)</span><b>${(u.in||0).toLocaleString("cs-CZ")} / ${(u.out||0).toLocaleString("cs-CZ")}</b></div>`:""}
      <div class="cell" style="justify-content:flex-end;gap:8px">${key?`<button class="btn danger" data-act="ms-key-del">Smazat klíč</button>`:""}<button class="btn primary" data-act="ms-save">Uložit</button></div></div>
      <p class="small muted" style="margin:8px 4px 0">Klíč získáš na console.anthropic.com (API Keys). Platíš jen za skutečné použití. Klíč zůstává jen v tomto zařízení a posílá se pouze přímo do Anthropic.</p>
      <h3>Aplikace na ploše</h3><div class="group pad">${standalone?`<div>Aplikace běží z plochy. Funguje i bez internetu (kromě AI).</div>`:installEvt?`<div>Nainstaluj si Medschool jako aplikaci.</div><div style="margin-top:10px"><button class="btn primary" data-act="ms-install">Přidat na plochu</button></div>`:isIOS?`<div><b>iPhone:</b> v Safari klepni na tlačítko Sdílet a zvol „Přidat na plochu“.</div>`:`<div><b>Android:</b> v Chromu otevři menu ⋮ a zvol „Instalovat aplikaci“ nebo „Přidat na plochu“.</div>`}</div>
      <p class="small muted" style="margin:8px 4px 0">Pokrok se ukládá v zařízení. Pro přenos mezi telefonem a počítačem použij Zálohu níže, synchronizace přes účet přibude později.</p>`;
    const h=[...V.querySelectorAll("h3")].find(x=>x.textContent==="Synchronizace");if(h)h.insertAdjacentHTML("beforebegin",html);else V.insertAdjacentHTML("beforeend",html);
    [...V.querySelectorAll("h3")].forEach(x=>{if(x.textContent==="Synchronizace"){let n=x.nextElementSibling;x.remove();while(n&&n.tagName!=="H3"){const m=n.nextElementSibling;n.remove();n=m;}}});
  };
  Object.assign(A,{
    "ms-save":async()=>{const k=($("#ms-key")||{}).value||"",n=($("#ms-name")||{}).value||"";s("ms_name",n.trim());
      if(k&&!/^•+$/.test(k)){if(!/^sk-ant-/.test(k.trim())){toast("Klíč má začínat sk-ant-");return;}s("ms_api_key",k.trim());}
      SAMPLE=await claude.use("sample");try{ME=await (await claude.use("user")).me();}catch(e){}toast(g("ms_api_key")?"Uloženo, AI je zapnutá":"Uloženo");render();},
    "ms-key-del":async()=>{s("ms_api_key","");SAMPLE=null;toast("Klíč smazán");render();},
    "ms-install":async()=>{if(!installEvt)return;installEvt.prompt();try{await installEvt.userChoice;}catch(e){}installEvt=null;render();}
  });
})();

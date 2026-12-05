/* Medschool – samostatná verze: nastavení AI, instalace, offline */
(function(){
  if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).then(r=>{r.update().catch(()=>{});document.addEventListener("visibilitychange",()=>{if(!document.hidden)r.update().catch(()=>{});});}).catch(()=>{}));
    let reloaded=false;navigator.serviceWorker.addEventListener("controllerchange",()=>{if(reloaded)return;reloaded=true;if(!(tab==="study"&&page==="study"&&cur)&&!SIM&&!test&&!exam)location.reload();else toast("Nová verze připravena, projeví se po restartu aplikace");});}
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
/* --- účet a synchronizace --- */
(function(){
  const AU=window.MS_AUTH;if(!AU)return;
  let busy=false,msg="",mode=window.MS_JUST_CONFIRMED==="recovery"?"newpw":"login";
  if(window.MS_JUST_CONFIRMED&&window.MS_JUST_CONFIRMED!=="recovery")setTimeout(()=>{toast("E-mail potvrzen, jsi přihlášený");initCaps();},800);
  function accHtml(){
    if(!AU.enabled)return `<h3>Účet a synchronizace</h3><div class="group pad small muted">Synchronizace zatím není nastavená.</div>`;
    const u=AU.user;
    if(u&&mode!=="newpw")return `<h3>Účet a synchronizace</h3><div class="group"><div class="kv"><span>Přihlášen</span><b>${esc(u.email||"")}</b></div>
      <div class="kv"><span>Stav</span><b style="color:${syncState==="on"?"var(--good)":syncState==="err"?"var(--crit)":"var(--muted)"}">${syncState==="on"?"Synchronizováno":syncState==="err"?"Chyba":"Připojuji…"}</b></div>
      ${syncState==="err"&&syncMsg?`<div class="pad small" style="color:var(--crit);padding-top:0">${esc(syncMsg)}</div>`:""}
      <div class="cell" style="justify-content:flex-end;gap:8px"><button class="btn" data-act="acc-out">Odhlásit</button><button class="btn primary" data-act="acc-sync" ${busy?"disabled":""}>${busy?"Synchronizuji…":"Synchronizovat teď"}</button></div></div>
      <p class="small muted" style="margin:8px 4px 0">Pokrok, vlastní karty a historie hodnocení se ukládají k účtu a slučují mezi všemi zařízeními, kde jsi přihlášený.</p>`;
    if(mode==="newpw")return `<h3>Nové heslo</h3><div class="group"><label class="f"><span class="t">Nové heslo</span><input type="password" id="acc-pw" class="w" style="width:60%;text-align:left" autocomplete="new-password"></label>
      <div class="cell" style="justify-content:flex-end"><button class="btn primary" data-act="acc-newpw" ${busy?"disabled":""}>Uložit heslo</button></div></div>${msg?`<p class="small" style="margin:8px 4px 0">${esc(msg)}</p>`:""}`;
    return `<h3>Účet a synchronizace</h3><div class="group"><div class="pad small muted" style="padding-bottom:0">Přihlas se a pokrok se bude zálohovat a synchronizovat mezi telefonem, tabletem a počítačem.</div>
      <label class="f"><span class="t">E-mail</span><input type="email" id="acc-em" class="w" style="width:62%;text-align:left" autocomplete="email" inputmode="email" value="${esc(sessionStorage.getItem("ms_em")||"")}"></label>
      <label class="f"><span class="t">Heslo</span><input type="password" id="acc-pw" class="w" style="width:62%;text-align:left" autocomplete="current-password"></label>
      <div class="cell" style="justify-content:space-between;gap:8px;flex-wrap:wrap"><button class="btn ghost" data-act="acc-forgot" style="padding-left:0">Zapomenuté heslo</button><span class="row"><button class="btn" data-act="acc-up" ${busy?"disabled":""}>Vytvořit účet</button><button class="btn primary" data-act="acc-in" ${busy?"disabled":""}>${busy?"…":"Přihlásit"}</button></span></div></div>
      ${msg?`<p class="small" style="margin:8px 4px 0">${esc(msg)}</p>`:""}`;
  }
  const initial=()=>{const n=(localStorage.getItem("ms_name")||((AU.user||{}).email)||"").trim();return n?n[0].toUpperCase():"";};
  const PERSON='<svg viewBox="0 0 24 24" style="width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round"><circle cx="12" cy="8.5" r="3.5"/><path d="M5 20a7 7 0 0114 0"/></svg>';
  hdrBtns=function(){const i=AU.user?initial():"";return `<div class="lta">${(typeof trkHtml==="function"&&((tab==="study"&&page==="home")||(tab==="lib"&&!LIBY&&!LIBS)))?trkHtml():""}<button class="hb" data-act="add-open" aria-label="Přidat kartu" title="Přidat kartu">${ICON.add}</button><button class="hb" data-act="tab" data-v="stats" aria-label="Pokrok" title="Pokrok" aria-current="${tab==="stats"}">${ICON.stats}</button><button class="hb av ${AU.user?"in":""}" data-act="tab" data-v="account" aria-label="Můj účet" title="Můj účet" aria-current="${tab==="account"}">${i?`<span>${esc(i)}</span>`:PERSON}</button></div>`;};
  function renderAccount(){
    const u=AU.user,name=(localStorage.getItem("ms_name")||"").trim(),total=CARDS.length,learned=CARDS.filter(c=>stOf(c).s==="review").length;
    const st=!AU.enabled?"Synchronizace není nastavená":!u?"Nepřihlášený, pokrok jen v tomto zařízení":syncState==="on"?"Synchronizováno":syncState==="err"?"Chyba synchronizace":"Připojuji…";
    V.innerHTML=`<h1>Můj účet</h1>
    <div class="group"><div class="prof"><div class="avatar big">${u&&initial()?esc(initial()):PERSON}</div><div class="grow"><div class="pn">${esc(name||(u?u.email.split("@")[0]:"Host"))}</div>${u?`<div class="small muted">${esc(u.email)}</div>`:""}<div class="small" style="margin-top:3px;font-weight:600;color:${u&&syncState==="on"?"var(--good)":u&&syncState==="err"?"var(--crit)":"var(--muted)"}">${st}</div></div></div></div>
    ${u&&mode!=="newpw"?`${syncState==="err"&&syncMsg?`<p class="small" style="color:var(--crit);margin:8px 4px 0">${esc(syncMsg)}</p>`:""}
      <div class="group" style="margin-top:12px"><button class="cell" data-act="acc-sync" ${busy?"disabled":""}><div class="grow t" style="color:var(--accent)">${busy?"Synchronizuji…":"Synchronizovat teď"}</div></button></div>`:accForm()}
    <h3>Přehled</h3><div class="group"><div class="kv"><span>Tarif</span><b>Beta, zdarma</b></div><div class="kv"><span>Karet v aplikaci</span><b>${total}</b></div><div class="kv"><span>Naučeno</span><b>${learned}</b></div><div class="kv"><span>Hodnocení v historii</span><b>${(S.rev||[]).length}</b></div><div class="kv"><span>Moje karty</span><b>${(S.custom||[]).filter(x=>x.own).length}</b></div></div>
    <div class="group" style="margin-top:12px"><button class="cell" data-act="tab" data-v="more"><div class="grow t">Nastavení</div><div class="small muted">AI, vzhled, záloha</div><span class="chev">›</span></button></div>
    ${u?`<div class="group" style="margin-top:12px"><button class="cell" data-act="acc-out"><div class="grow t" style="color:var(--crit)">Odhlásit se</div></button></div>`:""}`;
    const em=$("#acc-em");if(em)em.oninput=e=>sessionStorage.setItem("ms_em",e.target.value);
  }
  function accForm(){
    if(!AU.enabled)return "";
    if(mode==="newpw")return `<h3>Nové heslo</h3><div class="group"><label class="f"><span class="t">Nové heslo</span><input type="password" id="acc-pw" class="w" style="width:60%;text-align:left" autocomplete="new-password"></label><div class="cell" style="justify-content:flex-end"><button class="btn primary" data-act="acc-newpw" ${busy?"disabled":""}>Uložit heslo</button></div></div>${msg?`<p class="small" style="margin:8px 4px 0">${esc(msg)}</p>`:""}`;
    return `<h3>Přihlášení</h3><div class="group"><div class="pad small muted" style="padding-bottom:0">Přihlas se a pokrok se bude zálohovat a synchronizovat mezi telefonem, tabletem a počítačem.</div>
      <label class="f"><span class="t">E-mail</span><input type="email" id="acc-em" class="w" style="width:62%;text-align:left" autocomplete="email" inputmode="email" value="${esc(sessionStorage.getItem("ms_em")||"")}"></label>
      <label class="f"><span class="t">Heslo</span><input type="password" id="acc-pw" class="w" style="width:62%;text-align:left" autocomplete="current-password"></label>
      <div class="cell" style="justify-content:space-between;gap:8px;flex-wrap:wrap"><button class="btn ghost" data-act="acc-forgot" style="padding-left:0">Zapomenuté heslo</button><span class="row"><button class="btn" data-act="acc-up" ${busy?"disabled":""}>Vytvořit účet</button><button class="btn primary" data-act="acc-in" ${busy?"disabled":""}>${busy?"…":"Přihlásit"}</button></span></div></div>
      ${msg?`<p class="small" style="margin:8px 4px 0">${esc(msg)}</p>`:""}`;
  }
  const _render=render;render=function(){if(tab==="account"){drawTabs();return renderAccount();}return _render();};
  const _rm2=renderMore;
  renderMore=function(){_rm2();
    [...V.querySelectorAll("h3")].forEach(x=>{if(x.textContent==="Můj účet"){const n=x.nextElementSibling;if(n&&n.classList.contains("group"))n.remove();x.remove();}});
    const h1=V.querySelector("h1,.lt");if(h1)h1.insertAdjacentHTML("afterend",`<div class="group" style="margin-bottom:6px"><button class="cell" data-act="tab" data-v="account"><div class="avatar">${AU.user&&initial()?esc(initial()):PERSON}</div><div class="grow"><div class="t" style="font-weight:600">${AU.user?esc((localStorage.getItem("ms_name")||"").trim()||AU.user.email):"Přihlásit se"}</div><div class="small muted">${AU.user?"Účet, synchronizace, přehled":"Záloha a synchronizace mezi zařízeními"}</div></div><span class="chev">›</span></button></div>`);};
  const vals=()=>[(($("#acc-em")||{}).value||"").trim(),($("#acc-pw")||{}).value||""];
  async function run(f){busy=true;msg="";render();try{await f();}catch(e){msg=(e&&e.message)||"Něco se nepovedlo.";}busy=false;render();}
  async function after(){tab="account";syncState="";await initCaps();try{ME=await (await claude.use("user")).me();}catch(e){}msg="";toast("Přihlášeno, pokrok se synchronizuje");}
  Object.assign(A,{
    "acc-in":()=>{const [e,p]=vals();if(!e||!p){msg="Vyplň e-mail a heslo.";render();return;}run(async()=>{await AU.signIn(e,p);await after();});},
    "acc-up":()=>{const [e,p]=vals();if(!e||p.length<6){msg="Vyplň e-mail a heslo (aspoň 6 znaků).";render();return;}run(async()=>{const r=await AU.signUp(e,p);if(r.confirm)msg="Poslali jsme ti potvrzovací e-mail. Klikni na odkaz v něm, otevře se aplikace a budeš přihlášený.";else await after();});},
    "acc-forgot":()=>{const [e]=vals();if(!e){msg="Napiš e-mail a pak klikni na Zapomenuté heslo.";render();return;}run(async()=>{await AU.recover(e);msg="Poslali jsme ti e-mail s odkazem pro nastavení nového hesla.";});},
    "acc-newpw":()=>{const p=($("#acc-pw")||{}).value||"";run(async()=>{await AU.setPassword(p);mode="login";await after();});},
    "acc-out":()=>{if(!confirm("Odhlásit? Pokrok zůstane i v tomto zařízení."))return;AU.signOut();syncCol=null;syncRef=null;syncState="off";render();},
    "acc-sync":()=>run(async()=>{if(!syncRef)await initCaps();else await pull();if(syncState==="err")throw new Error(syncMsg||"Synchronizace selhala.");toast("Synchronizováno");})
  });
  if(mode==="newpw")setTimeout(()=>{tab="account";render();},300);
  const _rh2=renderHome;
  renderHome=function(){_rh2();if(AU.enabled&&!AU.user&&!sessionStorage.getItem("ms_nolog")){const t=V.querySelector(".today");if(t)t.insertAdjacentHTML("beforebegin",`<button class="cell" style="background:var(--accent-soft);border-radius:16px;margin-bottom:12px" data-act="tab" data-v="account"><div class="grow"><div class="t" style="font-weight:600;color:var(--accent)">Přihlas se</div><div class="small muted">Pokrok se bude zálohovat a synchronizovat mezi zařízeními</div></div><span class="chev">›</span></button>`);}};
})();

try{render();}catch(e){}

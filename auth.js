/* Medschool – účet a synchronizace přes Supabase (přihlášení e-mailem a heslem) */
(function(){
  const C=window.MS_CONFIG||{},URL_=(C.supabaseUrl||"").replace(/\/$/,""),KEY=C.supabaseKey||"";
  const ON=!!(URL_&&KEY);window.MS_SYNC_READY=ON;
  const err=(code,message)=>Object.assign(new Error(message||code),{code});
  let sess=null;try{sess=JSON.parse(localStorage.getItem("ms_sess")||"null");}catch(e){}
  const saveSess=s=>{sess=s;try{s?localStorage.setItem("ms_sess",JSON.stringify(s)):localStorage.removeItem("ms_sess");}catch(e){}};
  const fromTok=j=>({at:j.access_token,rt:j.refresh_token,exp:Date.now()+((j.expires_in||3600)-60)*1000,user:j.user?{id:j.user.id,email:j.user.email}:(sess&&sess.user)});
  /* návrat z potvrzovacího e-mailu: tokeny v adrese za # */
  if(ON&&location.hash.includes("access_token=")){const h=new URLSearchParams(location.hash.slice(1));
    const at=h.get("access_token"),rt=h.get("refresh_token");if(at&&rt){try{const p=JSON.parse(atob(at.split(".")[1].replace(/-/g,"+").replace(/_/g,"/")));saveSess({at,rt,exp:Date.now()+((+h.get("expires_in")||3600)-60)*1000,user:{id:p.sub,email:p.email}});window.MS_JUST_CONFIRMED=h.get("type")||"signup";}catch(e){}}
    history.replaceState(null,"",location.pathname+location.search);}
  async function authCall(path,body){
    const r=await fetch(URL_+"/auth/v1/"+path,{method:"POST",headers:{"content-type":"application/json",apikey:KEY},body:JSON.stringify(body)});
    let j={};try{j=await r.json();}catch(e){}
    if(!r.ok){const m=String(j.msg||j.error_description||j.message||j.error||"");
      throw err("auth",/invalid login/i.test(m)?"Špatný e-mail nebo heslo.":/not confirmed/i.test(m)?"E-mail ještě není potvrzený, klikni na odkaz v e-mailu.":/already registered|already exists/i.test(m)?"Účet s tímto e-mailem už existuje, přihlas se.":/password/i.test(m)?"Heslo musí mít aspoň 6 znaků.":/rate/i.test(m)?"Příliš mnoho pokusů, zkus to za chvíli.":m||("Chyba "+r.status));}
    return j;
  }
  async function token(){
    if(!sess)throw err("auth","Nepřihlášen");
    if(Date.now()<sess.exp)return sess.at;
    try{saveSess(fromTok(await authCall("token?grant_type=refresh_token",{refresh_token:sess.rt})));}catch(e){if(!navigator.onLine)throw err("network","Bez připojení");saveSess(null);throw err("auth","Přihlášení vypršelo");}
    return sess.at;
  }
  async function rest(method,q,body,extra){
    let at=await token(),h={apikey:KEY,Authorization:"Bearer "+at,"content-type":"application/json",...(extra||{})};
    let r=await fetch(URL_+"/rest/v1/docs"+q,{method,headers:h,body:body?JSON.stringify(body):undefined});
    if(r.status===401){sess.exp=0;at=await token();h.Authorization="Bearer "+at;r=await fetch(URL_+"/rest/v1/docs"+q,{method,headers:h,body:body?JSON.stringify(body):undefined});}
    if(!r.ok){let t="";try{t=(await r.json()).message;}catch(e){}throw err("sync",t||("Chyba synchronizace "+r.status));}
    const t=await r.text();return t?JSON.parse(t):null;
  }
  const db={collection(){return {doc(k){return {
    async get(){const a=await rest("GET","?select=v&k=eq."+encodeURIComponent(k));return a&&a[0]?a[0].v:null;},
    async set(v){await rest("POST","?on_conflict=user_id,k",[{k,v,updated_at:new Date().toISOString()}],{Prefer:"resolution=merge-duplicates,return=minimal"});}
  };}};}};
  window.MS_AUTH={
    enabled:ON,
    get user(){return sess&&sess.user;},
    async signIn(email,pw){saveSess(fromTok(await authCall("token?grant_type=password",{email,password:pw})));return sess.user;},
    async signUp(email,pw){const j=await authCall("signup?redirect_to="+encodeURIComponent(location.origin+location.pathname),{email,password:pw});
      if(j.access_token){saveSess(fromTok(j));return {user:sess.user};}return {confirm:true};},
    async recover(email){await authCall("recover?redirect_to="+encodeURIComponent(location.origin+location.pathname),{email});},
    async setPassword(pw){const at=await token();const r=await fetch(URL_+"/auth/v1/user",{method:"PUT",headers:{"content-type":"application/json",apikey:KEY,Authorization:"Bearer "+at},body:JSON.stringify({password:pw})});if(!r.ok)throw err("auth","Heslo se nepodařilo změnit (aspoň 6 znaků).");},
    signOut(){saveSess(null);},
    db:()=>ON&&sess?db:null
  };
})();

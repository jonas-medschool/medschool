/* Medschool – samostatná verze: náhrada schopností Claude (AI, hlas, diktování, obrázky, uživatel) */
(function(){
  window.MS_STANDALONE=true;
  const LS=k=>{try{return localStorage.getItem(k)||"";}catch(e){return "";}};
  const MODELS={quick:"claude-haiku-5-5",default:"claude-sonnet-5-5",complex:"claude-sonnet-5-5"};
  const err=(code,message)=>Object.assign(new Error(message||code),{code});

  /* --- AI přes Anthropic API s vlastním klíčem --- */
  async function sample(input,opts){
    opts=opts||{};const key=LS("ms_api_key");if(!key)throw err("not_granted","Chybí API klíč");
    const messages=typeof input==="string"?[{role:"user",content:input}]:input;
    let r;
    try{r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",signal:opts.signal,headers:{"content-type":"application/json","x-api-key":key,"anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true"},
      body:JSON.stringify({model:LS("ms_model_"+(opts.modelTier||"default"))||MODELS[opts.modelTier||"default"]||MODELS.default,max_tokens:opts.maxTokens||8000,messages})});}
    catch(e){if(e&&e.name==="AbortError")throw e;throw err("network","Bez připojení k internetu");}
    if(r.status===429||r.status===529)throw err("rate_limited","AI je přetížená");
    if(r.status===401||r.status===403)throw err("not_granted","Neplatný API klíč");
    if(!r.ok){let t="";try{t=(await r.json()).error.message;}catch(e){}throw err("error",t||("Chyba "+r.status));}
    const j=await r.json(),text=(j.content||[]).filter(c=>c.type==="text").map(c=>c.text).join("");
    try{const u=JSON.parse(LS("ms_usage")||"{}");u.in=(u.in||0)+(j.usage?j.usage.input_tokens:0);u.out=(u.out||0)+(j.usage?j.usage.output_tokens:0);u.n=(u.n||0)+1;localStorage.setItem("ms_usage",JSON.stringify(u));}catch(e){}
    if(opts.onText)try{opts.onText({text,delta:text});}catch(e){}
    return {text,truncated:j.stop_reason==="max_tokens"};
  }
  sample.json=async(input,opts)=>{const r=await sample(input,opts);const t=r.text.trim().replace(/^```(?:json)?\s*|\s*```$/g,"");try{return JSON.parse(t);}catch(e){const m=t.match(/[\[{][\s\S]*[\]}]/);if(m)return JSON.parse(m[0]);throw err("error","Neplatná odpověď");}};
  sample.limits=async()=>({images:false});

  /* --- Hlas: syntéza řeči v telefonu (v27: nejlepší české hlasy, dva různé hlasy pro rozhovor, krátké věty, Chrome keepalive) --- */
  const SS=window.speechSynthesis;
  const FEM=/zuzana|iveta|vlasta|eli|katka|female|žena/i,MAL=/jakub|antonín|antonin|ond|male|muž/i;
  function vScore(v){let s=0;const n=v.name||"";if(/premium|enhanced|natural|neural|online|wavenet/i.test(n))s+=10;if(/google/i.test(n))s+=5;if(/siri/i.test(n))s+=6;if(v.localService===false)s+=2;if(/compact/i.test(n))s-=4;return s;}
  function csVoices(){return (SS?SS.getVoices():[]).filter(v=>/^cs/i.test(v.lang)).sort((a,b)=>vScore(b)-vScore(a));}
  function pickVoices(){const vs=csVoices(),pref=localStorage.getItem("ms_tts_v1"),pref2=localStorage.getItem("ms_tts_v2");
    let a=vs.find(v=>v.name===pref)||vs[0]||null;
    let b=vs.find(v=>v.name===pref2&&v!==a)||vs.find(v=>v!==a&&a&&((FEM.test(a.name)&&MAL.test(v.name))||(MAL.test(a.name)&&FEM.test(v.name))))||vs.find(v=>v!==a)||a;
    return {a,b,same:a===b};}
  const VOICE_PITCH={buttery:1,airy:1.12,glassy:1.06,rounded:.9};
  function sentences(t){const out=[];for(const p of String(t).split(/(?<=[.!?…])\s+/)){let s=p.trim();while(s.length>220){let k=s.lastIndexOf(", ",220);if(k<80)k=s.lastIndexOf(" ",220);if(k<40)k=220;out.push(s.slice(0,k+1));s=s.slice(k+1).trim();}if(s)out.push(s);}return out;}
  const tts=SS?(()=>{
    let stateCbs=[],lineCbs=[],rate=1,queue=null,paused=false,ka=null;
    const emit=(st,reason)=>stateCbs.forEach(f=>{try{f({state:st,reason});}catch(e){}});
    const keep=on=>{clearInterval(ka);ka=null;if(on&&/chrome/i.test(navigator.userAgent)&&!/android/i.test(navigator.userAgent))ka=setInterval(()=>{if(SS.speaking&&!paused){SS.pause();SS.resume();}},10000);};
    function speakLines(lines,opts){
      opts=opts||{};if(typeof lines==="string")lines=[{text:lines}];
      const flat=[];lines.forEach((L,li)=>sentences(L.text||"").forEach(t=>flat.push({...L,text:t,li})));
      return new Promise((res,rej)=>{
        SS.cancel();const my={cancelled:false,rej};queue=my;let i=0,lastLi=-1;const V=pickVoices();keep(true);
        const next=()=>{if(my.cancelled)return;if(i>=flat.length){if(queue===my){queue=null;keep(false);emit("idle","completed");}res();return;}
          const L=flat[i],u=new SpeechSynthesisUtterance(String(L.text||""));u.lang="cs-CZ";
          const vname=L.voice||opts.voice||"buttery",second=(vname==="airy"||vname==="rounded");
          const vv=second?V.b:V.a;if(vv)u.voice=vv;
          u.pitch=(V.same&&second)?1.18:(VOICE_PITCH[vname]&&V.same?VOICE_PITCH[vname]:1);u.rate=Math.max(.5,Math.min(2,(L.rate||opts.rate||rate)));
          u.onstart=()=>{if(L.li!==lastLi){lastLi=L.li;lineCbs.forEach(f=>{try{f({line:L.li,id:L.id});}catch(e){}});}};
          u.onend=()=>{i++;setTimeout(next,L.text.endsWith("?")?220:90);};u.onerror=e=>{if(e.error==="interrupted"||e.error==="canceled")return;i++;next();};
          SS.speak(u);};
        emit("speaking");next();
      });
    }
    return {speak:speakLines,add:speakLines,voices:()=>csVoices().map(v=>v.name),
      stop(){keep(false);if(queue){queue.cancelled=true;const q=queue;queue=null;SS.cancel();q.rej(err("stopped","Zastaveno"));}else SS.cancel();paused=false;emit("idle","viewer_stopped");},
      pause(){SS.pause();paused=true;emit("paused");},resume(){SS.resume();paused=false;emit("speaking");},
      setRate(r){rate=r;},onState(f){stateCbs.push(f);},onLine(f){lineCbs.push(f);},onPosition(){}};
  })():null;
  if(SS)SS.onvoiceschanged=()=>{};

  /* --- Diktování --- */
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  const dictation=SR?(()=>{let rec=null,fin=[],par=[],st=[];const emit=(s,reason)=>st.forEach(f=>f({state:s,reason}));
    return {start(){return new Promise((res,rej)=>{try{rec=new SR();rec.lang="cs-CZ";rec.continuous=true;rec.interimResults=true;
        rec.onresult=e=>{let p="";for(let k=e.resultIndex;k<e.results.length;k++){const r=e.results[k];if(r.isFinal)fin.forEach(f=>f({text:r[0].transcript.trim()}));else p+=r[0].transcript;}par.forEach(f=>f({text:p}));};
        rec.onerror=e=>{emit("idle",e.error);if(e.error==="not-allowed")rej(err("not_granted"));};rec.onend=()=>emit("idle","stopped");
        rec.onstart=()=>{emit("listening");res();};rec.start();}catch(e){rej(e);}});},
      stop(){return new Promise(r=>{if(!rec)return r();rec.onend=()=>{emit("idle","stopped");r();};try{rec.stop();}catch(e){r();}});},
      onFinal(f){fin.push(f);},onPartial(f){par.push(f);},onState(f){st.push(f);}};})():null;

  /* --- Obrázky: uloží se do zařízení jako zmenšený JPEG --- */
  const assets={upload:blob=>new Promise((res,rej)=>{const fr=new FileReader();fr.onload=()=>{const img=new Image();img.onload=()=>{const k=Math.min(1,1000/Math.max(img.width,img.height)),c=document.createElement("canvas");c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext("2d").drawImage(img,0,0,c.width,c.height);const url=c.toDataURL("image/jpeg",.8);res({id:"local",url,sizeBytes:url.length,contentType:"image/jpeg"});};img.onerror=()=>rej(err("error"));img.src=fr.result;};fr.onerror=()=>rej(err("error"));fr.readAsDataURL(blob);})};

  const AU_=()=>window.MS_AUTH||{};
  const user={me:async()=>({name:LS("ms_name")||((AU_().user||{}).email||"").split("@")[0]}),id:async()=>(AU_().user||{}).id||"local",isOwner:async()=>true,canEdit:async()=>true};
  const caps={sample:()=>LS("ms_api_key")?sample:null,tts:()=>tts,dictation:()=>dictation,assets:()=>assets,user:()=>user,db:()=>AU_().db?AU_().db():null};
  window.claude={use:name=>Promise.resolve(caps[name]?caps[name]():null)};
})();

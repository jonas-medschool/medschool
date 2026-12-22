/* ===== v26: Testy jako průvodce: 1 předmět → 2 okruhy → 3 jak zkoušet → start ===== */
let TW={sid:null,mode:"all",pick:[],open:false,typ:"mcq"};
{const st=document.createElement("style");st.textContent=`
.tw{margin-bottom:12px}
.tw .twh{display:flex;align-items:center;gap:10px;margin:18px 4px 8px}
.tw .num{width:24px;height:24px;border-radius:50%;background:var(--accent);color:var(--accent-ink);display:grid;place-items:center;font:700 13px var(--round);flex:none}
.tw .num.off{background:var(--fill);color:var(--muted)}
.tw .twh b{font-size:15px}.tw .twh .rt{margin-left:auto;font-size:13px;color:var(--muted)}
.tw .twh button{margin-left:auto;border:0;background:none;color:var(--accent);font:600 13px var(--font);cursor:pointer}
.typ{display:grid;gap:8px}
.typ button{display:flex;gap:12px;align-items:flex-start;text-align:left;border:1px solid var(--line);background:var(--surface);color:var(--ink);border-radius:14px;padding:12px 14px;font:inherit;cursor:pointer}
.typ button[aria-pressed="true"]{outline:2px solid var(--accent);outline-offset:1px}
.typ button[disabled]{opacity:.5;cursor:default}
.typ .t{font-weight:600}.typ .s{font-size:12.5px;color:var(--muted);margin-top:2px}
.okl{max-height:300px;overflow:auto;border-top:1px solid var(--line)}
.okl label{display:flex;gap:10px;align-items:center;padding:9px 14px;border-bottom:1px solid var(--line);font-size:14px;cursor:pointer}
.okl input{width:18px;height:18px;accent-color:var(--accent);flex:none}
`;document.head.appendChild(st);}
let _oSubj=null;function oSubj(o){if(!_oSubj){_oSubj={};for(const c of CARDS)if(_oSubj[c.note.o]==null)_oSubj[c.note.o]=c.subj;}return _oSubj[o];}
function twSubjects(){return trackSubjs().filter(s=>!s.deck&&CARDS.some(c=>c.subj===s.id)).map(s=>({s,cards:CARDS.filter(c=>c.subj===s.id).length,mcq:MCQ.filter(m=>oSubj(m.o)===s.id).length}));}
function twOkrs(sid){const m={};for(const c of CARDS){if(c.subj!==sid||S.off[c.note.o])continue;const b=m[c.note.o]||(m[c.note.o]={o:c.note.o,n:0,st:0});b.n++;if(stOf(c).s!=="new")b.st++;}
  const since=Date.now()-30*864e5,f={};for(const r of (S.rev||[])){if(r[0]<since||r[3]===0)continue;const c=cById(r[1]);if(!c||c.subj!==sid)continue;const x=f[c.note.o]||(f[c.note.o]={n:0,f:0});x.n++;if(r[2]===1)x.f++;}
  const mc={};MCQ.forEach(q=>{mc[q.o]=(mc[q.o]||0)+1;});
  return Object.values(m).sort((a,b)=>a.o-b.o).map(b=>({...b,q:mc[b.o]||0,weak:(f[b.o]&&f[b.o].n>=5&&f[b.o].f/f[b.o].n>=0.2)||(S.weakO&&S.weakO[b.o])}));}
function twSel(sid){const os=twOkrs(sid);if(TW.mode==="started")return os.filter(x=>x.st>0);if(TW.mode==="weak")return os.filter(x=>x.weak);if(TW.mode==="pick")return os.filter(x=>TW.pick.includes(x.o));return os;}
renderTestSetup=(f=>function(){
  if(TV)return f();
  const subs=twSubjects();if(!TW.sid&&subs.length===1)TW.sid=subs[0].s.id;
  const su=TW.sid&&subs.find(x=>x.s.id===TW.sid);
  let h=`<h1>Testy</h1>`;
  /* 1 předmět */
  h+=`<div class="tw"><div class="twh"><span class="num">1</span><b>Předmět</b>${su?`<button data-act="tw-sid" data-v="">Změnit</button>`:""}</div>`;
  if(!su){h+=`<div class="group">${subs.map(x=>`<button class="cell" data-act="tw-sid" data-v="${esc(x.s.id)}"><div class="grow"><div class="t">${esc(x.s.name)}</div><div class="small muted">${x.cards} karet${x.mcq?` · ${x.mcq} testových otázek`:""}</div></div><span class="chev">›</span></button>`).join("")||`<div class="cell"><div class="small muted">Nejdřív si přidej předmět do studia v Knihovně.</div></div>`}</div></div>`;}
  else{h+=`<div class="group"><div class="cell"><div class="grow"><div class="t">${esc(su.s.name)}</div><div class="small muted">${su.cards} karet${su.mcq?` · ${su.mcq} testových otázek`:" · zatím bez testových otázek"}</div></div></div></div></div>`;
    /* 2 okruhy */
    const all=twOkrs(su.s.id),sel=twSel(su.s.id),nq=sel.reduce((a,x)=>a+x.q,0),nc=sel.reduce((a,x)=>a+x.n,0);
    const seg=[["all","Všechny"],["started","Rozjeté"],["weak","Slabé"],["pick","Vybrat"]];
    h+=`<div class="tw"><div class="twh"><span class="num">2</span><b>Okruhy</b><span class="rt">${sel.length} z ${all.length}</span></div><div class="group"><div class="pad" style="padding-bottom:8px"><div class="seg">${seg.map(([k,t])=>`<button data-act="tw-mode" data-v="${k}" aria-pressed="${TW.mode===k}">${t}</button>`).join("")}</div>
     <div class="small muted" style="margin-top:8px">${TW.mode==="started"?"Okruhy, ze kterých už máš rozjeté karty.":TW.mode==="weak"?"Okruhy, kde za 30 dní často dáváš Znovu nebo ti nešla simulace.":TW.mode==="pick"?"Zaškrtni okruhy, nebo zadej rozsah.":"Celý předmět."} ${nc} karet${nq?` · ${nq} testových otázek`:""}</div></div>
     ${TW.mode==="pick"?`<div class="rgin" style="padding:0 14px"><span>Od</span><input type="number" id="tw-a" inputmode="numeric" value="${all[0]?all[0].o:1}"><span>do</span><input type="number" id="tw-b" inputmode="numeric" value="${all[0]?Math.min(all[0].o+4,all[all.length-1].o):5}"><button class="btn" data-act="tw-range">Označit</button>${TW.pick.length?`<button class="btn ghost" data-act="tw-clr">Nic</button>`:""}</div>
      <div class="okl">${all.map(x=>`<label><input type="checkbox" data-tw-o="${x.o}" ${TW.pick.includes(x.o)?"checked":""}><span style="flex:1">${esc(okrTitle(x.o))}</span><span class="small muted">${x.q?x.q+" ot.":""}${x.weak?" · slabé":""}</span></label>`).join("")}</div>`:""}</div></div>`;
    /* 3 typ */
    const typs=[["mcq","Test s výběrem odpovědi",nq?`${nq} otázek ve výběru, výsledek hned`:"K vybraným okruhům zatím nejsou otázky",!nq],["exam","Zkoušej mě","Odpovídáš vlastními slovy na otázky z karet"+(SAMPLE?", AI vyhodnotí":""),!nc],["sim","Simulace ústní zkoušky","3 vylosované otázky z předmětu, zkoušející se doptá a dá známku",false]];
    const want=TW.want||"mcq";TW.typ=typs.find(t=>t[0]===want)[3]?(typs.find(t=>!t[3])||typs[2])[0]:want;
    h+=`<div class="tw"><div class="twh"><span class="num">3</span><b>Jak tě mám zkoušet</b></div><div class="typ">${typs.map(([k,t,s,dis])=>`<button data-act="tw-typ" data-v="${k}" aria-pressed="${TW.typ===k}" ${dis?"disabled":""}><div><div class="t">${t}</div><div class="s">${s}</div></div></button>`).join("")}</div>
     ${!nq&&SAMPLE&&sel.length?`<button class="btn ghost block" style="margin-top:8px" data-act="tv" data-v="gen">Doplnit testové otázky pomocí AI</button>`:""}</div>`;
    /* 4 nastavení + start */
    if(TW.typ==="mcq"){const sg=(key,arr)=>`<div class="seg">${arr.map(([v,t])=>`<button data-act="tcfg" data-k="${key}" data-v="${v}" aria-pressed="${String(tcfg[key])===String(v)}">${t}</button>`).join("")}</div>`;
      h+=`<details class="tw twset"><summary class="twh" style="cursor:pointer;list-style:none"><span class="num">4</span><b>Nastavení</b><span class="rt">${tcfg.n||"všech"} otázek · ${{mix:"náhodně",weak:"chybné",fav:"oblíbené"}[tcfg.mode]||"náhodně"} · ${tcfg.time?tcfg.time+" min":"bez času"} ›</span></summary><div class="group"><label class="f"><span class="t">Počet otázek</span>${sg("n",[[10,"10"],[20,"20"],[40,"40"],[0,"Vše"]])}</label><label class="f"><span class="t">Výběr</span>${sg("mode",[["mix","Náhodně"],["weak","Chybné"],["fav","Oblíbené"]])}</label><label class="f"><span class="t">Čas</span>${sg("time",[[0,"Bez"],[15,"15 min"],[30,"30 min"]])}</label></div></details>
      <button class="btn primary block" data-act="tw-go" ${nq?"":"disabled"}>Začít test · ${Math.min(nq,tcfg.n||nq)} otázek</button>`;}
    else if(TW.typ==="exam")h+=`<button class="btn primary block" style="margin-top:6px" data-act="tw-go" ${nc?"":"disabled"}>Začít zkoušení</button>`;
    else h+=`<button class="btn primary block" style="margin-top:6px" data-act="tw-go">Pokračovat k simulaci</button>`;
  }
  let tried=0,okA=0,badA=0;MCQ.forEach(m=>{const r=S.mcq[m.id];if(r){tried++;okA+=r.ok;badA+=r.bad;}});
  const row=(v,t,s)=>`<button class="cell" data-act="tv" data-v="${v}"><div class="grow"><div class="t">${t}</div><div class="small muted">${s}</div></div><span class="chev">›</span></button>`;
  h+=`<h3>Další</h3><div class="group"><button class="cell" data-act="start-sim"><div class="grow"><div class="t">Test nanečisto</div><div class="small muted">40 otázek ze všech okruhů za 40 minut</div></div><span class="chev">›</span></button>
   ${row("stats","Úspěšnost podle okruhů",tried?Math.round(okA/(okA+badA||1)*100)+" % správně z "+tried+" zkoušených otázek":"Zatím bez pokusu")}
   ${row("gen","Doplnit otázky k okruhu","AI vytvoří 10 otázek z karet okruhu")}</div>`;
  V.innerHTML=h;
  {const d=V.querySelector(".twset");if(d){if(TW.setOpen)d.open=true;d.ontoggle=()=>{TW.setOpen=d.open;};}}
  V.querySelectorAll("[data-tw-o]").forEach(i=>i.onchange=()=>{const o=+i.dataset.twO,k=TW.pick.indexOf(o);if(i.checked&&k<0)TW.pick.push(o);if(!i.checked&&k>=0)TW.pick.splice(k,1);const y=window.scrollY;renderTestSetup();window.scrollTo(0,y);});
})(renderTestSetup);
{const _em=examMatch;examMatch=function(c){if(exam&&exam.os)return c.subj===exam.sid&&exam.os.has(c.note.o);return _em(c);};}
Object.assign(A,{
  "tw-sid":d=>{TW.sid=d.v||null;TW.mode="all";TW.pick=[];render();window.scrollTo(0,0);},
  "tw-mode":d=>{TW.mode=d.v;const y=window.scrollY;render();window.scrollTo(0,y);},
  "tw-typ":d=>{TW.want=d.v;TW.typ=d.v;const y=window.scrollY;render();window.scrollTo(0,y);},
  "tw-clr":()=>{TW.pick=[];const y=window.scrollY;render();window.scrollTo(0,y);},
  "tw-range":()=>{const a=+$("#tw-a").value,b=+$("#tw-b").value;TW.pick=twOkrs(TW.sid).map(x=>x.o).filter(o=>o>=Math.min(a,b)&&o<=Math.max(a,b));const y=window.scrollY;render();window.scrollTo(0,y);},
  "tw-go":()=>{const sel=twSel(TW.sid);
    if(TW.typ==="mcq"){tcfg.sel=sel.filter(x=>x.q).map(x=>x.o);startTest(false);return;}
    if(TW.typ==="exam"){exam={o:"",os:new Set(sel.map(x=>x.o)),sid:TW.sid,cur:null,n:0,ok:0,mid:0,no:0,seen:{},text:"",res:null,shown:false,busy:false,err:""};examNext();return;}
    TV="sim";render();window.scrollTo(0,0);const s=$("#sim-s");if(s)s.value=TW.sid;}
});

/* ===== v20: Hologram těla, Služba (denní úkoly + série se dny volna), hodnosti, pacient z urgentu ===== */
{const st=document.createElement("style");st.textContent=`
.holo{display:grid;grid-template-columns:132px 1fr;gap:16px;align-items:center}
.holo svg{width:132px;height:auto;display:block;overflow:visible}
.holo .org{cursor:pointer;transition:opacity .6s}
.holo .org.fade{animation:hflick 2.6s infinite}
@keyframes hflick{0%,100%{opacity:var(--o)}45%{opacity:calc(var(--o)*.35)}50%{opacity:var(--o)}55%{opacity:calc(var(--o)*.3)}}
@media (prefers-reduced-motion:reduce){.holo .org.fade{animation:none}}
.rank{font:700 12px var(--font);letter-spacing:.12em;text-transform:uppercase;color:var(--accent)}
.rankn{font:700 26px/1.1 var(--round);margin:2px 0 6px}
.hl{font-size:13px;color:var(--muted);line-height:1.4}.hl b{color:var(--ink)}
.shift .cell{gap:12px}
.shift .chk{width:22px!important;height:22px!important;min-width:0;min-height:0;padding:0;box-sizing:border-box;border-radius:50%;border:2px solid var(--line);flex:none;display:grid;place-items:center}
.shift .chk.on{background:var(--good);border-color:var(--good)}.shift .chk.on svg{display:block}.shift .chk svg{display:none}
.shh3{display:flex;justify-content:space-between;align-items:baseline}.shh3 span{font-size:12px;color:var(--muted);font-weight:500;letter-spacing:0;text-transform:none}
.urg .t{color:var(--crit)}
`;document.head.appendChild(st);}

/* --- mapa systémů --- */
const SYS=[
 {k:"brain",n:"Mozek a psychika"},{k:"eyes",n:"Oči"},{k:"ent",n:"Hlava a krk"},{k:"heart",n:"Srdce"},{k:"vess",n:"Cévy a tlak"},
 {k:"lung",n:"Plíce"},{k:"git",n:"Trávicí trubice"},{k:"liver",n:"Játra a slinivka"},{k:"meta",n:"Metabolismus a žlázy"},
 {k:"blood",n:"Krev"},{k:"kid",n:"Ledviny a vývodné cesty"},{k:"bone",n:"Kosti a klouby"},{k:"aura",n:"Ostatní obory"}];
function sysOfInterna(o){
  if(o>=6000){const q=o-6000;if(q===32)return "vess";if(q===34)return "heart";if(q>=35&&q<=59)return "lung";if(q===67)return "liver";if(q===92)return "meta";if(q>=105&&q<=112)return "blood";if(q===114)return "kid";return "aura";}
  if([11,14,27,29,30].includes(o))return "vess";
  if(o<=26)return "heart";if(o<=45)return "lung";if(o<=56)return "git";if(o<=70)return "liver";if(o<=84)return "meta";if(o<=103)return "blood";if(o<=118)return "kid";return "aura";
}
const SUBJ_SYS=[[/neuro|psychi/i,"brain"],[/oftal|oční|oko/i,"eyes"],[/otorin|ORL|stomat/i,"ent"],[/ortop|revma|traum|rehab|tělových/i,"bone"],[/urolog|nefro/i,"kid"],[/hemat/i,"blood"],[/kardio/i,"heart"],[/pneum/i,"lung"],[/gastro|hepat/i,"git"],[/endokr|diabet/i,"meta"]];
function sysOf(c,su){if(c.subj==="interna")return sysOfInterna(c.note.o);const n=su?su.name:"";for(const [re,k] of SUBJ_SYS)if(re.test(n))return k;return "aura";}
function cardR(c,td){const s=stOf(c);if(s.s==="new"||s.susp)return 0;const S0=s.S||Math.max(.5,s.ivl||.5),last=s.lrd!=null?s.lrd:(s.due-(s.ivl||0));return fR(Math.max(0,td-last),S0);}
function bodyStats(){
  const td=dayNum(Date.now()),subs=trackSubjs().filter(s=>!s.deck),sm={};subs.forEach(s=>sm[s.id]=s);
  const sy={},ok={};SYS.forEach(x=>sy[x.k]={n:0,R:0,st:0,due:0});
  for(const c of CARDS){const su=sm[c.subj];if(!su)continue;const st=stOf(c);if(st.susp)continue;
    const k=sysOf(c,su),b=sy[k],r=cardR(c,td);b.n++;b.R+=r;if(st.s!=="new"){b.st++;if((st.s==="review"&&st.due<=td)||((st.s==="learn"||st.s==="relearn")&&st.due<=Date.now()))b.due++;}
    const ko=c.subj+"|"+c.note.o,x=ok[ko]||(ok[ko]={n:0,st:0,R:0});x.n++;if(st.s!=="new"){x.st++;x.R+=r;}}
  let mast=0;for(const k in ok){const x=ok[k];if(x.st>=x.n*0.8&&x.st&&x.R/x.st>=0.85)mast++;}
  let N=0,RR=0;for(const k in sy){const b=sy[k];b.L=b.n?b.R/b.n:0;b.fade=b.st>0&&b.due>=Math.max(3,b.st*0.05);N+=b.n;RR+=b.R;}
  return {sy,mast,L:N?RR/N:0};
}
const RANKS=[["Medik",0],["Sekundář",10],["Atestace",40],["Primář",90]];
function rankOf(m){let i=0;RANKS.forEach((r,j)=>{if(m>=r[1])i=j;});return {i,name:RANKS[i][0],next:RANKS[i+1]||null};}

/* --- SVG hologram --- */
function holoSvg(B){
  const sy=B.sy,op=k=>(0.14+0.86*Math.min(1,Math.sqrt(sy[k].L))).toFixed(2),cls=k=>"org"+(sy[k].fade?" fade":"");
  const g=(k,inner)=>`<g class="${cls(k)}" data-act="holo-org" data-k="${k}" style="--o:${op(k)};opacity:${op(k)}">${inner}</g>`;
  const A="var(--accent)",I="var(--info)";
  return `<svg viewBox="0 0 120 270" role="img" aria-label="Hologram těla: čím víc umíš, tím víc svítí">
  <defs><filter id="hg" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
  ${g("aura",`<path d="M60 6c12 0 20 9 20 21s-6 19-9 22c0 4 2 6 8 8 12 3 20 8 22 20l4 60c1 6-6 8-8 2l-6-48-2 0 2 56 2 112c0 7-11 7-12 0l-8-100h-6l-8 100c-1 7-12 7-12 0l2-112 2-56h-2l-6 48c-2 6-9 4-8-2l4-60c2-12 10-17 22-20 6-2 8-4 8-8-3-3-9-10-9-22S48 6 60 6z" fill="none" stroke="${I}" stroke-width="1.2" stroke-dasharray="2 2.5"/>`)}
  ${g("bone",`<path d="M60 52v100M42 76l-8 64M78 76l8 64M52 150l-6 110M68 150l6 110M44 72h32" stroke="${I}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`)}
  ${g("blood",`<path d="M58 60c-6 20-14 30-20 70M62 60c6 20 14 30 20 70M57 150c-3 40-6 70-8 104M63 150c3 40 6 70 8 104" stroke="var(--crit)" stroke-width="1" fill="none" opacity=".9"/>`)}
  ${g("brain",`<path d="M47 22c0-9 6-14 13-14s13 5 13 14c0 4-2 7-5 8H52c-3-1-5-4-5-8z" fill="${A}" filter="url(#hg)"/>`)}
  ${g("eyes",`<circle cx="54" cy="35" r="2.2" fill="${A}" filter="url(#hg)"/><circle cx="66" cy="35" r="2.2" fill="${A}" filter="url(#hg)"/>`)}
  ${g("ent",`<circle cx="42" cy="32" r="2.4" fill="${A}"/><circle cx="78" cy="32" r="2.4" fill="${A}"/><rect x="57" y="44" width="6" height="10" rx="2" fill="${A}" filter="url(#hg)"/>`)}
  ${g("lung",`<path d="M55 64c-9 2-15 12-15 28 0 6 4 8 9 6l6-4zM65 64c9 2 15 12 15 28 0 6-4 8-9 6l-6-4z" fill="${A}" filter="url(#hg)"/>`)}
  ${g("heart",`<path d="M60 92c-6-6-12-1-10 5 2 5 10 10 10 10s8-5 10-10c2-6-4-11-10-5z" fill="var(--crit)" filter="url(#hg)"/>`)}
  ${g("vess",`<path d="M60 92V140M60 140l-8 14M60 140l8 14" stroke="var(--crit)" stroke-width="1.8" fill="none" filter="url(#hg)"/>`)}
  ${g("liver",`<path d="M46 106c8-3 18-2 22 2-2 6-10 9-22 8-3-3-3-7 0-10z" fill="${A}" filter="url(#hg)"/>`)}
  ${g("meta",`<path d="M56 48h8M58 120h14" stroke="${A}" stroke-width="3" stroke-linecap="round" filter="url(#hg)"/>`)}
  ${g("git",`<path d="M66 108c5 0 7 4 4 7M48 126c8-3 16 3 24 0M48 134c8 3 16-3 24 0M50 142c6 2 14 2 20 0" stroke="${A}" stroke-width="2.2" fill="none" stroke-linecap="round" filter="url(#hg)"/>`)}
  ${g("kid",`<ellipse cx="47" cy="120" rx="3.5" ry="6" fill="${A}" filter="url(#hg)"/><ellipse cx="73" cy="120" rx="3.5" ry="6" fill="${A}" filter="url(#hg)"/>`)}
  </svg>`;
}

/* --- Služba --- */
const CHK=`<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.5" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;
function sumCounts(){let n=0,l=0,r=0;for(const s of trackSubjs()){const c=counts(s.id);n+=c.n;l+=c.l;r+=c.r;}return {n,l,r};}
function revDoneToday(){let r=0,n=0;for(const s of trackSubjs()){const L=subjLog(s.id);r+=L.r;n+=L.n;}return {r,n};}
function shiftToday(){
  S.shift=S.shift||{};const td=dayNum(Date.now());let sh=S.shift[td];
  if(!sh){const c=sumCounts(),dn=revDoneToday(),t=[];
    t.push({k:"rev",n:c.r+c.l+dn.r});
    const nx=gateOn()?trackSubjs().map(s=>[s,nextOkr(s.id)]).find(([,x])=>x):null;
    if(nx)t.push({k:"th",sid:nx[0].id,o:nx[1].o});else if(c.n)t.push({k:"new",n:c.n+dn.n});
    if(mixAvail()>=2)t.push({k:"mix"});else if(!nx&&!c.n)t.push({k:"new",n:0});
    sh=S.shift[td]={t};const keys=Object.keys(S.shift).map(Number).sort((a,b)=>a-b);while(keys.length>120)delete S.shift[keys.shift()];save();}
  if(!sh.done&&!sh.t.some(x=>x.k==="mix")&&sh.t.length<3&&mixAvail()>=2){sh.t.push({k:"mix"});save();}
  return sh;
}
function taskInfo(x){
  const td=dayNum(Date.now()),c=sumCounts(),dn=revDoneToday();
  if(x.k==="rev"){const left=c.r+c.l,done=!left||dn.r>=x.n;return {done,t:"Opakování",s:x.n?`${Math.min(dn.r,x.n)} z ${x.n} · zbývá ${left}`:"Dnes nic k opakování",act:left?`data-act="go"`:""};}
  if(x.k==="th"){const th=S.th&&S.th[thKey(x.sid,x.o)],done=!!(th&&!th.auto);const su=subjOf(x.sid);return {done,t:"Nový okruh: "+okrTitle(x.o),s:done?"Teorie hotová, karty odemčené":`${su?su.name+" · ":""}předtest, výcuc, otázky`,act:done?`data-act="open-deck" data-id="${esc(x.sid)}"`:`data-act="th-open" data-sid="${esc(x.sid)}" data-o="${x.o}"`};}
  if(x.k==="new"){const done=!c.n;return {done,t:"Nové karty",s:done?(dn.n?`${dn.n} nových dnes`:"Nic nového k dispozici"):`${dn.n} hotovo · zbývá ${c.n}`,act:c.n?`data-act="go"`:""};}
  if(x.k==="mix"){const done=(S.mixH||[]).some(h=>dayNum(h[0])===td);return {done,t:"Míchaný trénink",s:done?"Odsloužen":"20 otázek napříč okruhy",act:`data-act="mix-go" data-n="20"`};}
  return {done:true,t:"",s:""};
}
function shiftStreak(){
  const td=dayNum(Date.now()),sh=S.shift||{},days=Object.keys(sh).map(Number).filter(d=>sh[d].done);if(!days.length)return {cur:0,tok:0};
  let d=Math.min(...days),cur=0,tok=0,run=0;
  for(;d<=td;d++){const x=sh[d];if(x&&x.urg&&x.urg.ok)tok=Math.min(2,tok+1);
    if(x&&x.done){cur++;run++;if(run%7===0)tok=Math.min(2,tok+1);}
    else if(d<td){if(tok>0)tok--;else{cur=0;run=0;}}}
  return {cur,tok};
}
function urgCandidate(){
  const studied=new Set();for(const c of CARDS){if(c.subj==="interna"&&stOf(c).s!=="new")studied.add(c.note.o);}
  const pool=CASES.map((c,i)=>[c,i]).filter(([c])=>studied.has(c.o)&&!S.cases[c.id]);return pool.length?pool[Math.floor(Math.random()*pool.length)]:null;
}
function shiftHtml(){
  if(!S.shift||!S.shift[dayNum(Date.now())])shiftToday();
  const sh=shiftToday(),inf=sh.t.map(taskInfo),all=inf.every(x=>x.done);
  if(all&&!sh.done){sh.done=Date.now();if(Math.random()<0.4&&curTrack()==="med"){const u=urgCandidate();if(u)sh.urg={id:u[0].id,t:Date.now()};}save();setTimeout(()=>toast("Služba odsloužena 🎉"),300);}
  if(sh.urg&&!sh.urg.ok&&S.cases[sh.urg.id]&&S.cases[sh.urg.id].t>=sh.urg.t){sh.urg.ok=1;save();}
  const k=shiftStreak(),n=inf.filter(x=>x.done).length;
  let urg="";if(sh.urg){const i=CASES.findIndex(c=>c.id===sh.urg.id),c=CASES[i];if(c)urg=`<button class="cell urg" ${sh.urg.ok?"":`data-act="urg-open" data-i="${i}"`}><span class="chk ${sh.urg.ok?"on":""}" style="border-color:var(--crit)">${CHK}</span><div class="grow"><div class="t">Pacient z urgentu</div><div class="small muted">${esc(c.t)} · ${sh.urg.ok?"vyřešeno, +1 den volna":"bonus: +1 den volna"}</div></div>${sh.urg.ok?"":`<span class="chev">›</span>`}</button>`;}
  return `<h3 class="shh3">Služba ${n}/${inf.length}<span>${k.cur} ${pl(k.cur,"služba","služby","služeb")} v řadě${k.tok?` · volno ${k.tok}×`:""}</span></h3>
  <div class="group shift">${inf.map(x=>`<button class="cell" ${x.done?"":x.act}><span class="chk ${x.done?"on":""}">${CHK}</span><div class="grow"><div class="t" style="${x.done?"color:var(--muted)":""}">${esc(x.t)}</div><div class="small muted">${x.s}</div></div>${x.done||!x.act?"":`<span class="chev">›</span>`}</button>`).join("")}${urg}</div>
  ${all&&!sh.urg?`<p class="small muted" style="margin:6px 4px 0">Odslouženo. Za každých 7 služeb v řadě dostaneš den volna, který podrží sérii.</p>`:""}`;
}
Object.assign(A,{
  "urg-open":d=>{tab="cases";render();A["open-case"]({i:d.i});},
  "holo-org":d=>{const B=bodyStats(),b=B.sy[d.k],s=SYS.find(x=>x.k===d.k);toast(`${s.n}: svítí ${Math.round(b.L*100)} %${b.n?` · ${b.st}/${b.n} karet rozjeto`:" · zatím bez karet"}${b.fade?` · bledne, ${b.due} k opakování`:""}`);}
});

/* --- Dnes: hologram místo kroužků, Služba místo samostatných dlaždic --- */
{const _rh=renderHome;renderHome=function(){_rh();
  /* úkoly přesunuté do Služby */
  V.querySelectorAll('.go ~ .thnext').forEach(e=>e.remove());
  const B=bodyStats(),R=rankOf(B.mast),today=V.querySelector(".today");
  if(today&&curTrack()==="med"){
    const fading=SYS.filter(x=>B.sy[x.k].fade).sort((a,b)=>B.sy[b.k].due-B.sy[a.k].due)[0];
    today.className="today holo";
    today.innerHTML=`${holoSvg(B)}<div><div class="rank">Hodnost</div><div class="rankn">${R.name}</div>
    ${R.next?`<div class="meter" style="margin:0 0 4px"><i style="width:${Math.min(100,(B.mast-RANKS[R.i][1])/(R.next[1]-RANKS[R.i][1])*100)}%;background:var(--accent)"></i></div><div class="hl">${B.mast} zvládnutých okruhů · <b>${R.next[1]-B.mast}</b> do hodnosti ${R.next[0]}</div>`:`<div class="hl">${B.mast} zvládnutých okruhů</div>`}
    <div class="hl" style="margin-top:8px">Tělo svítí na <b>${Math.round(B.L*100)} %</b></div>
    ${fading?`<div class="hl" style="margin-top:2px;color:var(--warn)">Bledne: ${fading.n.toLowerCase()}</div>`:""}</div>`;
  }
  const go=V.querySelector(".go");if(go)go.insertAdjacentHTML("afterend",shiftHtml());
};}

/* ===== v23: statistiky jako v Anki: čas na kartu, tlačítka, retence mladé/zralé, denní doba, nejtěžší karty ===== */
let TIMER={id:null,t:0},_hidAt=0;
document.addEventListener("visibilitychange",()=>{if(document.hidden)_hidAt=Date.now();else if(_hidAt&&TIMER.id){TIMER.t+=Date.now()-_hidAt;_hidAt=0;}});
function timerStart(id){if(TIMER.id!==id)TIMER={id,t:Date.now()};}
{const _rc=renderCard;renderCard=function(){const r=_rc.apply(this,arguments);if(typeof cur!=="undefined"&&cur)timerStart(cur.id);return r;};}
{const _rmx=renderMix;renderMix=function(){_rmx();if(MIX&&MIX.q[MIX.i])timerStart(MIX.q[MIX.i].id);};}
{const _ag=applyGrade;applyGrade=function(c,g,sid){const ns=_ag(c,g,sid);
  if(TIMER.id===c.id&&TIMER.t){const ms=Math.min(60000,Math.max(300,Date.now()-TIMER.t)),last=S.rev[S.rev.length-1];
    if(last&&last[1]===c.id){last[6]=ms;}const L=dayLog();L.ms=(L.ms||0)+ms;L.mc=(L.mc||0)+1;save();}
  TIMER={id:null,t:0};return ns;};}
{const st=document.createElement("style");st.textContent=`
.sbar{display:flex;height:10px;border-radius:5px;overflow:hidden;background:var(--fill);margin:6px 0 4px}.sbar i{display:block;height:100%}
.sleg{display:flex;gap:10px;flex-wrap:wrap;font-size:11.5px;color:var(--muted)}.sleg b{color:var(--ink);font-weight:600}
.sleg i{display:inline-block;width:8px;height:8px;border-radius:2px;margin-right:4px;vertical-align:0}
.mbars{display:flex;align-items:flex-end;gap:3px;height:70px;margin-top:8px}.mbars div{flex:1;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;height:100%}
.mbars i{display:block;width:100%;background:var(--accent);border-radius:3px 3px 0 0;min-height:2px}.mbars i.z{background:var(--fill)}
.mbars span{font-size:9px;color:var(--muted);margin-top:3px}
.sgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;text-align:center}.sgrid b{display:block;font:700 20px var(--round)}.sgrid span{font-size:11px;color:var(--muted)}
`;document.head.appendChild(st);}
const fmtS=ms=>ms==null?"–":ms<10000?(ms/1000).toFixed(1).replace(".",",")+" s":Math.round(ms/1000)+" s";
const fmtM=ms=>{const m=Math.round(ms/6e4);return m<60?m+" min":Math.floor(m/60)+" h "+(m%60)+" min";};
function ankiStats(){
  const now=Date.now(),td=dayNum(now),since=now-30*864e5,trk=new Set(trackSubjs().map(s=>s.id));
  const rev=(S.rev||[]).filter(r=>{const c=cById(r[1]);return c&&trk.has(c.subj);});
  const r30=rev.filter(r=>r[0]>=since),timed=r30.filter(r=>r[6]>0).map(r=>r[6]).sort((a,b)=>a-b);
  const avg=timed.length?timed.reduce((a,b)=>a+b,0)/timed.length:null,med=timed.length?timed[Math.floor(timed.length/2)]:null;
  const dayMs=d=>(S.log[d]||{}).ms||0,wk=[0,1,2,3,4,5,6].reduce((a,i)=>a+dayMs(td-i),0);
  const days14=[];for(let i=13;i>=0;i--)days14.push([td-i,dayMs(td-i)]);
  const btn={0:[0,0,0,0],1:[0,0,0,0],2:[0,0,0,0]};for(const r of r30){const k=r[3]===0?0:r[3]===2?2:1;btn[k][r[2]-1]++;}
  const ret={y:[0,0],m:[0,0]};for(const r of r30){if(r[3]!==2)continue;const b=r[4]>=21?ret.m:ret.y;b[0]++;if(r[2]>1)b[1]++;}
  const parts=[["Ráno","5–11",5,11],["Odpoledne","11–17",11,17],["Večer","17–22",17,22],["Noc","22–5",22,29]].map(p=>({n:p[0],h:p[1],a:p[2],b:p[3],c:0,ok:0}));
  for(const r of r30){if(r[3]===0)continue;let h=new Date(r[0]).getHours();if(h<5)h+=24;const p=parts.find(p=>h>=p.a&&h<p.b);if(p){p.c++;if(r[2]>1)p.ok++;}}
  const fails={};for(const r of rev){if(r[2]===1&&r[3]!==0)fails[r[1]]=(fails[r[1]]||0)+1;}
  const slow={};for(const r of r30){if(r[6]>0){const s=slow[r[1]]||(slow[r[1]]={t:0,n:0});s.t+=r[6];s.n++;}}
  const hard=Object.entries(fails).sort((a,b)=>b[1]-a[1]).slice(0,8).map(([id,n])=>[cById(id),n]).filter(x=>x[0]);
  const slowL=Object.entries(slow).filter(([,s])=>s.n>=2).map(([id,s])=>[cById(id),s.t/s.n]).filter(x=>x[0]).sort((a,b)=>b[1]-a[1]).slice(0,5);
  return {avg,med,nT:timed.length,today:dayMs(td),todayC:(S.log[td]||{}).mc||0,wk,days14,btn,ret,parts,hard,slowL};
}
function statsExtraHtml(){
  const A_=ankiStats(),BC=["var(--crit)","var(--warn)","var(--good)","var(--info)"],BN=["Znovu","Těžké","Dobře","Snadné"];
  const mx=Math.max(1,...A_.days14.map(x=>x[1]));
  const bars=A_.days14.map(([d,ms])=>`<div title="${hmDate(d)}: ${fmtM(ms)}"><i class="${ms?"":"z"}" style="height:${Math.max(3,ms/mx*100)}%"></i><span>${new Date(d*DAY+12*36e5).getUTCDate()}</span></div>`).join("");
  const btnRow=(t,a)=>{const n=a.reduce((x,y)=>x+y,0);if(!n)return `<div class="cell" style="display:block"><div class="t">${t}</div><div class="small muted">zatím bez dat</div></div>`;
    return `<div class="cell" style="display:block"><div class="t">${t} <span class="small muted">· ${n}</span></div><div class="sbar">${a.map((v,i)=>v?`<i style="width:${v/n*100}%;background:${BC[i]}"></i>`:"").join("")}</div><div class="sleg">${a.map((v,i)=>`<span><i style="background:${BC[i]}"></i>${BN[i]} <b>${Math.round(v/n*100)} %</b></span>`).join("")}</div></div>`;};
  const pc=b=>b[0]?Math.round(b[1]/b[0]*100)+" %":"–";
  const bestP=A_.parts.filter(p=>p.c>=20).sort((a,b)=>b.ok/b.c-a.ok/a.c)[0];
  return `<h3>Čas</h3><div class="group pad">
  <div class="sgrid"><div><b>${fmtS(A_.avg)}</b><span>průměr na kartu</span></div><div><b>${fmtS(A_.med)}</b><span>medián</span></div><div><b>${fmtM(A_.today)}</b><span>dnes</span></div></div>
  <div class="mbars">${bars}</div>
  <p class="small muted" style="margin:8px 0 0">Za 7 dní ${fmtM(A_.wk)}. ${A_.nT?`Průměr z ${A_.nT} karet za 30 dní.`:"Čas se měří od teď, jedna karta max 60 s (pauza se nepočítá)."}</p></div>
  <h3>Tlačítka, 30 dní</h3><div class="group">${btnRow("Nové karty",A_.btn[0])}${btnRow("Učení a znovu učení",A_.btn[1])}${btnRow("Opakování",A_.btn[2])}</div>
  <h3>Retence</h3><div class="group pad"><div class="sgrid" style="grid-template-columns:repeat(2,minmax(0,1fr))"><div><b>${pc(A_.ret.y)}</b><span>mladé karty (do 21 dní) · ${A_.ret.y[0]}</span></div><div><b>${pc(A_.ret.m)}</b><span>zralé karty · ${A_.ret.m[0]}</span></div></div>
  <p class="small muted" style="margin:10px 0 0">Podíl opakování bez „Znovu“. Cíl FSRS je ${presetOf(sub||"interna").ret||90} %. Výrazně víc = zbytečně časté opakování, výrazně míň = intervaly jsou na tebe moc dlouhé.</p></div>
  <h3>Denní doba</h3><div class="group">${A_.parts.map(p=>`<div class="cell"><div class="grow"><div class="t">${p.n} <span class="small muted">${p.h} h</span></div><div class="small muted">${p.c} opakování</div></div><span class="nums">${p.c?Math.round(p.ok/p.c*100)+" %":"–"}</span></div>`).join("")}</div>
  ${bestP?`<p class="small muted" style="margin:6px 4px 0">Nejlíp si vybavuješ: <b>${bestP.n.toLowerCase()}</b>.</p>`:""}
  ${A_.hard.length?`<h3>Nejčastěji zapomínané</h3><div class="group">${A_.hard.map(([c,n])=>`<button class="cell" data-act="th-open" data-sid="${esc(c.subj)}" data-o="${c.note.o}"><div class="grow"><div class="t" style="font-size:14px">${plain(c.note.q).slice(0,90)}</div><div class="small muted">${n}× Znovu · ${esc(okrTitle(c.note.o))}</div></div><span class="chev">›</span></button>`).join("")}</div><p class="small muted" style="margin:6px 4px 0">Klepnutím otevřeš teorii okruhu. Když se karta pořád vrací, často pomůže ji rozdělit na dvě jednodušší.</p>`:""}
  ${A_.slowL.length?`<h3>Nejpomalejší karty</h3><div class="group">${A_.slowL.map(([c,ms])=>`<div class="cell"><div class="grow"><div class="t" style="font-size:14px">${plain(c.note.q).slice(0,90)}</div><div class="small muted">${esc(okrTitle(c.note.o))}</div></div><span class="nums">${fmtS(ms)}</span></div>`).join("")}</div>`:""}`;
}
{const _rst=renderStats;renderStats=function(){_rst();const hb=$("#hmbox");const anchor=hb||V.lastElementChild;if(anchor)anchor.insertAdjacentHTML("afterend",statsExtraHtml());};}

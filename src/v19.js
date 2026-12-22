/* ===== v19: optimalizace FSRS podle vlastní historie (jako „Optimize“ v Anki) ===== */
const FW0=FW.slice();
const FBND=[[.01,100],[.01,100],[.01,100],[.01,100],[1,10],[.001,4],[.001,4],[.001,.75],[0,4.5],[0,.8],[.001,3.5],[.001,5],[.001,.25],[.001,.9],[0,4],[0,1],[1,6],[0,2],[0,2]];
let _fwStamp=null;
function syncFW(){const w=S&&Array.isArray(S.fsrsW)&&S.fsrsW.length===19?S.fsrsW:FW0,st=w===FW0?"0":w.join(",");if(st===_fwStamp)return;for(let i=0;i<19;i++)FW[i]=w[i];_fwStamp=st;}
{const _ns=nextState;nextState=function(st,g,P,now){syncFW();return _ns(st,g,P,now);};}
function fsrsSeqs(){
  const by={};for(const r of (S.rev||[])){(by[r[1]]=by[r[1]]||[]).push(r);}
  const seqs=[];for(const id in by){const a=by[id].sort((x,y)=>x[0]-y[0]);
    /* sekvence musí začínat první odpovědí na novou kartu */
    const k=a.findIndex(r=>r[3]===0);if(k<0)continue;const s=a.slice(k).map(r=>[dayNum(r[0]),r[2]]);if(s.length>=2)seqs.push(s);}
  return seqs;
}
function fsrsLoss(w,seqs){
  const F=19/81,R=(t,s)=>Math.pow(1+F*t/s,-.5),cl=d=>Math.min(10,Math.max(1,d)),D0=g=>w[4]-Math.exp(w[5]*(g-1))+1;
  const ND=(D,g)=>{const dd=D-w[6]*(g-3)*(10-D)/9;return cl(w[7]*D0(4)+(1-w[7])*dd);};
  let L=0,n=0;
  for(const q of seqs){let s=Math.max(.01,w[q[0][1]-1]),D=cl(D0(q[0][1])),last=q[0][0];
    for(let i=1;i<q.length;i++){const [day,g]=q[i],t=day-last;
      if(t<=0){s=Math.max(.01,s*Math.exp(w[17]*(g-3+w[18])));D=ND(D,g);continue;}
      let r=R(t,s);r=Math.min(.9999,Math.max(.0001,r));const y=g>1?1:0;L-=y?Math.log(r):Math.log(1-r);n++;
      if(g===1)s=Math.min(s,Math.max(.01,w[11]*Math.pow(D,-w[12])*(Math.pow(s+1,w[13])-1)*Math.exp(w[14]*(1-r))));
      else s=s*(1+Math.exp(w[8])*(11-D)*Math.pow(s,-w[9])*(Math.exp(w[10]*(1-r))-1)*(g===2?w[15]:1)*(g===4?w[16]:1));
      s=Math.min(36500,Math.max(.01,s));D=ND(D,g);last=day;}}
  return {L:n?L/n:0,n};
}
let OPT=null;
async function fsrsOptimize(){
  if(OPT&&OPT.busy)return;const seqs=fsrsSeqs(),base=fsrsLoss(FW0,seqs);
  if(base.n<200){OPT={err:"Zatím málo opakování po delší pauze ("+base.n+"). Vrať se, až bude aspoň 200."};renderOptions();return;}
  OPT={busy:true,it:0,base:base.L,n:base.n};renderOptions();
  const sc=FW0.map(v=>Math.max(.1,Math.abs(v))),lam=0.02*Math.min(1,1000/base.n);
  let x=FW0.map((v,i)=>v/sc[i]);const x0=x.slice(),m=x.map(()=>0),v2=x.map(()=>0),b1=.9,b2=.999,lr=.03,IT=120;
  const toW=x=>x.map((v,i)=>Math.min(FBND[i][1],Math.max(FBND[i][0],v*sc[i])));
  const f=x=>fsrsLoss(toW(x),seqs).L+lam*x.reduce((a,v,i)=>a+(v-x0[i])**2,0);
  let best=x.slice(),bestF=f(x);
  for(let it=1;it<=IT;it++){
    const g=x.map((_,i)=>{const h=1e-3,a=x.slice(),b=x.slice();a[i]+=h;b[i]-=h;return (f(a)-f(b))/(2*h);});
    for(let i=0;i<19;i++){m[i]=b1*m[i]+(1-b1)*g[i];v2[i]=b2*v2[i]+(1-b2)*g[i]*g[i];x[i]-=lr*(m[i]/(1-b1**it))/(Math.sqrt(v2[i]/(1-b2**it))+1e-8);}
    x=toW(x).map((v,i)=>v/sc[i]);const fx=f(x);if(fx<bestF){bestF=fx;best=x.slice();}
    if(it%5===0){OPT.it=it;OPT.pct=Math.round(it/IT*100);const e=$("#optp");if(e)e.style.width=OPT.pct+"%";await new Promise(r=>setTimeout(r,0));}
  }
  const w=toW(best),nl=fsrsLoss(w,seqs).L,cur=fsrsLoss(Array.isArray(S.fsrsW)?S.fsrsW:FW0,seqs).L;
  OPT={done:true,w,base:OPT.base,cur,nl,n:base.n,gain:Math.round((1-nl/OPT.base)*1000)/10};
  if(page==="options")renderOptions();
}
Object.assign(A,{
  "fsrs-opt":()=>fsrsOptimize(),
  "fsrs-dismiss":()=>{OPT=null;renderOptions();},
  "fsrs-apply":()=>{if(!OPT||!OPT.w)return;S.fsrsW=OPT.w.map(v=>Math.round(v*1e5)/1e5);S.fsrsWd=Date.now();save();syncFW();OPT=null;toast("Parametry FSRS jsou teď vyladěné na tebe.");renderOptions();},
  "fsrs-reset":()=>{delete S.fsrsW;delete S.fsrsWd;save();syncFW();OPT=null;toast("Vráceny výchozí parametry FSRS.");renderOptions();}
});
{const _ro=renderOptions;renderOptions=function(){_ro();
  const t=[...V.querySelectorAll(".cell .t")].find(e=>e.textContent==="Optimalizace podle tvé paměti");const grp=t&&t.closest(".group");if(!grp)return;
  const n=(S.rev||[]).length,own=Array.isArray(S.fsrsW);
  let body;
  if(OPT&&OPT.busy)body=`<div class="small muted">Ladím parametry podle ${OPT.n} tvých opakování…</div><div class="meter"><i id="optp" style="width:${OPT.pct||0}%;background:var(--accent)"></i></div>`;
  else if(OPT&&OPT.err)body=`<div class="small muted">${esc(OPT.err)}</div>`;
  else if(OPT&&OPT.done)body=OPT.nl<OPT.cur*0.995?`<div class="small muted">Model teď předpovídá tvoje zapomínání o <b>${String(OPT.gain).replace(".",",")} %</b> přesněji (log loss ${OPT.base.toFixed(3)} → ${OPT.nl.toFixed(3)}, ${OPT.n} opakování). Intervaly budou sedět tvé paměti, takže méně zbytečných opakování.</div><div class="row" style="margin-top:8px"><button class="btn primary" data-act="fsrs-apply">Použít</button><button class="btn ghost" data-act="fsrs-dismiss">Teď ne</button></div>`
      :`<div class="small muted">Výchozí parametry ti sedí dobře, změna by nic nezlepšila. Zkus to znovu za pár týdnů.</div>`;
  else body=`<div class="small muted">${own?`Používáš parametry vyladěné ${new Date(S.fsrsWd||Date.now()).toLocaleDateString("cs-CZ")}. `:""}${n>=1000?"Historie stačí, můžeš vyladit FSRS přesně na sebe – jako „Optimize“ v Anki.":`Máš ${n} hodnocení. Spolehlivé vyladění chce aspoň 1000, zkusit to jde už teď.`}</div><div class="meter"><i style="width:${Math.min(100,n/1000*100)}%;background:var(--accent)"></i></div><div class="row" style="margin-top:8px"><button class="btn ${n>=1000?"primary":""}" data-act="fsrs-opt" ${n<300?"disabled":""}>Optimalizovat</button>${own?`<button class="btn ghost" data-act="fsrs-reset">Vrátit výchozí</button>`:""}</div>`;
  const np=grp.nextElementSibling;if(np&&np.tagName==="P"&&own)np.textContent="Platí parametry FSRS vyladěné podle tvé historie. Kdyby se ti intervaly nezdály, vrať výchozí.";
  grp.innerHTML=`<div class="cell" style="display:block"><div class="t" style="margin-bottom:4px">Optimalizace podle tvé paměti</div>${body}</div>`;
};}

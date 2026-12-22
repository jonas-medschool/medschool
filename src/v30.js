/* ===== v30: ověřené výcucy (statické soubory teorie-<předmět>.js) mají přednost před AI ===== */
window.TEORIE=window.TEORIE||{};
const _teoP={};
function assetU(f){const v=(window.ASSETV||{})[f];return v?f+"?v="+v:f;}
function loadTeorie(sid){if(_teoP[sid])return _teoP[sid];_teoP[sid]=new Promise(res=>{const s=document.createElement("script");s.src=assetU("teorie-"+sid+".js");s.onload=()=>res(true);s.onerror=()=>res(false);document.head.appendChild(s);});return _teoP[sid];}
function teoGet(sid,o){return window.TEORIE[sid+"|"+o]||null;}
{const _o=thOpen;thOpen=function(sid,o){_o(sid,o);const apply=()=>{const t=teoGet(sid,o);if(t&&TH&&TH.sid===sid&&TH.o===o){TH.ai=t;TH.fixed=true;TH.busy=false;TH.err="";if(page==="theory")renderTheory();}};
  if(teoGet(sid,o))apply();else loadTeorie(sid).then(apply);};}
{const _g=thGenAi;thGenAi=async function(){if(TH&&TH.fixed)return;if(TH){await Promise.race([loadTeorie(TH.sid),new Promise(r=>setTimeout(r,1500))]);const t=teoGet(TH.sid,TH.o);if(t){TH.ai=t;TH.fixed=true;if(page==="theory")renderTheory();return;}}return _g();};}
{const _rt=renderTheory;renderTheory=function(){_rt();if(!TH||!TH.fixed||TH.step!==1)return;
  const ch=[...V.querySelectorAll(".thbox .chip")].find(c=>/Výcuc/.test(c.textContent));if(ch)ch.textContent=/^sestaveno/.test(TH.ai.gl||"")?"Výcuc · sestaveno z ověřených karet okruhu":"Ověřený výcuc"+(TH.ai.gl?" · "+TH.ai.gl:"");
  const re=V.querySelector('[data-act="th-ai-re"]');if(re)re.remove();
  const det=V.querySelector("details.thbox");if(det)det.open=false;};}
/* podcast: k podkladům přidat ověřený výcuc okruhu */
{const _ap=auPrompt;auPrompt=function(i,N,names,src,brief,duo){let p=_ap(i,N,names,src,brief,duo);const o=[...AU.sel].sort((a,b)=>a-b)[i],t=teoGet(AU.subj,o);
  if(t)p+=`\nOVĚŘENÝ VÝCUC OKRUHU (souvislosti a logika, drž se ho):\n${t.intro}\n${(t.sekce||[]).map(s=>s.h+": "+s.b.join(" ")).join("\n")}\nZásady: ${(t.zasady||[]).join(" ")}\nPasti: ${(t.pasti||[]).join(" ")}`.replace(/\*\*/g,"");return p;};}
{const _rA=renderAudio;renderAudio=function(){if(AU.subj)loadTeorie(AU.subj);return _rA();};}

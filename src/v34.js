/* ================= v34: tlačítko Zpět všude, kde chybí ================= */
{const SEC=["lib","audio","stats","more"];
 const _t=A.tab;A.tab=d=>{if(SEC.includes(d.v)&&!SEC.includes(tab))PREVTAB=tab;_t(d);};
 A["hb-back"]=()=>{tab=PREVTAB&&!SEC.includes(PREVTAB)?PREVTAB:"study";if(tab==="study")page="home";render();window.scrollTo(0,0);};
 const _r=render;render=function(){_r();try{
   if(V.querySelector(".back"))return;
   if(tab==="test"&&typeof TW!=="undefined"){let act=null,lab="‹ Testy";
     if(typeof TV!=="undefined"&&TV&&!test&&!exam)act="tw-home";else if(TW.sid&&!test&&!exam){act="tw-sid";lab="‹ Předměty";}
     if(act){const bar=`<div class="topbar"><button class="back" data-act="${act}" data-v="">${lab}</button></div>`;const h1=V.querySelector("h1");if(h1)(h1.closest(".lt")||h1).insertAdjacentHTML("beforebegin",bar);else V.insertAdjacentHTML("afterbegin",bar);}
     return;}
   if(!SEC.includes(tab))return;
   const h1=V.querySelector("h1");const bar=`<div class="topbar"><button class="back" data-act="hb-back">‹ Zpět</button></div>`;
   if(h1)(h1.closest(".lt")||h1).insertAdjacentHTML("beforebegin",bar);else V.insertAdjacentHTML("afterbegin",bar);
 }catch(e){}};}

A["tw-home"]=()=>{TV=null;render();window.scrollTo(0,0);};

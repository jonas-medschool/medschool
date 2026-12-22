/* ===== v22: sada vzhledů podle výběru uživatele: Cyberpunk (průnik 4 návrhů), Medical HUD, Arcade, Pastel, Cesta, Vaporwave, Klasický ===== */
SKINS.length=0;SKINS.push(
 {id:"cyber",name:"Cyberpunk",d:"Neon, sklo, useknuté rohy",c:["#08070F","#FF2A6D","#05D9E8"],f:"Orbitron:wght@600;800&family=JetBrains+Mono:wght@400;600;700"},
 {id:"hud",name:"Medical HUD",d:"Monitor z JIPky, radar",c:["#031417","#3FF0E6","#FF5C7A"],f:"Rajdhani:wght@500;600;700&family=Share+Tech+Mono"},
 {id:"arcade",name:"Arcade",d:"Pixelová hra, questy",c:["#1B0B2E","#FFD23F","#FF4D8D"],f:"Press+Start+2P&family=VT323"},
 {id:"pastel",name:"Pastel",d:"Měkké, hravé barvy",c:["#EEEAFF","#8B7CFF","#FF8FB1"],f:"Nunito:wght@600;700;800;900"},
 {id:"path",name:"Cesta",d:"Jako Duolingo, okruhy na stezce",c:["#FFFFFF","#58CC02","#1CB0F6"],f:"Nunito:wght@600;700;800;900"},
 {id:"vapor",name:"Vaporwave",d:"Západ slunce, retro 80s",c:["#2A0F55","#00FFF0","#FF4FB8"],f:"VT323&family=Monoton"},
 {id:"ios",name:"Klasický",d:"Původní světlý / tmavý",c:["#F2F2F7","#0071E3","#30D158"],f:""}
);
{const _as=applySkin,map={neon:"cyber",term:"cyber",holo:"cyber",signal:"cyber"};applySkin=function(){if(S){if(map[S.skin])S.skin=map[S.skin];if((S.skinSeen||0)<2&&S.skinSeen!==0)S.skinSeen=0;}return _as();};}
SKINS.forEach(s=>s.id!=="ios"&&loadSkinFont(s));
{const st=document.createElement("style");st.textContent=`
/* ---------- CYBERPUNK (Neon + Terminal + Holo + Signal) ---------- */
html:root[data-skin="cyber"]{--bg:#08070F;--surface:rgba(18,16,34,.82);--ink:#ECF6FF;--muted:#8E95BD;--line:rgba(5,217,232,.26);--fill:rgba(5,217,232,.10);--fill2:rgba(5,217,232,.05);--accent:#FF2A6D;--accent-ink:#08070F;--accent-soft:rgba(255,42,109,.16);--good:#2EF2A0;--warn:#FCEE0A;--crit:#FF4D5E;--info:#05D9E8;--rn:#05D9E8;--rl:#FF2A6D;--rr:#FCEE0A;--card-sh:0 0 30px -10px rgba(255,42,109,.4);--font:"JetBrains Mono",ui-monospace,monospace;--round:"Orbitron","JetBrains Mono",monospace;--hm1:#FFE3EC;--hm2:#FF9DBA;--hm3:#FF5C8E;--hm4:#FF2A6D;--hm5:#B3003C}
html:root[data-skin="cyber"] body{background:radial-gradient(700px 420px at 100% -5%,rgba(155,123,255,.16),transparent 60%),radial-gradient(600px 400px at -10% 40%,rgba(5,217,232,.08),transparent 60%),linear-gradient(rgba(5,217,232,.045) 1px,transparent 1px) 0 0/24px 24px,linear-gradient(90deg,rgba(5,217,232,.045) 1px,transparent 1px) 0 0/24px 24px,#08070F;background-attachment:fixed}
html:root[data-skin="cyber"] h1,html:root[data-skin="cyber"] h2{font-family:"Orbitron",var(--font);text-transform:uppercase;text-shadow:0 0 16px rgba(255,42,109,.5)}
html:root[data-skin="cyber"] h3::before{content:"> ";color:var(--info)}
html:root[data-skin="cyber"] *{border-radius:0!important}
html:root[data-skin="cyber"] .card,html:root[data-skin="cyber"] .btn.block,html:root[data-skin="cyber"] .today,html:root[data-skin="cyber"] .thnext,html:root[data-skin="cyber"] .group{clip-path:polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,12px 100%,0 calc(100% - 12px))}
html:root[data-skin="cyber"] .group,html:root[data-skin="cyber"] .card,html:root[data-skin="cyber"] .today,html:root[data-skin="cyber"] .tabbar{backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}
html:root[data-skin="cyber"] .btn.primary{box-shadow:0 0 24px -4px rgba(255,42,109,.75)}
html:root[data-skin="cyber"] .rank{color:var(--warn)}
/* ---------- MEDICAL HUD ---------- */
html:root[data-skin="hud"]{--bg:#031417;--surface:#041C20;--ink:#D8FFFB;--muted:#6FA7A2;--line:rgba(63,240,230,.25);--fill:rgba(63,240,230,.09);--fill2:rgba(63,240,230,.05);--accent:#3FF0E6;--accent-ink:#031417;--accent-soft:rgba(63,240,230,.13);--good:#3FF0E6;--warn:#FFC857;--crit:#FF5C7A;--info:#7FD6FF;--rn:#7FD6FF;--rl:#FFC857;--rr:#3FF0E6;--card-sh:none;--font:"Share Tech Mono",ui-monospace,monospace;--round:"Rajdhani",sans-serif;--hm1:#0F4A4C;--hm2:#167A78;--hm3:#22B3AD;--hm4:#3FF0E6;--hm5:#C9FFFB}
html:root[data-skin="hud"] h1,html:root[data-skin="hud"] h2,html:root[data-skin="hud"] .rankn{font-family:"Rajdhani",var(--font);text-transform:uppercase;letter-spacing:.08em;font-weight:700}
html:root[data-skin="hud"] *{border-radius:2px!important}
html:root[data-skin="hud"] .btn.primary{background:transparent;color:var(--accent);border:1px solid var(--accent);letter-spacing:.3em}
html:root[data-skin="hud"] .group .cell{border-color:rgba(63,240,230,.18)}
html:root[data-skin="hud"] .holo svg{border-radius:50%!important;background:radial-gradient(circle,transparent 58%,rgba(63,240,230,.25) 59%,transparent 60.5%),radial-gradient(circle,transparent 68%,rgba(63,240,230,.12) 69%,transparent 70%);padding:6px}
html:root[data-skin="hud"] .shift .chk{border-radius:2px!important}
/* ---------- ARCADE ---------- */
html:root[data-skin="arcade"]{--bg:#1B0B2E;--surface:#24103D;--ink:#F8F0FF;--muted:#B9A6D6;--line:#5B3E85;--fill:rgba(124,248,255,.10);--fill2:rgba(124,248,255,.05);--accent:#FFD23F;--accent-ink:#1B0B2E;--accent-soft:rgba(255,210,63,.15);--good:#3DFF8A;--warn:#FFD23F;--crit:#FF4D8D;--info:#7CF8FF;--rn:#7CF8FF;--rl:#FF4D8D;--rr:#3DFF8A;--card-sh:6px 6px 0 #FF4D8D;--font:"VT323",ui-monospace,monospace;--round:"Press Start 2P",monospace;--hm1:#3B1E63;--hm2:#5B2E99;--hm3:#8F3FD1;--hm4:#FF4D8D;--hm5:#FFD23F}
html:root[data-skin="arcade"],html:root[data-skin="arcade"] body{font-size:19px}
html:root[data-skin="arcade"] *{border-radius:0!important}
html:root[data-skin="arcade"] h1{font:22px/1.4 "Press Start 2P",monospace;color:#7CF8FF;text-shadow:3px 3px 0 #FF4D8D;letter-spacing:0}
html:root[data-skin="arcade"] h2,html:root[data-skin="arcade"] .rankn{font-family:"Press Start 2P",monospace;font-size:15px;line-height:1.5}
html:root[data-skin="arcade"] h3{font:10px "Press Start 2P",monospace!important;color:#FF4D8D!important;letter-spacing:0!important}
html:root[data-skin="arcade"] .group,html:root[data-skin="arcade"] .today,html:root[data-skin="arcade"] .card,html:root[data-skin="arcade"] .thbox{border:3px solid var(--line)}
html:root[data-skin="arcade"] .today,html:root[data-skin="arcade"] .card{border-color:#7CF8FF;box-shadow:6px 6px 0 #FF4D8D}
html:root[data-skin="arcade"] .btn.primary{font:12px "Press Start 2P",monospace;box-shadow:0 6px 0 #B38600;letter-spacing:0}
html:root[data-skin="arcade"] .btn.primary:active{transform:translateY(4px);box-shadow:0 2px 0 #B38600}
html:root[data-skin="arcade"] .tabbar button{font:7px "Press Start 2P",monospace}
html:root[data-skin="arcade"] .hm i,html:root[data-skin="arcade"] .hmcal .d{border-radius:0}
/* ---------- PASTEL ---------- */
html:root[data-skin="pastel"]{color-scheme:light;--bg:#EEEAFF;--surface:#FFFFFF;--ink:#2D2A4A;--muted:#6F6A99;--line:rgba(139,124,255,.18);--fill:#F1EEFF;--fill2:#F7F5FF;--accent:#7A6AF5;--accent-ink:#fff;--accent-soft:#ECE8FF;--good:#2DBE8C;--warn:#F5A13B;--crit:#F0607F;--info:#4FA6F2;--rn:#4FA6F2;--rl:#FF8FB1;--rr:#2DBE8C;--card-sh:0 14px 40px -14px rgba(120,100,200,.35);--font:"Nunito",system-ui,sans-serif;--round:"Nunito",system-ui,sans-serif;--hm1:#EEEBFF;--hm2:#D4CCFF;--hm3:#B1A3FF;--hm4:#8B7CFF;--hm5:#5B47E0}
html:root[data-skin="pastel"] body{background:linear-gradient(160deg,#E8E4FF,#FFE9F1 55%,#E2F7EF);background-attachment:fixed}
html:root[data-skin="pastel"] h1,html:root[data-skin="pastel"] h2,html:root[data-skin="pastel"] .rankn{font-weight:900;text-transform:none;letter-spacing:-.01em}
html:root[data-skin="pastel"] h3{font:900 17px var(--font)!important;text-transform:none!important;letter-spacing:0!important;color:var(--ink)!important}
html:root[data-skin="pastel"] .group,html:root[data-skin="pastel"] .today,html:root[data-skin="pastel"] .card,html:root[data-skin="pastel"] .thbox,html:root[data-skin="pastel"] .thnext{border:0;border-radius:28px}
html:root[data-skin="pastel"] .btn.primary{border-radius:22px;box-shadow:0 7px 0 #5B47E0;text-transform:none;letter-spacing:0;font-weight:900;font-size:16px}
html:root[data-skin="pastel"] .tabbar{background:rgba(255,255,255,.85);border:0;border-radius:26px}
html:root[data-skin="pastel"] .tabbar button{text-transform:none;letter-spacing:0;font-size:10px;font-weight:800}
html:root[data-skin="pastel"] .shift .chk{border-radius:10px}
/* ---------- CESTA (Duolingo) ---------- */
html:root[data-skin="path"]{color-scheme:light;--bg:#FFFFFF;--surface:#FFFFFF;--ink:#3C3C3C;--muted:#6F6F6F;--line:#E5E5E5;--fill:#F7F7F7;--fill2:#FAFAFA;--accent:#58CC02;--accent-ink:#fff;--accent-soft:#E9F9D9;--good:#58CC02;--warn:#FF9600;--crit:#FF4B4B;--info:#1CB0F6;--rn:#1CB0F6;--rl:#FF9600;--rr:#58CC02;--card-sh:none;--font:"Nunito",system-ui,sans-serif;--round:"Nunito",system-ui,sans-serif;--hm1:#E9F9D9;--hm2:#B8EC8A;--hm3:#89E219;--hm4:#58CC02;--hm5:#3E8F01}
html:root[data-skin="path"] h1,html:root[data-skin="path"] h2,html:root[data-skin="path"] .rankn{font-weight:900;text-transform:none;letter-spacing:0}
html:root[data-skin="path"] h3{font:900 13px var(--font)!important;color:#AFAFAF!important}
html:root[data-skin="path"] .group,html:root[data-skin="path"] .today,html:root[data-skin="path"] .card,html:root[data-skin="path"] .thbox,html:root[data-skin="path"] .thnext{border:2px solid #E5E5E5;border-radius:18px;box-shadow:0 4px 0 #E5E5E5}
html:root[data-skin="path"] .btn{border-radius:16px;font-weight:900}
html:root[data-skin="path"] .btn.primary{box-shadow:0 5px 0 #46A302;letter-spacing:.06em}
html:root[data-skin="path"] .btn.primary:active{transform:translateY(3px);box-shadow:0 2px 0 #46A302}
html:root[data-skin="path"] .tabbar{background:#fff;border:0;border-top:2px solid #E5E5E5;border-radius:0;box-shadow:none}
html:root[data-skin="path"] .tabbar button{font-weight:900}
html:root[data-skin="path"] .grades button{border-radius:16px;border:2px solid #E5E5E5;box-shadow:0 4px 0 #E5E5E5}
.okpath{position:relative;padding:8px 0 20px}
.okn{display:flex;align-items:center;gap:14px;margin:10px 0;border:0;background:transparent;font:inherit;color:inherit;cursor:pointer;text-align:left;width:100%}
.okn .dot{width:62px;height:56px;border-radius:50%;display:grid;place-items:center;color:#fff;font:900 20px var(--font);flex:none;background:#E5E5E5;box-shadow:0 6px 0 #CFCFCF}
.okn.done .dot{background:#FFC800;box-shadow:0 6px 0 #E0A800}
.okn.go .dot{background:#58CC02;box-shadow:0 6px 0 #46A302}
.okn.cur .dot{background:#58CC02;box-shadow:0 6px 0 #46A302,0 0 0 6px #E9F9D9;width:72px;height:66px}
.okn .lb{font-weight:800;font-size:14px;line-height:1.25}.okn .lb span{display:block;font-weight:700;font-size:12px;color:var(--muted)}
/* ---------- VAPORWAVE ---------- */
html:root[data-skin="vapor"]{--bg:#2A0F55;--surface:rgba(26,11,61,.78);--ink:#FFF4FF;--muted:#D2B8F0;--line:rgba(255,79,184,.45);--fill:rgba(0,255,240,.10);--fill2:rgba(0,255,240,.05);--accent:#00FFF0;--accent-ink:#1A0B3D;--accent-soft:rgba(0,255,240,.15);--good:#00FFB2;--warn:#FFD36E;--crit:#FF4FB8;--info:#00FFF0;--rn:#00FFF0;--rl:#FF4FB8;--rr:#FFD36E;--card-sh:none;--font:"VT323",ui-monospace,monospace;--round:"VT323",monospace;--hm1:#4B1F80;--hm2:#7A2FA8;--hm3:#C23FB8;--hm4:#FF4FB8;--hm5:#FFD36E}
html:root[data-skin="vapor"],html:root[data-skin="vapor"] body{font-size:19px}
html:root[data-skin="vapor"] body{background:linear-gradient(#1A0B3D 0%,#5B1A8C 50%,#C2307F 80%,#FF8E6B 100%) fixed}
html:root[data-skin="vapor"] body::before{content:"";position:fixed;left:-30%;right:-30%;bottom:0;height:32vh;background-image:linear-gradient(rgba(0,255,240,.55) 1px,transparent 1px),linear-gradient(90deg,rgba(0,255,240,.55) 1px,transparent 1px);background-size:44px 26px;transform:perspective(240px) rotateX(60deg);transform-origin:bottom;opacity:.4;pointer-events:none;z-index:0}
html:root[data-skin="vapor"] #view,html:root[data-skin="vapor"] main{position:relative;z-index:1}
html:root[data-skin="vapor"] h1{font:44px/1 "Monoton",cursive;color:#00FFF0;text-shadow:3px 3px 0 #FF4FB8;text-transform:uppercase;letter-spacing:.02em}
html:root[data-skin="vapor"] h2,html:root[data-skin="vapor"] .rankn{letter-spacing:.2em;text-transform:uppercase;color:#FFD36E}
html:root[data-skin="vapor"] *{border-radius:0!important}
html:root[data-skin="vapor"] .btn.primary{background:rgba(0,0,0,.3);color:#00FFF0;border:2px solid #00FFF0;font-size:22px;letter-spacing:.25em}
html:root[data-skin="vapor"] .group,html:root[data-skin="vapor"] .today,html:root[data-skin="vapor"] .card{border:1px solid #FF4FB8}
`;document.head.appendChild(st);}
/* Cesta: okruhy předmětu jako stezka */
{const _rd=renderDeck;renderDeck=function(){_rd();
  if((S.skin||"ios")!=="path")return;
  const btns=[...V.querySelectorAll('[data-act="study-okr"]')];if(btns.length<2)return;const grp=btns[0].closest(".group");if(!grp)return;
  const nx=nextOkr(sub);
  const html=btns.map((b,i)=>{const o=+b.dataset.o,cs=cardsOf(sub,o),nw=cs.filter(c=>stOf(c).s==="new").length,th=thDone(sub,o);
    const cls=nx&&nx.o===o?"cur":(!nw&&cs.length?"done":th?"go":"");const x=Math.round(Math.sin(i*0.9)*46);
    const t=(b.querySelector(".t")||{}).textContent||okrTitle(o);
    return `<button class="okn ${cls}" data-act="study-okr" data-o="${o}" style="padding-left:${50+x}px"><span class="dot">${cls==="done"?"★":cls==="cur"?"▶":cls==="go"?o:"·"}</span><span class="lb">${esc(t)}<span>${cls==="done"?"hotovo":cls==="cur"?"začni teorií":nw?nw+" nových":""}</span></span></button>`;}).join("");
  grp.style.display="none";grp.insertAdjacentHTML("afterend",`<div class="okpath">${html}</div>`);
};}
A.skin=(f=>d=>{f(d);S.skinSeen=2;save();})(A.skin);
A["skin-done"]=(f=>()=>{S.skinSeen=2;f();S.skinSeen=2;save();})(A["skin-done"]);
skinsHtml=function(){return `<div class="skins">${SKINS.map(s=>{const ff=s.f?s.f.split(":")[0].split("&")[0].replace(/\+/g," "):"inherit";return `<button class="skin" data-act="skin" data-v="${s.id}" aria-pressed="${(S.skin||"ios")===s.id}"><div class="pv" style="background:${s.id==="vapor"?"linear-gradient(#1A0B3D,#C2307F)":s.id==="pastel"?"linear-gradient(160deg,#E8E4FF,#FFE9F1)":s.c[0]}"><b style="color:${s.c[1]};font-family:'${ff}';font-size:${s.id==="arcade"?"10px":"15px"}">${s.id==="ios"?"Aa":"DNES"}</b><i style="background:${s.c[1]}"></i><i style="background:${s.c[2]}"></i></div><div class="tx"><div>${s.name}</div><span>${s.d}</span></div></button>`;}).join("")}</div>`;};

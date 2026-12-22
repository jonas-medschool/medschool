import asyncio,subprocess,time,json,sys
from playwright.async_api import async_playwright
srv=subprocess.Popen(["python3","-m","http.server","8790"],cwd="/home/claude/app",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path="/usr/bin/google-chrome");ctx=await b.new_context(viewport={"width":390,"height":844});pg=await ctx.new_page()
    errs=[];pg.on("pageerror",lambda e:errs.append(str(e)[:200]))
    cdp=await ctx.new_cdp_session(pg);await cdp.send("Emulation.setCPUThrottlingRate",{"rate":4})
    await pg.goto("http://localhost:8790/index.html",wait_until="load");await pg.wait_for_timeout(5000)
    print(await pg.evaluate("""(()=>{const n=performance.getEntriesByType('navigation')[0];const r=performance.getEntriesByType('resource').filter(x=>/localhost/.test(x.name));
     return JSON.stringify({dcl:Math.round(n.domContentLoadedEventEnd),load:Math.round(n.loadEventEnd),n:r.length,MB:(r.reduce((a,x)=>a+x.decodedBodySize,0)/1e6).toFixed(1),top:r.sort((a,b)=>b.decodedBodySize-a.decodedBodySize).slice(0,10).map(x=>x.name.split('/').pop().split('?')[0]+' '+Math.round(x.decodedBodySize/1024)+'k'),cards:CARDS.length,heap:Math.round(performance.memory.usedJSHeapSize/1e6)})})()"""))
    print(await pg.evaluate("""(()=>{S.skinSeen=2;const o=document.getElementById('skov');o&&o.remove();const r={};const T=(n,f)=>{const t=performance.now();try{f()}catch(e){r[n]='ERR '+e;return}r[n]=Math.round(performance.now()-t)};
     for(const v of ['study','test','cases','plan','stats','lib','audio','more'])T(v,()=>A.tab({v}));T('buildCards',()=>buildCards());T('save',()=>save());return JSON.stringify(r)})()"""))
    print(errs);await b.close()
asyncio.run(main());srv.kill()

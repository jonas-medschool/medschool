import asyncio,subprocess,time
from playwright.async_api import async_playwright
srv=subprocess.Popen(["python3","-m","http.server","8770"],cwd="/home/claude/app",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path="/usr/bin/google-chrome");pg=await b.new_page(viewport={"width":390,"height":844});errs=[];pg.on("pageerror",lambda e:errs.append(str(e)[:300]))
    await pg.goto("http://localhost:8770/index.html");await pg.wait_for_timeout(3000)
    print(await pg.evaluate("""(()=>{const c={};CARDS.forEach(x=>{const s=x.subj||x.sid||x.s;c[s]=(c[s]||0)+1});
      return JSON.stringify({gyn:c['lib-med-6-gynekologie-a-porodnictvi'],soc:c['lib-med-3-socialni-lekarstvi-a-lekarska-etika'],subj:(window.LIBSUBJ||[]).filter(x=>/gyn|soc/.test(x.id))})})()"""))
    await pg.evaluate("S.skinSeen=2;const o=document.getElementById('skov');o&&o.remove();render()")
    await pg.evaluate("A.tab({v:'lib'})");await pg.wait_for_timeout(500)
    txt=await pg.evaluate("V.innerText");print(txt[:600])
    acts=await pg.evaluate("[...V.querySelectorAll('[data-act]')].slice(0,12).map(e=>e.dataset.act+':'+(e.dataset.v||'')+':'+e.innerText.slice(0,20))");print(acts)
    for y in (3,6):
      await pg.evaluate("A.tab({v:'lib'})");await pg.wait_for_timeout(300)
      await pg.evaluate("A['lib-y']({y:%d})"%y);await pg.wait_for_timeout(500)
      print(y, (await pg.evaluate("V.innerText")).replace('\n',' | ')[:700])
      await pg.screenshot(path="/tmp/t36_%d.png"%y)
    # open teorie for gyn okruh via subject
    r=await pg.evaluate("[...V.querySelectorAll('[data-act]')].map(e=>e.dataset.act+':'+(e.dataset.v||'')).slice(0,12)");print(r)
    await pg.evaluate("A['lib-s']({id:'lib-med-6-gynekologie-a-porodnictvi'})");await pg.wait_for_timeout(600)
    print('SUBJ', (await pg.evaluate("V.innerText")).replace('\n',' | ')[:500])
    r=await pg.evaluate("[...V.querySelectorAll('[data-act]')].map(e=>e.dataset.act+':'+JSON.stringify(e.dataset)).slice(0,8)");print(r)
    await pg.screenshot(path="/tmp/t36_s.png")
    print(errs);await b.close()
asyncio.run(main());srv.kill()

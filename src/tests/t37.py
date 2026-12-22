import asyncio,subprocess,time,json
from playwright.async_api import async_playwright
srv=subprocess.Popen(["python3","-m","http.server","8781"],cwd="/home/claude/app",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path="/usr/bin/google-chrome");pg=await b.new_page(viewport={"width":390,"height":844});errs=[];pg.on("pageerror",lambda e:errs.append(str(e)[:300]))
    await pg.goto("http://localhost:8781/index.html");await pg.wait_for_timeout(3000)
    await pg.evaluate("S.skinSeen=2;const o=document.getElementById('skov');o&&o.remove();render()")
    print(await pg.evaluate("MCQ.length+' '+JSON.stringify(twSubjects().filter(x=>x.mcq).map(x=>[x.s.name,x.mcq]))"))
    for sid in ['lib-med-6-gynekologie-a-porodnictvi','lib-med-5-pediatrie','lib-med-4-chirurgie']:
      await pg.evaluate(f"A.tab({{v:'test'}});A['tw-sid']({{v:'{sid}'}})");await pg.wait_for_timeout(300)
      await pg.evaluate("[...V.querySelectorAll('button')].find(b=>/Začít test/.test(b.innerText)).click()");await pg.wait_for_timeout(400)
      t=await pg.evaluate("V.innerText.replace(/\\n+/g,' | ').slice(0,260)");print(sid,'\n ',t)
      await pg.evaluate("V.querySelector('.opt,[data-act^=mq]').click()");await pg.wait_for_timeout(300)
      print('  ',await pg.evaluate("V.innerText.replace(/\\n+/g,' | ').slice(-300)"))
      await pg.screenshot(path=f"/tmp/t37_{sid[8:12]}.png")
      await pg.evaluate("test=null;page='home'")
    # sim pool
    await pg.evaluate("A.tab({v:'test'});A['tw-sid']({v:'lib-med-4-chirurgie'})")
    print('errs',errs);await b.close()
asyncio.run(main());srv.kill()

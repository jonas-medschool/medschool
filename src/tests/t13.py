import asyncio,subprocess,time
from playwright.async_api import async_playwright
srv=subprocess.Popen(["python3","-m","http.server","8765"],cwd="/home/claude/app",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path="/usr/bin/google-chrome");pg=await b.new_page(viewport={"width":390,"height":844});errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
    await pg.goto("http://localhost:8765/index.html");await pg.wait_for_timeout(1500)
    await pg.evaluate("""()=>{S.skinSeen=2;S.skin='arcade';applySkin();const o=document.getElementById('skov');o&&o.remove();
      const d=new Date(Date.now()+45*864e5).toISOString().slice(0,10);S.exams=[{id:'e1',name:'Zkouska z interny',subj:'interna',date:d,min:60}];save();render();}""")
    await pg.wait_for_timeout(300);h=await pg.evaluate("document.body.scrollHeight");await pg.set_viewport_size({"width":390,"height":min(h,2400)})
    await pg.screenshot(path="/home/claude/o_home.png",full_page=True);print(await pg.evaluate("[...document.querySelectorAll('#view > *')].map(e=>e.className||e.tagName).slice(0,12).join(' | ')"))
    print(await pg.evaluate("JSON.stringify(examLoad(S.exams[0]))"))
    await pg.evaluate("A.tab({v:'plan'})");await pg.wait_for_timeout(200);await pg.set_viewport_size({"width":390,"height":844});await pg.screenshot(path="/home/claude/o_plan.png")
    await pg.click('[data-act="pl-open"]');await pg.wait_for_timeout(200);await pg.screenshot(path="/home/claude/o_pld.png")
    print(errs);await b.close()
asyncio.run(main());srv.kill()

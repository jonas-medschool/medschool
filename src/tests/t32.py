import asyncio,subprocess,time
from playwright.async_api import async_playwright
srv=subprocess.Popen(["python3","-m","http.server","8766"],cwd="/home/claude/app",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path="/usr/bin/google-chrome");pg=await b.new_page(viewport={"width":390,"height":844});errs=[];pg.on("pageerror",lambda e:errs.append(str(e)[:300]))
    await pg.goto("http://localhost:8766/index.html");await pg.wait_for_timeout(2500)
    await pg.evaluate("S.skinSeen=2;const o=document.getElementById('skov');o&&o.remove();render()");await pg.wait_for_timeout(400)
    await pg.screenshot(path="/home/claude/n_home.png")
    print(await pg.evaluate("[...document.querySelectorAll('#tabs button')].map(b=>b.textContent.trim()).join('|')"))
    await pg.evaluate("A['tab']({v:'cases'})");await pg.wait_for_timeout(1800)
    await pg.evaluate("A['rad-one']({id:'m1959'})");await pg.wait_for_timeout(1500)
    await pg.evaluate("A['rad-pick']({d:RQ.list[0].dx})");await pg.wait_for_timeout(1800)
    await pg.screenshot(path="/home/claude/n_ans.png",full_page=True)
    await pg.click("svg.rv-ov ellipse.p",force=True);await pg.wait_for_timeout(400)
    await pg.screenshot(path="/home/claude/n_tip.png")
    await pg.evaluate("document.querySelector(\"svg.rv-ov ellipse.v\").dispatchEvent(new MouseEvent(\"click\",{bubbles:true}))");await pg.wait_for_timeout(400)
    await pg.screenshot(path="/home/claude/n_tip2.png")
    print(await pg.evaluate("[...document.querySelectorAll('[data-act=rad-similar],[data-act=rad-exit]')].map(b=>b.textContent).join('|')"))
    await pg.evaluate("A['rad-similar']()");await pg.wait_for_timeout(1200);print(await pg.evaluate("RQ.list[0].id+' '+RQ.list[0].reg"))
    await pg.evaluate("A['rad-start']({n:'10'});RQ.list=RQ.list.slice(0,2);");await pg.wait_for_timeout(600)
    for i in range(2):
      await pg.evaluate("A['rad-pick']({d:RQ.list[RQ.i].dx})");await pg.wait_for_timeout(500);await pg.evaluate("A['rad-next']()");await pg.wait_for_timeout(500)
    print("result:",await pg.evaluate("V.querySelector('h1')&&V.querySelector('h1').textContent"))
    await pg.evaluate("A['add-open']()");await pg.wait_for_timeout(500);await pg.screenshot(path="/home/claude/n_add.png")
    await pg.click("[data-m=audio]");await pg.wait_for_timeout(800);print("tab:",await pg.evaluate("tab"))
    # card
    await pg.evaluate("const c=CARDS.find(c=>c.id==='med-interna-3-r1');sub='interna';okr=3;cur=c;revealed=true;tab='study';page='study';render()");await pg.wait_for_timeout(2500)
    await pg.screenshot(path="/home/claude/n_card.png",full_page=True)
    print("card ov:",await pg.evaluate("document.querySelectorAll('.card svg.rv-ov ellipse').length"))
    c='med-interna-39-r1'
    await pg.evaluate(f"const c=CARDS.find(c=>c.id==='{c}');cur=c;revealed=true;render()");await pg.wait_for_timeout(2500)
    await pg.screenshot(path="/home/claude/n_card2.png",full_page=True)
    await pg.click(".card img.medimg",position={"x":10,"y":10});await pg.wait_for_timeout(800);await pg.screenshot(path="/home/claude/n_full.png")
    print(errs);await b.close()
asyncio.run(main());srv.kill()

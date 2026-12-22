import asyncio,subprocess,time
from playwright.async_api import async_playwright
srv=subprocess.Popen(["python3","-m","http.server","8767"],cwd="/home/claude/app",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path="/usr/bin/google-chrome");pg=await b.new_page(viewport={"width":1400,"height":900});errs=[];pg.on("pageerror",lambda e:errs.append(str(e)[:300]))
    await pg.goto("http://localhost:8767/index.html");await pg.wait_for_timeout(2500)
    await pg.evaluate("S.skinSeen=2;S.skin='arcade';const o=document.getElementById('skov');o&&o.remove();applySkin&&applySkin();render()");await pg.wait_for_timeout(400)
    await pg.evaluate("A['tab']({v:'cases'})");await pg.wait_for_timeout(1800)
    await pg.evaluate("A['rad-one']({id:'m1959'})");await pg.wait_for_timeout(1500)
    await pg.evaluate("A['rad-pick']({d:RQ.list[0].dx})");await pg.wait_for_timeout(1800)
    await pg.screenshot(path="/home/claude/z_inline.png")
    print(await pg.evaluate("(()=>{const i=document.querySelector('.rv-wrap img'),s=document.querySelector('svg.rv-ov');const a=i.getBoundingClientRect(),c=s.getBoundingClientRect();return [a.x,a.y,a.width,a.height,c.x,c.y,c.width,c.height,getComputedStyle(i).objectFit,getComputedStyle(i).transform]})()"))
    await pg.evaluate("A['rv-full']()");await pg.wait_for_timeout(800)
    await pg.mouse.move(700,450);
    for i in range(4): await pg.mouse.wheel(0,-200);await pg.wait_for_timeout(100)
    await pg.mouse.move(700,450);await pg.mouse.down();await pg.mouse.move(500,350,steps=5);await pg.mouse.up()
    await pg.wait_for_timeout(300);await pg.screenshot(path="/home/claude/z_full.png")
    print(errs);await b.close()
asyncio.run(main());srv.kill()

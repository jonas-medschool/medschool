import asyncio,subprocess,time,sys
from playwright.async_api import async_playwright
srv=subprocess.Popen(["python3","-m","http.server","8765"],cwd="/home/claude/app",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path="/usr/bin/google-chrome");pg=await b.new_page(viewport={"width":390,"height":844});errs=[];pg.on("pageerror",lambda e:errs.append(str(e)+" @ "+str(e.stack)[:300]))
    await pg.goto("http://localhost:8765/index.html");await pg.wait_for_timeout(2500)
    await pg.evaluate("S.skinSeen=2;const o=document.getElementById('skov');o&&o.remove();render()");await pg.wait_for_timeout(400)
    await pg.screenshot(path="/home/claude/k_home.png",full_page=True)
    print(await pg.evaluate("JSON.stringify({cases:CASES.length,med:CARDS.filter(c=>c.id.startsWith('med-')).length,cat:Object.keys(EKG_CAT).length})"))
    await pg.evaluate("A['hub-rad']()");await pg.wait_for_timeout(1500)
    await pg.screenshot(path="/home/claude/k_rad.png")
    await pg.evaluate("A['rad-start']({n:'10'})");await pg.wait_for_timeout(1200)
    await pg.screenshot(path="/home/claude/k_q.png",full_page=True)
    await pg.evaluate("A['rad-pick']({d:RQ.list[0].dx})");await pg.wait_for_timeout(1200)
    await pg.screenshot(path="/home/claude/k_ans.png",full_page=True)
    # ekg card in interna okruh 18
    await pg.evaluate("S.mine=S.mine||{};const c=CARDS.find(c=>c.id==='med-interna-18-e0');sub='interna';okr=18;cur=c;revealed=false;tab='study';page='study';render()");await pg.wait_for_timeout(4000)
    await pg.screenshot(path="/home/claude/k_card.png",full_page=True)
    await pg.evaluate("const c=CARDS.find(c=>c.id==='med-lib-med-4-chirurgie-17005-r0');sub=c.subj;okr=17005;cur=c;revealed=true;render()");await pg.wait_for_timeout(1500)
    await pg.screenshot(path="/home/claude/k_card2.png",full_page=True)
    await pg.evaluate("A['hub-ekg']()");await pg.wait_for_timeout(3000)
    await pg.screenshot(path="/home/claude/k_ekg.png")
    print(errs);await b.close()
asyncio.run(main());srv.kill()

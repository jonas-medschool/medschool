import asyncio,subprocess,time,sys
from playwright.async_api import async_playwright
root=sys.argv[1] if len(sys.argv)>1 else "/home/claude/app"
srv=subprocess.Popen(["python3","-m","http.server","8765"],cwd=root,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path="/usr/bin/google-chrome");pg=await b.new_page(viewport={"width":390,"height":844});errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
    await pg.goto("http://localhost:8765/index.html");await pg.wait_for_timeout(2500)
    await pg.evaluate("S.skinSeen=2;const o=document.getElementById('skov');o&&o.remove();")
    print(await pg.evaluate("JSON.stringify({n:CARDS.filter(c=>c.subj==='lib-med-4-neurologie').length,lib:libFind('lib-med-4-neurologie')&&libFind('lib-med-4-neurologie').name,okr:OKR[38113]})"))
    await pg.evaluate("S.mine=S.mine||{};S.mine['lib-med-4-neurologie']=true;save();A['open-deck']({id:'lib-med-4-neurologie'})");await pg.wait_for_timeout(400)
    await pg.screenshot(path="/home/claude/psy_deck.png")
    await pg.evaluate("thOpen('lib-med-4-neurologie',38113)");await pg.wait_for_timeout(300)
    await pg.click('[data-act="th-step"][data-v="1"]');await pg.wait_for_timeout(1200)
    print(await pg.evaluate("JSON.stringify({f:TH.fixed,li:document.querySelectorAll('.thbox li').length})"))
    h=await pg.evaluate("document.documentElement.scrollHeight");await pg.set_viewport_size({"width":390,"height":min(h,2400)});await pg.screenshot(path="/home/claude/psy_th.png")
    print(errs);await b.close()
asyncio.run(main());srv.kill()

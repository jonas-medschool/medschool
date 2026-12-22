import asyncio,subprocess,time
from playwright.async_api import async_playwright
srv=subprocess.Popen(["python3","-m","http.server","8765"],cwd="/home/claude/app",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
MOCK="""window.claude={use:k=>Promise.resolve(k==='sample'?{json:async(p)=>{await new Promise(r=>setTimeout(r,200));if(p.includes('TEXT STUDENTA'))return {skore:55,ma:['**EKG** základní metoda','Holter'],chybi:['**Echokardiografie** – EF','Katetrizace'],chyby:['Holter není zátěžový test'],tip:'Zaměř se na zobrazovací metody.'};return {intro:'Kardiologická **vyšetření**.',sekce:[{h:'Neinvazivní',b:['**EKG**','ECHO']}],zasady:['a'],pasti:['x']};}}:null)};"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path="/usr/bin/google-chrome")
    pg=await b.new_page(viewport={"width":390,"height":844});errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
    await pg.add_init_script(MOCK)
    await pg.goto("http://localhost:8765/index.html");await pg.wait_for_timeout(1500)
    await pg.screenshot(path="/home/claude/v_pick.png")
    await pg.click('.skin[data-v="cyber"]');await pg.wait_for_timeout(300);await pg.click('[data-act="skin-done"]')
    # seed studied cards in okruhs 1,2,3,4
    await pg.evaluate("""()=>{const td=dayNum(Date.now());let k=0;for(const c of CARDS){if(c.subj==='interna'&&[1,2,3,4].includes(c.note.o)){S.cards[c.id]={s:'review',ivl:5,due:td-(k%3),ease:2.5,step:0,lapses:0,reps:2,S:5,D:5,lrd:td-5,u:1};k++;}}for(let i=0;i<120;i++)if(Math.random()<.7)S.log[td-i]={t:Math.floor(Math.random()*240),rt:0,rc:0,d:{}};S.thV=0;thMigrate();save();render();}""")
    await pg.wait_for_timeout(500)
    for sk in ["neon","term","holo","signal","ios"]:
      await pg.evaluate(f"S.skin='{sk}';applySkin();page='home';tab='study';render()");await pg.wait_for_timeout(700)
      await pg.screenshot(path=f"/home/claude/v_home_{sk}.png")
    await pg.evaluate("S.skin='neon';applySkin();render()")
    await pg.click('[data-act="mix-go"]');await pg.wait_for_timeout(200)
    await pg.screenshot(path="/home/claude/v_mix1.png")
    for i in range(20):
      await pg.click('[data-act="mix-show"]');await pg.click(f'[data-act="mix-grade"][data-g="{1 if i%4==0 else 3}"]')
    await pg.screenshot(path="/home/claude/v_mixend.png",full_page=True)
    await pg.evaluate("A['mix-exit']();A['open-deck']({id:'interna'})");await pg.wait_for_timeout(200)
    await pg.click('[data-act="th-open"]');await pg.wait_for_timeout(200)
    await pg.click('[data-act="th-step"][data-v="1"]');await pg.wait_for_timeout(600)
    print(await pg.inner_text('[data-act="th-step"][data-v="2"]'))
    await pg.click('[data-act="th-step"][data-v="2"]');await pg.fill('#threc','EKG, holter je zátěžový');await pg.click('[data-act="th-rec"]');await pg.wait_for_timeout(600)
    await pg.screenshot(path="/home/claude/v_recall.png",full_page=True)
    await pg.click('[data-act="th-step"][data-v="3"]')
    print("bars",await pg.evaluate("document.querySelectorAll('.thsteps i.on').length"))
    for i in range(3):
      await pg.click('[data-act="th-show"]');await pg.click('[data-act="th-rate"][data-v="1"]')
    await pg.screenshot(path="/home/claude/v_res.png")
    print("step",await pg.evaluate("TH.step"),await pg.evaluate("JSON.stringify(Object.keys(S.th))"))
    await pg.click('[data-act="th-cards"]');await pg.wait_for_timeout(200)
    await pg.screenshot(path="/home/claude/v_card.png")
    await pg.evaluate("A.tab({v:'more'})");await pg.wait_for_timeout(200);await pg.screenshot(path="/home/claude/v_more.png")
    print("errors",errs)
    await b.close()
asyncio.run(main());srv.kill()

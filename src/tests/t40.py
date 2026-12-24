# offline obrázky + přeskočení karty
import asyncio,http.server,threading,socketserver
from playwright.async_api import async_playwright
D='/home/claude/medschool'
class H(http.server.SimpleHTTPRequestHandler):
  def __init__(s,*a,**k):super().__init__(*a,directory=D,**k)
  def log_message(s,*a):pass
class T(socketserver.ThreadingTCPServer):allow_reuse_address=True;daemon_threads=True
srv=T(('127.0.0.1',8796),H);threading.Thread(target=srv.serve_forever,daemon=True).start()
SET="""()=>{S.skinSeen=2;S.skin='ios';document.querySelectorAll('.ov,#skov').forEach(e=>e.remove());
 const e=CARDS.filter(c=>c.subj==='interna'&&/data-ekg/.test(c.note.q)).slice(0,2),r=CARDS.filter(c=>c.subj==='interna'&&/data-rimg/.test(c.note.q)).slice(0,1),t=CARDS.filter(c=>c.subj==='interna'&&!/data-(ekg|rimg)/.test(c.note.q)).slice(0,2);
 S.cards={};const td=dayNum(Date.now());[...e,...r].forEach(c=>S.cards[c.id]={s:'review',ivl:5,due:td-3,reps:2,lapses:0,ease:2.5,S:5,D:5});t.forEach(c=>S.cards[c.id]={s:'review',ivl:5,due:td-1,reps:2,lapses:0,ease:2.5,S:5,D:5});
 presetOf('interna').newPerDay=0;S.mine={interna:1};tab='study';save();}"""
async def go(b,dl):
  ctx=await b.new_context(viewport={"width":390,"height":844});pg=await ctx.new_page();errs=[];pg.on("pageerror",lambda e:errs.append(str(e)[:200]))
  if not dl: await pg.add_init_script("window.__no=1;Object.defineProperty(navigator,'connection',{value:{saveData:true}})")
  U="http://localhost:8796/index.html";await pg.goto(U);await pg.wait_for_timeout(16000 if dl else 6000)
  print('DL',dl,'stazeno',await pg.evaluate("imgScan().then(()=>IMG_HAVE.size+'/'+imgFiles().length)"))
  await pg.evaluate(SET);await pg.evaluate("tab='more';render()");await pg.wait_for_timeout(500);print(await pg.inner_text('#imgstat'))
  await pg.evaluate("tab='study';sub='interna';A['study-all']({})");
  if not dl:
    # simulace: karta už je zobrazená, spojení padne bez navigator.onLine
    await pg.evaluate("S.cards;0")
  await ctx.set_offline(True);await pg.reload();await pg.wait_for_timeout(3000)
  if dl:
    await pg.evaluate("sub='interna';A['study-all']({})");await pg.wait_for_timeout(1500)
    print('karta',await pg.evaluate("cur.id"),'canvas',await pg.locator('.medq canvas').count(),'fail',await pg.locator('.imgfail').count())
    await pg.screenshot(path='/tmp/a.png')
    seen=[]
    for i in range(6):
      c=await pg.evaluate("cur&&cur.id");seen.append(c)
      if not c:break
      await pg.click('[data-act=card-skip]');await pg.wait_for_timeout(400)
    print('preskoceno',seen);print(await pg.inner_text('.card'));await pg.screenshot(path='/tmp/b.png')
    print('hodnoceni',await pg.evaluate("(S.rev||[]).length"));await pg.click('[data-act=skip-back]');print('zpet',await pg.evaluate("cur.id"))
    await pg.evaluate("cur=CARDS.find(c=>c.subj==='interna'&&/data-rimg/.test(c.note.q));revealed=true;render()");await pg.wait_for_timeout(1500)
    print('rtg',await pg.evaluate("document.querySelector('.card img[data-rimg]').src.slice(0,5)"));await pg.screenshot(path='/tmp/c.png')
  else:
    await pg.evaluate("sub='interna';A['study-all']({})");s=[]
    for i in range(4):
      c=await pg.evaluate("cur&&cur.id");s.append(c)
      if not c:break
      await pg.click('[data-act=reveal]');await pg.click('.g3');await pg.wait_for_timeout(700)
    print('offline poradi',s);print(await pg.inner_text('.card'))
    # onLine lže: obrázek selže na zobrazené kartě
    await pg.evaluate("Object.defineProperty(navigator,'onLine',{get:()=>true});SKIP.clear();next()");await pg.wait_for_timeout(1500)
    print('lziva sit',await pg.evaluate("cur&&cur.id"),await pg.locator('.imgfail').count());await pg.screenshot(path='/tmp/d.png')
    await pg.click('.imgfail [data-act=card-skip]');await pg.wait_for_timeout(1200);print('po preskoceni',await pg.evaluate("cur&&cur.id"),await pg.locator('.imgfail').count())
    await pg.evaluate("tab='cases';casesMode='ekg';render()");await pg.wait_for_timeout(1000);print('klinika',await pg.locator('.imgfail').count())
    await ctx.set_offline(False);await pg.evaluate("tab='study';page='study';sub='interna';SKIP.clear();for(const k in IMG_BAD)delete IMG_BAD[k];next()");await pg.wait_for_timeout(3000);print('online canvas',await pg.locator('.medq canvas').count())
  print('chyby',errs);await ctx.close()
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path="/usr/bin/google-chrome");await go(b,True);await go(b,False);await b.close()
asyncio.run(main())

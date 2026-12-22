import asyncio,subprocess,time,json,sys
from playwright.async_api import async_playwright
srv=subprocess.Popen(["python3","-m","http.server","8792"],cwd="/home/claude/app",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path="/usr/bin/google-chrome");pg=await b.new_page(viewport={"width":390,"height":844});errs=[];pg.on("pageerror",lambda e:errs.append(str(e)[:300]));pg.on("console",lambda m:m.type in("warning",) and errs.append(m.text[:200]))
    await pg.goto("http://localhost:8792/index.html");await pg.wait_for_timeout(2500)
    n=[0]
    async def S(name,js,wait=500):
      try: r=await pg.evaluate(js)
      except Exception as e: r='ERR '+str(e)[:250]
      await pg.wait_for_timeout(wait);print(f"[{n[0]}] {name}:",str(r)[:900]);await pg.screenshot(path=f"/tmp/n_{n[0]}.png");n[0]+=1
    await S("fresh","S.skinSeen=2;const o=document.getElementById('skov');o&&o.remove();render();V.innerText.replace(/\\n+/g,' | ').slice(0,400)")
    await S("year5","A['pick-year']({y:'5'});[trackSubjs().map(s=>s.name).join(','),V.innerText.replace(/\\n+/g,' | ').slice(0,500)]")
    await S("plan add","A.tab({v:'plan'});document.querySelector('#pl-s').value='interna';PL.add.subj='interna';document.querySelector('#pl-d').value=plAdd(plToday(),41);document.querySelector('#pl-m').value=120;A['pl-add']();V.innerText.replace(/\\n+/g,' | ').slice(0,1500)")
    await S("core","A['pl-scope']({v:'core'});V.innerText.replace(/\\n+/g,' | ').slice(0,1600)")
    await S("scroll","window.scrollTo(0,650)")
    await S("apply","A['pl-apply']();[presetOf('interna').newPerDay,nextOkr('interna'),counts('interna')]")
    await S("tiers","A['pl-tiers']();document.querySelector('#tov').innerText.slice(0,300)")
    await S("tier click","document.querySelector('[data-to=\"1\"]').click();[tierOf('interna',1),document.querySelector('[data-to=\"1\"]').textContent]",700)
    await S("esc","document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));document.querySelectorAll('.ov').length")
    await S("home","A.tab({v:'study'});V.innerText.replace(/\\n+/g,' | ').slice(0,700)")
    await S("search","const t0=performance.now();openSearch('digoxin');const r=[Math.round(performance.now()-t0),document.querySelector('#srb').innerText.slice(0,500)];r")
    await S("search card","document.querySelector('#srb [data-s=card]').click();document.querySelector('#srb .det').innerText.slice(0,300)")
    await S("read","document.querySelector('#srb .det [data-s=read]').click()",900)
    await S("read txt","[...document.querySelectorAll('.ov')].length+' '+document.querySelector('#rdb').innerText.slice(0,300)")
    await S("close","document.querySelectorAll('.ov').forEach(x=>x._close());document.body.style.overflow")
    await S("search2","openSearch('plicní embolie');document.querySelector('#srb').innerText.slice(0,700)")
    await S("close","document.querySelectorAll('.ov').forEach(x=>x._close())")
    await S("study","S.th['interna|4']={d:Date.now(),sc:1,min:5};save();sub='interna';okr=null;tab='study';page='study';cur=pick(sub,null);revealed=true;render();[cur.id,V.innerText.slice(0,500)]")
    await S("edit","A['card-edit']({id:cur.id});document.querySelector('#eda').value")
    await S("edit save","document.querySelector('#eda').value='Nová **odpověď**\\ndruhý řádek <x>';document.querySelector('[data-e=ok]').click();[cur.note.a,JSON.stringify(S.edit)]")
    await S("edit revert","A['card-edit']({id:cur.id});document.querySelector('[data-e=re]').click();cur.note.a.slice(0,120)")
    await S("grade","answer(1);answer(3);S.rev.length")
    await S("test wrong","TW.sid='lib-med-5-pediatrie';A.tab({v:'test'});startTest(false);for(let i=0;i<3;i++){A.pick({oi:i==0?'0':'1'});A['test-next']()};[JSON.stringify(S.err)]")
    await S("setup","test=null;render();V.innerText.replace(/\\n+/g,' | ').slice(-420)")
    await S("err","TW.sid=null;A['err-open']();document.querySelector('#erov').innerText")
    await S("err go","document.querySelector('[data-g=m]').click();V.innerText.slice(0,200)")
    await S("lib","test=null;A.tab({v:'lib'});V.innerText.slice(0,200)")
    await S("merge","(()=>{const a=JSON.parse(JSON.stringify(S)),b=JSON.parse(JSON.stringify(S));b.rad={x:{ok:1,bad:0,t:5}};b.mod=1;const o=mergeS(a,b);return JSON.stringify([o.rad,o.edit,o.scope,o.tier,o.err])})()")
    print(errs);await b.close()
asyncio.run(main());srv.kill()

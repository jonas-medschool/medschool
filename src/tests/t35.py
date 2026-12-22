import asyncio,subprocess,time
from playwright.async_api import async_playwright
srv=subprocess.Popen(["python3","-m","http.server","8769"],cwd="/home/claude/app",stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path="/usr/bin/google-chrome");pg=await b.new_page()
    await pg.goto("http://localhost:8769/index.html");await pg.wait_for_timeout(3000)
    print(await pg.evaluate("""(()=>{const c={};CARDS.forEach(x=>{const s=x.subj||x.sid||x.s;c[s]=(c[s]||0)+1});
      const L=(typeof LIB!=='undefined'?LIB:(typeof SUBJ!=='undefined'?SUBJ:null));return JSON.stringify({keys:Object.keys(c).length,c, lib: L?JSON.stringify(L).slice(2900,9000):Object.keys(window).filter(k=>/lib|subj|year/i.test(k)).join(',')})})()"""))
    await b.close()
asyncio.run(main());srv.kill()

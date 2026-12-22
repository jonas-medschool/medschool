# PWA: offline + aktualizace stáhne jen změněné
import asyncio,subprocess,time,shutil,os,re,http.server,threading,socketserver
from playwright.async_api import async_playwright
D='/tmp/pwa';shutil.rmtree(D,ignore_errors=True);shutil.copytree('/home/claude/medschool',D,ignore=shutil.ignore_patterns('.git'))
hits=[]
class H(http.server.SimpleHTTPRequestHandler):
  def __init__(s,*a,**k):super().__init__(*a,directory=D,**k)
  def log_message(s,*a):hits.append(s.path)
class T(socketserver.ThreadingTCPServer):allow_reuse_address=True;daemon_threads=True
srv=T(('127.0.0.1',8795),H);threading.Thread(target=srv.serve_forever,daemon=True).start()
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path="/usr/bin/google-chrome");ctx=await b.new_context(viewport={"width":390,"height":844});pg=await ctx.new_page();errs=[];pg.on("pageerror",lambda e:errs.append(str(e)[:200]))
    await pg.goto("http://localhost:8795/index.html");await pg.wait_for_timeout(9000)
    print('caches',await pg.evaluate("caches.keys()"),'polozek',await pg.evaluate("caches.keys().then(k=>caches.open(k[0])).then(c=>c.keys()).then(k=>k.length)"))
    await pg.evaluate("radBundle(3).then(()=>1)");await pg.wait_for_timeout(800)
    # nová verze: změna jednoho souboru
    f=D+'/mcq-gyn.js';open(f,'a').write('\n//x\n')
    import hashlib;old=re.search(r'mcq-gyn\.js\?v=(\w+)',open(D+'/sw.js').read()).group(1);new=hashlib.sha256(open(f,'rb').read()).hexdigest()[:10]
    for g in ['index.html','sw.js']:
      t=open(D+'/'+g).read().replace(old,new);t=re.sub(r'const V="ms-\w+"','const V="ms-test2"',t);open(D+'/'+g,'w').write(t)
    hits.clear();await pg.reload();await pg.wait_for_timeout(7000)
    print('po aktualizaci stazeno',sorted(set(h.split('?')[0] for h in hits)))
    print('caches',await pg.evaluate("caches.keys()"),'radb zachovano',await pg.evaluate("caches.match(assetU('radb/b03.json')).then(r=>!!r)"))
    await ctx.set_offline(True);srv.shutdown();await pg.reload();await pg.wait_for_timeout(3000)
    print('offline karet',await pg.evaluate("CARDS.length"),await pg.evaluate("loadTeorie('interna').then(()=>!!teoGet('interna',4))"),errs);await b.close()
asyncio.run(main())

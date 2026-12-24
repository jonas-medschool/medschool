#!/bin/bash
# build artifact index + PWA, args: VER
set -e
cd /home/claude/app
python3 - <<'P'
mods=['v%d.js'%i for i in range(17,38)]
s=open('index.orig.html').read();m='/* ================= START ================= */'
s=s.replace(m,'\n'.join(open(f).read() for f in mods)+'\n'+m).replace('applyTheme();render();initCaps();','applyTheme();thMigrate();render();initCaps();')
open('index.html','w').write(s)
P
cp teorie-*.js lib-*.js mcq-*.js $(cat newlibs.txt) radio-db.js med-cards.js rad-idx.js cases2.js ekg.js interna-A.js interna-B.js /home/claude/medschool/ 2>/dev/null || true
python3 - <<'P'
# PWA: verze každého souboru = otisk obsahu, telefon stahuje jen to, co se změnilo
import re,glob,os,hashlib,json
R='/home/claude/medschool/'
H=lambda f:hashlib.sha256(open(R+f,'rb').read()).hexdigest()[:10]
r=open('/home/claude/repo/index.html').read().split('\n') if os.path.exists('/home/claude/repo/index.html') else open(R+'index.html').read().split('\n')
a=open('/home/claude/app/index.html').read().split('\n')
a[5]=r[5];a[6]=r[6]
s='\n'.join(a)
s=re.sub(r'<script src="([\w\-]+\.js)(\?v=\w+)?"',lambda m:'<script src="%s?v=%s"'%(m.group(1),H(m.group(1))),s)
eager=[m for m in re.findall(r'<script src="([\w\-]+\.js)\?v=',s)]
lazy=sorted(set([os.path.basename(x) for x in glob.glob(R+'teorie-*.js')]+['ekg.js','cases2.js','radio-db.js']+['radb/'+os.path.basename(x) for x in glob.glob(R+'radb/*.json')])-set(eager))
lazy=[f for f in lazy if os.path.exists(R+f)]
V={f:H(f) for f in lazy}
inj='<script>window.ASSETV=%s;</script>'%json.dumps(V)+''.join('<script src="%s?v=%s"></script>'%(f,H(f)) for f in ['config.js','auth.js','shim.js'])
k=s.index('<script src="vet-lib.js?v=');s=s[:k]+inj+s[k:]
s=s.replace('</body>','<script src="pwa.js?v=%s"></script></body>'%H('pwa.js'),1)
open(R+'index.html','w').write(s)
core=["./","index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"]
A=['%s?v=%s'%(f,H(f)) for f in ['config.js','auth.js','shim.js','pwa.js']+eager]+['%s?v=%s'%(f,V[f]) for f in lazy if f.startswith('teorie-')]
L=['%s?v=%s'%(f,V[f]) for f in lazy if not f.startswith('teorie-')]
ver=hashlib.sha256((s+''.join(A+L)).encode()).hexdigest()[:12]
open(R+'sw.js','w').write('const V="ms-%s",C=%s,A=%s,L=%s;\n'%(ver,json.dumps(core),json.dumps(A),json.dumps(L))+open('/home/claude/sw.tpl.js').read())
print('PWA',ver,len(eager),'eager',len(lazy),'lazy')
P

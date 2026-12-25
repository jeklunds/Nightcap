#!/usr/bin/env python3
"""Bygger nightcap-offline.html: en enda fil med allt inbakat (CSS, JS, bilder, typsnitt, frågepaket).
Kör: python3 tools/build-single.py   ->  dist/nightcap-offline.html"""
import re,base64,glob,os,json
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rd=lambda p:open(os.path.join(root,p),encoding='utf8').read()
b64=lambda p:base64.b64encode(open(os.path.join(root,p),'rb').read()).decode()
mime={'webp':'image/webp','png':'image/png','ttf':'font/ttf','woff2':'font/woff2'}
uri=lambda p:f"data:{mime[p.rsplit('.',1)[1]]};base64,{b64(p)}"
html=rd('index.html')
css=rd('style.css')
css=re.sub(r'url\((img|fonts)/([^)]+)\)',lambda m:f"url({uri(m.group(1)+'/'+m.group(2))})",css)
assets={p.replace(root+'/',''):uri(p.replace(root+'/','')) for p in glob.glob(root+'/img/*.webp')}
pics={p.replace(root+'/',''):uri(p.replace(root+'/','')) for p in sorted(glob.glob(root+'/img/land/*/*.webp'))}
app=rd('app.js')
n0=app.count('img/')
reps=[("src=\"img/${n}.webp\"","src=\"${__A(`img/${n}.webp`)}\""),
 ("href=\"img/krita-${n}.webp\"","href=\"${__A(`img/krita-${n}.webp`)}\""),
 ("src=\"img/logo-nightcap.webp\"","src=\"${__A('img/logo-nightcap.webp')}\"")]
for a,b in reps:
    assert a in app,a
    app=app.replace(a,b)
# En ensam fil har ingen sw.js att registrera
a="'serviceWorker' in navigator && location.protocol"
assert app.count(a)==1
app=app.replace(a,"false && location.protocol")
scripts={}
def inline(m):
    src=m.group(1)
    # Frågepaketen bakas in, så att bibliotek.js aldrig behöver hämta något
    if src=='bibliotek.js':
        files={p.replace(root+'/',''):{'questions':json.loads(open(p,encoding='utf8').read())['questions']} for p in sorted(glob.glob(root+'/packs/*/*.json'))}
        return '<script>window.NC_FILES='+json.dumps(files,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')+';window.NC_PICS='+json.dumps(pics)+';</script>\n<script>'+rd(src)+'</script>'
    if src=='app.js': return '<script>window.__ASSETS='+json.dumps(assets)+';window.__A=p=>window.__ASSETS[p]||p;</script>\n<script>'+app.replace('</script','<\\/script')+'</script>'
    return '<script>'+rd(src).replace('</script','<\\/script')+'</script>'
html=re.sub(r'<script src="([^"]+)"></script>',inline,html)
html=re.sub(r'<link rel="(manifest|apple-touch-icon)"[^>]*>\n?','',html)
html=html.replace('<link rel="stylesheet" href="style.css">','<style>'+css+'</style>')
os.makedirs(os.path.join(root,'dist'),exist_ok=True)
out=os.path.join(root,'dist','nightcap-offline.html'); open(out,'w',encoding='utf8').write(html)
print(out,round(len(html)/1024),'kB')

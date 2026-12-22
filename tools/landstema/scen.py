"""Renderar en bild av ett land. python scen.py land=nz ljus=v|h|lampa lager=bas|namn0|namn1|rorlig px=1050 spp=64 ut=bild.png
Provbild i detalj: zoom=1.6 cx=0 cy=0 (scenmått, 4.0 = hela underlägget)."""
import sys,os,importlib
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
A=dict(a.split('=') for a in sys.argv[1:]);import underlagg as U
L=importlib.import_module('lander.'+A['land']);lj=A.get('ljus','v');lager=A.get('lager','bas');ens=getattr(L,'ENSAM',None) if A.get('ensam') else None
U.ny_scen(L.FORM);U.material(**L.MATERIAL())
if not A.get('ensam'):U.ram();L.kant()
L.symbol()
if not A.get('ensam'):L.flagga()
if hasattr(L,'rorlig'):
    fore=set(U.S.collection.objects);L.rorlig();ror=set(U.S.collection.objects)-fore
    for q in ror:
        if lager in('bas','namn0','namn1'):q.hide_render=True
    if lager=='rorlig':
        for q in fore:
            if q.type!='LIGHT':q.is_shadow_catcher=True
if lager.startswith('namn'):L.skylt(int(lager[-1]))
if lager=='allt' or(lager=='bas' and L.NAMN[0]==L.NAMN[1]):L.skylt(0)
if hasattr(L,'ljus'):L.ljus(lj)
U.ljus(lj,getattr(L,'STYRKA',1))
bit=getattr(L,'NAMNRUTA',None) if lager.startswith('namn') else getattr(L,'RORLIGRUTA',None) if lager=='rorlig' else None
if A.get('bit'):bit=[float(v) for v in A['bit'].split(',')]      # rendera om bara en ruta: bit=x0,y0,x1,y1
U.fota(A.get('ut','ut.png'),int(A.get('px',600)),int(A.get('spp',48)),bit,float(A.get('zoom',4)),float(A.get('cx',0)),float(A.get('cy',0)))

"""Visar en teckning medan den växer fram: figuren stor och i telefonens storlek, och hörnets motiv.
Banderollen målas av press.py, se ut/<kod>/ram.webp eller telefon.js för den.
Kör efter rita.js: python3 titta.py nz  ->  ut/titta_nz.png. Kräver pillow."""
import json,os,sys
from PIL import Image
H=os.path.dirname(os.path.abspath(__file__))
for land in sys.argv[1:] or ['nz']:
    las=lambda n:Image.open(f'{H}/arbete/{land}/{n}.png').convert('RGBA')
    F=json.load(open(f'{H}/arbete/{land}/farger.json'));falt=F['falt'];o=Image.new('RGB',(1500,784),'#1a0d07');b=Image.new('RGBA',(1800,1416),falt)
    for n in(['bak'] if os.path.exists(f'{H}/arbete/{land}/bak.png') else [])+['ben','kropp']:b.alpha_composite(las(n))
    b=b.convert('RGB');o.paste(b.resize((990,779),Image.LANCZOS),(0,0))
    liten=b.resize((152,120),Image.LANCZOS);o.paste(liten,(1000,0));o.paste(liten.resize((456,360),Image.NEAREST),(1000,130))   # telefonens storlek, och samma bild tre gånger större
    still=Image.new('RGBA',(1800,1416),falt);still.alpha_composite(las('ben'));o.paste(still.convert('RGB').resize((320,252),Image.LANCZOS),(1000,510))   # utan det som rör sig
    h=Image.new('RGBA',(360,360),F['botten']);h.alpha_composite(las('horn'));h=h.convert('RGB');o.paste(h.resize((170,170),Image.LANCZOS),(1325,510));o.paste(h.resize((30,30),Image.LANCZOS),(1325,690))
    os.makedirs(H+'/ut',exist_ok=True);o.save(f'{H}/ut/titta_{land}.png');print(f'Titta själv: tools/landstema/ut/titta_{land}.png')

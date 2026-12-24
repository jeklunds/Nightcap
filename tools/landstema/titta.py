"""Visar en teckning medan den växer fram: figuren stor och i telefonens storlek, kanten och hörnet likaså.
Bandet slutar tvärt vid hörnet här. Det är press.py som drar det vidare bakom hörnets motiv.
Kör efter rita.js: python3 titta.py nz  ->  ut/titta_nz.png. Kräver pillow."""
import os,sys
from PIL import Image
H=os.path.dirname(os.path.abspath(__file__))
for land in sys.argv[1:] or ['nz']:
    las=lambda n:Image.open(f'{H}/arbete/{land}/{n}.png').convert('RGBA')
    falt=open(f'{H}/arbete/{land}/falt.txt').read().strip();o=Image.new('RGB',(1500,1010),'#1a0d07');b=Image.new('RGBA',(1800,1416),falt)
    for n in('ben','kropp'):b.alpha_composite(las(n))
    b=b.convert('RGB');o.paste(b.resize((990,779),Image.LANCZOS),(0,0))
    liten=b.resize((152,120),Image.LANCZOS);o.paste(liten,(1000,0));o.paste(liten.resize((456,360),Image.NEAREST),(1000,130))   # telefonens storlek, och samma bild tre gånger större
    still=Image.new('RGBA',(1800,1416),falt);still.alpha_composite(las('ben'));o.paste(still.convert('RGB').resize((250,197),Image.LANCZOS),(1000,510))   # utan det som rör sig
    kant,horn=las('kant').convert('RGB'),las('horn').convert('RGB');o.paste(horn.resize((200,200),Image.LANCZOS),(5,795));o.paste(kant.resize((560,200),Image.LANCZOS),(210,795))
    rad=Image.new('RGB',(192,30),kant.getpixel((2,2)))
    for x in(0,162):rad.paste(horn.resize((30,30),Image.LANCZOS),(x,0))
    for x in(30,96):rad.paste(kant.resize((66,24),Image.LANCZOS),(x,3))
    o.paste(rad.resize((576,90),Image.NEAREST),(790,800));o.paste(rad,(790,900));os.makedirs(H+'/ut',exist_ok=True);o.save(f'{H}/ut/titta_{land}.png');print(f'Titta själv: tools/landstema/ut/titta_{land}.png')

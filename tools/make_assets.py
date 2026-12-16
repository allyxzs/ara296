#!/usr/bin/env python3
"""Gera assets/logo.svg, assets/print.png e assets/demo.gif (PIL, offline)."""
import pathlib
from PIL import Image, ImageDraw, ImageFont

ROOT = pathlib.Path(__file__).resolve().parent.parent
CFG = {'num': '296', 'pill': 'ARA 296 · 127.0.0.1:2960', 'title': 'Patrimônio & Bairro', 'subtitle': 'Lugares, histórias e prioridades do bairro fictício', 'stats': [('8', 'lugares'), ('101', 'histórias'), ('3', 'críticos'), ('93.1', 'idade média')], 'rows': [('Ponte de Ferro Velha', '1903 · estado 1/5 · sem proteção', 0.96), ('Cinema Aurora', '1948 · 21 histórias · sem proteção', 0.74), ('Escola Grupo Escolar', '1927 · estado 2/5 · protegida', 0.68), ('Capela do Rosário', '1898 · 19 histórias · protegida', 0.55)], 'bg': (18, 12, 8), 'glow': (242, 165, 65), 'card': (43, 29, 18), 'card_hi': (74, 47, 24), 'border': (107, 74, 42), 'track': (58, 38, 22), 'accent': (247, 200, 115), 'text': (243, 226, 199), 'muted': (203, 181, 154), 'bg_hex': '#120c08', 'accent_hex': '#f7c873', 'muted_hex': '#cbb59a'}

def font(size, bold=False):
    for path in ["/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
                 "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf"]:
        try: return ImageFont.truetype(path, size)
        except Exception: pass
    return ImageFont.load_default()

def frame(step=0):
    W,H=1100,640
    img=Image.new("RGB",(W,H),CFG["bg"]); d=ImageDraw.Draw(img,"RGBA")
    # brilho radial simples
    for r in range(420,0,-40):
        d.ellipse([W-180-r,-180-r,W-180+r,-180+r],fill=CFG["glow"]+(10,))
    d.rounded_rectangle([36,30,300,66],18,fill=CFG["card"],outline=CFG["accent"])
    d.text((54,40),CFG["pill"],font=font(17,True),fill=CFG["accent"])
    d.text((36,84),CFG["title"],font=font(46,True),fill=CFG["text"])
    d.text((38,142),CFG["subtitle"],font=font(20),fill=CFG["muted"])
    x=36
    for value,label in CFG["stats"]:
        d.rounded_rectangle([x,190,x+240,300],24,fill=CFG["card"],outline=CFG["accent"])
        d.text((x+22,206),str(value),font=font(52,True),fill=CFG["accent"])
        d.text((x+22,268),label,font=font(17),fill=CFG["muted"]); x+=262
    y=330
    for i,(name,detail,bar) in enumerate(CFG["rows"]):
        hi = (i==step%len(CFG["rows"]))
        d.rounded_rectangle([36,y,1064,y+62],20,fill=CFG["card_hi"] if hi else CFG["card"],outline=CFG["accent"] if hi else CFG["border"])
        d.text((58,y+10),name,font=font(21,True),fill=CFG["text"])
        d.text((58,y+36),detail,font=font(15),fill=CFG["muted"])
        bw=int(300*bar)
        d.rounded_rectangle([720,y+22,1020,y+40],9,fill=CFG["track"])
        d.rounded_rectangle([720,y+22,720+bw,y+40],9,fill=CFG["accent"])
        y+=76
    return img

def main():
    assets=ROOT/"assets"; assets.mkdir(exist_ok=True)
    logo=f'''<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220" viewBox="0 0 220 220"><rect width="220" height="220" rx="48" fill="{CFG["bg_hex"]}"/><circle cx="110" cy="96" r="52" fill="none" stroke="{CFG["accent_hex"]}" stroke-width="10"/><text x="110" y="112" text-anchor="middle" font-family="Georgia,serif" font-size="44" font-weight="bold" fill="{CFG["accent_hex"]}">{CFG["num"]}</text><text x="110" y="182" text-anchor="middle" font-family="sans-serif" font-size="17" fill="{CFG["muted_hex"]}">ARA {CFG["num"]}</text></svg>\n'''
    (assets/"logo.svg").write_text(logo,encoding="utf-8")
    frame(0).save(assets/"print.png")
    frames=[frame(i) for i in range(len(CFG["rows"]))]
    frames[0].save(assets/"demo.gif",save_all=True,append_images=frames[1:],duration=900,loop=0)
    print("assets gerados:",assets)

if __name__=="__main__": main()

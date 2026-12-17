# Usage: node render.cjs "$PWD" && python3 build-pdf.py && node pdf.cjs "$PWD"
import json,os,shutil
from PIL import Image
B=json.load(open('bounds.json'))
def cuts(h,ys,maxh):
    ys=sorted(set([y for y in ys if 0<y<h]+[h]));res=[];s=0
    while s<h:
        c=[y for y in ys if s+maxh*0.4<y<=s+maxh];e=max(c) if c else min(s+maxh,h)
        if h-e<200: e=h
        res.append((s,e));s=e
    return res
shutil.rmtree('pdfimg',ignore_errors=True);os.makedirs('pdfimg')
S={}
for n,maxh in [('desktop',1780),('mobile',1560)]:
    im=Image.open(f'ac-{n}.png').convert('RGB');sc=im.size[0]/(1440 if n=='desktop' else 390)
    S[n]=[]
    for i,(a,b) in enumerate(cuts(B[n]['h'],B[n]['ys'],maxh)):
        f=f'pdfimg/{n}_{i:02d}.jpg';im.crop((0,int(a*sc),im.size[0],int(b*sc))).save(f,quality=85);S[n].append(f)
h='''<!DOCTYPE html><html><head><meta charset="utf-8"><title>Karl Jacobi – AC Funnel Wireframe</title><link href="https://fonts.googleapis.com/css2?family=Tinos:wght@400;700&display=block" rel="stylesheet">
<style>@page{size:Letter;margin:0.45in}body{font-family:Tinos,serif;color:#000;margin:0}
.pg{page-break-after:always;height:10.05in;display:flex;flex-direction:column;align-items:center}.pg:last-child{page-break-after:auto}
h1{font-size:20pt;font-weight:700;margin:0 0 4pt;align-self:flex-start}p.k{font-size:10pt;margin:0 0 8pt;align-self:flex-start}
.d{flex:1;min-height:0;display:flex;justify-content:center;align-items:flex-start}.d img{max-width:100%;max-height:100%;border:1px solid #000}
.m{flex:1;min-height:0;display:flex;gap:0.25in;justify-content:center;align-items:flex-start;width:100%}.m img{width:2.3in;border:1px solid #000}
.ft{font-size:8pt;align-self:flex-end;margin-top:4pt}</style></head><body>'''
for i,f in enumerate(S['desktop']):
    head='<h1>AC Funnel Wireframe – Desktop (1440 px)</h1><p class="k">Long-form sales letter on the left, sticky order sidebar on the right, sticky price bar at the bottom. Black labels = section names. Grey boxes with an X = image or video.</p>' if i==0 else ''
    h+=f'<div class="pg">{head}<div class="d"><img src="{f}"></div><div class="ft">Desktop {i+1}/{len(S["desktop"])}</div></div>'
m=S['mobile'];G=[m[i:i+3] for i in range(0,len(m),3)]
for i,g in enumerate(G):
    head='<h1>AC Funnel Wireframe – Mobile (390 px)</h1><p class="k">Same page in one column. Read each strip top to bottom, left to right. The order card appears after the video and repeats down the page; the sticky bar stays at the bottom of the screen.</p>' if i==0 else ''
    h+=f'<div class="pg">{head}<div class="m">'+''.join(f'<img src="{f}">' for f in g)+f'</div><div class="ft">Mobile {i+1}/{len(G)}</div></div>'
open('pdf.html','w').write(h+'</body></html>')

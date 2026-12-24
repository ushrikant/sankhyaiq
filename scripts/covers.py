"""Draws the flat cover illustrations for the most searched stories, and a share picture for every page.
Run from the repo root: python3 scripts/covers.py  (needs playwright with Chromium)."""
import json, math, re, random, html, base64, pathlib
from playwright.sync_api import sync_playwright
R = pathlib.Path('.'); OUT = R/'public/images/illustrations'; SH = R/'public/images/share'; SH.mkdir(parents=True, exist_ok=True)
rnd = random.Random(7)
W, H = 1200, 800
def rect(x,y,w,h,c,r=0,e=''): return f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="{r}" fill="{c}" {e}/>'
def circ(x,y,r,c,e=''): return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="{c}" {e}/>'
def path(d,c,e=''): return f'<path d="{d}" fill="{c}" {e}/>'
def line(d,c,w,e=''): return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" {e}/>'
def rupee(x,y,s,c): return f'<g transform="translate({x} {y}) scale({s})">'+line('M-16 -24H18M-16 -9H18M-16 -24C14 -24 14 7 -16 7L10 28',c,7)+'</g>'
def coin(x,y,r,a='#ffd23f',b='#e08a00',sym=True): return circ(x,y,r,b)+circ(x,y,r*.86,a)+(rupee(x,y,r/48,b) if sym else '')
def person(x,y,s,c,skin,hair='#1a1550'):
    return f'<g transform="translate({x:.1f} {y:.1f}) scale({s})">'+path('M-34 130V50C-34 26 -18 16 0 16S34 26 34 50V130Z',c)+rect(-8,2,16,20,skin)+circ(0,-14,22,skin)+path('M-23 -14A23 23 0 0 1 23 -14C14 -26 -8 -28 -23 -14Z',hair)+'</g>'
SK=['#8d5a3b','#a9704a','#c48a5f','#6f452d']; CL=['#e8263c','#1438c8','#ffb238','#0c3b2e','#ff7a2f','#6a2be0','#ff8fc0','#2aa198']
def bar(x,y,w,h,a,b,c): return path(f'M{x+w*.14} {y}H{x+w*.86}L{x+w} {y+h}H{x}Z',b)+path(f'M{x+w*.19} {y+h*.13}H{x+w*.81}L{x+w*.92} {y+h*.88}H{x+w*.08}Z',a)+path(f'M{x+w*.19} {y+h*.13}H{x+w*.81}L{x+w*.84} {y+h*.3}H{x+w*.16}Z',c)
def stack(x,y,n,r,a,b): return ''.join(rect(x-r,y-(i+1)*20,2*r,17,a if i%2 else b,8) for i in range(n))
def pile(a,b,c): return ''.join(bar(x,y,250,112,a,b,c) for y,xs in((560,(215,475,735)),(444,(345,605)),(328,(475,))) for x in xs)
C={}
C['gold-price-history-india']=('#47104f',circ(600,420,330,'#6b1f74')+rect(0,672,W,128,'#2f0836')+pile('#ffb51f','#a8590a','#ffe59a')+coin(1050,625,58)+coin(150,625,58)+coin(975,652,40)+''.join(path(f'M{x} {y-s}L{x+s*.25} {y-s*.25}L{x+s} {y}L{x+s*.25} {y+s*.25}L{x} {y+s}L{x-s*.25} {y+s*.25}L{x-s} {y}L{x-s*.25} {y-s*.25}Z','#fff') for x,y,s in((400,250,30),(830,210,42),(300,390,20),(930,370,22))))
C['silver-price-history-india']=('#1438c8',circ(600,420,330,'#2f55e0')+rect(0,672,W,128,'#0b1f80')+pile('#dfe6f5','#7f8db5','#ffffff')+coin(1050,625,58,'#eef2fb','#8390b8')+coin(150,625,58,'#eef2fb','#8390b8')+line('M330 210C430 300 770 300 870 210','#dfe6f5',12)+''.join(circ(330+i*45,210+math.sin(i/12*math.pi)*68+18,13,'#ffffff') for i in range(13)))
cs=['#b9f0cd','#7fe0d3','#8adcf0','#ffd23f','#ffb238','#ff8b73','#ff5d73']
C['income-tax-slabs-2026-27']=('#15135c',circ(900,250,150,'#2a2786')+''.join(rect(150+i*130,640-i*68,130,160+i*68,c) for i,c in enumerate(cs))+person(605,287,1.15,'#ffffff',SK[1],'#ff5d73')+coin(995,170,60)+rect(0,760,W,40,'#0b0a3a'))
C['ppf-sukanya-small-savings-interest-rates']=('#b9f0cd',rect(0,660,W,140,'#0c3b2e')+path('M430 400H770V640Q770 690 720 690H480Q430 690 430 640Z','#ffffff','opacity=".85"')+rect(415,370,370,40,'#0c3b2e',12)+''.join(coin(x,y,42,sym=False) for x,y in((485,640),(565,645),(645,640),(715,645),(525,575),(605,580),(685,572),(570,512),(645,514)))+line('M600 372C598 300 602 240 600 130','#1f7a4a',14)+path('M600 290C520 290 470 250 460 180C540 180 592 220 600 290Z','#2f9e57')+path('M600 240C680 240 730 200 740 130C660 130 608 170 600 240Z','#5ec26a')+path('M600 150C560 130 552 90 580 50C616 80 622 120 600 150Z','#2f9e57')+coin(300,612,48)+coin(905,612,48))
keys=''.join(rect(300+(i%4)*82,400+(i//4)*78,64,58,['#ffffff','#ffffff','#ffffff','#ffb238'][i%4] if i<15 else '#e8263c',10) for i in range(16))
C['sip-and-emi-calculator']=('#ff8b73',rect(0,700,W,100,'#c9432f')+rect(260,130,388,610,'#3b0a18',34)+rect(300,180,308,150,'#7fe0d3',12)+line('M325 300C400 296 440 270 480 240S560 200 585 196','#0c3b2e',11)+keys+''.join(stack(740+i*95,720,n,38,'#ffd23f','#ffb238') for i,n in enumerate((4,9,16,26))))
C['upi-transaction-limit']=('#7fe0d3',circ(600,400,300,'#a6efe5')+rect(0,690,W,110,'#0d2f45')+rect(250,140,280,580,'#15135c',40)+rect(270,175,240,510,'#ffffff',18)+circ(390,320,64,'#0c9a6a')+line('M360 322L382 345L424 298','#fff',14)+rect(305,425,170,24,'#15135c',12)+rect(335,470,110,18,'#b8bde6',9)+rect(300,560,180,64,'#e8263c',32)+line('M560 400H700','#15135c',12,'stroke-dasharray="4 26"')+coin(735,400,44)+rect(830,300,26,390,'#e8263c')+rect(1060,300,26,390,'#e8263c')+''.join(rect(820+i*46,270,46,44,'#ffffff' if i%2 else '#e8263c') for i in range(6))+rect(850,440,216,18,'#ffd23f',9))
def bulb(x,y,r): return line(f'M{x} 0V{y-r*1.5}','#8f97d6',6)+circ(x,y,r*1.75,'#ffb238','opacity=".22"')+circ(x,y,r*1.35,'#ffb238','opacity=".35"')+rect(x-r*.36,y-r*1.5,r*.72,r*.62,'#c3c8ec',6)+circ(x,y,r,'#fff0b0')+line(f'M{x-r*.35} {y-r*.8}L{x-r*.3} {y+r*.1}L{x-r*.1} {y-r*.15}L{x+r*.1} {y+r*.1}L{x+r*.3} {y-r*.15}L{x+r*.35} {y-r*.8}','#a8590a',max(4,r*.07))
C['electricity-bill-by-state']=('#0b0d2e',rect(0,700,W,100,'#15135c')+''.join(bulb(x,y,r) for x,y,r in((130,300,42),(290,470,52),(480,330,66),(700,500,84),(975,370,130))))
ph=[30,45,60,80,100,125,155,200,270,400]
C['salary-rank-in-india']=('#cdd0f7',circ(1010,190,120,'#ffd23f')+''.join(rect(60+i*108,760-h,108,h+40,'#6a2be0' if i%2 else '#5320b8')+person(114+i*108,760-h-113,.87,CL[i%8] if i%8!=5 else '#ffffff',SK[i%4]) for i,h in enumerate(ph))+rect(0,760,W,40,'#2a1260'))
C['rent-vs-buy-calculator-india']=('#ffe6a8',circ(600,210,150,'#ffb238','opacity=".55"')+rect(0,700,W,100,'#3a2406')+rect(588,190,24,510,'#3a2406')+path('M470 700L600 640L730 700Z','#3a2406')+line('M240 250L960 170','#3a2406',20)+circ(600,210,26,'#e8263c')+line('M240 250L130 480M240 250L350 480M960 170L850 400M960 170L1070 400','#3a2406',6)+path('M110 480H370Q350 540 240 540T110 480Z','#1438c8')+path('M830 400H1090Q1070 460 960 460T830 400Z','#1438c8')+path('M140 365L240 285L340 365Z','#e8263c')+rect(160,362,160,118,'#ffffff')+rect(222,412,36,68,'#0c3b2e')+rect(176,384,32,32,'#8adcf0')+rect(272,384,32,32,'#8adcf0')+stack(905,400,4,34,'#ffd23f','#ffb238')+stack(975,400,7,34,'#ffd23f','#ffb238')+stack(1040,400,3,26,'#ffd23f','#ffb238'))
C['census-2027-india-dates-questions']=('#ffd3df',rect(0,690,W,110,'#a51c30')+path('M300 330L650 120L1000 330Z','#e8263c')+rect(350,325,600,370,'#ffffff')+rect(570,430,160,265,'#1438c8',6)+circ(705,565,9,'#ffd23f')+''.join(rect(x,420,110,110,'#ffd23f',4)+rect(x+51,420,8,110,'#ffffff')+rect(x,471,110,8,'#ffffff') for x in(410,785))+rect(600,250,100,54,'#ffd23f',6)+''.join(rect(615+i*26,262,14,30,'#a51c30',3) for i in range(3))+person(190,545,1.25,'#0c3b2e',SK[1])+rect(212,610,70,92,'#15135c',8)+rect(219,618,56,74,'#7fe0d3',4)+''.join(rect(227,628+i*18,40,8,'#15135c',3) for i in range(3))+person(840,580,.95,'#6a2be0',SK[2])+person(925,562,1.1,'#ffb238',SK[0])+person(1010,625,.6,'#1438c8',SK[2]))
G=[(170,560,32.64,'#8adcf0'),(560,330,21.55,'#ff5d73')]
def pr(v): return 42*math.sqrt(v)
C['largest-economies-in-the-world']=('#0b0d2e',''.join(circ(rnd.random()*W,rnd.random()*H,rnd.random()*2.4+.6,'#ffffff','opacity=".7"') for _ in range(90))+circ(255,470,pr(32.64),'#8adcf0')+circ(655,300,pr(21.55),'#ff5d73')+circ(610,630,pr(4.06),'#ffb238')+circ(610,630,pr(4.06)+16,'none','stroke="#ffb238" stroke-width="5"')+''.join(circ(x,y,pr(v),c) for x,y,v,c in((960,210,5.47,'#6f7ff0'),(1080,400,4.34,'#5ee0a0'),(925,440,4.27,'#cdb8ff'),(800,610,3.55,'#8fb4ff'),(980,650,2.86,'#5ee0a0'),(1110,600,2.70,'#ff8fc0'),(450,130,2.65,'#ffd23f'))))
C['per-capita-income-by-state']=('#aeddff',circ(960,190,90,'#ffd23f')+rect(0,740,W,60,'#0b2350')+''.join(rect(120+i*170,740-h,140,h,c)+person(190+i*170,740-h-128,1,CL[(i+1)%8],SK[i%4]) for i,(h,c) in enumerate(((520,'#2a0f6e'),(330,'#b3127a'),(270,'#e8263c'),(190,'#ff7a2f'),(110,'#ffb238'),(58,'#ffe39a')))))
C['population-of-indian-states']=('#ffb51f',''.join(person(60+c*98+(r%2)*49,190+r*108,1.1,CL[(c*3+r*5)%8],SK[(c+r)%4],['#1a1550','#3a2406'][(c+r)%2]) for r in range(6) for c in range(-1,13)))
S=json.load(open('data/india-states.json')); hue=re.search(r'const HUE.*?= (\{.*?\});',open('components/stories/searched.tsx').read()).group(1)
hue=json.loads(re.sub(r'([{ ,])(\w+):',r'\1"\2":',hue)); PAL=["#ffd23f","#ff8fa3","#7fe0d3","#8fb4ff","#d3ee5e","#ffb09c","#cdb8ff"]
C['states-and-capitals-of-india']=('#063f55',f'<g transform="translate(265 22) scale(1.108)">'+''.join(f'<path d="{s["d"]}" fill="{PAL[hue[s["name"]]]}" stroke="#063f55" stroke-width="1.6" stroke-linejoin="round"/>' for s in S['shapes'])+'</g>')
C['longest-rivers-in-india']=('#aeddff',circ(930,170,80,'#ffd23f')+path('M0 360L170 150L300 300L450 90L620 330L760 190L980 400L1200 280V800H0Z','#5b6bd6')+path('M170 150L225 214L190 230L168 205L140 232L118 214Z','#fff')+path('M450 90L520 188L480 205L452 175L418 212L388 178Z','#fff')+path('M760 190L816 244L782 262L757 238L728 262L704 238Z','#fff')+path('M0 420C300 340 700 400 1200 360V800H0Z','#2f9e57')+path('M0 560C400 470 800 560 1200 470V800H0Z','#1f7a4a')+path('M455 385C560 430 300 470 420 520S800 560 640 640S300 700 330 800H900C860 720 1010 680 920 610S560 530 560 490S600 420 480 385Z','#1438c8')+path('M455 385C560 430 330 470 440 520S820 565 700 640S420 700 470 800H700C680 730 890 680 830 615S500 535 510 490S560 420 470 385Z','#3f8cff')+''.join(rect(x-5,y,10,34,'#3a2406')+path(f'M{x} {y-62}L{x+34} {y+8}H{x-34}Z','#0c3b2e') for x,y in((120,560),(200,610),(1060,520),(1130,580),(90,690),(1010,690),(1100,710))))
C['highest-mountain-peaks-in-india']=('#ff8b73',circ(600,330,190,'#ffd23f')+path('M-40 800L190 370L330 560L520 250L640 460L700 400L900 640L1010 480L1260 800Z','#c23a6b')+path('M120 800L430 330L610 130L800 370L1130 800Z','#47104f')+path('M610 130L724 274L668 262L640 330L600 262L560 350L528 262L488 266Z','#ffffff')+path('M610 130L800 370L1130 800H640L700 520L640 330Z','#2f0836','opacity=".55"')+path('M-40 800L170 600L380 720L600 610L860 740L1040 620L1260 800Z','#15135c'))
bl=[(40,300,110),(160,430,90),(260,240,120),(390,380,100),(500,190,130),(640,330,90),(740,460,110),(860,280,120),(990,400,90),(1090,340,120)]
C['most-polluted-cities-in-india-aqi']=('#ffd98a',circ(860,230,92,'#ff7a2f')+''.join(rect(x,y,w,800-y,'#b98a5a') for x,y,w in [(b[0]-30,b[1]-60,b[2]) for b in bl])+rect(0,360,W,440,'#e9b56b',0,'opacity=".55"')+''.join(rect(x,y+110,w,800-y,'#6b4a3a')+''.join(rect(x+14+i*28,y+140+j*46,14,20,'#ffd23f' if (i*j+x)%3==0 else '#4a3028') for i in range(int((w-14)//28)) for j in range(9)) for x,y,w in bl)+rect(0,520,W,90,'#e9b56b',45,'opacity=".5"')+rect(-60,620,900,110,'#f0c684',55,'opacity=".75"')+rect(500,690,800,110,'#f0c684',55,'opacity=".85"'))
def bub(x,y,w,h,c,t,fl): return rect(x,y,w,h,c,44)+path(f'M{x+t} {y+h-4}l{60 if fl else -60} 0l{0} 66Z',c)
C['chatgpt-gemini-claude-users-in-india']=('#0c3b2e',rect(450,360,300,520,'#0b0d2e',44)+rect(472,390,256,470,'#fffdf0',20)+bub(90,90,470,220,'#5ee0a0',360,1)+bub(640,60,400,200,'#8adcf0',130,0)+bub(790,370,280,150,'#ffb238',90,0)+''.join(circ(235+i*90,200,24,'#0c3b2e') for i in range(3))+''.join(rect(690,115+i*38,w,18,'#0c3b2e',9) for i,w in enumerate((300,240,170)))+''.join(circ(870+i*60,445,16,'#3a2406') for i in range(3))+''.join(rect(500,430+i*52,w,28,c,14) for i,(w,c) in enumerate(((150,'#d8d5c7'),(190,'#5ee0a0'),(120,'#d8d5c7'),(180,'#8adcf0'),(100,'#ffb238')))))
C['petrol-price-vs-ev-running-cost']=('#d3ee5e',rect(0,690,W,110,'#15361d')+rect(230,190,270,510,'#e8263c',24)+rect(265,235,200,130,'#fff4d6',10)+path('M365 250C365 250 322 300 322 324a43 32 0 0 0 86 0C408 300 365 250 365 250Z','#e8263c')+rect(265,400,200,20,'#a51c30',8)+rect(265,440,200,20,'#a51c30',8)+line('M500 300H560V560Q560 610 595 610T630 560V380L590 330','#15361d',16)+rect(205,680,320,26,'#15361d',6)+rect(770,190,210,510,'#1438c8',80)+circ(875,320,70,'#ffffff')+path('M890 262L835 332H871L858 382L915 308H878Z','#ffb238')+rect(815,440,120,18,'#8adcf0',9)+rect(815,475,80,18,'#8adcf0',9)+line('M980 420H1040V600Q1040 660 1080 640','#15361d',16)+rect(745,680,260,26,'#15361d',6))
def palm(x,y,s): return f'<g transform="translate({x} {y}) scale({s})">'+line('M0 0C-14 -120 6 -230 24 -330','#0b0d2e',20)+''.join(path(f'M24 -330Q{24+dx*.5} {-330+dy-60} {24+dx} {-330+dy}Q{24+dx*.45} {-330+dy-14} 24 -330Z','#0b0d2e') for dx,dy in((-170,20),(-140,90),(-70,-70),(80,-80),(160,0),(140,90)))+'</g>'
C['solar-eclipse-2-august-2027-india']=('#ff8b73',circ(600,340,300,'#ffa88a')+'<clipPath id="s"><circle cx="600" cy="340" r="220"/></clipPath>'+circ(600,340,220,'#ffd23f')+circ(480,470,226,'#15135c','clip-path="url(#s)"')+rect(0,650,W,150,'#15135c')+''.join(rect(600-w/2,675+i*30,w,10,'#ffd23f',5) for i,w in enumerate((340,240,150,70)))+palm(150,800,1.3)+palm(1060,800,1.15))
b64=lambda p: base64.b64encode(pathlib.Path(p).read_bytes()).decode()
F="".join(f"@font-face{{font-family:{n};src:url(data:font/woff2;base64,{b64('app/fonts/'+f)})}}" for n,f in(('S','instrument-serif-latin-400-normal.woff2'),('P','ibm-plex-sans-latin-500-normal.woff2')))
MARK=lambda ink,cs: f'<span style="display:inline-flex;align-items:flex-end;gap:14px"><svg width="44" height="36" viewBox="0 0 22 18">'+''.join(f'<rect x="{i*5.6}" y="{18-h}" width="4" height="{h}" rx="1" fill="{c}"/>' for i,(h,c) in enumerate(zip((7,12,9,16),cs)))+f'</svg><span style="font:46px/36px S">SankhyaIQ</span></span>'
TH=[('#15135c','#fff',("#ffb238","#8adcf0","#ff5d73","#5ee0a0")),('#0c3b2e','#fff',("#ffb238","#5ee0a0","#ff7a5c","#d6f36a")),('#a51c30','#fff',("#ffd23f","#fff","#ffb09c","#8adcf0")),('#1438c8','#fff',("#ffd23f","#8adcf0","#ff9eb1","#fff")),('#47104f','#fff',("#ffb238","#ff8fc0","#8adcf0","#fff")),('#063f55','#fff',("#ffb238","#8adcf0","#ff5d73","#5ee0a0"))]
def ts_images():
    s=open('lib/images.ts').read(); d={}
    for k,fn,f in re.findall(r'(\w+): ([JD])\("([^"]+)"',s): d[k]=('public/images/juice/' if fn=='J' else 'public/images/illustrations/')+f+'.jpg'
    out={}
    for name in('STORY','DASHBOARD','SECTION'):
        blk=re.search(r'const '+name+r'.*?= \{(.*?)\n\};',s,re.S).group(1)
        out[name]={a:d[b] for a,b in re.findall(r'"([^"]+)": ILLOS\.(\w+)',blk)}
    return out
def pages():
    im=ts_images(); st=open('lib/stories.ts').read(); da=open('lib/dashboards.ts').read(); se=open('lib/sections.ts').read()
    T=lambda s,k='title': dict(re.findall(r'\n    slug: "([^"]+)",.*?\n    '+k+r': "((?:[^"\\]|\\.)*)"',s,re.S))
    for sl,t in T(st).items(): yield sl,t,im['STORY'].get(sl)
    for sl,t in T(da).items(): yield 'dashboard-'+sl,t,im['DASHBOARD'].get(sl)
    for sl,t in T(se,'label').items(): yield 'section-'+sl,t,im['SECTION'].get(sl)
    yield 'default',"Numbers made visual. Facts made beautiful.",im['SECTION']['world-and-india']
    yield 'dashboards',"India data dashboards",im['DASHBOARD']['world-rankings']
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':W,'height':H})
    for sl,(g,a) in C.items():
        pg.set_content(f'<body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" style="display:block;background:{g}">{a}</svg>')
        pg.screenshot(path=str(OUT/f'{sl}.jpg'),type='jpeg',quality=84)
    pg.set_viewport_size({'width':1200,'height':630}); n=0
    for k,t,img in pages():
        g,ink,cs=TH[n%len(TH)]; n+=1; t=json.loads(f'"{t}"'); fs=76 if len(t)<38 else 64 if len(t)<60 else 54
        pic=f'<div style="width:470px;height:630px;background:url(data:image/jpeg;base64,{b64(img)}) center/cover"></div>' if img else ''
        pg.set_content(f'<style>{F}</style><body style="margin:0"><div style="display:flex;width:1200px;height:630px;background:{g};color:{ink}"><div style="flex:1;padding:64px 56px;display:flex;flex-direction:column;justify-content:space-between;box-sizing:border-box"><div style="font:{fs}px/1.04 S;letter-spacing:-1.2px;text-wrap:balance">{html.escape(t)}</div>{MARK(ink,cs)}</div>{pic}</div>')
        pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(60)
        pg.screenshot(path=str(SH/f'{k}.jpg'),type='jpeg',quality=82)
    pg.set_viewport_size({'width':512,'height':512})
    pg.set_content('<body style="margin:0;background:#15135c;display:grid;place-items:center;height:100vh"><svg width="330" height="270" viewBox="0 0 22 18">'+''.join(f'<rect x="{i*5.6}" y="{18-h}" width="4" height="{h}" rx="1" fill="{c}"/>' for i,(h,c) in enumerate(zip((7,12,9,16),TH[0][2])))+'</svg>')
    pg.screenshot(path=str(SH/'logo.png')); b.close(); print(n)
json.dump(sorted(f.stem for f in SH.glob('*.jpg')), open('lib/share-images.json','w'))

# Лог агента 04-greybox

Слова агента и его команды, без ответов инструментов. Пути сокращены, строки с личным убраны.


`Bash`
```
cd <проект>/games/gusi; ls -la . research research/bar-photos; ls node_modules | head; ls <tmp> <tmp>/g; cat ../../.claude/launch.json; ls greybox exterior
```

`Bash`
```
cd research; cat 02-bar.md
```

`Bash`
```
cd research; cat bar-plan.svg
```

`Bash`
```
cd research; head -c 24000 02-bar.md | tail -c 21500
```

`Bash`
```
cd research; tail -c +24000 02-bar.md | head -c 12000; cat ../package.json ../.gitignore
```

`Bash`
```
cd research; sed 1,11d bar-plan.svg | sed -E 's/(stroke="none"|stroke-width="1"|font-family="[^"]*"|fill="#[0-9a-f]*")//g; s/  +/ /g' | head -c 14000
```

`Bash`
```
cd research; sed 1,11d bar-plan.svg | sed -E 's/(stroke="none"|stroke-width="1"|font-family="[^"]*"|fill="#[0-9a-f]*")//g; s/  +/ /g' | tail -c +14001 | head -c 14000
```

`Bash`
```
cd <tmp>/g; sips -g pixelWidth -g pixelHeight *.jpg | paste - - - | awk '{print $1,$3,$5}'; cd research/bar-photos; sips -g pixelWidth -g pixelHeight *.jpg | paste - - - | awk '{print $1,$3,$5}' | grep -v staroe; <проект>/video/.venv/bin/python -c "import scipy,numpy,PIL;print(scipy.__version__)"; which node; node -v
```

`Bash`
```
mkdir -p <tmp>/gb && cd <tmp>/gb && cat > grid.py <<'E'
from PIL import Image,ImageDraw,ImageFont
import sys
P='research/bar-photos/'
F=ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc',15)
sets=[l.split() for l in '''bar-gus-leto bar-gus-na-bochke bar-ugol-gus-shtukaturka
bar-krany-i-polki-iznutri okna-girlyanda budka-kletka-bukvy
bar-podves-gusi-bokaly bar-vecher-noviy-god bar-vecher-temno
budka-chyornaya-kozha budka-kletka budka-lampa-vinograd
divan-bezheviy-pivovarnya koridor-bar-naskvoz koridor-vitrina-krupno
kuhnya-reyki-i-zelen lampa-i-lyustra-vecher lampa-strekozy
lampa-zima lyustra-vecher menyu-v-ramke
okna-polki-s-gusyami pivovarnya-ot-stola pivovarnya-steklo-krupno
pivovarnya-zimoy tualet-rakovina tualet-zerkala
zelen-na-peregorodke veranda-osen veranda-obogrevatel
Yelka-u-hostes Ybar-krany-barmeny Yoficiant-zal
Ybarmen-koktejl Yholodilnik-banki tablichka-gus-bron'''.split('\n')]
for k,s in enumerate(sets):
    ims=[]
    for n in s:
        im=Image.open(P+('yandex-'+n[1:] if n[0]=='Y' else '2gis-'+n)+'.jpg').convert('RGB')
        W,H=im.size; w=640; r=w/W; im=im.resize((w,int(H*r)))
        d=ImageDraw.Draw(im)
        for x in range(0,W,100): d.line([(x*r,0),(x*r,H*r)],fill=(0,200,190)); d.text((x*r+2,0),str(x),fill='yellow',font=F,stroke_width=1,stroke_fill='black')
        for y in range(100,H,100): d.line([(0,y*r),(w,y*r)],fill=(0,200,190)); d.text((1,y*r),str(y),fill='yellow',font=F,stroke_width=1,stroke_fill='black')
        ims.append(im)
    h=max(i.height for i in ims); S=Image.new('RGB',(1930,h))
    for j,i in enumerate(ims): S.paste(i,(j*645,0))
    S.save(f's{k:02d}.jpg',quality=85)
E
<проект>/video/.venv/bin/python grid.py; ls
```

`Bash`
```
cd <tmp>/gb && cat > crop.py <<'E'
import sys
from PIL import Image,ImageDraw,ImageFont
P='research/bar-photos/'
F=ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc',16)
def crop(n,x0,y0,x1,y1,z,step=50):
    im=Image.open(P+n+'.jpg').convert('RGB').crop((x0,y0,x1,y1)); im=im.resize((int((x1-x0)*z),int((y1-y0)*z)),3)
    d=ImageDraw.Draw(im)
    for x in range(-(-x0//step)*step,x1,step): d.line([((x-x0)*z,0),((x-x0)*z,im.height)],fill=(0,200,190)); d.text(((x-x0)*z+2,0),str(x),fill='yellow',font=F,stroke_width=1,stroke_fill='black')
    for y in range(-(-y0//step)*step,y1,step): d.line([(0,(y-y0)*z),(im.width,(y-y0)*z)],fill=(0,200,190)); d.text((1,(y-y0)*z),str(y),fill='yellow',font=F,stroke_width=1,stroke_fill='black')
    return im
a=sys.argv
n=0
for s in a[2:]:
    p=s.split(','); im=crop(p[0],*map(int,p[1:5]),float(p[5])); im.save(f'{a[1]}{n}.jpg',quality=88); n+=1
E
<проект>/video/.venv/bin/python crop.py c 2gis-zal-obschiy-ot-stola33-na-bar,200,290,1100,950,1.6 2gis-zal-na-okna-i-pivovarnyu,380,520,1440,900,1.45 2gis-zal-ot-pivovarni-na-bar-i-okna,50,340,1050,740,1.5 2gis-ugol-divan-i-stol,0,250,1300,620,1.2
```

`Bash`
```
mkdir -p greybox/tools && cd greybox/tools && cat > solve.py <<'E'
"""Совместная подгонка камер фото и размеров зала (bundle adjustment).

Запуск: <проект>/video/.venv/bin/python solve.py [--write]
Соответствия «пиксель - точка зала» лежат в observations.py.
Координаты в метрах ПЛАНА (svg*0.02); общий масштаб применяется при экспорте.
"""
import sys, json, math, os
import numpy as np
from scipy.optimize import least_squares
from scipy.sparse import lil_matrix
from observations import PARAMS, PHOTOS

HERE = os.path.dirname(os.path.abspath(__file__))
names = list(PARAMS); x0 = [PARAMS[n][0] for n in names]; sg = [PARAMS[n][1] for n in names]
idx = {n: i for i, n in enumerate(names)}
obs = []; photos = []
for pn, ph in PHOTOS.items():
    if not ph.get('obs'): continue
    ci = len(photos); photos.append(pn)
    for o in ph['obs']:
        co = []
        for k, c in enumerate(o[0]):
            if isinstance(c, str) and c.startswith('?'):      # свободная координата вдоль ребра
                n = f'_{len(names)}'; idx[n] = len(names); names.append(n); x0.append(float(c[1:])); sg.append(4.0); co.append((idx[n], 0.))
            elif isinstance(c, str):
                off = 0.
                for s in '+-':
                    if s in c[1:]:
                        a, b = c.split(s); c = a; off = float(s + b)
                co.append((idx[c], off))
            else: co.append((-1, float(c)))
        obs.append((ci, co, o[1], o[2], o[3] if len(o) > 3 else 6.))
NP = len(names); NC = len(photos)
cam0 = []; camP = []
for pn in photos:
    p = PHOTOS[pn]; W, H = p['size']
    x, y, z, yaw, pit, f = p['cam']
    cam0.append([x, y, z, math.radians(yaw), math.radians(pit), 0., math.log(f * max(W, H))])
    camP.append([1.5, .35, 1.5, .8, .4, .06, .22])
cam0 = np.array(cam0, float); camP = np.array(camP)
X0 = np.concatenate([np.array(x0, float), cam0.ravel()])
SG = np.concatenate([np.array(sg, float), camP.ravel()])

def rot(yaw, p, r):
    cy, sy, cp, sp, cr, sr = math.cos(yaw), math.sin(yaw), math.cos(p), math.sin(p), math.cos(r), math.sin(r)
    Ry = np.array([[cy, 0, sy], [0, 1, 0], [-sy, 0, cy]]); Rx = np.array([[1, 0, 0], [0, cp, -sp], [0, sp, cp]])

def project(X, c, size):
    return size[0] / 2 + f * q[0] / d, size[1] / 2 - f * q[1] / d

def raw(X):
    P = X[:NP]; C = X[NP:].reshape(NC, 7); out = []
    for ci, co, u, v, s in obs:
        pt = np.array([(P[i] if i >= 0 else 0.) + o for i, o in co])
        a, b = project(pt, C[ci], PHOTOS[photos[ci]]['size'])
        out.append((0. if u is None else a - u, 0. if v is None else b - v))
    return np.array(out)
S = np.array([o[4] for o in obs])
def fun(X):
    r = raw(X) / S[:, None]; r = np.clip(r, -1e4, 1e4)
    return np.concatenate([r.ravel(), (X - X0) / SG])
M = lil_matrix((2 * len(obs) + len(X0), len(X0)), dtype=int)
for k, (ci, co, *_ ) in enumerate(obs):
    for i, _o in co:
        if i >= 0: M[2*k, i] = M[2*k+1, i] = 1
    for j in range(7): M[2*k, NP+7*ci+j] = M[2*k+1, NP+7*ci+j] = 1
for
```

`Bash`
```
cd greybox/tools && python3 - <<'E'
s=open('observations.py').read()
def r(a,b,c=1):
    global s
    assert s.count(a)>=1,a
    s=s.replace(a,b)
r("wz=(.36,.2), l0","wz=(.36,.5), Wz=(0.,.5), lz=(.3,.5), l0")
r("('l0','?2','wz')","('l0','?2','lz')"); r("('l1','?2','wz')","('l1','?2','lz')")
r(",(('l0','?2','lz'),1225,330,10),(('l1','?2','lz'),1256,330,10)","")
r("('wallX','?2.5',0)","('wallX','?2.5','Wz')"); r("('w1','wT',0)","('w1','wT','Wz')"); r("('d0','?1.5',0)","('d0','?1.5','Wz')"); r("('d1','?1.5',0)","('d1','?1.5','Wz')"); r("('d1','wT',0)","('d1','wT','Wz')")
r("(('w1+.2','wT',0),745,195),","(('?16.3','wT','Wz'),745,195),")
r(",(('gx','gT','g4'),1350,362,12)","")
r("(('BF','Hb','BE-.4'),200,1222,12),","")
r("(('k1a','kB','kz'),880,1040),","")
r("(('mx','?1.5','m1'),742,500,10)","(('mx','?1.5','m1'),657,500,12)")
r("\n ((7.7,'Hh1',10.03),385,1150,25),((5.46,'Hh1',10.1),1032,1300,25),","\n ")
r(",((22.3,'Ht',9.02),1005,915,18)","")
r("PARAMS['Ht']=(.75,.1); PARAMS['Hh1']=(.95,.2)","PARAMS['Ht']=(.75,.3)")
r("Hb=(1.1,.15)","Hb=(1.1,.4)");r("Hp=(1.2,.2)","Hp=(1.2,.4)")
r("(('lax','Hp','laz'),922,678)","(('lax','Hp','laz'),922,678),(('xA','Ht','?7.3'),690,818),(('?12.3','Ht','pz'),905,768,10)")
r("(('lax','Hp','laz'),1185,872)","(('lax','Hp','laz'),1185,872),(('?12.3','Ht','pz'),935,1000,10)")
open('observations.py','w').write(s)
E
<проект>/video/.venv/bin/python solve.py
```

`Bash`
```
cd greybox/tools && sed -i '' "s/wz=(.36,.5), Wz=(0.,.5), lz=(.3,.5)/wz=(.36,1.5), Wz=(0.,1.5), lz=(.3,1.5)/; s/w0=(15.3,.25), w1=(15.77,.25)/w0=(15.3,.8), w1=(15.77,.8)/; s/BW=(1.972,.2)/BW=(1.972,.8)/; s/s2z=(1.2,.6)/s2z=(1.2,1.5)/; s/a2=(2.2,.6)/a2=(2.2,1.5)/; s/c2z=(1.5,1.)/c2z=(1.5,2.)/; s/tz=(1.3,.7)/tz=(1.3,2.)/; s/pR=(2.0,.7)/pR=(2.,1.5)/; s/cz0=(1.5,1.)/cz0=(1.5,2.)/" observations.py; <проект>/video/.venv/bin/python solve.py | grep -v "^   "
cat > <tmp>/gb/scale.sh <<'E'
E
<проект>/video/.venv/bin/python crop.py 2>/dev/null; cd <tmp>/gb; <проект>/video/.venv/bin/python crop.py w 2gis-bar-ot-stola27-kamera-igroka,900,200,1440,620,2 2gis-zal-na-okna-i-pivovarnyu,0,220,600,700,2 2gis-peregorodka-i-okna,320,80,1440,560,1.4
```

`Bash`
```
cd greybox/tools && python3 - <<'E'
s=open('observations.py').read()
def r(a,b):
    global s
    assert s.count(a)>=1,a
    s=s.replace(a,b,1)
r("(('l1','?2','lz'),1150,400,10),\n (('BF','Hb','?3')","(('l1','?2','lz'),1118,400),(('l1','?2','Wz'),1150,400),\n (('BF','Hb','?3')")
r("(('l1','?2','lz'),1255,400,10)","(('l1','?2','lz'),1255,400),(('l1','?2','Wz'),1312,400)")
r("(('w1','?1.5','wz'),140,450)","(('w1','?1.5','wz'),138,450),(('w0','?1.5','Wz'),25,450),(('d0','?1.5','Wz'),386,470),(('d1','?1.5','Wz'),452,470)")
r("(('w1','?1.5','wz'),660,350)","(('w1','?1.5','wz'),650,350),(('w1','?1.5','Wz'),667,350)")
r("(('w1','?1.5','wz'),1155,470,8)","(('w1','?1.5','Wz'),1155,470,8)")
r("(('w1','?1.5','wz'),134,400)","(('w1','?1.5','Wz'),134,400)")
open('observations.py','w').write(s)
E
<проект>/video/.venv/bin/python solve.py; cd <tmp>/gb;<проект>/video/.venv/bin/python crop.py x 2gis-zal-ot-pivovarni-na-bar-i-okna,640,340,1440,660,1.8 2gis-bochki-na-stellazhe,0,280,850,620,1.7
```

`Bash`
```
cd <tmp>/gb;<проект>/video/.venv/bin/python crop.py y 2gis-budka-kletka,0,250,1440,1250,1 2gis-budka-lampa-vinograd,0,550,1440,1550,1 2gis-budka-chyornaya-kozha,0,500,1440,1800,1 2gis-budka-kletka-bukvy,0,0,1440,646,1 2gis-divan-bezheviy-pivovarnya,0,0,1440,1300,1 2gis-pivovarnya-ot-stola,0,300,1440,1300,1 2gis-zelen-na-peregorodke,0,250,1440,1500,1 2gis-lampa-i-lyustra-vecher,0,300,1440,1500,1 2gis-lyustra-vecher,0,300,1440,1920,1 2gis-bar-vecher-noviy-god,0,300,1440,1500,1 2gis-koridor-bar-naskvoz,0,0,1440,1700,1 2gis-kuhnya-reyki-i-zelen,0,300,1440,1800,1
```

`Bash`
```
cd greybox/tools && python3 - <<'E'
s=open('observations.py').read()
def r(a,b):
    global s
    assert s.count(a)>=1,a
    s=s.replace(a,b,1)
r("(('w1','wT','Wz'),142,335,10)","(('w1','wT','wz'),142,335,10),(('r0','?1.5','wz'),568,450)")
r("(('?16.3','wT','Wz'),745,195),(('d1','wT','Wz'),1312,168)","(('?16.3','wT','wz'),745,172),(('?19','wT','wz'),1312,128)")
r("(('wallX+.12','s2y','s2z'),737,529)","(('wallX+.12','s2y','s2z'),707,527)")
r("(('mx','?1.5','m1'),85,470,12)","(('mx','?1.5','m1'),58,470,12)")
r(",(('lax','Hp','laz'),1100,612,10)","")
r(",(('xD','Hp','pz'),800,615,14)","")
r("(('d1','?1.5','Wz'),502,480,12)","(('d1','?1.5','Wz'),502,480,12),(('r0','?1.5','wz'),593,450),(('r1','?1.5','wz'),628,450),(('c3x','c2y','c3z'),952,440,12)")
r("(('ox1','?2','oz0'),420,900)","(('lgx','Hp','pzm'),1150,1520,12),(('ox1','?2','oz0'),420,900)")
r("}\nPARAMS['Ht']","""'2gis-budka-kletka':dict(size=T,cam=(11.6,1.5,.6,-145,4,.72),obs=[
 (('ox1','?2','oz0'),618,800),(('ox0','?2','oz0'),718,800),(('ox0','?2','oz1'),817,800),(('ox0','Hs','oz0'),728,543,10),(('osx2','osy2','oz0-.15'),650,872),
 (('kx0','?2','kz0'),50,800),(('kx0','?2','kz1'),131,800),(('gx','?2','g4'),362,800),(('k1b','kT','kz'),1120,812),(('k1a','kT','kz'),857,832,12),
 (('c1x','c1y','c1z'),912,795),(('xB0','Hp','pzT'),395,1035,14),(('xB0','Hp','pzm'),765,1020,14)]),
'2gis-budka-lampa-vinograd':dict(size=T,cam=(13.,1.35,3.2,115,3,.72),obs=[
 (('bx1','?2','bz1'),1200,850),(('bx1','?2','bz0'),1375,850),(('pX','pH','pL'),838,1015),(('wallX+.12','s1y','s1z'),941,1138),(('wallX','?1.5','a1'),1028,1000),
 (('cx0','Hs','?5'),1200,570),(('cx0','Hs','?7'),800,690),(('xA','Hp','pzm-.15'),1215,1305,14),(('lgx','Hp','pzm'),460,1332,12),(('BF','Hb','?5'),1400,1242),(('mx','?1.5','m0'),440,1150,12)]),
'2gis-budka-chyornaya-kozha':dict(size=T3,cam=(15.2,1.35,3.3,90,3,.62),obs=[
 (('bx1','?2','bz1'),253,950),(('bx1','?2','bz0'),375,950),(('bx0','?2','bz0'),425,950),(('wallX','?1.5','a2'),1171,1150),(('wallX','aT','?3'),700,1000),(('cx0','Hs','cz0'),972,852),
 (('cx0','Hs','?5'),300,848),(('?12','Hs','cz0'),1048,500),(('wallX+.12','s2y','s2z'),1282,1315),(('BF','Hb','BW'),1210,937,12),(('BF','Hb','?4'),600,922),(('c2x','c2y','c2z'),990,1065),
 (('xB','Hp','pzT'),1246,1645),(('xA','Hp','pzT'),1005,995),(('lgx','Hp','pzm'),200,1525,12)]),
'2gis-budka-kletka-bukvy':dict(size=(1440,646),cam=(17.3,1.35,3.2,80,0,.72),obs=[
 (('ox1','?2','oz0'),297,200),(('ox0','?2','oz0'),400,200),(('wallX','?1.5','a1'),440,420),(('wallX','?1.5','a2'),1021,420),(('wallX','aT','?3'),900,288,10),(('bx1','?2','bz1'),590,300),(('bx1','?2','bz0'),640,300,10),
 (('cx0','Hs','cz0'),920,233),(('c2x','c2y','c2z'),930,332),(('xC','Hp','pzT'),1208,532,10),(('xC','Hp','pzm'),522,540,14),(('l1','?1.5','Wz'),1298,300)]),
'2gis-divan-bezheviy-pivovarnya':dict(size=T,cam=(16.4,1.3,4.8,-75,3,.72),obs=[
 (('kx0','?2','kz0'),1142,600),(('kx0','?2','kz1'),1375,600),(('gx','?2','g1'),768,600),(('gx','?2','g0'),172,600),(('gx','gB','g1'),778,957),((
```

`Bash`
```
cd greybox/tools && python3 - <<'E'
s=open('observations.py').read()
def r(a,b):
    global s
    assert s.count(a)>=1,a
    s=s.replace(a,b,1)
r("1210,937,12","1210,1437,12"); r("'?4'),600,922","'?4'),600,1422"); r("'pzT'),1005,995","'pzT'),1005,1495")
r("952,440,12","555,435,12")
r("(('lgx','Hp','pzm'),1150,1520,12)","(('lgx','Hp','pzm'),1150,1510,25)")
r("(('lgx','Hp','pzm'),200,1525,12)","(('lgx','Hp','pzm'),200,1520,20)")
r("(('k1a','kB','kz'),372,1622,12),","")
r("(('kx0','?2','kz1'),1375,600),(('gx'","(('kx0','?2','kz1'),1383,600,20),(('gx'")
open('observations.py','w').write(s)
E
<проект>/video/.venv/bin/python solve.py
cat > unproject.py <<'E'
import json,sys,math,numpy as np
from solve import rot  # noqa
E
rm unproject.py
cat > <tmp>/gb/unp.py <<'E'
import json,math,numpy as np
S=json.load(open('greybox/tools/solution.json'))
import sys; sys.path.insert(0,'greybox/tools')
from observations import PHOTOS
def rot(yaw,p,r):
    cy,sy,cp,sp,cr,sr=math.cos(yaw),math.sin(yaw),math.cos(p),math.sin(p),math.cos(r),math.sin(r)
def ray(n,u,v):
def on(n,u,v,axis,val):
    c,d=ray(n,u,v);t=(val-c[axis])/d[axis];return np.round(c+t*d,2)
E
cat > <tmp>/gb/u1.py <<'E'
from unp import *
Hs=S['params']['Hs']
print('beams')
for n,pts in {'2gis-zal-ot-pivovarni-na-bar-i-okna':[(985,130),(415,215),(1130,260),(905,250),(690,275),(600,330),(740,355),(830,265)],
 '2gis-bochki-na-stellazhe':[(395,170),(395,280),(100,190),(395,130)],
 '2gis-zal-na-okna-i-pivovarnyu':[(680,95),(420,195),(1090,150),(900,270),(1190,280)],
 '2gis-zal-obschiy-ot-stola33-na-bar':[(380,110),(320,240),(580,250),(690,160)],
 '2gis-zal-ot-kuhni-na-bar':[(700,220),(985,175),(820,280),(1040,270)],
 '2gis-budka-kletka':[(970,380),(440,555),(1060,430),(1240,530)]}.items():
    for p in pts: print(n[5:25],p,on(n,*p,1,Hs))
n='2gis-koridor-vitrina-mercha'
for p in [(1012,1600),(1035,1480),(965,1220),(850,1000),(1000,1235)]: print('mercha floor',p,on(n,*p,1,0.))
E
cd <tmp>/gb && <проект>/video/.venv/bin/python u1.py
```

`Bash`
```
cd greybox/tools && python3 - <<'E'
s=open('observations.py').read()
def r(a,b):
    global s
    assert s.count(a)>=1,a
    s=s.replace(a,b,1)
r("cam=(16.4,1.3,4.8,-75,3,.72)","cam=(14.6,1.25,6.3,-75,1,1.6)")
r("}\nPARAMS.update","""'2gis-bar-krany-i-polki-iznutri':dict(size=L,cam=(7.1,1.5,7.6,38,0,.72),obs=[(('wallX','?2','a2'),1205,250),(('wallX','?1.8','Wz'),1262,400),(('wallX','aT','?3'),1060,60),(('BF-.5','Hb-.15','?4'),1100,830,30)]),
'2gis-bar-vecher-temno':dict(size=T3,cam=(4.0,1.5,3.4,-135,0,.6),obs=[((4.92,'Hsl','?3'),100,1745),((4.92,'Hsl','?6'),1400,1345),((4.92,'aT-.1','?4'),1100,120),((4.92,'aT-.1','?5'),1350,490)]),
'2gis-lampa-zima':dict(size=TT,cam=(12.5,1.2,5.,0,2,.6),obs=[(('lgx','Hp','pzm'),710,2440,15)]),
'2gis-lampa-strekozy':dict(size=T,cam=(13.9,1.25,6.7,2,6,.72),obs=[(('ox0','?2','oz1'),1050,300,20)]),
'2gis-menyu-v-ramke':dict(size=T,cam=(17.6,1.25,5.6,-140,0,.72),obs=[(('gx','?2','g4'),365,300),(('bx','?2','bz'),965,200),(('gx','gB','g4'),355,515,15)]),
'yandex-elka-u-hostes':dict(size=(720,1280),cam=(8.7,1.4,6.6,178,0,.72),obs=[(('k2b','?1.5','kz'),57,600),(('mx','?1.5','m0'),438,600)]),
}
PARAMS.update""")
open('observations.py','w').write(s)
E
<проект>/video/.venv/bin/python solve.py | egrep -v "^   " | cut -c1-175
cat > <tmp>/gb/u2.py <<'E'
from unp import *
P=S['params']
z='2gis-bar-ot-stola27-kamera-igroka'
print('shelves',[on(z,130,v,0,P['wallX']).tolist() for v in (210,298,370,437,505,575)])
print('arch corner',on(z,60,280,0,P['wallX']))
n='2gis-bar-zakruglenie-i-stulya'
print('tank', [on(n,u,v,2,P['tz']).tolist() for u,v in ((1112,540),(1365,540),(1240,487),(1240,575),(1240,600),(1240,695))])
print('taps',on(n,140,560,0,5.95),on(n,535,558,0,5.95),on(z,130,530,0,5.95),on(z,418,530,0,5.95))
print('stool backs z3', [on(n,u,v,0,8.35).tolist() for u,v in ((1225,605),(1140,610),(1080,620),(1010,628),(890,640),(530,690))])
print('stool backs z2', [on(z,u,v,0,8.35).tolist() for u,v in ((325,605),(445,600),(575,600),(660,600),(735,590),(812,585),(935,573),(980,573))])
print('counter bottom',on(z,150,845,1,0.),on(n,300,985,1,0.), on(n,480,990,1,0.))
d='2gis-ugol-divan-i-stol'
print('rack', [on(d,u,v,0,x).tolist() for u,v,x in ((1015,430,19.0),(1140,430,19.0),(1140,430,19.2),(1288,430,19.2),(1288,400,19.2),(1200,395,19.2),(1080,405,19))])
o='2gis-zal-obschiy-ot-stola33-na-bar'
print('goose', on(o,262,497,0,5.95),on(o,275,665,0,5.95),on(o,270,600,0,5.95))
b='2gis-bochki-na-stellazhe'
print('barrel', [on(b,u,v,0,18.9).tolist() for u,v in ((955,400),(1400,350),(1160,230),(1150,480),(940,680),(1230,860))])
h='2gis-hostes-stoyka'
print('hostess',[on(h,u,v,1,y).tolist() for u,v,y in ((470,1650,0),(620,1755,0),(985,1720,0),(385,1230,.85),(1032,1310,.85),(790,1130,1.15),(445,1030,1.15),(1050,1550,1.03))])
w='2gis-vhod-prohod-plitka'
print('tile edge',[on(w,u,v,1,0).tolist() for u,v in ((870,800),(500,1120),(300,1310),(985,900),(120,1500))], 'shelf',on(w,1135,1085,1,.85),on(w,1165,1900,1,.85))
print('table26 in na-okna',[on('2gis
```

`Bash`
```
cd greybox/tools && python3 - <<'E'
s=open('observations.py').read()
def r(a,b):
    global s
    assert s.count(a)>=1,a
    s=s.replace(a,b,1)
r("cam=(3.7,1.5,1.6,-130,-3,.6)","sx=.2,cam=(3.8,1.5,1.6,-130,-3,.5)")
r("cam=(4.1,1.5,3.,180,-4,.6)","sx=.2,cam=(4.1,1.5,1.5,182,-4,.5)")
r("cam=(4.0,1.5,3.4,-135,0,.6)","sx=.2,cam=(4.0,1.5,3.4,-135,0,.6)")
r("((4.92,0.,'?6'),500,1240)]","((4.92,0.,'?6'),500,1240),(('tvx','tvy','kz-.05'),956,733)]")
r("(('wallX+.12','s1y','s1z'),458,1122)","(('wallX+.12','s1y','s1z'),458,1122),(('tvx','tvy','kz-.05'),262,1055)")
r("(('lgx','Hp','pzm'),460,1332,12),","(('lgx','Hp','pzm'),460,1332,12),(('tvx','tvy','kz-.05'),657,1035),")
r("PARAMS.update(","PARAMS.update(tvx=(4.8,1.5),tvy=(2.3,.5),")
open('observations.py','w').write(s)
t=open('solve.py').read()
t=t.replace("camP.append([1.5, .35,","camP.append([p.get('sx', 1.5), .35,")
t=t.replace("nfull = sum((obs[k][2] is not None) + (obs[k][3] is not None) for k in ks)","nfull = sum((obs[k][2] is not None) + (obs[k][3] is not None) for k in ks) - sum(names[i][0] == '_' for k in ks for i, _o in obs[k][1] if i >= 0)")
t=t.replace("print(f\"{pn:44s} n={len(ks):2d}","print(f\"{pn:44s} n={len(ks):2d} dof={nfull-7:3d}")
open('solve.py','w').write(t)
E
<проект>/video/.venv/bin/python solve.py | cut -c1-900 | egrep -v "^    "
cat > <tmp>/gb/u3.py <<'E'
from unp import *
P=S['params'];n='2gis-koridor-vitrina-mercha'
for p,y in [((1015,1590),0),((1040,1470),.35),((1440,1600),.35),((985,1150),.35),((965,1225),0),((850,1000),0),((1005,765),2.0),((908,700),2.5)]: print(p,on(n,*p,1,y))
print('tv',P['tvx'],P['tvy'],[on(n,u,v,2,P['kz']).tolist() for u,v in ((908,700),(1005,765),(920,780),(1005,935))])
k='2gis-koridor-bar-naskvoz'
print([on(k,u,v,0,4.92).tolist() for u,v in ((97,1060),(400,0),(808,200),(1180,385),(50,100),(1440,510),(1440,975))])
print('bar end wall tv from ryad',[on('2gis-bar-ryad-stulev-speredi',u,v,2,P['kz']).tolist() for u,v in((195,1010),(325,1095),(85,1095))])
E
cd <tmp>/gb && <проект>/video/.venv/bin/python u3.py
```

`Bash`
```
cd research; grep -n -E '>(1|27|31|24|13|12|37)</text>' -B4 bar-plan.svg | cut -c1-200; grep -o 'fill="#[0-9a-f]*"' bar-plan.svg | sort | uniq -c; ls ../node_modules/three/build ../node_modules/three/examples/jsm/controls | head -30
```

`Bash`
```
cat > <tmp>/gb/u4.py <<'E'
from unp import *
P=S['params'];n='2gis-pivovarnya-steklo-krugliy-stol'
print('t12',[on(n,u,v,1,.77).tolist() for u,v in ((1005,915),(815,912),(1200,912),(1005,875),(1005,955),(195,1010),(230,920),(460,985))])
b='2gis-bochki-na-stellazhe'
print('row',[on(b,u,v,1,.77).tolist() for u,v in ((760,608),(965,640),(960,610),(700,580),(640,585),(630,565))])
k='2gis-budka-kletka'
print('kl',[on(k,u,v,1,.77).tolist() for u,v in ((0,1330),(520,1460),(1130,1620),(590,1140),(810,1165),(860,1105),(1080,1120))])
print('planter',[on(k,u,v,1,1.0).tolist() for u,v in ((1085,1050),(1440,1010),(1085,1100))])
z='2gis-zal-ot-pivovarni-na-bar-i-okna'
print('k tables',[on(z,u,v,1,.77).tolist() for u,v in ((270,752),(520,714),(660,775),(350,870),(210,680),(415,655),(455,690),(230,722),(465,1010),(830,832),(1290,1080), (940,680),(1040,650),(1240,675),(1160,720))])
print('coffer lines', )
E
cd <tmp>/gb && <проект>/video/.venv/bin/python u4.py; <проект>/video/.venv/bin/python crop.py q 2gis-zal-na-okna-i-pivovarnyu,0,0,1440,400,1 2gis-zal-ot-pivovarni-na-bar-i-okna,0,0,1440,460,1 2gis-zal-ot-kuhni-na-bar,0,0,1440,400,1
```

`Bash`
```
cat > <tmp>/gb/u5.py <<'E'
from unp import *
P=S['params'];H=P['Hs']
def g(n,t,l):
    print(t); [print('  ',p,on(n,*p,1,H).tolist()) for p in l]
g('2gis-zal-na-okna-i-pivovarnyu','okna crossings',[(690,125),(405,180),(200,60),(1060,60),(1100,170),(1180,250),(1210,330),(985,300),(830,240),(950,235),(1440,200),(590,240)])
g('2gis-zal-ot-pivovarni-na-bar-i-okna','piv crossings',[(985,125),(1095,235),(1190,320),(1430,150),(1430,255),(410,235),(560,130),(520,320),(600,340),(700,350),(770,270),(350,120),(720,360),(110,170),(110,250),(850,330)])
g('2gis-zal-ot-kuhni-na-bar','kuh',[(695,205),(780,270),(990,170),(1030,270),(620,190),(600,110),(1000,80),(870,320),(410,155),(1330,30)])
g('2gis-bochki-na-stellazhe','boch',[(395,180),(405,115),(395,280),(110,160),(200,265)])
E
cd <tmp>/gb && <проект>/video/.venv/bin/python u5.py
```

`Bash`
```
cd <проект>/games/gusi; ls -laR greybox | head -40; ls; ls exterior 2>/dev/null; cat ../../.claude/launch.json; ls -t <tmp>/gb | head -5
```

`Bash`
```
cd <проект>/games/gusi; head -40 exterior/exterior.js; mkdir -p greybox/data; cat > greybox/tools/build_hall.py <<'E'
"""Собирает data/hall.json (объёмы зала) и data/cameras.json (камеры фото) из плана и solution.json.

python3 build_hall.py            пересобрать зал и камеры
SCALE - единственный общий масштаб плана (1.0 = 0.02 м на единицу svg).
Ручные положения камер из data/cameras-user.json не затрагиваются.
"""
import json, math, os, re
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
SVG = os.path.join(os.path.dirname(ROOT), 'research', 'bar-plan.svg')
SCALE = 1.0
sol = json.load(open(os.path.join(HERE, 'solution.json'))); P = {k: round(v, 3) for k, v in sol['params'].items()}
items = []

def add(id, type, x0, y0, z0, x1, y1, z1, collide=None, conf='план', label=None, shape='box', **k):
    if collide is None: collide = y0 < 1.6 and y1 > .3
    d = dict(id=id, type=type, shape=shape, min=[x0, y0, z0], max=[x1, y1, z1], collide=collide, conf=conf)
    if label: d['label'] = label
    d.update(k); items.append(d); return d

def interp(v, pts):
    if v <= pts[0][0]: return v - pts[0][0] + pts[0][1]
    for (a, b), (c, d) in zip(pts, pts[1:]):
        if v <= c: return b + (v - a) * (d - b) / (c - a)
    return v - pts[-1][0] + pts[-1][1]
# план -> исправленный план (узлы: перегородки, стойка, кирпич)
MX = [(5.46, P['wallX']), (7.716, P['BF']), (11.68, P['xA'] + .12), (13.64, 13.46), (15.65, 15.65), (17.55, P['xD'] - .12), (19.74, P['bx']), (23.12, P['gx'])]
fx = lambda x: x if x < 5.46 else interp(x, MX)

Hk, Hs, Hp, Hb = P['Hk'], P['Hs'], P['Hp'], P['Hb']
WZ, wz, wT = P['Wz'], P['wz'], P['wT']; KZ = P['kz']; WX = P['wallX']; WX0 = 4.92; WE = P['wallE']; GX = P['gx']; bx, bz = P['bx'], P['bz']
XR, ZB = 26.4, 12.65

# --- пол
add('floor-wood', 'floor-wood', WX, -.05, WZ, GX, 0, KZ, False, label='Пол, дерево')
add('floor-tile-entry', 'floor-tile', 0, -.05, 0, WX, .002, KZ, False, label='Плитка, вход и коридор')
add('floor-tile-hostess', 'floor-tile', WX, -.05, 8.27, 9.7, .004, KZ, False, 'фото', 'Плитка у хостес')
add('floor-tile-path', 'floor-tile', 9.7, -.05, 8.6, 18.2, .004, 9.6, False, 'фото', 'Плиточная дорожка к пивоварне')
add('floor-brewery', 'floor-wood', GX, -.05, WZ, XR, 0, KZ, False, 'догадка', 'Пол пивоварни')

# --- наружные и внутренние стены
W = lambda id, *a, **k: add(id, 'wall', *a, **k)
W('wall-west-a', -.52, 0, -.3, 0, Hk, 8.79); W('wall-west-b', -.52, 0, 10.33, 0, Hk, ZB)
add('exit-technopark', 'exit', -.3, 0, 8.79, -.1, 2.5, 10.33, True, 'план', 'Выход в Технопарк (закрыт)'); W('wall-west-over', -.52, 2.5, 8.79, 0, Hk, 10.33, collide=False)
W('wall-street-left', 0, 0, -.3, 1.31, Hk, 0)
add('exit-street', 'exit', 2.1, 0, -.2, 4.1, 2.4, -.05, True, 'план', 'Вход с улицы (закрыт)')
W('wall-street-a', 1.31, 0, -.3, 2.1, Hk, 0, conf='догадка'); W('wall-street-b', 4.1, 0, -.3, WX0, Hk, 0, conf='догадка'); W('wall-street-over', 2.1, 2.4, -.3, 4.1, Hk, 0, collide=False, conf='догадка')
W('wall-south
```

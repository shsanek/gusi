# Лог агента 05-exterior

Слова агента и его команды, без ответов инструментов. Пути сокращены, строки с личным убраны.


`Bash`
```
cd <проект>/games/gusi; ls -la . exterior greybox 2>&1; ls research/bar-photos; cat research/02-bar.md; cat <проект>/.claude/launch.json; ls node_modules/three/package.json
```

`Bash`
```
cat research/bar-plan.svg
```

`ToolSearch`
```
select:WebSearch,WebFetch
```

`Bash`
```
cd <проект>/games/gusi; ls research/bar-photos | tail -45; wc research/02-bar.md; head -c 15000 research/02-bar.md
```

`Bash`
```
cd <проект>/games/gusi; tail -c +15001 research/02-bar.md | head -c 14000; cat <проект>/.claude/launch.json
```

`Bash`
```
cd <проект>/games/gusi; grep -n -iE 'окн|вход|веранд|улиц|двер|стекл|метр' research/bar-plan.svg; echo; awk -F'"' '/<rect/ && $4<=160' research/bar-plan.svg | cut -c1-140; grep -nE '<(line|path|poly)' research/bar-plan.svg | cut -c1-220 | head -40
```

`Bash`
```
cd research/bar-photos; S=<tmp>; which magick montage ffmpeg
montage 2gis-okna-girlyanda.jpg 2gis-okna-polki-s-gusyami.jpg 2gis-peregorodka-i-okna.jpg 2gis-lampa-zima.jpg 2gis-lyustra-vecher.jpg 2gis-zal-na-okna-i-pivovarnyu.jpg -resize 800x800 -tile 3x -geometry +6+6 $S/a.jpg
montage 2gis-veranda-*.jpg 2gis-dver-krupno.jpg 2gis-vhod-i-vyveska-sumerki.jpg -resize 800x800 -tile 3x -geometry +6+6 $S/b.jpg
montage 2gis-fasad-*.jpg 2gis-tehnopark-bashni.jpg 2gis-vyveska-noch.jpg yandex-fasad-*.jpg yandex-vhod-zima.jpg -resize 800x800 -tile 3x -geometry +6+6 $S/c.jpg; ls -la $S; uv run --with pillow python -c "print(1)"
```

`WebSearch`
```
Технопарк Академгородок Новосибирск Николаева 12 зимой вечером фото двор башни
```

`ToolSearch`
```
select:mcp__claude-in-chrome__tabs_context_mcp,mcp__claude-in-chrome__navigate,mcp__claude-in-chrome__computer,mcp__claude-in-chrome__read_page,mcp__claude-in-chrome__tabs_create_mcp,mcp__claude-in-chrome__tabs_close_mcp,mcp__claude-in-chrome__javascript_tool,mcp__claude-in-chrome__list_connected_browsers
```

`Bash`
```
mkdir -p <tmp>/ext; cd <tmp>/ext
cat > sheet.py <<'E'
import sys
from PIL import Image,ImageDraw
out,cols,cell,*fs=sys.argv[1:]
cols=int(cols);cell=int(cell)
rows=(len(fs)+cols-1)//cols
S=Image.new('RGB',(cols*cell,rows*cell))
d=ImageDraw.Draw(S)
for i,f in enumerate(fs):
    im=Image.open(f).convert('RGB');im.thumbnail((cell-6,cell-6));x,y=i%cols*cell,i//cols*cell
    S.paste(im,(x,y));d.text((x+5,y+5),f.split('/')[-1],fill='yellow',stroke_width=2,stroke_fill='black')
S.save(out,quality=85)
E
P=research/bar-photos
R="uv run --with pillow python sheet.py"
eval $R a.jpg 3 660 $P/{2gis-okna-girlyanda,2gis-okna-polki-s-gusyami,2gis-peregorodka-i-okna,2gis-lampa-zima,2gis-lyustra-vecher,2gis-zal-na-okna-i-pivovarnyu}.jpg
eval $R b.jpg 3 660 $P/{2gis-veranda-kletka,2gis-veranda-obogrevatel,2gis-veranda-osen,2gis-veranda-snaruzhi,2gis-dver-krupno,2gis-vhod-i-vyveska-sumerki}.jpg
eval $R c.jpg 3 660 $P/{2gis-fasad-parkovka,2gis-fasad-vecher,2gis-tehnopark-bashni,2gis-vyveska-noch,yandex-fasad-den,yandex-fasad-panorama,yandex-vhod-zima}.jpg; ls
```

`Bash`
```
cd <tmp>/ext
curl -s -m 90 -A "Mozilla/5.0" --data-urlencode 'data=[out:json][timeout:60];(way["building"](54.8540,83.1040,54.8620,83.1180);relation["building"](54.8540,83.1040,54.8620,83.1180);node["highway"="street_lamp"](54.8540,83.1040,54.8620,83.1180);way["amenity"="parking"](54.8540,83.1040,54.8620,83.1180);way["highway"](54.8540,83.1040,54.8620,83.1180););out tags geom;' https://overpass-api.de/api/interpreter -o osm.json; ls -la osm.json; head -c 300 osm.json
python3 - <<'E'
import json
d=json.load(open('osm.json'))['elements']
for e in d:
    t=e.get('tags',{})
    if 'building' in t and e.get('geometry'):
        g=e['geometry'];print(e['id'],len(g),round(sum(p['lat'] for p in g)/len(g),5),round(sum(p['lon'] for p in g)/len(g),5),{k:v for k,v in t.items() if k in('addr:street','addr:housenumber','name','building','building:levels','height')})
E
```

`Bash`
```
cd <tmp>/ext; P=research/bar-photos
uv run --with pillow python sheet.py d.jpg 2 1000 $P/2gis-peregorodka-i-okna.jpg $P/2gis-okna-girlyanda.jpg $P/2gis-okna-polki-s-gusyami.jpg $P/yandex-vhod-zima.jpg
```

`Bash`
```
cd <tmp>/ext
curl -s -m 90 --data-urlencode 'data=[out:json][timeout:60];(way["building"](54.8540,83.1040,54.8620,83.1180);relation["building"](54.8540,83.1040,54.8620,83.1180);node["highway"="street_lamp"](54.8540,83.1040,54.8620,83.1180);way["amenity"="parking"](54.8540,83.1040,54.8620,83.1180);way["highway"](54.8540,83.1040,54.8620,83.1180););out tags geom;' https://overpass-api.de/api/interpreter -o osm.json; ls -la osm.json; head -c 200 osm.json
cat > b.py <<'E'
import json
d=json.load(open('osm.json'))['elements']
for e in d:
    t=e.get('tags',{})
    if 'building' in t and e.get('geometry'):
        g=e['geometry'];print(e['id'],len(g),round(sum(p['lat'] for p in g)/len(g),5),round(sum(p['lon'] for p in g)/len(g),5),{k:v for k,v in t.items() if k in('addr:street','addr:housenumber','name','building','building:levels','height')})
E
python3 b.py
```

`Bash`
```
cd <tmp>/ext
curl -s -m 90 -A "osm-map-research/1.0 (one-off query)" -H 'Accept: application/json' --data-urlencode 'data=[out:json][timeout:60];(way["building"](54.8540,83.1040,54.8620,83.1180);relation["building"](54.8540,83.1040,54.8620,83.1180);node["highway"="street_lamp"](54.8540,83.1040,54.8620,83.1180);way["amenity"="parking"](54.8540,83.1040,54.8620,83.1180);way["highway"](54.8540,83.1040,54.8620,83.1180););out tags geom;' https://overpass-api.de/api/interpreter -o osm.json; ls -la osm.json; head -c 200 osm.json; python3 b.py
```

`WebSearch`
```
Академпарк Новосибирск Технопарк башни зима снег вечер подсветка фото ул. Николаева 11 12 общежитие НГУ парковка
```

`Bash`
```
cd <tmp>/ext
sleep 25
for i in 1 2 3; do curl -s -m 90 -A "osm-map-research/1.0 (one-off query)" -H 'Accept: application/json' --data-urlencode 'data=[out:json][timeout:60];(way["building"](54.8540,83.1040,54.8620,83.1180);relation["building"](54.8540,83.1040,54.8620,83.1180);node["highway"="street_lamp"](54.8540,83.1040,54.8620,83.1180);way["amenity"="parking"](54.8540,83.1040,54.8620,83.1180);way["highway"](54.8540,83.1040,54.8620,83.1180););out tags geom;' https://overpass-api.de/api/interpreter -o osm.json; python3 b.py 2>/dev/null && break; sleep 40; done
[ $(head -c1 osm.json) = '{' ] || { curl -s -m 60 -A "osm-map-research/1.0" "https://api.openstreetmap.org/api/0.6/map.json?bbox=83.106,54.855,83.117,54.861" -o osm2.json; ls -la osm2.json; head -c 200 osm2.json; }
```

`Bash`
```
cd <tmp>/ext
curl -sL -m 40 -A "Mozilla/5.0" https://krot.info/mesta/65426-tehnopark-akademgorodok-58-foto.html -o krot.html; curl -sL -m 40 -A "Mozilla/5.0" https://d-popovskiy.livejournal.com/93099.html -o lj.html; ls -la *.html
grep -oE '<img[^>]+' krot.html | grep -oE '(data-src|src|alt)="[^"]+"' | paste - - | grep -iE 'зим|ноч|веч|техно' | head -70
grep -oE '<img[^>]+src="[^"]+"' lj.html | grep -oE 'https?://[^"]+' | head -40
```

OSM есть. Строю геометрию вокруг бара.

`Bash`
```
cd <tmp>/ext
cat > osm.py <<'E'
import json,math
from PIL import Image,ImageDraw,ImageFont
d=json.load(open('osm2.json'))['elements']
N={e['id']:(e['lon'],e['lat']) for e in d if e['type']=='node'}
W={e['id']:e for e in d if e['type']=='way'}
lat0,lon0=54.8580,83.1115
def m(p): return ((p[0]-lon0)*111320*math.cos(math.radians(lat0)),(p[1]-lat0)*110570)
B=[]
for e in d:
    t=e.get('tags',{})
    if e['type']=='way' and ('building' in t or 'building:part' in t): B.append((e['id'],t,[m(N[n]) for n in e['nodes'] if n in N]))
    if e['type']=='relation' and 'building' in t:
        for mm in e['members']:
            if mm['type']=='way' and mm['ref'] in W: B.append((e['id'],t,[m(N[n]) for n in W[mm['ref']]['nodes'] if n in N]))
import pickle;pickle.dump(B,open('B.pkl','wb'))
S=3.2;C=900
im=Image.new('RGB',(1800,1800),'white');dr=ImageDraw.Draw(im)
f=ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf',17)
P=lambda q:(C+q[0]*S,C-q[1]*S)
for e in d:
    t=e.get('tags',{})
    if e['type']=='way' and 'highway' in t: dr.line([P(m(N[n])) for n in e['nodes'] if n in N],fill='#bbb',width=4 if t['highway'] not in('footway','path') else 1)
    if e['type']=='way' and t.get('amenity')=='parking': dr.polygon([P(m(N[n])) for n in e['nodes'] if n in N],outline='blue')
    if e['type']=='node' and t.get('highway')=='street_lamp': q=P(m(N[e['id']]));dr.ellipse((q[0]-4,q[1]-4,q[0]+4,q[1]+4),fill='orange')
    if e['type']=='node' and t.get('amenity') or e['type']=='node' and 'shop' in t: q=P(m(N[e['id']]));dr.text(q,t.get('name','')[:18],fill='red',font=f)
for i,t,g in B:
    if len(g)<3: continue
    dr.polygon([P(q) for q in g],outline='black',fill='#eed')
for i,t,g in B:
    x=sum(q[0] for q in g)/len(g);y=sum(q[1] for q in g)/len(g)
    if abs(x)<290 and abs(y)<290:
        dr.text(P((x,y)),f"{t.get('addr:housenumber','')}/L{t.get('building:levels','')}/{str(i)[-4:]}",fill='green',font=f)
        print(i,round(x),round(y),len(g),{k:v for k,v in t.items() if k in('addr:street','addr:housenumber','name','building','building:levels','height','min_height','building:part')})
im.save('osm.png')
E
uv run --with pillow python osm.py; for e in 1; do python3 -c "
import json
for e in json.load(open('osm2.json'))['elements']:
  t=e.get('tags',{})
  if any('GUSI' in str(v).upper() or 'Гуси' in str(v) for v in t.values()): print(e)"; done
```

`Bash`
```
cd <tmp>/ext; mkdir -p lj; i=0; for u in $(grep -oE 'https://img-fotki[^"]+XXL.jpg' lj.html | awk '!s[$0]++' | sed 's/XXL/L/' | head -36); do i=$((i+1)); curl -s -m 15 -A "Mozilla/5.0" -o lj/$(printf %02d $i).jpg "$u" & done; wait; file lj/* | head -4
```

`Bash`
```
cd <tmp>/ext; uv run --with pillow python -c "
from PIL import Image
im=Image.open('osm.png').crop((600,500,1500,1200));im.resize((1800,1400)).save('osmc.png')"
uv run --with pillow python sheet.py lj.jpg 6 330 lj/*.jpg
python3 -c "
import pickle
for i,t,g in pickle.load(open('B.pkl','rb')):
  if i in(808816595,217881355,91577351,592357545,592357549,401180599,592357547,338584485,97662315): print(i,t.get('addr:housenumber'),[(round(a,1),round(b,1)) for a,b in g])"
```

`Bash`
```
cd <tmp>/ext; P=research/bar-photos
uv run --with pillow python -c "
from PIL import Image
P='$P/'
im=Image.open(P+'2gis-peregorodka-i-okna.jpg');print(im.size);w,h=im.size
im.crop((int(w*.2),int(h*.13),w,int(h*.5))).resize((1500,int(1500*(h*.37)/(w*.8)))).save('e1.jpg')
im=Image.open(P+'2gis-lampa-zima.jpg');print(im.size);w,h=im.size
im.crop((0,int(h*.5),w,int(h*.78))).resize((1500,int(1500*(h*.28)/w))).save('e2.jpg')
"
uv run --with pillow python - <<'E'
import math,urllib.request,io
from PIL import Image
z=18;lat,lon=54.8584,83.1120
n=2**z;x=(lon+180)/360*n;y=(1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*n
X,Y=int(x),int(y);im=Image.new('RGB',(1280,1280))
for i in range(-2,3):
  for j in range(-2,3):
    b=urllib.request.urlopen(urllib.request.Request(f'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{Y+j}/{X+i}',headers={'User-Agent':'map-research/1.0'}),timeout=30).read()
    im.paste(Image.open(io.BytesIO(b)).convert('RGB'),((i+2)*256,(j+2)*256))
im.save('sat.png');print(x-X,y-Y)
E
```

`preview_start`
```
https://yandex.ru/maps/?ll=83.112100%2C54.857900&z=18&panorama%5Bpoint%5D=83.112300%2C54.858150&panorama%5Bdirection%5D=320%2C5&panorama%5Bspan%5D=110%2C60
```

`navigate`
```
https://yandex.com/maps/65/novosibirsk/?ll=83.1124%2C54.8579&panorama%5Bpoint%5D=83.112330%2C54.858251&panorama%5Bdirection%5D=175%2C8&panorama%5Bspan%5D=110%2C60&panorama%5Bfull%5D=true&z=18
```

`navigate`
```
https://yandex.com/maps/65/novosibirsk/?ll=83.1124%2C54.8579&panorama%5Bpoint%5D=83.112330%2C54.858251&panorama%5Bdirection%5D=275%2C8&panorama%5Bspan%5D=110%2C60&panorama%5Bfull%5D=true&z=18
```

`Bash`
```
cd <проект>/games/gusi; mkdir -p exterior/refs exterior/shots; T=<claude> E=<tmp>/ext
cp $T/mcp-Claude_Browser-blob-1797938554819-gi1nf3.jpg exterior/refs/yandex-pano-2025-na-11-5.jpg
cp $T/mcp-Claude_Browser-blob-1797938577331-zcc38i.jpg exterior/refs/yandex-pano-2025-na-gusi.jpg
cp $T/mcp-Claude_Browser-blob-1797938582886-bapfq3.jpg exterior/refs/yandex-pano-2025-na-bashnyu-11.jpg
cp $E/sat.png exterior/refs/esri-sputnik.png; cp $E/osmc.png exterior/refs/osm-plan.png
curl -s -G -A "map-research/1.0" https://commons.wikimedia.org/w/api.php --data-urlencode 'action=query' --data-urlencode 'format=json' --data-urlencode 'generator=search' --data-urlencode 'gsrnamespace=6' --data-urlencode 'gsrlimit=40' --data-urlencode 'gsrsearch=Academpark OR Akadempark OR "Академпарк" OR "Technopark Novosibirsk"' --data-urlencode 'prop=imageinfo' --data-urlencode 'iiprop=url|extmetadata' --data-urlencode iiurlwidth=1000 | python3 -c "
import json,sys
for p in json.load(sys.stdin).get('query',{}).get('pages',{}).values():
  i=p['imageinfo'][0];m=i['extmetadata'];print(p['title'],m.get('DateTimeOriginal',{}).get('value','')[:20],m.get('LicenseShortName',{}).get('value'),i['thumburl'])"
```

`WebSearch`
```
Академпарк башни зимой вечером снег фонари фотография Новосибирск Академгородок технопарк "зима"
```

`Bash`
```
cd <tmp>/ext; mkdir -p ngs gel
curl -sL -m 40 -A "Mozilla/5.0" https://ngs.ru/text/autumn/2026/11/26/76790815/ -o ngs.html; curl -sL -m 40 -A "Mozilla/5.0" https://d-popovskiy.livejournal.com/tag/%D0%B0%D0%BA%D0%B0%D0%B4%D0%B5%D0%BC%D0%BF%D0%B0%D1%80%D0%BA -o tag.html; ls -la ngs.html tag.html
grep -oE 'https?://[^" \\]+\.(jpg|webp|jpeg)' ngs.html | sort -u | head -50; grep -oE 'https://d-popovskiy.livejournal.com/[0-9]+.html' tag.html | sort -u; grep -oE 'https://img-fotki[^"]+jpg' tag.html | sort -u | wc -l
```

`Bash`
```
cd <tmp>/ext; 
grep -oE 'https?://[^" \\]+/656x438[^" \\]+\.jpg' ngs.html | sort -u > n.txt; wc -l n.txt; i=0; while read u; do i=$((i+1)); curl -s -m 20 -A "Mozilla/5.0" -o ngs/$(printf %02d $i).jpg "$u"; done < n.txt
i=0; for a in 72712 58359 90935 92114 92364 31193; do for u in $(curl -sL -m 30 -A Mozilla/5.0 https://d-popovskiy.livejournal.com/$a.html | grep -oE 'https?://img-fotki[^" ]+(XXL|XL|_L)\.jpg' | awk '!s[$0]++' | head -6); do i=$((i+1)); curl -s -m 15 -A Mozilla/5.0 -o gel/${a}_$i.jpg "${u/XXL/L}"; done; done
find ngs gel -size -5k -delete; ls ngs gel | wc -l
uv run --with pillow python sheet.py w.jpg 7 280 ngs/*.jpg gel/*.jpg
```

Материала достаточно: по OSM, панораме и фото геометрия двора сходится. Пишу модуль.

`Bash`
```
cd exterior; E=<tmp>/ext
cp $E/ngs/09.jpg refs/ngs-2026-11-26-akadem-sneg-1.jpg; cp $E/ngs/13.jpg refs/ngs-2026-11-26-akadem-sneg-2.jpg; cp $E/gel/92114_18.jpg refs/lj-popovskiy-zima-perehod.jpg; cp $E/lj/02.jpg refs/lj-popovskiy-bashni.jpg; cp $E/lj/03.jpg refs/lj-popovskiy-fonari-shary.jpg
cat > exterior.js <<'E'
// Экстерьер за окнами «GUSI в Академе»: зимний вечер, двор Технопарка.
// Координаты зала: x вправо, y вверх, линия окон z = 0, улица в сторону -z. Метры.
// Источников света модуль НЕ добавляет: весь свет запечён в цвета вершин,
// поэтому материалы бара не дорожают, а лампы бара не портят улицу.
import * as THREE from 'three';

// ---------- раскладка (x по залу, o = расстояние от окон наружу, z = -o) ----------
export const LAYOUT = {
  windows: [[5.8, 15.3], [15.8, 19.8], [21.32, 23.12]], // стекло в зал (простенок с гусями 15.3–15.8)
  verandaDoor: [19.8, 21.32],
  streetDoor: [2.3, 4.1],
  sill: 0.55, head: 3.3,
  veranda: { x0: 17, x1: 30.5, o0: 0.35, o1: 9.6, yWall: 4.7, yOut: 3.75 },
  lamp: { x: 10.6, o: 12.2, y: 5.1 },
};
export const REQUIRED_FAR = 330; // camera.far не меньше этого

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const lin = (hex) => new THREE.Color(hex); // sRGB -> linear делает three
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const h2 = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
function noise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), a = x - xi, b = y - yi;
  const u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b);
  return (h2(xi, yi) * (1 - u) + h2(xi + 1, yi) * u) * (1 - v) + (h2(xi, yi + 1) * (1 - u) + h2(xi + 1, yi + 1) * u) * v;
}
const fbm = (x, y) => noise(x, y) * 0.55 + noise(x * 2.1 + 7, y * 2.1) * 0.3 + noise(x * 4.3, y * 4.3 + 3) * 0.15;

// ---------- свет ----------
const SKY = lin('#5877c4').multiplyScalar(0.5), GROUND = lin('#33406e').multiplyScalar(0.42);
const WARM = lin('#ffab52'), SODIUM = lin('#ffb566'), COOL = lin('#ffd9a8');
const L = LAYOUT;
const lamps = [{ x: L.lamp.x, y: L.lamp.y, z: -L.lamp.o, c: SODIUM, i: 15, main: true }];
for (const x of [-1, 8.5, 18, 27.5, 37]) lamps.push({ x, y: 3.1, z: -33, c: COOL, i: 2.6 });
for (const x of [-6, 20, 46]) lamps.push({ x, y: 8.4, z: -47.2, c: SODIUM, i: 16, down: true });

function insideVeranda(p) {
  const v = L.veranda; return p.x > v.x0 - 0.05 && p.x < v.x1 && -p.z > v.o0 - 0.3 && -p.z < v.o1 + 0.05 && p.y < 4.75;
}
function lightAt(p, n, out, shadow) {
  const up = n.y * 0.5 + 0.5, inV = insideVeranda(p), sk = inV ? 0.3 : 1;
  out.setRGB(
    (GROUND.r + (SKY.r - GROUND.r) * up) * sk, (GROUND.g + (SKY.g - GROUND.g) * up) * sk,
```

`Bash`
```
cd <проект>/.claude; python3 - <<'E'
import json
d=json.load(open('launch.json'))
d['configurations'].append({"name":"gusi-exterior","runtimeExecutable":"python3","runtimeArgs":["-m","http.server","8791","--bind","127.0.0.1","--directory","<проект>/games/gusi"],"port":8791})
json.dump(d,open('launch.json','w'),ensure_ascii=False,indent=2);open('launch.json','a').write('\n')
E
cat launch.json
```

`navigate`
```
http://localhost:8791/exterior/demo.html?view=0
```

`Bash`
```
cd exterior; cat > <tmp>/ext/p.py <<'E'
import re
f='exterior.js';s=open(f).read()
def r(a,b,n=1):
    global s
    assert s.count(a)>=1,a
    s=s.replace(a,b)
r("lin('#5877c4').multiplyScalar(0.5), GROUND = lin('#33406e').multiplyScalar(0.42)","lin('#4a72d0').multiplyScalar(0.30), GROUND = lin('#2c3c74').multiplyScalar(0.24)")
r("c: SODIUM, i: 15, main","c: SODIUM, i: 21, main")
r("* 1.35 * Math.exp(-o / 5.2)","* 0.85 * Math.exp(-o / 3.4)")
r("const f = 1.9 / (1.5 + d2)","const f = 1.5 / (1.5 + d2)")
r("(inV ? 0.42 : 0.3 *","(inV ? 0.17 + 0.16 * smooth(1.5, 4, p.y) : 0.22 *")
r("sk = inV ? 0.3 : 1","sk = inV ? 0.42 : 1")
r("  const path = smooth(1.9, 2.8, x) * (1 - smooth(4.2, 5.2, x)) * (1 - smooth(15, 19, o)); y *= 1 - 0.85 * path;","  y += hump(8.3, 5.2, 0.6, 1.0, 0.75) + hump(12.2, 6.4, 1.5, 2.2, 0.95) + hump(12.4, 9.4, 1.1, 1.6, 0.8);     // между машинами\n  const path = smooth(1.9, 2.8, x) * (1 - smooth(4.2, 5.2, x)) * (1 - smooth(15, 19, o)); y *= 1 - 0.85 * path;")
r("  return y;\n}\nfunction groundGeo","  const v = L.veranda; if (x > v.x0 + 0.1 && x < v.x1 + 0.1 && o < v.o1 - 0.1) y = -0.1;                          // под верандой пол\n  return y;\n}\nfunction groundGeo")
# здания темнее
r("g.fillStyle = '#7b3b34'; g.fillRect(0, 0, w, h);\n  for","g.fillStyle = '#5a2b2b'; g.fillRect(0, 0, w, h);\n  for")
r("g.fillStyle = '#7b3b34'; g.fillRect(0, 0, w, h); g.fillStyle = gr","g.fillStyle = '#5a2b2b'; g.fillRect(0, 0, w, h); g.fillStyle = gr")
r("'#3e5a96'); gr.addColorStop(1, '#1c2648')","'#2f4880'); gr.addColorStop(1, '#141b38')")
r("'#4e5068' : '#393a50'","'#3a3d58' : '#292b42'"); r("'#c9cfe0'","'#8f98b4'"); r("'#dfe8f8'; g.fillRect(x - 5","'#aebbd8'; g.fillRect(x - 5")
r("g.fillStyle = '#39415f'","g.fillStyle = '#252c49'"); r("'#7d8bb2'","'#53608a'"); r("'#a5b1d0'","'#6f7ca3'"); r("'#b9c4de'","'#7f8cb4'")
r("g.fillStyle = '#7a3e30'","g.fillStyle = '#56291f'"); r("'#8a4c36'","'#653527'"); r("'#9fb8ff'; g.fillRect(0, y + fh * 0.065, w, 4)","'#7f9cf0'; g.fillRect(0, y + fh * 0.065, w, 3)")
r("0.62 + 0.3 * h2(o, 4) : 0.25","0.34 + 0.2 * h2(o, 4) : 0.12")
r("multiplyScalar(0.62);\nfunction","multiplyScalar(0.42);\nfunction"); r("value: 0.0062","value: 0.0052")
r("hor=vec3(.30,.26,.40), mid=vec3(.085,.15,.43), top=vec3(.018,.04,.17)","hor=vec3(.17,.17,.33), mid=vec3(.045,.085,.29), top=vec3(.012,.026,.115)"); r("vec3(.16,.07,.02)*exp","vec3(.13,.055,.015)*exp")
# конус
r("(pow(vY,1.7)*.36+.045*vY)","(pow(vY,2.1)*.85+.13*vY)")
# огоньки
r("float m=max(s,2.2);","float m=big>.5?clamp(s,2.2,420.):clamp(s,2.2,uH*.045);"); r("gl_PointSize=min(m,420.);","gl_PointSize=m;")
r("x += hi ? 0.15 : 0.24, k++","x += hi ? 0.19 : 0.28, k++"); r("y -= hi ? 0.115 : 0.17","y -= (hi ? 0.115 : 0.17) * (0.85 + R() * 0.3)"); r("0.022, '#ffd58c', true, 1.5","0.017, '#ffcf7e', true, 1.25"); r("(R() - 0.5) * 0.035, y, 0.1","(R() - 0.5) * 0.05, y, 0.1")
# хлопья
r("float e=.66+.13*sin(an*3.+vR.x*2.)+.09*sin(an*7.); float a=smoothstep(e,e*.45,d);","float e=.74+.10*sin(
```

`Bash`
```
cd exterior; cat > <tmp>/ext/p2.py <<'E'
f='exterior.js';s=open(f).read()
def r(a,b):
    global s
    assert a in s,a
    s=s.replace(a,b)
r("WARM = lin('#ffab52')","WARM = lin('#ff962f')")
r("lin('#4a72d0').multiplyScalar(0.30)","lin('#3f70d6').multiplyScalar(0.27)")
r("groundGeo(-8, 34, 0.12, 32, step)","groundGeo(-8, 34, 0.02, 32, step)")
r("o < v.o1 - 0.1) y","o < v.o1 - 0.1 || x > 19.7 && x < 23.2 && o < 0.5) y")
r("B.box(W, 0.08, D, cx, 0.02, -co, '#3a3230');","B.box(W, 0.08, D + 0.34, cx, 0.02, -co + 0.17, '#3a3230');")
r("i < 230; i++) { const [x, y] = arch(i / 230), g = new THREE.ConeGeometry(0.075, 0.3 + r() * 0.12, 4)","i < 520; i++) { const [x, y] = arch(i / 520), g = new THREE.ConeGeometry(0.032, 0.22 + r() * 0.12, 3)")
# прозрачные шторы
r("function baseMat(map, extra = {}) {","function baseMat(map, extra = {}, alpha = 1) {")
r("gl_FragColor=vec4(mix(c,fogC,f),1.);","gl_FragColor=vec4(mix(c,fogC,f),${alpha.toFixed(2)});")
r("function buildVeranda(B, bulb, R, hi) {","function buildVeranda(B, C, bulb, hi) {")
r("buildVeranda(B, bulb, R, hi);","const C = new Builder(); buildVeranda(B, C, bulb, hi);")
r("computeVertexNormals(); B.add(g, T(x, 1.85","computeVertexNormals(); C.add(g, T(x, 1.85"); r("'#aeb8d2', { k: 0.8 }","'#e6ebf6', { k: 1.5 }")
r("'dvor'));","'dvor')); { const m = add(C.mesh(baseMat(null, { side: THREE.DoubleSide, transparent: true, depthWrite: false }, 0.42), 'shtory')); m.renderOrder = 3; }")
open(f,'w').write(s)
h=open('demo.html').read()
h=h.replace("let drag = 0;","if (q.get('ui') === '0') ui.style.display = info.style.display = 'none';\nlet drag = 0;")
open('demo.html','w').write(h)
E
python3 <tmp>/ext/p2.py && node --check --input-type=module < exterior.js && echo ok; ls -R ../greybox | head -30; grep -rniE 'window|toneMapping|\.far|PerspectiveCamera' ../greybox --include=*.js --include=*.html --include=*.json | head -40 | cut -c1-220
```

`Bash`
```
cd exterior; sed -i '' "s/WARM = lin('#ff962f')/WARM = new THREE.Color(1.0, 0.60, 0.20)/; s/lin('#3f70d6').multiplyScalar(0.27)/lin('#3d86d6').multiplyScalar(0.27)/; s/lin('#2c3c74').multiplyScalar/lin('#2a4a7c').multiplyScalar/" exterior.js; grep -n "^const SKY\|^const WARM" exterior.js; node --check --input-type=module < exterior.js && echo ok; ls -t <claude> | head -2
```

`Bash`
```
T=<claude> cd exterior/shots
i=0; for p in gcfn17:1-stol-27 124zlu:2-okno-divany-20-24 36zoyw:3-na-bashnyu cl5u87:4-na-verandu ledu4f:5-prostenok-s-gusyami av54av:6-vhodnaya-dver daw8aa:7-u-stekla-kadr-1 8fspn9:7-u-stekla-kadr-2; do cp $T-${p%%:*}.jpg ${p#*:}.jpg; done; ls; ls ../refs; du -sh ..; tail -30 <проект>/.claude/launch.json
```

`Bash`
```
cd <проект>/games/gusi; ls -la exterior exterior/refs exterior/shots; ls -la . greybox; cat <проект>/.claude/launch.json; ls -t <claude> ; curl -sI localhost:8791/exterior/demo.html | head -1; node --check --input-type=module < exterior/exterior.js && echo ok
grep -rnE "exterior|toneMapping|PerspectiveCamera|tower|веранд" greybox --include='*.js' --include='*.html' --include='*.md' 2>/dev/null | cut -c1-200 | head -30
```

`Bash`
```
cd <проект>/games/gusi; ls -la exterior exterior/refs exterior/shots; ls -la . greybox; cat <проект>/.claude/launch.json; ls -t <claude> ; curl -sI localhost:8791/exterior/demo.html | head -1; node --check --input-type=module < exterior/exterior.js && echo ok
grep -rnE "exterior|toneMapping|PerspectiveCamera|веранд" greybox --include='*.js' --include='*.html' --include='*.md' 2>/dev/null | cut -c1-200 | head -30
```

Файлы целы, сервер остановился. Добавляю красивый ракурс и запускаю заново.

`Bash`
```
cd exterior; python3 - <<'E'
s=open('exterior.js').read()
a="export const REQUIRED_FAR = 330; // camera.far не меньше этого\n"
assert a in s
s=s.replace(a,a+"""// красивый ракурс из зала через окно: слева козырёк башни, в центре фонарь, справа веранда
export const WINDOW_VIEW = { position: [13.4, 1.5, 2.15], target: [11.0, 2.25, -9], fov: 58 };
export function createWindowCamera(aspect = 16 / 9) {
  const c = new THREE.PerspectiveCamera(WINDOW_VIEW.fov, aspect, 0.05, REQUIRED_FAR + 10);
  c.name = 'vid-iz-okna'; c.position.set(...WINDOW_VIEW.position); c.lookAt(...WINDOW_VIEW.target); c.updateMatrixWorld(); return c;
}
""")
open('exterior.js','w').write(s)
h=open('demo.html').read()
def r(a,b):
    global h
    assert a in h,a
    h=h.replace(a,b)
r("import { createExterior, LAYOUT as L }","import { createExterior, WINDOW_VIEW as W, LAYOUT as L }")
r("const VIEWS = {","const VIEWS = { 'Красивый ракурс': [...W.position, ...W.target, W.fov],")
r("function look(n) { const v = VIEWS[n];","function look(n) { const v = VIEWS[n]; C.fov = v[6] || 62; C.updateProjectionMatrix();")
open('demo.html','w').write(h)
E
node --check --input-type=module < exterior.js && echo ok
T=<claude>
for p in gcfn17:1-stol-27 124zlu:2-okno-divany-20-24 36zoyw:3-na-bashnyu cl5u87:4-na-verandu ledu4f:5-prostenok-s-gusyami av54av:6-vhodnaya-dver daw8aa:7-u-stekla-kadr-1 8fspn9:7-u-stekla-kadr-2; do cp $T-${p%%:*}.jpg shots/${p#*:}.jpg; done; chmod 644 refs/* shots/*
```

`navigate`
```
http://localhost:8791/exterior/demo.html?view=0&ui=0&v=5
```

Фонарь прячется за рамой, сдвигаю камеру.

`Bash`
```
cd exterior; sed -i '' "s/position: \[13.4, 1.5, 2.15\], target: \[11.0, 2.25, -9\], fov: 58/position: [11.95, 1.5, 2.9], target: [11.35, 2.3, -9], fov: 56/" exterior.js; grep -n "WINDOW_VIEW =" exterior.js
```

`Bash`
```
cd exterior; sed -i '' "s/y += (0.95 + 0.8 \* n) \* Math.exp(-(((o - 37.2)/y += (0.5 + 0.45 * n) * Math.exp(-(((o - 37.2)/; s/y += (0.75 + 0.75 \* n) \* Math.exp(-(((o - 30.6)/y += (0.6 + 0.55 * n) * Math.exp(-(((o - 30.6)/" exterior.js; grep -c "0.5 + 0.45 \* n" exterior.js; cp <claude> shots/0-krasivyy-rakurs.jpg; uptime; pmset -g batt | head -3; pmset -g | grep lowpower; ps -Aro %cpu,comm | head -6
```

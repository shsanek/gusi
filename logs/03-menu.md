# Лог агента 03-menu

Слова агента и его команды, без ответов инструментов. Пути сокращены, строки с личным убраны.


`ToolSearch`
```
select:WebSearch,WebFetch,mcp__claude-in-chrome__tabs_context_mcp,mcp__claude-in-chrome__navigate,mcp__claude-in-chrome__get_page_text,mcp__claude-in-chrome__javascript_tool,mcp__claude-in-chrome__computer,mcp__claude-in-chrome__browser_batch,mcp__claude-in-chrome__tabs_create_mcp
```

`Bash`
```
ls -laR <проект>/games 2>/dev/null | head -50
```

`ToolSearch`
```
select:WebSearch,WebFetch,mcp__claude-in-chrome__tabs_context_mcp,mcp__claude-in-chrome__navigate,mcp__claude-in-chrome__get_page_text,mcp__claude-in-chrome__javascript_tool,mcp__claude-in-chrome__computer,mcp__claude-in-chrome__browser_batch,mcp__claude-in-chrome__tabs_create_mcp
```

`Bash`
```
ls -laR <проект>/games 2>/dev/null | head -50
```

`WebSearch`
```
бар «Гуси» Академгородок Новосибирск меню пиво
```

`WebSearch`
```
Гуси бар Новосибирск Академгородок крафтовое пиво краны адрес отзывы
```

`navigate`
```
https://2gis.ru/novosibirsk/search/гуси бар академгородок
```

`WebSearch`
```
GUSI GROUP рестораны Новосибирск Технопарк Николаева Академгородок "Гуси" бар сайт меню
```

`WebFetch`
```
https://www.kupibilet.ru/gid/rossiia/novosibirsk/gusi-v-gorode
```

`Bash`
```
cd <tmp>; mkdir -p web; cd web
i=0; for u in https://gusi.rest/gusivacademe https://gusi.rest/ https://www.menunsk.ru/places/about/gusi-restoran-pivovarnya.html https://zoon.ru/nsk/restaurants/restoran_gusi_v_akademe/ http://russiancraftbeer.ru/place/gusi-restoran-pivovarnya https://nsk.dk.ru/news/restoran-pivovarnya-gusi-otkrylsya-v-tehnoparke-novosibirskogo-akademgorodka-236952266 https://www.afisha.ru/novosibirsk/restaurant/gusi-87505/ https://novosibirsk.flamp.ru/firm/gusi_v_akademe-70000001019070269; do i=$((i+1)); curl -sL -m 30 -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/143 Safari/537.36" -w "$i %{http_code} %{size_download} $u\n" -o $i.html "$u"; done
grep -oE 'href="[^"]+"' 1.html 2.html | sort -u | grep -v -E 'css|\.png|\.ico' | head -80
python3 -c "
import re,html
t=open('1.html').read();t=re.sub(r'(?s)<(script|style).*?</\1>','',t);print(re.sub(r'\s*\n\s*','\n',html.unescape(re.sub('<[^>]+>','\n',t)))[:6000])"
```

`WebSearch`
```
Gusi пивоварня Новосибирск untappd пиво сорта "Gusi" brewery
```

`Bash`
```
cd <tmp>/web
UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/143 Safari/537.36"
i=10; for u in https://menu.gusi.rest/gusi-v-academe https://beergusi.ru/ https://untappd.com/v/gusi-v-akademe/3284886 https://fest.gusi.rest https://gusi.rest/loyaltysite; do i=$((i+1)); curl -sL -m 30 -A "$UA" -w "$i %{http_code} %{size_download} $u\n" -o $i.html "$u"; done
cat > ../t.py <<'E'
import re,html,sys
t=open(sys.argv[1]).read();t=re.sub(r'(?s)<(script|style).*?</\1>','',t);print(re.sub(r'\s*\n\s*','\n',html.unescape(re.sub('<[^>]+>','\n',t)))[:int(sys.argv[2])])
E
for f in 11 12 13 14 5; do echo "=== $f"; python3 -I ../t.py $f.html 7000; done
```

`Bash`
```
cd <tmp>/web
UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/143 Safari/537.36"
i=10; for u in https://menu.gusi.rest/gusi-v-academe https://beergusi.ru/ https://untappd.com/v/gusi-v-akademe/3284886 https://fest.gusi.rest https://gusi.rest/loyaltysite; do i=$((i+1)); curl -sL -m 30 -A "$UA" -w "$i %{http_code} %{size_download} $u\n" -o $i.html "$u"; done
cat > ../t.py <<'E'
import re,html,sys
t=open(sys.argv[1]).read();t=re.sub(r'(?s)<(script|style).*?</\1>','',t);print(re.sub(r'\s*\n\s*','\n',html.unescape(re.sub('<[^>]+>','\n',t))))
E
for i in 11 12 13 14 15 3 5; do python3 -I ../t.py $i.html > $i.txt; wc $i.txt; done
grep -n -A900 '^Ребра\|^Рёбра' 11.txt | head -700
curl -sI -A "$UA" https://menu.gusi.rest/gusi-v-academe | grep -i modif
grep -oE 'https://[^"'"'"' )]+\.(jpg|jpeg|png|webp|pdf)' 11.html | sort -u | wc -l
```

`Bash`
```
cd <tmp>/web; head -c 14000 12.txt; echo =====; head -c 9000 13.txt; echo ====; head -c 5000 14.txt
```

`Bash`
```
cd <tmp>/web
grep -oE 'https://[^"'"'"' )]+\.(jpg|jpeg|png|webp|pdf)' 11.html | sort -u
grep -oE "storepart['\"]?:? ?['\"]?[0-9]+|recid['\"]?:? ?['\"]?[0-9]+" 11.html | sort | uniq | head -40
grep -oE 'href="[^"]*(pivn|beer|bar|menu|untappd)[^"]*"' 11.html | sort -u
grep -n -oE '.{600}(Пивное меню|Барное меню).{800}' 11.html | head -c 6000
```

`Bash`
```
cd <tmp>/web
for id in $(grep -oE "storepart:'[0-9]+" 11.html | grep -oE '[0-9]+' | sort -u); do curl -s -m 30 -A "Mozilla/5.0" "https://store.tildaapi.com/api/getproductslist/?storepartuid=$id&getparts=true&getoptions=true&slice=1&size=100" -o s_$id.json; python3 -I - s_$id.json <<'E'
import json,sys,re
try: d=json.load(open(sys.argv[1]))
except Exception as e: print(sys.argv[1],'ERR',open(sys.argv[1]).read()[:200]);sys.exit()
print('##',sys.argv[1],d.get('total'),[p.get('title') for p in d.get('parts',[])][:3])
for p in d['products']:
  print('-',p['title'],'|',re.sub('<[^>]+>',' ',(p.get('descr') or '')+' // '+(p.get('text') or '')),'|',p.get('price'),'|',p.get('unit'),p.get('portion'),'|',len(json.loads(p.get('gallery') or '[]')) if isinstance(p.get('gallery'),str) else '', [ (e.get('title'),e.get('price')) for e in p.get('editions',[])] if len(p.get('editions',[]))>1 else '')
E
done
curl -sL -A "Mozilla/5.0" -w "%{http_code} %{size_download}\n" -o 2beer.html https://2beer4.me/venues/clf710itk04opmbm0yifgug5w; python3 -I ../t.py 2beer.html | head -150
```

`Bash`
```
cd <tmp>/web
grep -oE 'href="/[^"]+"' 2beer.html | sort -u | head -40
grep -oE '<script[^>]*id="__NEXT_DATA__"' 2beer.html; python3 -I - <<'E'
import re,json
t=open('2beer.html').read()
m=re.search(r'__NEXT_DATA__"[^>]*>(.*?)</script>',t,re.S)
if m: s=m.group(1); print(len(s)); print(s[:3000])
E
D=research/menu-photos; mkdir -p $D
curl -s -o $D/kitchen-menu-2026-10-p1.png https://static.tildacdn.com/tila3831-3139-4266-b536-323863613035/_____102026__100.png
curl -s -o $D/kitchen-menu-2026-10-p2.png https://static.tildacdn.com/tila6436-3139-4361-a538-396635306530/_____102026_2.png
curl -s -o $D/menu-2026-11.jpg https://static.tildacdn.com/tila3962-3861-4535-b632-396531656631/___11-2026__.jpg
curl -s -o $D/bar-menu-2026-09-p1.jpg https://static.tildacdn.com/tild3862-6331-4432-b339-353363363331/___092026__1.jpg
curl -s -o $D/bar-menu-2026-09-p2.jpg https://static.tildacdn.com/tild6137-3962-4937-a530-346131636431/___092026__2.jpg
curl -s -o $D/gusi-menu-2025.jpg https://static.tildacdn.com/tild6361-3638-4730-a133-616231323832/_GUSI__2025_-____1.jpg
sips -g pixelWidth -g pixelHeight $D/* | grep -v '^$'; file $D/*
mkdir -p ../small; for f in $D/*; do sips -Z 1800 "$f" --out ../small/ >/dev/null; done; ls ../small
```

`Bash`
```
cd <tmp>/web
grep -oE 'href="/[^"]+"' 2beer.html | sort -u | head -40
python3 -I - <<'E'
import re
t=open('2beer.html').read()
m=re.search(r'__NEXT_DATA__"[^>]*>(.*?)</script>',t,re.S)
if m: s=m.group(1); print(len(s)); print(s[:2500])
E
D=research/menu-photos; mkdir -p $D
curl -s -o $D/kitchen-menu-2026-10-p1.png https://static.tildacdn.com/tila3831-3139-4266-b536-323863613035/_____102026__100.png
curl -s -o $D/kitchen-menu-2026-10-p2.png https://static.tildacdn.com/tila6436-3139-4361-a538-396635306530/_____102026_2.png
curl -s -o $D/menu-2026-11.jpg https://static.tildacdn.com/tila3962-3861-4535-b632-396531656631/___11-2026__.jpg
curl -s -o $D/bar-menu-2026-09-p1.jpg https://static.tildacdn.com/tild3862-6331-4432-b339-353363363331/___092026__1.jpg
curl -s -o $D/bar-menu-2026-09-p2.jpg https://static.tildacdn.com/tild6137-3962-4937-a530-346131636431/___092026__2.jpg
curl -s -o $D/gusi-menu-2025.jpg https://static.tildacdn.com/tild6361-3638-4730-a133-616231323832/_GUSI__2025_-____1.jpg
file $D/*
mkdir -p ../small; for f in $D/*; do sips -Z 1800 "$f" --out ../small/ >/dev/null; done; ls ../small
```

Таплист обновлён сегодня. Беру все пять меню и смотрю снимки.

`Bash`
```
cd <tmp>/web
for m in clf714chl04oqmbm04ibptlo6 cmbhl30wa0sfcmbs6iwkn9z6k cmbhl4fyj0sfgmbs60j69t2ud cmbhl9lmn0sfombs63acwdx70 cmbhlasv20sfqmbs6801gcaqr; do curl -s -A "Mozilla/5.0" https://2beer4.me/venues/clf710itk04opmbm0yifgug5w/menus/$m -o m_$m.html; done
python3 -I - <<'E'
import re,json,glob
first=1
for f in sorted(glob.glob('m_*.html')):
  t=open(f).read(); d=json.loads(re.search(r'__NEXT_DATA__"[^>]*>(.*?)</script>',t,re.S).group(1))
  p=d['props']['pageProps']; p.pop('_nextI18Next',None); json.dump(p,open(f.replace('.html','.json'),'w'),ensure_ascii=False)
  if first: print(json.dumps(p,ensure_ascii=False)[:5000]); first=0
  else: print(f,len(json.dumps(p)))
E
```

`Bash`
```
cd <tmp>/web
python3 -I - <<'E'
import json
for m in "clf714chl04oqmbm04ibptlo6 cmbhl30wa0sfcmbs6iwkn9z6k cmbhl4fyj0sfgmbs60j69t2ud cmbhl9lmn0sfombs63acwdx70 cmbhlasv20sfqmbs6801gcaqr".split():
  p=json.load(open(f'm_{m}.json')); print('##',p['menu']['name'],p['menu']['updatedAt'],{k for k in p})
  for i in p['menuItems']:
    q=i['product']; print(i['order'],'|',q['name'],'|',q['brandName'],'|',q['styleName'],'|',q['abv'],q['ibu'],q['ratingScore'],'|',[(o['volume'],o['price'],o['package']) for o in q['offerings']],'|',(q['description'] or '')[:170].replace('\n',' '),'|',bool(q['image']))
E
grep -oE '(src|srcSet)="[^"]*(venues|beer)/[^"]*"' 2beer.html m_clf*.html | head -4
python3 -I - <<'E'
import json,glob
for f in glob.glob('s_*.json'):
  try:d=json.load(open(f))
  except:continue
  for p in d['products'][:1]: print(p['gallery'][:200])
E
grep -oE 'https://static.tildacdn.com/[^"'"'"' )&]+\.(jpg|jpeg|png|webp)' 12.html | grep -v resize| sort -u
```

`Bash`
```
cd <tmp>/web; mkdir -p ../lab ../dish
cat > ../dl.py <<'E'
import json,glob,re,subprocess
W='research/menu-photos'
import os
os.makedirs(W+'/labels',exist_ok=True);os.makedirs(W+'/dishes',exist_ok=True)
def slug(s): return re.sub(r'[^0-9A-Za-zА-Яа-яЁё]+','-',s).strip('-').lower()[:50]
import urllib.request
def get(u,p):
  if os.path.exists(p):return
  r=subprocess.run(['curl','-sfL','-m','40','-A','Mozilla/5.0','-o',p,u]); 
  if r.returncode: print('FAIL',u)
idx={}
for f in glob.glob('m_*.json'):
  for i in json.load(open(f))['menuItems']:
    q=i['product']; p=f"labels/{slug(q['name'])}.webp"; get('https://assets.2beer4.me/'+q['originalImage'],W+'/'+p); idx[q['name']]=p
for f in glob.glob('s_*.json'):
  try:d=json.load(open(f))
  except: continue
  for q in d['products']:
    g=json.loads(q['gallery'] or '[]')
    if g: u=g[0]['img'];p=f"dishes/{slug(q['title'])}.jpg"; get(u,W+'/'+p); idx[q['title']]=p
json.dump(idx,open('idx.json','w'),ensure_ascii=False,indent=0);print(len(idx))
E
python3 -I ../dl.py; du -sh research/menu-photos; which magick montage ffmpeg; cd <проект> && uv run --no-sync python -c "import PIL;print(PIL.__version__)"
```

`Bash`
```
cd <tmp>
cat > sheet.py <<'E'
import sys,glob,os
from PIL import Image,ImageDraw,ImageFont
out,cols,sz,*fs=sys.argv[1:];cols=int(cols);sz=int(sz)
F=ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf',14)
rows=-(-len(fs)//cols);S=Image.new('RGB',(cols*sz,rows*(sz+18)),'white');d=ImageDraw.Draw(S)
for i,f in enumerate(fs):
  im=Image.open(f).convert('RGBA');bg=Image.new('RGBA',im.size,'white');im=Image.alpha_composite(bg,im).convert('RGB');im.thumbnail((sz-4,sz-4));x,y=i%cols*sz,i//cols*(sz+18);S.paste(im,(x,y));d.text((x,y+sz-2),os.path.basename(f)[:sz//8],fill='black',font=F)
S.save(out)
E
D=research/menu-photos
cd $D/labels; ls | wc -l; uv run -q --no-project --with pillow python -I <tmp>/sheet.py <tmp>/labA.jpg 6 330 $(ls | head -24)
uv run -q --no-project --with pillow python -I <tmp>/sheet.py <tmp>/labB.jpg 6 330 $(ls | tail -n +25)
cd ../dishes; ls | wc -l;  uv run -q --no-project --with pillow python -I <tmp>/sheet.py <tmp>/dA.jpg 7 280 $(ls | head -35)
uv run -q --no-project --with pillow python -I <tmp>/sheet.py <tmp>/dB.jpg 7 280 $(ls | tail -n +36)
```

`WebSearch`
```
Gusi в Академе Новосибирск бокал пиво гусь мерч футболка пивоварня GUSI 12 лет день рождения пивоварни фестиваль
```

`WebFetch`
```
https://untappd.com/GUSI_Brewery
```

`Bash`
```
cd <tmp>/web; cat 3.txt | head -c 5500; echo; echo =====; head -c 4400 5.txt; echo ====; cat 15.txt; for id in 1075136 1206455 5553604; do curl -sL -A "Mozilla/5.0 (Macintosh) Chrome/143" -o u_$id.html -w "%{http_code}\n" https://untappd.com/beer/$id; done; grep -oE 'https://[^"]*(beer_photos|photos)[^"]*' u_1206455.html | sort -u | head; grep -oE 'href="/w/[^"]*brewery[^"]*"|href="/[A-Za-z_]*[Gg][Uu][Ss][Ii][^"]*"' u_1206455.html | sort -u|head -3
```

`Bash`
```
cd <tmp>; mkdir -p ya unt; cd ya
n=0; for x in 10963815/2a0000018e009cc8995251d9caae3ecb35cb 10963815/2a0000018dffd20559c23322b37a9d286d0d 11022524/2a0000018e008f82d5174977c6373b4c0141 10963815/2a0000018e00ace220f0c4527dd3a69c3b74 10834132/2a0000018dfffe91159338b549574e32f391 10350441/2a0000018dfff2364dc61cbdad4ada26f5d1 5102477/2a0000018e00ccd3becf236186e810ae21b9 6545454/2a0000018e002301889968c554c316b91d82 6545454/2a0000018e00f3b6081d4dac94ea7024c431 9847279/2a0000018e0056ce2e18cc873a10e2458c30 212783/2a0000015d45c3294dbf979673241ab7f388 16569030/2a00000198f3f52b5b4ccb8181f3b9734b5e 15181550/2a0000019613fc06662e3d6b1cf54332ac27 11622009/2a0000018fa5072c1e3df062d19924859ea8 18152412/2a0000019ccf183c591e4a52b3f3ef420ce0 5179687/2a0000018fa507223a3da89fcffa63f93ef9 18140291/2a0000019cb3df96a0888081621032445dff 13207207/2a0000018fa5072232a68971e22f04ca583a 18133168/2a0000019cb3df73ed00eeb01d050232f169 16138055/2a0000019cb3df91695923365e08b3a5ae28 13286098/2a0000018fa5078b0fb5dd191ab9f2044560 18150755/2a0000019cb3df912930af7e1426b2729e7b 13286098/2a0000018fa50726a1b27a00e2882ab770a9 13286098/2a0000018fa50722366305ae47de13cf4294 6527792/2a0000018fa5072a7f48f2f0b69adf82f357 10804279/2a0000018fa5072a8c515690636ee207213d 7730813/2a0000018fa50728def6796fd91959216c21 17695349/2a0000019cb3df720e9ea99541c4524b0db4 5298780/2a0000018fa50729017e85b79b4ea280f2e7 20011141/2a0000019cb3df6ed0dbc00f0bed18304a4a 17637863/2a0000019cb3df954ca048e4f7891f02c22f 14584627/2a0000019656fa209cca2938df46ec75247a 13212052/2a0000018fa507224157db0d1764761fd4f5 11299266/2a0000018fa5072ab2a77af702b4bf89423f 20011141/2a0000019cb3df6de91e425fc837976b2bc0 17651669/2a0000019cb3df910f3327bad8a693e60660 5179687/2a0000018fa50725fcf1f1ea2d1b6502593d 18151954/2a0000019cb3df2bb29e32d62e4654185a23 17043127/2a0000019b312f7b2f64163c224f2585ddb1 19579876/2a0000019ccf20e05156052782bf645f2720 19519244/2a0000019cb3df6e0389a118dd1868286b9e 12813249/2a0000018fa507318346e3ca006e2f7ce29e 13052575/2a0000018fa5072dc6fa531453c82c1513bd 7730813/2a0000018fa50729f6fe2452e3a141491558 11183932/2a0000018fa507317d7ef9c140be5c10e786 11471993/2a0000018fa5078b04eb4fba09269c2cb078 19693520/2a0000019cb3df912ddd33d7380da3df69a4 5102477/2a0000018fa507320c6aed62f0606ea9eeca 17677530/2a0000019cb3df6daa408e0deb7bdc63c561 19082209/2a0000019cb3df91654f6d9d2ab57a8346d7 11299266/2a0000018fa5072215f549c136514c937214 16494614/2a0000019cb3df2bdb6df99d8ef184354254 14699088/2a00000194b0a951860a9c1a6c46bf53bc27 16329243/2a0000019cb3df73033058e0bd7c69ee8787 13078542/2a0000018fa507312bb96381e397292c41ec 19534558/2a0000019cb3df2ba31d741fa1be9ef3a146 17788144/2a0000019cb3df914af8baef465db7c91796 14296532/2a0000019cb3df6eba7550533c52e14a2256 17735792/2a0000019cb3df6fe2c5aa63229b21b149f6 15502563/2a00000195cc317557891ab995053ffafd70 17756658/2a000001a28953959c917a8b3a553f00da34 20706988/2a000001a289537e161dff3bfa198fa5a6ee 19244654/2a000001a289533476198226b3aa7fb00224 19089265/2a000001a17c50b7bc6fc725fadc4db56014 20656027/2a000001a17c5
```

`Bash`
```
cd <tmp>/unt
for p in main:1884976 rolling:1075136 clear:1196967 zentrale:5553604 bigrock:1206455; do n=${p%%:*}; id=${p##*:}; curl -sL -A "Mozilla/5.0 (Macintosh) Chrome/143" -o $n.html https://untappd.com/beer/$id; k=0; grep -oE 'https://untappd.s3.amazonaws.com/photos/[^"&]*' $n.html | sort -u | head -7 | while read u; do k=$((k+1)); curl -sf -m 20 -o $n-$k.jpg "https://images.untp.beer/crop?width=640&height=640&stripmeta=true&url=$u"; done; done
python3 -I - <<'E'
import json
for i in json.load(open('../web/m_clf714chl04oqmbm04ibptlo6.json'))['menuItems']: print(i['product']['name'],i['product']['links'])
E
ls; uv run -q --no-project --with pillow python -I ../sheet.py ../untA.jpg 7 280 *.jpg
curl -sL -A "Mozilla/5.0 (Macintosh) Chrome/143" https://untappd.com/BreweryGusi -o brew.html; python3 -I ../t.py brew.html | head -90
```

`Bash`
```
cd <tmp>; mkdir -p ya unt; cd ya
n=0; for x in 10963815/2a0000018e009cc8995251d9caae3ecb35cb 10963815/2a0000018dffd20559c23322b37a9d286d0d 11022524/2a0000018e008f82d5174977c6373b4c0141 10963815/2a0000018e00ace220f0c4527dd3a69c3b74 10834132/2a0000018dfffe91159338b549574e32f391 10350441/2a0000018dfff2364dc61cbdad4ada26f5d1 5102477/2a0000018e00ccd3becf236186e810ae21b9 6545454/2a0000018e002301889968c554c316b91d82 6545454/2a0000018e00f3b6081d4dac94ea7024c431 9847279/2a0000018e0056ce2e18cc873a10e2458c30 212783/2a0000015d45c3294dbf979673241ab7f388 16569030/2a00000198f3f52b5b4ccb8181f3b9734b5e 15181550/2a0000019613fc06662e3d6b1cf54332ac27 11622009/2a0000018fa5072c1e3df062d19924859ea8 18152412/2a0000019ccf183c591e4a52b3f3ef420ce0 5179687/2a0000018fa507223a3da89fcffa63f93ef9 18140291/2a0000019cb3df96a0888081621032445dff 13207207/2a0000018fa5072232a68971e22f04ca583a 18133168/2a0000019cb3df73ed00eeb01d050232f169 16138055/2a0000019cb3df91695923365e08b3a5ae28 13286098/2a0000018fa5078b0fb5dd191ab9f2044560 18150755/2a0000019cb3df912930af7e1426b2729e7b 13286098/2a0000018fa50726a1b27a00e2882ab770a9 13286098/2a0000018fa50722366305ae47de13cf4294 6527792/2a0000018fa5072a7f48f2f0b69adf82f357 10804279/2a0000018fa5072a8c515690636ee207213d 7730813/2a0000018fa50728def6796fd91959216c21 17695349/2a0000019cb3df720e9ea99541c4524b0db4 5298780/2a0000018fa50729017e85b79b4ea280f2e7 20011141/2a0000019cb3df6ed0dbc00f0bed18304a4a 17637863/2a0000019cb3df954ca048e4f7891f02c22f 14584627/2a0000019656fa209cca2938df46ec75247a 13212052/2a0000018fa507224157db0d1764761fd4f5 11299266/2a0000018fa5072ab2a77af702b4bf89423f 20011141/2a0000019cb3df6de91e425fc837976b2bc0 17651669/2a0000019cb3df910f3327bad8a693e60660 5179687/2a0000018fa50725fcf1f1ea2d1b6502593d 18151954/2a0000019cb3df2bb29e32d62e4654185a23 17043127/2a0000019b312f7b2f64163c224f2585ddb1 19579876/2a0000019ccf20e05156052782bf645f2720 19519244/2a0000019cb3df6e0389a118dd1868286b9e 12813249/2a0000018fa507318346e3ca006e2f7ce29e 13052575/2a0000018fa5072dc6fa531453c82c1513bd 7730813/2a0000018fa50729f6fe2452e3a141491558 11183932/2a0000018fa507317d7ef9c140be5c10e786 11471993/2a0000018fa5078b04eb4fba09269c2cb078 19693520/2a0000019cb3df912ddd33d7380da3df69a4 5102477/2a0000018fa507320c6aed62f0606ea9eeca 17677530/2a0000019cb3df6daa408e0deb7bdc63c561 19082209/2a0000019cb3df91654f6d9d2ab57a8346d7 11299266/2a0000018fa5072215f549c136514c937214 16494614/2a0000019cb3df2bdb6df99d8ef184354254 14699088/2a00000194b0a951860a9c1a6c46bf53bc27 16329243/2a0000019cb3df73033058e0bd7c69ee8787 13078542/2a0000018fa507312bb96381e397292c41ec 19534558/2a0000019cb3df2ba31d741fa1be9ef3a146 17788144/2a0000019cb3df914af8baef465db7c91796 14296532/2a0000019cb3df6eba7550533c52e14a2256 17735792/2a0000019cb3df6fe2c5aa63229b21b149f6 15502563/2a00000195cc317557891ab995053ffafd70 17756658/2a000001a28953959c917a8b3a553f00da34 20706988/2a000001a289537e161dff3bfa198fa5a6ee 19244654/2a000001a289533476198226b3aa7fb00224 19089265/2a000001a17c50b7bc6fc725fadc4db56014 20656027/2a000001a17c5
```

`Bash`
```
cd <tmp>/unt
for p in main:1884976 rolling:1075136 clear:1196967 zentrale:5553604 bigrock:1206455; do n=${p%%:*}; id=${p##*:}; curl -sL -A "Mozilla/5.0 (Macintosh) Chrome/143" -o $n.html https://untappd.com/beer/$id; k=0; grep -oE 'https://untappd.s3.amazonaws.com/photos/[^"&]*' $n.html | sort -u | head -7 | while read u; do k=$((k+1)); curl -sf -m 20 -o $n-$k.jpg "https://images.untp.beer/crop?width=640&height=640&stripmeta=true&url=$u"; done; done
python3 -I - <<'E'
import json
for i in json.load(open('../web/m_clf714chl04oqmbm04ibptlo6.json'))['menuItems']: print(i['product']['name'],i['product']['links'])
E
ls; uv run -q --no-project --with pillow python -I ../sheet.py ../untA.jpg 7 280 *.jpg
curl -sL -A "Mozilla/5.0 (Macintosh) Chrome/143" https://untappd.com/BreweryGusi -o brew.html; python3 -I ../t.py brew.html | head -90
```

`Bash`
```
cd <tmp>; mkdir -p unt2; cd unt2
for p in black:6246705 beerathlon:5596118 stone:6793234 magic27:7680915 ; do n=${p%%:*}; id=${p##*:}; curl -sL -A "Mozilla/5.0 (Macintosh) Chrome/143" -o $n.html https://untappd.com/beer/$id; k=0; grep -oE 'https://untappd.s3.amazonaws.com/photos/[^"&]*' $n.html | sort -u | head -7 | while read u; do k=$((k+1)); curl -sf -m 20 -o $n-$k.jpg "https://images.untp.beer/crop?width=640&height=640&stripmeta=true&url=$u"; done; done
uv run -q --no-project --with pillow python -I ../sheet.py ../untB.jpg 7 280 *.jpg; ls | wc -l
cd ../web; python3 -I - <<'E'
import json
for n in ('clf714chl04oqmbm04ibptlo6','cmbhl30wa0sfcmbs6iwkn9z6k','cmbhl9lmn0sfombs63acwdx70'):
  for i in json.load(open(f'm_{n}.json'))['menuItems']:
    q=i['product']
    if len(q['description'] or '')>165: print('*',q['name'],':',q['description'])
E
curl -s "https://store.tildaapi.com/api/getproductslist/?storepartuid=370206125152&recid=477352713" | head -c 200
curl -sI https://static.tildacdn.com/tild3862-6331-4432-b339-353363363331/___092026__1.jpg | grep -i last; ls -la 12.html; grep -oE '.{200}HOOLA HOOP.{100}' 12.txt | head -2; ls <tmp>/ya/*.jpg | wc -l
```

`WebFetch`
```
https://experience.tripster.ru/experience/116634/
```

`WebFetch`
```
https://nsk.dk.ru/news/restoran-pivovarnya-gusi-otkrylsya-v-tehnoparke-novosibirskogo-akademgorodka-236952266
```

`Bash`
```
cd <tmp>; mkdir -p unt2; cd unt2
for p in black:6246705 beerathlon:5596118 stone:6793234 magic27:7680915 ; do n=${p%%:*}; id=${p##*:}; curl -sL -A "Mozilla/5.0 (Macintosh) Chrome/143" -o $n.html https://untappd.com/beer/$id; k=0; grep -oE 'https://untappd.s3.amazonaws.com/photos/[^"&]*' $n.html | sort -u | head -7 | while read u; do k=$((k+1)); curl -sf -m 20 -o $n-$k.jpg "https://images.untp.beer/crop?width=640&height=640&stripmeta=true&url=$u"; done; done
uv run -q --no-project --with pillow python -I ../sheet.py ../untB.jpg 7 280 *.jpg; ls | wc -l
cd ../web; python3 -I - <<'E'
import json
for n in ('clf714chl04oqmbm04ibptlo6','cmbhl30wa0sfcmbs6iwkn9z6k','cmbhl9lmn0sfombs63acwdx70'):
  for i in json.load(open(f'm_{n}.json'))['menuItems']:
    q=i['product']
    if len(q['description'] or '')>165: print('*',q['name'],':',q['description'])
E
curl -s "https://store.tildaapi.com/api/getproductslist/?storepartuid=370206125152&recid=477352713" | head -c 200
curl -sI https://static.tildacdn.com/tild3862-6331-4432-b339-353363363331/___092026__1.jpg | grep -i last; ls -la 12.html; grep -oE '.{200}HOOLA HOOP.{100}' 12.txt | head -2; ls <tmp>/ya/*.jpg | wc -l
```

`WebFetch`
```
https://experience.tripster.ru/experience/116634/
```

`WebFetch`
```
https://nsk.dk.ru/news/restoran-pivovarnya-gusi-otkrylsya-v-tehnoparke-novosibirskogo-akademgorodka-236952266
```

`Bash`
```
cd <tmp>
D=research/menu-photos; mkdir -p $D/glassware
cp_() { cp ya/$1.jpg $D/glassware/$2.jpg; }
cp_ y43 kruzhka-gusi-krany; cp_ y48 kruzhka-granenaya-0.5; cp_ y55 kruzhka-gusi-svetloe; cp_ y46 bokal-gusi-oficiant; cp_ y42 doska-nastoek-gusi-v-akademe; cp_ y31 doska-nastoek-8; cp_ y23 doska-pivnaya-degustaciya-5; cp_ y14 beerboard-gus-pem-pivo-gusi; cp_ y17 holodilnik-banki; cp_ y51 nastoika-butylka-rox; cp_ y29 teku-butylka-wild-beach; cp_ y26 limonady-yagodka; cp_ y28 zhpa-gusya; cp_ y19 brecel; cp_ y60 borsch-hrenovuha; cp_ y18 kokteili; cp_ y45 butylki-gusi-starye
# attribute untappd photos to venues
cat > ven.py <<'E'
import re,html,glob
for f in sorted(glob.glob('unt/*.html')+glob.glob('unt2/*.html')):
  t=open(f).read(); 
  for b in re.split(r'<div class="item\s*" id="checkin_',t)[1:]:
    ph=re.search(r'photos/(\d+_\d+_\d+/[0-9a-f]+)',b); v=re.search(r'href="/v/[^"]*">([^<]*)',b); 
    dt=re.search(r'data-gregtime="true">([^<]*)|class="time[^>]*>([^<]*)',b); sv=re.search(r'class="serving">.*?<span>([^<]*)',b,re.S)
    txt=re.search(r'class="comment-text"[^>]*>(.*?)</p>',b,re.S)
    if v and 'GUSI' in v.group(1).upper() or (v and 'Гуси' in v.group(1)): print(f,html.unescape(v.group(1)),ph and ph.group(1)[:22],dt and (dt.group(1) or dt.group(2)),sv and sv.group(1),'|',txt and html.unescape(re.sub('<[^>]+>','',txt.group(1))).strip()[:150])
E
python3 -I ven.py
for f in unt/*.html unt2/*.html; do n=${f%.html}; k=0; grep -oE 'https://untappd.s3.amazonaws.com/photos/[^"&]*' $f | sort -u | head -7 | while read u; do k=$((k+1)); echo "$n-$k ${u#*photos/}" | cut -c1-60; done; done > photomap.txt; head -80 photomap.txt
```

`Bash`
```
cd <tmp>; uv run -q --no-project --with pillow python -I sheet.py glass.jpg 4 480 ya/y43.jpg ya/y48.jpg ya/y55.jpg ya/y46.jpg ya/y42.jpg ya/y14.jpg ya/y17.jpg ya/y23.jpg
```

`WebSearch`
```
"Гуси" OR "GUSI" пивоварня Новосибирск Академгородок история Сергей Цуркан "Пьём пиво Гуси" мерч традиции SIB CRAFT FEST
```

`Bash`
```
cd <tmp>
D=research/menu-photos; mkdir -p $D/glassware
cp_() { cp ya/$1.jpg $D/glassware/$2.jpg; }
cp_ y43 kruzhka-gusi-krany; cp_ y48 kruzhka-granenaya-0.5; cp_ y55 kruzhka-gusi-svetloe; cp_ y46 bokal-gusi-oficiant; cp_ y42 doska-nastoek-gusi-v-akademe; cp_ y31 doska-nastoek-8; cp_ y23 doska-pivnaya-degustaciya-5; cp_ y14 beerboard-gus-pem-pivo-gusi; cp_ y17 holodilnik-banki; cp_ y51 nastoika-butylka-rox; cp_ y29 teku-butylka-wild-beach; cp_ y26 limonady-yagodka; cp_ y28 zhpa-gusya; cp_ y19 brecel; cp_ y60 borsch-hrenovuha; cp_ y18 kokteili; cp_ y45 butylki-gusi-starye
# attribute untappd photos to venues
cat > ven.py <<'E'
import re,html,glob
for f in sorted(glob.glob('unt/*.html')+glob.glob('unt2/*.html')):
  t=open(f).read(); 
  for b in re.split(r'<div class="item\s*" id="checkin_',t)[1:]:
    ph=re.search(r'photos/(\d+_\d+_\d+/[0-9a-f]+)',b); v=re.search(r'href="/v/[^"]*">([^<]*)',b); 
    dt=re.search(r'data-gregtime="true">([^<]*)|class="time[^>]*>([^<]*)',b); sv=re.search(r'class="serving">.*?<span>([^<]*)',b,re.S)
    txt=re.search(r'class="comment-text"[^>]*>(.*?)</p>',b,re.S)
    if v and 'GUSI' in v.group(1).upper() or (v and 'Гуси' in v.group(1)): print(f,html.unescape(v.group(1)),ph and ph.group(1)[:22],dt and (dt.group(1) or dt.group(2)),sv and sv.group(1),'|',txt and html.unescape(re.sub('<[^>]+>','',txt.group(1))).strip()[:150])
E
python3 -I ven.py
for f in unt/*.html unt2/*.html; do n=${f%.html}; k=0; grep -oE 'https://untappd.s3.amazonaws.com/photos/[^"&]*' $f | sort -u | head -7 | while read u; do k=$((k+1)); echo "$n-$k ${u#*photos/}" | cut -c1-60; done; done > photomap.txt; head -80 photomap.txt
```

`Bash`
```
cd <tmp>; uv run -q --no-project --with pillow python -I sheet.py glass.jpg 4 480 ya/y43.jpg ya/y48.jpg ya/y55.jpg ya/y46.jpg ya/y42.jpg ya/y14.jpg ya/y17.jpg ya/y23.jpg
```

`WebSearch`
```
"Гуси" OR "GUSI" пивоварня Новосибирск Академгородок история Сергей Цуркан "Пьём пиво Гуси" мерч традиции SIB CRAFT FEST
```

`Bash`
```
cd <tmp>
D=research/menu-photos/glassware
cp unt2/stone-5.jpg $D/untappd-stone-bridge-kruzhka-2026-12-02.jpg; cp unt/main-1.jpg $D/untappd-main-road-kruzhka-2026-10-31.jpg; cp unt/zentrale-7.jpg $D/untappd-zentrale-kruzhka-2026-10-19.jpg; cp unt/rolling-3.jpg $D/untappd-rolling-taster-2026-09-12.jpg; cp unt/clear-5.jpg $D/untappd-clear-sky-taster-2026-09-12.jpg; cp unt/zentrale-2.jpg $D/untappd-zentrale-taster-2026-09-12.jpg; cp unt/clear-3.jpg $D/untappd-gusi-v-gorode-bokal-2026-09-09.jpg
for p in main:2026_12_01/72f37e12dc1:untappd-main-road-2026-12-01 clear:2026_10_19/43db11b2940:untappd-clear-sky-2026-10-19; do IFS=: read f h o <<< "$p"; u=$(grep -oE 'https://untappd.s3.amazonaws.com/photos/[^"&]*' unt/$f.html | grep $h | head -1); curl -sf -o $D/$o.jpg "https://images.untp.beer/crop?width=640&height=640&stripmeta=true&url=$u"; done
(cd $D; uv run -q --no-project --with pillow python -I ../../../../../../../private/tmp/x 2>/dev/null; uv run -q --no-project --with pillow python -I <tmp>/sheet.py <tmp>/g2.jpg 4 460 untappd-*.jpg)
cd web; UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/143 Safari/537.36"
i=30; for u in https://ngs.ru/text/business/2024/09/14/74080376/ https://ngs.ru/more/2214183 https://taigastro.ru/members/novosibirsk2025/gusiakadem https://russiancraftbeer.ru/venues/gusi; do i=$((i+1)); curl -sL -m 30 -A "$UA" -w "$i %{http_code} %{size_download}\n" -o $i.html $u; python3 -I ../t.py $i.html > $i.txt; done
grep -v '^.\{0,40\}$' 31.txt | head -c 9000; echo; echo =====; grep -v '^.\{0,40\}$' 32.txt | head -c 7000; echo ====; head -c 5000 33.txt; echo =====; grep -iE -A2 'кран|sorts|сорт|бокал' 34.txt | head -40
```

`Bash`
```
cd <tmp>/web
sed -n '/Новосибирская пивоварня «Гуси» отмечает/,$p' 31.txt | head -c 13000; echo; echo =======; sed -n '/В июле в «Технопарке/,$p' 32.txt | head -c 7000
sed -n '/ПРАЙС/,$p' 34.txt | head -5
curl -s "https://taigastro.ru/members/novosibirsk2025/gusiakadem" | grep -oE '/_next[^"]*|api[^"]{0,60}' | sort -u | head
```

`WebSearch`
```
"Gusi в Азии" меню GUSI Новосибирск ресторан азиатское меню декабрь 2026
```

`Bash`
```
cd <tmp>; for id in 1884976 1075136 1196967 6246705 5596118; do echo $id; done; uv run -q --no-project --with pillow python -I sheet.py lab3.jpg 3 640 unt/rolling-4.jpg unt/main-5.jpg unt2/black-4.jpg unt/bigrock-4.jpg unt2/stone-3.jpg unt2/beerathlon-4.jpg
```

`Bash`
```
cd <tmp>; D=research/menu-photos
mv $D/dishes/рулька-по-баварски.jpg $D/glassware/krasnyi-gus-pem-pivo-gusi-stoika.jpg
mv $D/dishes/фиш-amp-чипс.jpg $D/dishes/фиш-чипс.jpg
cd $D/labels; uv run -q --no-project --with pillow python -I <tmp>/sheet.py <tmp>/lz.jpg 5 390 salt-lake* tititea* иней* high-land* я-из* white-sky* west-sib* code-pils* zentraler* green-goose* kapa* seven-days-26* hoppy* magic* stone*; for f in salt-lake* tititea* zentraler* ; do sips -g pixelWidth $f | tail -1; done
ls; ls ../dishes ../glassware | head -100
```

`ToolSearch`
```
select:mcp__claude-in-chrome__tabs_close_mcp
```

`Bash`
```
cd <tmp>; cat > gen.py <<'E'
import json,os,re,html
R='research/'; P='menu-photos/'
W='web/'
ids={'draft':'clf714chl04oqmbm04ibptlo6','can':'cmbhl30wa0sfcmbs6iwkn9z6k','na':'cmbhl4fyj0sfgmbs60j69t2ud','fruit':'cmbhl9lmn0sfombs63acwdx70','cider':'cmbhlasv20sfqmbs6801gcaqr'}
T={k:json.load(open(W+f'm_{v}.json')) for k,v in ids.items()}
idx=json.load(open(W+'idx.json'))
def clean(s): return s.replace('\u00ad','')
S={
'taplist':{'title':'Таплист GUSI в Академе, 2beer4.me','url':'https://2beer4.me/venues/clf710itk04opmbm0yifgug5w','date':'краны 2026-12-22; банки 2026-12-07; б/а 2026-09-21; фруктовое 2026-09-17; сидры 2026-04-28'},
'bar_menu':{'title':'Барная и пивная карта на сайте ресторана (картинки)','url':'https://menu.gusi.rest/gusi-v-academe','date':'2026-09 (имя файла), загружено 2026-10-02'},
'site_menu':{'title':'Текстовое меню кухни на сайте ресторана','url':'https://menu.gusi.rest/gusi-v-academe','date':'страница изменена 2026-11-25, прочитана 2026-12-22'},
'lunch_menu':{'title':'Бизнес-ланч (картинка) на сайте ресторана','url':'https://menu.gusi.rest/gusi-v-academe','date':'2026-11 (имя файла)'},
'yandex':{'title':'Яндекс Карты, меню от владельца, фото, отзывы','url':'https://yandex.ru/maps/org/gusi_v_akademe/1380367319/','date':'меню обновлено 2026-12-02, прочитано 2026-12-22'},
'2gis':{'title':'2ГИС','url':'https://2gis.ru/novosibirsk/firm/70000001019070269','date':'прочитано 2026-12-22'},
'untappd':{'title':'Untappd: страница бара и страницы сортов','url':'https://untappd.com/v/gusi-v-akademe/3284886','date':'отметки до 2026-12-21'},
'brewery':{'title':'Сайт пивоварни','url':'https://beergusi.ru/','date':'без даты, прочитан 2026-12-22'},
'site':{'title':'Сайт ресторана','url':'https://gusi.rest/gusivacademe','date':'прочитан 2026-12-22'},
'loyalty':{'title':'Программа лояльности','url':'https://gusi.rest/loyaltysite','date':'прочитана 2026-12-22'},
'fest':{'title':'Craft Magic Night 2027','url':'https://fest.gusi.rest','date':'прочитан 2026-12-22'},
'ngs2024':{'title':'НГС, история пивоварни','url':'https://ngs.ru/text/business/2024/09/14/74080376/','date':'2024-09-14'},
'ngs2015':{'title':'НГС, обзор ресторана','url':'https://ngs.ru/more/2214183','date':'2015-07-26'},
}
# OG: прочитано с этикетки/банки
OG={'MAIN ROAD':10,'ROLLING WAVES':12,'BIG ROCK':15,'ZENTRALE STRAẞE':12,'STONE BRIDGE':12,'MAGIC NIGHT 2027':12,'CHERRY LADY':15,'BLOODY JUANITA':15,'HOPPY SKY':16,'WHITE SKY 2':12,'SALT & LIME':12,'KAPA HAKA':12,'TITITEA':16,'ИНЕЙ':16,'Я из Сибири':14}
OGP={'FLIP FLOP':15,'HAZY HILL':16,'HIGH LAND':13,'ICE CREAM':15,'SEVEN DAYS':14}
LAB={
'MAIN ROAD':'белая банка с чёрной дорожной разметкой (пунктир и штрихи), красный щит G, голубая подпись light lager; голубая плашка с цифрами внизу',
'ROLLING WAVES':'белый фон, чёрные волны, красный щит G, оранжевая подпись czech lager',
'CLEAR SKY':'белый фон, рисованные облачка с дождём, красный щит G, бирюзовая подпись weizen',
'ZENTRALE STRAẞE':'белый верх с красным щитом, снизу чёрно-белое фото 
```

`Bash`
```
cd <tmp>; wc gen.py; python3 -I - <<'E'
b=open('gen.py','rb').read()
i=0
while True:
  try: b[i:].decode();break
  except UnicodeDecodeError as e:
    p=i+e.start; print(p,b[max(0,p-60):p+60],b[max(0,p-60):p].decode(errors='replace'),'<<>>',b[p:p+80].decode(errors='replace')); i=p+1
E
```

`Bash`
```
cd <tmp>; sed -i '' 's/тонкая белая, быстро исчезает/тонкая белая, на части фото почти нет/; s/местами на 10–40 ₽ ниже/местами на 10–20 ₽ ниже/' gen.py
python3 -I -c "exec(compile(open('gen.py',encoding='utf-8').read(),'gen.py','exec'))" | tail -1 | cut -c1-60
cd research; python3 -I - <<'E'
import json
j=json.load(open('menu.json')); print(sorted({f['price_rub']-f['site_text_menu_price_rub'] for f in j['food'] if f['site_text_menu_price_rub'] is not None}), sum(len(v) for v in j['drinks'].values()))
E
find menu-photos -type f | wc -l; du -sh menu-photos; cd <проект>; git status --short | head -20
```

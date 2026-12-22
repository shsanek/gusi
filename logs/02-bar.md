# Лог агента 02-bar

Слова агента и его команды, без ответов инструментов. Пути сокращены, строки с личным убраны.


`ToolSearch`
```
select:WebSearch,WebFetch,mcp__claude-in-chrome__tabs_context_mcp,mcp__claude-in-chrome__navigate,mcp__claude-in-chrome__javascript_tool,mcp__claude-in-chrome__get_page_text,mcp__claude-in-chrome__computer,mcp__claude-in-chrome__browser_batch
```

`Bash`
```
ls -R <проект>/games 2>/dev/null | head -50
```

`ToolSearch`
```
select:WebSearch,WebFetch,mcp__claude-in-chrome__tabs_context_mcp,mcp__claude-in-chrome__navigate,mcp__claude-in-chrome__javascript_tool,mcp__claude-in-chrome__get_page_text,mcp__claude-in-chrome__computer,mcp__claude-in-chrome__browser_batch
```

`Bash`
```
ls -R <проект>/games 2>/dev/null | head -50
```

`WebSearch`
```
бар «Гуси» Академгородок Новосибирск адрес
```

`WebSearch`
```
бар Гуси Новосибирск Академгородок интерьер фото 2ГИС крафтовое пиво
```

`navigate`
```
https://2gis.ru/novosibirsk/search/Гуси академгородок бар
```

`Bash`
```
mkdir -p research/bar-photos; cd <tmp>; curl -sL -A "Mozilla/5.0" https://gusi.rest -o gusi.html -w '%{http_code} %{url_effective}\n'; sed 's/<[^>]*>/ /g' gusi.html | tr -s ' \n' | head -c 4000; grep -oE 'https?://[^" )]+' gusi.html | sort -u | head -80
```

`WebSearch`
```
ресторан бар «Гуси» Технопарк Академпарк Новосибирск Николаева 13 этаж открытие
```

Заведение найдено: «ГУСИ в Академе» из GUSI GROUP. Открываю его страницу и карточку 2ГИС одним пакетом.

`Bash`
```
cd <tmp>; for p in gusivacademe gusivgorode gusi-na-krasnom rebrabygusi; do curl -sL -A "Mozilla/5.0" https://gusi.rest/$p -o $p.html -w "$p %{http_code} %{size_download}\n"; done; curl -sL -A "Mozilla/5.0" https://beergusi.ru/ -o beergusi.html -w 'beer %{http_code} %{size_download}\n'
python3 -I - <<'E'
import re,html
for p in ['gusivacademe','beergusi']:
    s=open(p+'.html',encoding='utf8',errors='ignore').read()
    t=re.sub(r'<(script|style)[\s\S]*?</\1>',' ',s);t=html.unescape(re.sub(r'<[^>]+>',' ',t))
    print('=====',p);print(re.sub(r'\s+',' ',t)[:5000])
    for u in sorted(set(re.findall(r'https://[^"\')\s>]+?\.(?:jpe?g|png|webp|JPG)',s))):
        if 'resize' not in u: print(u)
    print(set(re.findall(r'https?://(?:2gis|yandex|vk|t\.me|www\.instagram|go\.2gis)[^"\s]+',s)))
E
```

`WebSearch`
```
«ГУСИ в Академе» Новосибирск ресторан бар интерьер фото отзывы
```

`Bash`
```
cd <tmp>; for p in gusivacademe gusivgorode gusi-na-krasnom rebrabygusi; do curl -sL -A "Mozilla/5.0" https://gusi.rest/$p -o $p.html -w "$p %{http_code} %{size_download}\n"; done; curl -sL -A "Mozilla/5.0" https://beergusi.ru/ -o beergusi.html -w 'beer %{http_code} %{size_download}\n'
python3 -I - <<'E'
import re,html
for p in ['gusivacademe','beergusi']:
    s=open(p+'.html',encoding='utf8',errors='ignore').read()
    t=re.sub(r'<(script|style)[\s\S]*?</\1>',' ',s);t=html.unescape(re.sub(r'<[^>]+>',' ',t))
    print('=====',p);print(re.sub(r'\s+',' ',t)[:3000])
    for u in sorted(set(re.findall(r'https://[^"\')\s>]+?\.(?:jpe?g|png|webp|JPG)',s))):
        if 'resize' not in u: print(u)
    print(set(re.findall(r'https?://(?:2gis|yandex|vk|t\.me|www\.instagram|go\.2gis)[^"\s]+',s)))
E
```

`WebSearch`
```
«ГУСИ в Академе» Новосибирск Николаева 12/2 ресторан пивоварня интерьер фото отзывы
```

`Bash`
```
cd <tmp>; for p in gusivacademe gusivgorode gusi-na-krasnom rebrabygusi; do curl -sL -A "Mozilla/5.0" https://gusi.rest/$p -o $p.html -w "$p %{http_code} %{size_download}\n"; done; curl -sL -A "Mozilla/5.0" https://beergusi.ru/ -o beergusi.html -w 'beer %{http_code} %{size_download}\n'
python3 -I - <<'E'
import re,html
for p in ['gusivacademe','beergusi']:
    s=open(p+'.html',encoding='utf8',errors='ignore').read()
    t=re.sub(r'<(script|style)[\s\S]*?</\1>',' ',s);t=html.unescape(re.sub(r'<[^>]+>',' ',t))
    print('=====',p);print(re.sub(r'\s+',' ',t)[:3000])
    for u in sorted(set(re.findall(r'https://[^"\')\s>]+?\.(?:jpe?g|png|webp|JPG)',s))):
        if 'resize' not in u: print(u)
    print(set(re.findall(r'https?://(?:2gis|yandex|vk|t\.me|www\.instagram|go\.2gis)[^"\s]+',s)))
E
```

`WebSearch`
```
«ГУСИ в Академе» Новосибирск Николаева 12/2 ресторан пивоварня интерьер фото отзывы
```

`Bash`
```
cd <tmp>; mkdir -p site; python3 -I - <<'E'
import re,subprocess
s=open('gusivacademe.html',encoding='utf8',errors='ignore').read()
us=sorted(set(re.findall(r'https://static[^"\')\s>]+?\.(?:jpe?g|JPG)',s)))
for i,u in enumerate(us):
    if 'resize' in u: continue
    subprocess.run(['curl','-s',u,'-o',f'site/{i:02d}.jpg']); print(i,u)
E
sips -g pixelWidth -g pixelHeight site/*.jpg | paste - - - ; which montage magick ffmpeg; python3 -c 'import PIL;print(PIL.__version__)'
```

`WebSearch`
```
GUSI в Академе Новосибирск Николаева 12/2 ресторан пивоварня интерьер фото
```

`Bash`
```
cat > <tmp>/sheet.py <<'E'
import sys
from PIL import Image,ImageDraw,ImageOps
out,cols,w,h=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]);fs=sys.argv[5:]
rows=-(-len(fs)//cols);S=Image.new('RGB',(cols*w,rows*h),'white');d=ImageDraw.Draw(S)
for i,f in enumerate(fs):
    im=ImageOps.exif_transpose(Image.open(f)).convert('RGB');im.thumbnail((w-6,h-20));x,y=i%cols*w,i//cols*h
    S.paste(im,(x,y+16));d.text((x+4,y+2),f.split('/')[-1],fill='red')
S.save(out,quality=88)
E
cd <tmp>; python3 -I sheet.py sheet_site.jpg 4 480 340 site/*.jpg
```

`WebSearch`
```
GUSI в Академе Новосибирск Николаева 12/2 ресторан пивоварня интерьер фото
```

`Bash`
```
cd <tmp>; rm -f sheet_chat.jpg; ls -la . | head -40
```

`WebSearch`
```
GUSI в Академе Новосибирск Николаева 12/2 ресторан пивоварня интерьер фото
```

`Bash`
```
cd <tmp>; ls web p | head -90; for u in "https://www.restoclub.ru/nsk/catalog/luchshie-restorany-akademgorodka-v-novosibirske" "https://extensionembed.wanderlog.com/place/details/2687123"; do curl -sL -A "Mozilla/5.0" "$u" -o r.html -w "%{http_code} %{size_download}\n"; grep -oiE 'href="[^"]*gusi[^"]*"' r.html | sort -u | head; grep -oE 'https?://[^" ]+\.(jpg|jpeg|webp)' r.html | sort -u | grep -iE 'wander|google' | head -40; done
```

`navigate`
```
https://2gis.ru/novosibirsk/firm/70000001019070269/tab/photos
```

`Bash`
```
cd <tmp>; mkdir -p ya; cat > ya/ids.txt <<'E'
10963815/2a0000018e009cc8995251d9caae3ecb35cb 10963815/2a0000018dffd20559c23322b37a9d286d0d 11022524/2a0000018e008f82d5174977c6373b4c0141 10963815/2a0000018e00ace220f0c4527dd3a69c3b74 10834132/2a0000018dfffe91159338b549574e32f391 10350441/2a0000018dfff2364dc61cbdad4ada26f5d1 5102477/2a0000018e00ccd3becf236186e810ae21b9 6545454/2a0000018e002301889968c554c316b91d82 6545454/2a0000018e00f3b6081d4dac94ea7024c431 9847279/2a0000018e0056ce2e18cc873a10e2458c30 16569030/2a00000198f3f52b5b4ccb8181f3b9734b5e 15181550/2a0000019613fc06662e3d6b1cf54332ac27
11622009/2a0000018fa5072c1e3df062d19924859ea8 18152412/2a0000019ccf183c591e4a52b3f3ef420ce0 5179687/2a0000018fa507223a3da89fcffa63f93ef9 18140291/2a0000019cb3df96a0888081621032445dff 13207207/2a0000018fa5072232a68971e22f04ca583a 18133168/2a0000019cb3df73ed00eeb01d050232f169 16138055/2a0000019cb3df91695923365e08b3a5ae28 13286098/2a0000018fa5078b0fb5dd191ab9f2044560 18150755/2a0000019cb3df912930af7e1426b2729e7b 13286098/2a0000018fa50726a1b27a00e2882ab770a9 17695349/2a0000019cb3df720e9ea99541c4524b0db4 5298780/2a0000018fa50729017e85b79b4ea280f2e7
20011141/2a0000019cb3df6ed0dbc00f0bed18304a4a 17637863/2a0000019cb3df954ca048e4f7891f02c22f 14584627/2a0000019656fa209cca2938df46ec75247a 13212052/2a0000018fa507224157db0d1764761fd4f5 11299266/2a0000018fa5072ab2a77af702b4bf89423f 20011141/2a0000019cb3df6de91e425fc837976b2bc0 17651669/2a0000019cb3df910f3327bad8a693e60660 5179687/2a0000018fa50725fcf1f1ea2d1b6502593d 18151954/2a0000019cb3df2bb29e32d62e4654185a23 12813249/2a0000018fa507318346e3ca006e2f7ce29e 13052575/2a0000018fa5072dc6fa531453c82c1513bd 7730813/2a0000018fa50729f6fe2452e3a141491558
11183932/2a0000018fa507317d7ef9c140be5c10e786 11471993/2a0000018fa5078b04eb4fba09269c2cb078 19693520/2a0000019cb3df912ddd33d7380da3df69a4 5102477/2a0000018fa507320c6aed62f0606ea9eeca 17677530/2a0000019cb3df6daa408e0deb7bdc63c561 19082209/2a0000019cb3df91654f6d9d2ab57a8346d7 11299266/2a0000018fa5072215f549c136514c937214 16494614/2a0000019cb3df2bdb6df99d8ef184354254 14699088/2a00000194b0a951860a9c1a6c46bf53bc27 16329243/2a0000019cb3df73033058e0bd7c69ee8787 13078542/2a0000018fa507312bb96381e397292c41ec 17788144/2a0000019cb3df914af8baef465db7c91796
14296532/2a0000019cb3df6eba7550533c52e14a2256 17735792/2a0000019cb3df6fe2c5aa63229b21b149f6 15502563/2a00000195cc317557891ab995053ffafd70 17756658/2a000001a28953959c917a8b3a553f00da34 20706988/2a000001a289537e161dff3bfa198fa5a6ee 19244654/2a000001a289533476198226b3aa7fb00224 19089265/2a000001a17c50b7bc6fc725fadc4db56014 20656027/2a000001a17c50b8d795cdafb72f8d6e99d9 16443419/2a0000019a86fe84b5208fe391a5a6f8e2b7
E
tr ' ' '\n' < ya/ids.txt | awk 'NF' | nl -nrz -w2 | while read n id; do curl -s "https://avatars.mds.yandex.net/get-altay/$id/XXXL" -o "ya/${n}_${id: -8}.jpg"; done
python3 py/sheet.py ya1.jpg 7 270 250 ya/*.jpg; sips -g pixelWidth ya/*.jpg | grep -c pixelW
```

В 2ГИС есть 175 фото «Внутри» и 20 «Снаружи», это главный источник. Открываю раздел «Внутри» и прокручиваю.

Фото отличные: стойка, пол, витражные лампы. Собираю адреса всех снимков из этого раздела.

`Bash`
```
cd <tmp>; mkdir -p gin gout
cat > gin.txt <<'E'
i8#140737496828273_83ec i1=affc21c3-2ced-41b3-8f57-842e6733f27f i3=529d27ef-1b81-44e5-9263-08b745618ab4 i0=4c3a713b-db6e-4559-a997-69343a600aec i1=436db0b3-ff6e-4b09-b168-cfc854ab0029 i1=db2d1ce3-6640-4d2d-b857-ab9bb258c0dd i3=76e8e8fc-97c4-43e3-a751-8eb0eb30bfa0 i8=25f87cb5-f2aa-485f-aa58-ffce33dd74e5 i6#140737494621480_3f8a i4=c94eb0dd-2fa0-45b8-81d9-494e655dd930 i8=76856770-8c7a-4984-8540-123fd3b2f692 i9#140737494874637_b508 i1=e1b59314-e56a-4ee8-a3b4-dbd5a9d78e55 i7=fd689b31-3d57-4f24-bff5-534b77436bb2 i9=645cd0d1-4d92-4311-88d3-cdd6f751885c i3=5d3662d4-aced-49d4-ba1c-2d473283b9a8 i1=6b0f4bbd-ec91-4980-9a1b-6429f4835fe6 i5=b0e33770-eae7-4526-beb3-bea11ddef82c
i0.photo.2gis.com/images/branch/0/30258560094484346_659a i0=f3c81a7f-1892-4f3f-908c-e0095a585548 i8=4813867e-42ec-483d-8ac1-374c40e8ff9d i2=1d682d3b-b77e-4ce3-936b-7a476f7a84a3 i9=6b713808-b52f-4a6d-aa56-32d1c5e33461 i0.photo.2gis.com/images/branch/0/30258560094438684_29f8 i1=9f61b068-b31c-43f2-a259-45574bd07d69 i1.photo.2gis.com/images/branch/0/30258560112628801_e189 i9#140737494136613_d505 i9=9806ed2a-d7e4-4b69-b5d2-519a6b6e23cd i7=25b76fa0-7d18-448b-8edd-4f0d5be3aa8a i2=896af2b4-195a-4c7c-b80c-867d745700b7 i5=615cadc2-f6d9-4eea-87dd-cab3ea6627b8 i2=18937eac-e227-4323-8465-ac0b1fb38cd8 i4=1d07ffaf-8427-47ef-971a-05dc516cab65 i5#140737496828275_f16c i3=106b7b9d-6a31-47d9-bdd7-ac09f1e96a73 i6=1ae9ed9c-b564-4793-91af-7945626cc6a5 i6=e4e347a2-4491-46c5-9c9e-a126ba19728d i7=ca8df626-2843-4c32-8011-27c52cb578fa
i4#140737521298028_4d0a i4=4db83195-8cb8-4c8b-a957-3b2eda650a59 i7=8afefeca-7263-4728-a456-89bb7befe053 i5#140737496828278_2997 i2#140737533337444_4899 i0#140737500494381_20ff i7=f4bc9791-2753-468e-bd6f-6049cb14a119 i6=2c89d376-91da-4535-a088-68ec2c21736b i2=2c5ba7f5-71aa-496d-b7cb-e417d7485e4e i5#140737496828276_7f77 i6.photo.2gis.com/images/branch/0/30258560094439715_deb6 i0=8e15bf01-2f94-4b65-b629-4de98ed65046 i5=8da0a2c4-c821-4357-b0fe-99d139fa74ea i5.photo.2gis.com/images/branch/0/30258560094438774_f747 i7#140737496828319_9d86 i8#140737493424083_e4ae i5=66564e8a-15f1-4681-afe0-7f1459ca8700 i7.photo.2gis.com/images/branch/0/30258560095901858_8953 i6=50dd4be5-f6d4-4a45-b4b9-8984ba87beab i8=158d021a-498c-48f4-9d73-75944a3e3043
i8=75f4ed37-299b-498a-aa9a-2e8efaa5889f i3=c2cae4d8-b3c3-4c75-8494-e4db6240630a i2#140737503485263_acdf i1#140737531917695_c6c1 i4=29c40f78-5fb8-40bb-bf08-451acf38fba3 i7=a6052853-f701-4d30-9802-0e87208afa93 i8=af381f77-d63f-42cf-bbc0-a5f79f85cbe6 i4.photo.2gis.com/images/branch/0/30258560094671919_cb17 i1=091cd30a-5433-4e34-ac42-f8a38cb9cc7c i7=f8768fe5-f564-4188-ac47-262ab192c130 i5=e506e3d3-ba7e-4784-99ac-259529fc620f i4=e17ebf04-3995-4e6c-9679-d9707e44b2ac i5.photo.2gis.com/images/branch/0/30258560073409264_41db i2#140737521298019_1e3d i2#140737522651317_baf1 i9=eb0bc20c-d907-441b-b287-70db3790b18d i7=a35ef9c8-1504-47a2-8ded-a59f518509a1 i4=618a847f-9489-432a-9583-aa0648f1405a i7#140737493469605_1240 i5=a4fff
```

`Bash`
```
cd <tmp>; grep -oE 'href="[^"]+"' gusivacademe.html | sort | uniq -c | sort -rn | grep -vE 'static|fonts' | head -50; grep -oiE '(restoplace|guestplan|leclick|remarked|iiko|tomesto|gettable|matterport|panor|3d-?tour|тур)[^"< ]{0,60}' gusivacademe.html | sort -u | head -20; for f in gin/014.jpg gin/036.jpg gin/080.jpg gin/109.jpg gout/005.jpg; do echo $f; sips -g creation -g make -g model $f | tail -3; exiftool -a -G $f 2>/dev/null | grep -iE 'date|copyr|comment' ; curl -sI "$(awk -v n=$(basename $f .jpg) '$1==n{print $2}' $(dirname $f).map)" | grep -i last-mod; done
```

`WebSearch`
```
ресторан пивоварня «Гуси» Технопарк Академгородок открытие площадь кв. м посадочных мест дизайн интерьера 2014
```

`WebSearch`
```
GUSI в Академе ремонт обновлённый зал новый бар ресторан Технопарк Новосибирск дизайн-проект
```

`navigate`
```
https://restoplace.ws/?address=9c5efac3ef23ea3d607d
```

`Bash`
```
cd <tmp>; mkdir -p news; i=0; for u in https://ngs.ru/text/business/2024/09/14/74080376/ https://news.ngs.ru/more/2214183/ https://nsk.dk.ru/news/restoran-pivovarnya-gusi-otkrylsya-v-tehnoparke-novosibirskogo-akademgorodka-236952266 https://nsk.zoon.ru/restaurants/restoran-pivovarnya_gusi/ https://ksonline.ru/178084/v-akademgorodke-otkrylsya-pivnoj-restoran-gusi/ http://russiancraftbeer.ru/place/gusi-restoran-pivovarnya "https://restoplace.ws/?address=9c5efac3ef23ea3d607d"; do i=$((i+1)); curl -sL -m 40 -A "Mozilla/5.0 (Macintosh)" "$u" -o news/$i.html -w "$i %{http_code} %{size_download} $u\n"; done
python3 -I - <<'E'
import re,html
for i in range(1,8):
    s=open(f'news/{i}.html',encoding='utf8',errors='ignore').read()
    t=re.sub(r'<(script|style)[\s\S]*?</\1>',' ',s);t=re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',t)))
    print('=====',i,len(t))
    seen=-1
    for m in re.finditer(r'кв\. ?м|квадратн|посадочн|интерьер|дизайн|стойк|зал[аеуы ]|ремонт|панорамн|стекл',t):
        if m.start()>seen: print(' ..',t[max(0,m.start()-160):m.end()+200]); seen=m.end()+200
E
```

`Bash`
```
cd <tmp>; head -c 6000 news/7.html; grep -oE '(src|href)="[^"]+"' news/7.html | head -40; grep -oiE '"(scheme|hall|floor|table|map)[a-z_]*"' news/7.html | sort | uniq -c | head
```

`Bash`
```
cd <tmp>; python3 - <<'E'
import re,html
s=open('news/2.html',encoding='utf8',errors='ignore').read()
print([u for u in sorted(set(re.findall(r'https?://[^"\')\s\\]+?\.(?:jpe?g|webp|png)[^"\')\s\\]*',s))) if 'ngs' in u or 'shkulev' in u][:40])
t=re.sub(r'<(script|style)[\s\S]*?</\1>',' ',s);t=re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',t)))
i=t.find('обосновался');print(t[i-900:i+3500])
E
```

`Bash`
```
cd <tmp>; curl -s "https://i4.photo.2gis.com/photo-gallery/21c0e934-7fb6-47f9-bb2c-6fd088866eef.jpg" -o gin/000.jpg; cd gin
python3 ../py/sheet.py ../k1.jpg 3 660 520 000.jpg 006.jpg 014.jpg 036.jpg 003.jpg 022.jpg 107.jpg 130.jpg 134.jpg
python3 ../py/sheet.py ../k2.jpg 3 660 520 002.jpg 008.jpg 007.jpg 004.jpg 085.jpg 065.jpg 074.jpg 029.jpg 013.jpg
python3 ../py/sheet.py ../k3.jpg 3 660 520 012.jpg 038.jpg 037.jpg 031.jpg 055.jpg 086.jpg 081.jpg 063.jpg 017.jpg
```

`Bash`
```
cd <tmp>; cat > dates.txt <<'E'
8566_79bb 30 апреля 2016; cd6a544a9 10 июня 2025; 40f21a8c4 11 мая 2025; 6af978572 17 июля 2025; 416681d74 29 июля 2025; b5e9e5d25 7 января 2026; 16653c863 7 января 2026; 7e5ada1b0 4 января 2026; 2ec8b4807 7 января 2026; 38154ed7b 12 декабря 2025; 8171f1b7e 19 сентября 2026; 8272_9c2a 30 апреля 2016; 1ecd89076 6 апреля 2026; 1481_8683 14 ноября 2015; 9092_7d4e 23 апреля 2023; 1982_0668 5 августа 2018; f826ddbf0 6 августа 2026; 8279_a085 30 апреля 2016; 8916_9337 19 мая 2023; 1485_515f 14 ноября 2015; 8558_e7c0 30 апреля 2016; 1479_5148 7 октября 2016; 8330_a03a 30 апреля 2016; ba8158042 7 мая 2025; 8316_9f79 30 апреля 2016; 8321_1e0b 30 апреля 2016; 8016_d374 27 августа 2018; 9757_fbf6 25 августа 2015; 3374_022b 23 октября 2016; 8315_75ad 30 апреля 2016;
513dc2081 19 января 2025; 1854_fa9a 19 декабря 2022; 1024_8a97 24 декабря 2022; 8968_9f96 27 августа 2018; 9261_7c26 1 мая 2022; 8291_4901 30 апреля 2016; 2474_88cc 6 августа 2018; 55337f317 23 сентября 2024; 8296_287c 30 апреля 2016; 5516_974d 25 ноября 2015; 855cb04ac 14 декабря 2026; d67feb3d7 14 декабря 2026; 8274_edfa 30 апреля 2016; 5989_192c 17 апреля 2021; 6501_269e 30 мая 2023; 1367_8b9e 14 ноября 2015; 8afc3497f 7 января 2026; 6478_6fc3 10 апреля 2021; 1487_cbb1 14 ноября 2015; 8289_55bc 30 апреля 2016; 4469_455c 26 марта 2023; 02eab9e92 28 сентября 2025; 8293_893b 30 апреля 2016; 5476_8946 4 ноября 2019; 9258_fb1f 10 апреля 2021; 8314_4ffc 30 апреля 2016; 6312_13b9 29 июля 2015; 4d4fc6d82 9 ноября 2025; 1486_0346 14 ноября 2015; 1031_eb10 25 июня 2021;
64a53126f 11 мая 2025; 1855_ed6b 19 декабря 2022; 1207_873b 1 февраля 2023; 8309_3db6 30 апреля 2016; 9265_4456 1 мая 2022; 80eb2ea8b 14 декабря 2026; 6302_98a5 20 августа 2018; a37f4cc32 17 июля 2025; 1288_5c40 16 декабря 2017; 8277_ad4d 30 апреля 2016; 1167_cfce 29 декабря 2023; 588edf7a7 7 января 2026; 8280_7e04 30 апреля 2016; d47966645 9 мая 2025; 5539_07f5 5 января 2024; 8036_1ce8 27 августа 2018; 72927a336 27 июля 2025; 9f24774e7 9 июня 2024; 59968eb1b 25 июня 2024; 7189_18f0 6 августа 2018; 8333_12f0 30 апреля 2016; 4155_2acb 6 августа 2018; 790ef9470 6 апреля 2026; 0a001b421 7 сентября 2024; 64aaf58ff 8 февраля 2026; 0672_c8c8 4 сентября 2016; 27b3eb3e2 13 мая 2025; 9011_9eda 23 апреля 2023; cd64e75d9 6 апреля 2026; b2eff46a6 25 июня 2024;
8332_a354 30 апреля 2016; 54b5ed5f1 18 июля 2025; 7800_9802 29 сентября 2016; 2799c57dd 6 апреля 2026; 8303_82b4 30 апреля 2016; 1ffb6ad80 7 января 2026; f7cb4e3c7 25 сентября 2026; 9605_1240 30 июля 2015; 648f1405a 11 августа 2025; f518509a1 3 декабря 2024; b3790b18d 27 июля 2025; 1317_baf1 19 сентября 2018; 8019_1e3d 27 августа 2018; 9264_41db 1 мая 2022; 07e44b2ac 13 мая 2025; 529fc620f 11 июля 2024; ab192c130 22 мая 2024; 38cb9cc7c 9 марта 2026; 1919_cb17 17 февраля 2022; 79f85cbe6 6 апреля 2026; 7208afa93 16 июля 2025; acf38fba3 1 апреля 2025; 7695_c6c1 12 августа 2019; 5263_acdf 5 января 2017; b6240630a 22 апреля 2024; efaa5889f 27 июля 2025; 44a3e3043 28 
```

`WebSearch`
```
Gusi в Академе Новосибирск видео обзор ресторан пивоварня youtube интерьер новая барная стойка
```

`Bash`
```
cd <tmp>; python3 py/sheet.py k6.jpg 2 980 1000 gin/107.jpg gin/081.jpg gin/130.jpg gin/086.jpg; python3 py/sheet.py k7.jpg 4 490 420 gout/005.jpg gout/006.jpg gout/010.jpg gout/015.jpg gout/017.jpg gout/018.jpg gin/019.jpg gin/076.jpg ya/14*.jpg ya/54*.jpg gin/102.jpg gin/005.jpg
python3 - <<'E'
from PIL import Image
for f in ['000','006','036','004','065','086','085','008','060','022']:
    print(f,Image.open(f'gin/{f}.jpg').size)
E
```

`Bash`
```
cd <tmp>; cat > py/build.py <<'E'
import shutil,os,json
D='research/bar-photos/'
dt={l.split()[0]:l.split()[1:] for l in open('gin.dated') if l.strip()}
G='https://2gis.ru/novosibirsk/firm/70000001019070269/tab/photos'
S='''000 zal-obschiy-ot-stola33-na-bar|Главный общий кадр: проход вдоль кухни, стойка, люстра, колонна, перегородки, витражные лампы, выход и гусь слева
006 bar-ot-stola27-kamera-igroka|Почти готовый кадр камеры игрока: стойка целиком, полки в арке, краны, стулья, перегородка с зелёно-красной лампой
002 zal-na-okna-i-pivovarnyu|Зал в сторону окон (слева) и пивоварни (в глубине): кессоны, шары, люстра, колонна
008 zal-ot-kuhni-na-bar|Диван вдоль открытой кухни, рейки с гирляндой, папоротники, зеркала-арки, стойка вдали
013 zal-ot-pivovarni-na-bar-i-okna|Весь зал из дальнего угла: столы у кухни, зеркала, бар, окна
014 bar-zakruglenie-i-stulya|Стойка с закруглением, латунный подвес, стулья, золотой танк GUSI у окна
036 bar-stoleshnitsa-krupno|Столешница, рифлёный фасад, подсветка под кромкой, гуси на подвесе, стулья
003 bar-ryad-stulev-speredi|Стойка фронтально, ряд зелёных стульев, подвес, чёрный потолок над баром
022 bar-u-okna-s-tankom|Дальний конец стойки: бра, золотой танк, люстра
134 bar-torets-ot-prohoda|Торец стойки, вид вдоль рабочей зоны к окну
081 bar-krany-i-polki-iznutri|Золотая колонна кранов, полки на просвет, форма GUSI, рабочая зона
086 bar-ugol-gus-shtukaturka|Угол стойки: фактурная штукатурка, круглое бра на доске, гусь в клетке, зелёные и чёрные коврики
055 bar-gus-na-bochke|Тот же гусь в рост на бочке, торец стойки
058 bar-gus-leto|Гусь-маскот летом
011 bar-podves-gusi-bokaly|Деревянные гуси на латунном подвесе, бокалы вниз
079 bar-vecher-noviy-god|Стойка вечером с новогодней гирляндой
155 bar-vecher-temno|Стойка в темноте, отблески бутылок
107 koridor-bar-naskvoz|Обратная сторона барных полок из входного коридора: рейка, латунный поручень, подсветка, шестигранная плитка
130 koridor-vitrina-mercha|Коридор между баром и красной витриной мерча, голые лампы, труба
131 koridor-vitrina-krupno|Красная витрина мерча крупно
004 vhod-prohod-plitka|Проход от хостес в зал: граница плитки и дерева, зеркала
085 hostes-stoyka|Стойка хостес: рифлёная зелёная, белая полка, светящиеся трубки, часы
065 pivovarnya-steklo-krugliy-stol|Стекло пивоварни, медно-стальные танки, кирпич, круглый стол № 12
074 pivovarnya-fasad-stoly|Стена пивоварни фронтально, колонна, зелёные кресла
089 pivovarnya-steklo-krupno|Танки за стеклом
125 pivovarnya-zimoy|Пивоварня, зима 2026
029 ugol-kirpich-i-kuhnya|Кирпичный угол с фото, бочка, открытая кухня
007 ugol-divan-i-stol|Вид с дивана на колонну и пивоварню, ведёрко с приборами, бокал на подставке
038 bochki-na-stellazhe|Бочки на стеллаже у кирпичной стены
063 kuhnya-reyki-i-zelen|Рейки, папоротники, кессон
017 budka-lampa-kolonna|Будка с голубым диваном, витражная лампа, колонна с бра
005 budka-lampa-vinograd|Лампа с виноградом, вид на бар через перегородку
023 peregorodka-i-okna|Перегородка с розетк
```

Набор готов: 86 файлов. Рисую план по координатам официальной схемы.

`Bash`
```
cd <tmp>; cat > py/plan.py <<'E'
K=2.0;OX,OY=430,262
X=lambda x:round((x-OX)*K+40,1);Y=lambda y:round((y-OY)*K+110,1)
o=[]
def R(x,y,w,h,f,s='none',extra='',sw=1): o.append(f'<rect x="{X(x)}" y="{Y(y)}" width="{round(w*K,1)}" height="{round(h*K,1)}" fill="{f}" stroke="{s}" stroke-width="{sw}" {extra}/>')
def T(x,y,t,sz=12,f='#222',a='middle',rot=0,b=''): 
    r=f' transform="rotate({rot} {X(x)} {Y(y)})"' if rot else ''
    o.append(f'<text x="{X(x)}" y="{Y(y)}" font-size="{sz}" fill="{f}" text-anchor="{a}"{r} {b}>{t}</text>')
W='#5b5f58';P='#7d8b67'
# полы: дерево и плитка (граница оценочная)
R(451,282,578,314,'#d8c6a8')
R(530,349,44,148,'#c98b6a');R(484,282,90,67,'#c98b6a');R(451,502,250,75,'#c98b6a');R(700,518,206,22,'#c98b6a')
# внешние стены
for r in [(437.9,282.4,13.3,219.3),(437.9,540.2,14.8,56.3),(451.3,577.2,88.9,19.3),(448,282.4,35.6,5.9),(477.9,282.4,5.9,59.3),(449.8,340.2,80,8.9),(449.8,415.7,80,8.9),(449.8,492.8,80,8.9),(520.9,341.7,8.9,151.1),(534.2,540.2,5.9,40),(489.8,540.2,5.9,40),(497.2,544.6,5.9,40),(587.6,577.2,106.6,19.3),(652.7,537.2,5.9,40),(1029,275,11.9,323),(944.6,540.2,84.4,57.8),(886.8,276.5,5.9,47.4),(978.7,276.5,5.9,47.4),(945.3,323.1,40,5.9),(833.5,279.4,11.9,11.9)]: R(*r,W)
R(451.3,349.1,69.6,66.6,'#ece7dc');R(451.3,424.6,69.6,68.2,'#ece7dc');R(451.3,288.3,26.6,51.9,'#ece7dc')
R(725.3,577.2,174.8,19.3,'#2f2f2f')
# пивоварня
R(1041,275,70,323,'#b9c7cc',W)
for i in range(4): o.append(f'<circle cx="{X(1078)}" cy="{Y(320+i*62)}" r="34" fill="#d9b36a" stroke="#8c6a2c" stroke-width="2"/>')
R(1031,300,5,225,'#8fd0e6')
# окна (по фото)
R(596,274,350,5,'#6fc3e6','#2b7ea1');R(984,274,45,5,'#6fc3e6','#2b7ea1')
# бар
R(574.2,282.4,13.3,205.9,'#b2432b',W)
R(587.6,331,43,144,'#efe3cd')
o.append(f'<path d="M{X(630.5)} {Y(331.3)}H{X(643.9)}V{Y(475)}Q{X(643.9)} {Y(488.3)} {X(630.5)} {Y(488.3)}H{X(587.6)}V{Y(475)}H{X(630.5)}Z" fill="#fbf6ea" stroke="#b58a3a" stroke-width="3"/>')
for y in [351.3,361.7,373.5,385.4,398.7,410.5,422.4,434.2,446.1,458,469.8]: o.append(f'<circle cx="{X(650)}" cy="{Y(y)}" r="7" fill="#2f5a45"/>')
R(598,300,40,18,'#c9962f','#7a5a18','stroke-dasharray="4 3"',2)
R(604,398,16,16,'#d7cbb5',W,'stroke-dasharray="4 3"',2)
# витрина мерча, гусь, зеркала, бочки
R(530,360,8,110,'#c0281f','#7a120c','stroke-dasharray="4 3"',2)
o.append(f'<circle cx="{X(580)}" cy="{Y(496)}" r="9" fill="#fff" stroke="#c0281f" stroke-width="3"/>')
R(948,524,40,13,'#8a5a30','#4d2f14','stroke-dasharray="4 3"',2)
# хостес
o.append(f'<path d="M{X(587.6)} {Y(562)}V{Y(538)}Q{X(587.6)} {Y(532.8)} {X(593)} {Y(532.8)}H{X(638)}Q{X(643.8)} {Y(532.8)} {X(643.8)} {Y(538)}V{Y(577)}H{X(637.9)}V{Y(540)}H{X(593.5)}V{Y(562)}Z" fill="{P}" stroke="{W}"/>')
# перегородки будок
for r in [(741.6,344.6,5.9,75.6),(744,378,47.4,7.4),(740.1,438,5.9,40),(744.6,472,44.4,5.9),(789,344.6,5.9,133.3),(839.4,344.6,5.9,133.3),(841.6,378,47.4,7.4),(886.8,344.6,5.9,75.6),(843.9,472,44.4,5.9),(886.8,438,5.9,40)]: R(*r,P,'#4f5a3f')
R(793.5,405.4,45.9,25.2,'#6d7a58','#3f4a30');R(
```

План читается хорошо. Пишу отчёт и закрываю свои вкладки.

`ToolSearch`
```
select:mcp__claude-in-chrome__tabs_close_mcp
```

`Bash`
```
cd <tmp>; sed -i '' 's/перегородки ~1,2 м/перегородки ~1,2 м*/' py/plan.py && python3 py/plan.py; cat > py/doc.py <<'E'
import json
rows=json.load(open('rows.json'))
def tbl(pred):
    s='| Файл | Дата | Что видно |\n|---|---|---|\n'
    for f,p,u,d,t in rows:
        if pred(f): s+=f'| `{f}` ([оригинал]({u})) | {d} | {t} |\n' if u.startswith('http') else f'| `{f}` | {d} | {t} |\n'
    return s
now=tbl(lambda f:f.startswith('2gis') and 'staroe' not in f)
old=tbl(lambda f:'staroe' in f)
ya=tbl(lambda f:f.startswith('yandex'))
doc=f'''# Бар «Гуси» в Академгородке: место, фото, планировка

Дата исследования: 22.12.2026. Источники: открытые страницы в интернете. План: [bar-plan.svg](bar-plan.svg), фото: [bar-photos/](bar-photos/).

## 1. Что это за место

**GUSI в Академе** (на фасаде: «Г·У·С·И, ресторан пивоварня»), Новосибирск, ул. Николаева, 12/2, первый этаж башни Технопарка.

- Сайт: https://gusi.rest/gusivacademe
- 2ГИС: https://2gis.ru/novosibirsk/firm/70000001019070269 (4,9; 799 фото)
- Яндекс Карты: https://yandex.ru/maps/org/gusi_v_akademe/1380367319/
- Бронь со схемой зала: https://restoplace.ws/?address=9c5efac3ef23ea3d607d
- Инстаграм: https://www.instagram.com/gusi.academ/ (не открывал). Пивоварня: https://beergusi.ru/
- Часы на сайте: ежедневно 12:00–24:00, пт–сб до 02:00.

**Другие точки сети, их фото не брать:** GUSI на Красном, GUSI в Городе (пл. Маркса), «Gusi и Пицца» (Ильича, 8), Barbara Bus, Rёbra by GUSI.

**История.** Пивоварня работает с осени 2014 года, о ресторане [НГС](https://news.ngs.ru/more/2214183/) написал 26.07.2015. По данным [«Континента Сибирь»](https://ksonline.ru/178084/v-akademgorodke-otkrylsya-pivnoj-restoran-gusi/), ресторан занимал 250 м² на 140 мест. Следов переезда не нашёл.

**Зал переделали.** На фото по май 2023 года стоит старая стойка, с мая–июня 2024 года виден новый интерьер. Точную дату ремонта и статью о нём не нашёл. Для игры берём новый зал.

| | Старый зал (2015–2023) | Нынешний зал (2024–2026) |
|---|---|---|
| Стойка | деревянная, зелёный шкаф с часами, чёрная труба с кранами | белая закруглённая, рейка с подсветкой, золотая колонна кранов |
| Где стойка | у другой стены (по фото, там, где теперь открытая кухня) | у входного коридора |
| Стена с птицами | красная, во всю стену | на её месте бар |
| Свет | лампы-котелки | прозрачные шары |
| Осталось | | кессоны, колонна с филёнками, перегородки, лампы Тиффани, люстры, плитка |

Осторожно: фото на обложке сайта бара показывает **старый** зал.

## 2. Планировка

Готовый план нашёлся: официальная схема зала в сервисе брони (`plan-restoplace-oficialnaya-shema.png`). Я снял с неё координаты и перерисовал в `bar-plan.svg`. Верх плана: окна.

**Подтверждено схемой**
- Слева вход с улицы, гардероб и два помещения без подписи. Ниже вход из Технопарка и столы 1–4.
- Бар: длинная стойка вдоль коридора, нижний угол закруглён, 11 барных стульев со стороны зала.
- Внизу стойка хостес и открытая кухня, вдоль неё диван со столами 5–11.
- В центре остров будо
```

План читается хорошо. Пишу отчёт и закрываю свои вкладки.

`ToolSearch`
```
select:mcp__claude-in-chrome__tabs_close_mcp
```

`Bash`
```
cd <tmp>; sed -i '' 's/перегородки ~1,2 м/перегородки ~1,2 м*/' py/plan.py && python3 py/plan.py; cat > py/doc.py <<'E'
import json
rows=json.load(open('rows.json'))
def tbl(pred):
    s='| Файл | Дата | Что видно |\n|---|---|---|\n'
    for f,p,u,d,t in rows:
        if pred(f): s+=f'| `{f}` ([оригинал]({u})) | {d} | {t} |\n' if u.startswith('http') else f'| `{f}` | {d} | {t} |\n'
    return s
now=tbl(lambda f:f.startswith('2gis') and 'staroe' not in f)
old=tbl(lambda f:'staroe' in f)
ya=tbl(lambda f:f.startswith('yandex'))
doc=f'''# Бар «Гуси» в Академгородке: место, фото, планировка

Дата исследования: 22.12.2026. Источники: открытые страницы в интернете. План: [bar-plan.svg](bar-plan.svg), фото: [bar-photos/](bar-photos/).

## 1. Что это за место

**GUSI в Академе** (на фасаде: «Г·У·С·И, ресторан пивоварня»), Новосибирск, ул. Николаева, 12/2, первый этаж башни Технопарка.

- Сайт: https://gusi.rest/gusivacademe
- 2ГИС: https://2gis.ru/novosibirsk/firm/70000001019070269 (4,9; 799 фото)
- Яндекс Карты: https://yandex.ru/maps/org/gusi_v_akademe/1380367319/
- Бронь со схемой зала: https://restoplace.ws/?address=9c5efac3ef23ea3d607d
- Инстаграм: https://www.instagram.com/gusi.academ/ (не открывал). Пивоварня: https://beergusi.ru/
- Часы на сайте: ежедневно 12:00–24:00, пт–сб до 02:00.

**Другие точки сети, их фото не брать:** GUSI на Красном, GUSI в Городе (пл. Маркса), «Gusi и Пицца» (Ильича, 8), Barbara Bus, Rёbra by GUSI.

**История.** Пивоварня работает с осени 2014 года, о ресторане [НГС](https://news.ngs.ru/more/2214183/) написал 26.07.2015. По данным [«Континента Сибирь»](https://ksonline.ru/178084/v-akademgorodke-otkrylsya-pivnoj-restoran-gusi/), ресторан занимал 250 м² на 140 мест. Следов переезда не нашёл.

**Зал переделали.** На фото по май 2023 года стоит старая стойка, с мая–июня 2024 года виден новый интерьер. Точную дату ремонта и статью о нём не нашёл. Для игры берём новый зал.

| | Старый зал (2015–2023) | Нынешний зал (2024–2026) |
|---|---|---|
| Стойка | деревянная, зелёный шкаф с часами, чёрная труба с кранами | белая закруглённая, рейка с подсветкой, золотая колонна кранов |
| Где стойка | у другой стены (по фото, там, где теперь открытая кухня) | у входного коридора |
| Стена с птицами | красная, во всю стену | на её месте бар |
| Свет | лампы-котелки | прозрачные шары |
| Осталось | | кессоны, колонна с филёнками, перегородки, лампы Тиффани, люстры, плитка |

Осторожно: фото на обложке сайта бара показывает **старый** зал.

## 2. Планировка

Готовый план нашёлся: официальная схема зала в сервисе брони (`plan-restoplace-oficialnaya-shema.png`). Я снял с неё координаты и перерисовал в `bar-plan.svg`. Верх плана: окна.

**Подтверждено схемой**
- Слева вход с улицы, гардероб и два помещения без подписи. Ниже вход из Технопарка и столы 1–4.
- Бар: длинная стойка вдоль коридора, нижний угол закруглён, 11 барных стульев со стороны зала.
- Внизу стойка хостес и открытая кухня, вдоль неё диван со столами 5–11.
- В центре остров будо
```

`Bash`
```
cd research; sed -i '' -e 's/(171 из 175)/(172 из 175)/' -e 's/Одно фото (`lampa-maki`) снято ещё в старом зале\./Три фото сняты до ремонта: `lampa-maki` (2016), `tualet-rakovina` и `veranda-kletka` (2021)./' 02-bar.md; grep -n -E '172 из|до ремонта' 02-bar.md; grep -E 'lampa-maki|tualet-rak|veranda-kletka' 02-bar.md | cut -c1-40,150-260
```

# Лог агента 01-mehaniki

Слова агента и его команды, без ответов инструментов. Пути сокращены, строки с личным убраны.


`ToolSearch`
```
select:WebSearch,WebFetch
```

`WebSearch`
```
"drunken goddess" game reflux drinking card game Steam demoness
```

`WebSearch`
```
3D drinking game vs demon girl cards bar outdrink Steam "reflux" vomit goddess indie
```

`Bash`
```
cd <tmp>; for q in "drunken+goddess" "drunken+goddess+reflux" "reflux" "drunk+goddess" "drinking+demon"; do echo "== $q"; curl -s "https://store.steampowered.com/api/storesearch/?term=$q&cc=us&l=english" | python3 -c "import json,sys;[print(i['id'],i['name']) for i in json.load(sys.stdin)['items']]"; done; ls research 2>&1; which yt-dlp
```

Точное название есть. Беру первоисточники и ищу гайды по картам.

`Bash`
```
cd <tmp>; cat > strip.py <<'E'
import sys,re,html
s=sys.stdin.read()
s=re.sub(r'(?is)<(script|style|noscript|svg).*?</\1>','',s)
s=re.sub(r'(?i)<(br|/p|/div|/li|/h\d|/tr)[^>]*>','\n',s)
s=html.unescape(re.sub(r'<[^>]+>',' ',s))
print(re.sub(r'\n\s*\n+','\n',re.sub(r'[ \t]+',' ',s)))
E
curl -s "https://store.steampowered.com/api/appdetails?appids=4150720&l=english" | python3 -c "
import json,sys;d=json.load(sys.stdin)['4150720']['data']
for k in ['name','developers','publishers','release_date','about_the_game','supported_languages','content_descriptors','genres','categories','achievements','movies','pc_requirements']:print(k,d.get(k))" | python3 strip.py
echo NEWS; curl -s "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=4150720&count=60&maxlength=0" > news.json; python3 -c "
import json
for n in json.load(open('news.json'))['appnews']['newsitems']:print('###',n['title'],n['feedlabel'],n['url'],n['date']);print(n['contents'][:6000] if 'steam' in n['feedname'] else '')"
echo GUIDES; curl -s "https://steamcommunity.com/app/4150720/guides/?browsefilter=toprated&p=1&l=english" | grep -oE 'filedetails/\?id=[0-9]+|workshopItemTitle[^<]*<|workshopItemShortDesc[^<]*<' | uniq
echo ACH; curl -s "https://steamcommunity.com/stats/4150720/achievements/?l=english" | python3 strip.py | head -150
```

`WebSearch`
```
Drunken Goddess Reflux all cards list effects guide
```

`WebSearch`
```
Drunken Goddess Reflux wiki trinkets research upgrades rounds stomach guide endings
```

`WebSearch`
```
ゲロ女神 ショット 攻略 カード一覧 Drunken Goddess Reflux
```

Источников много. Скачиваю тексты целиком.

`Bash`
```
cd <tmp>; mkdir -p p; UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/130 Safari/537.36"
g(){ curl -sL --max-time 40 -A "$UA" "$2" -o p/$1.html; python3 strip.py < p/$1.html > p/$1.txt; echo "$1 $(wc -c < p/$1.txt)"; }
for i in 3855809992 3853215041 3853075165 3854295597 3854249022; do g st$i "https://steamcommunity.com/sharedfiles/filedetails/?id=$i&l=english"; done
g meow https://meowdb.com/db/drunken-goddess-reflux; g meowcards https://meowdb.com/db/drunken-goddess-reflux/cards; g meowdrinks https://meowdb.com/db/drunken-goddess-reflux/drinks
g wikily https://wikily.gg/drunken-goddess-reflux; g woth https://www.whisperofthehouse.com/drunken-goddess-reflux/cards; g grind https://grindnstrat.com/drunken-goddess-reflux-cards-guide/; g destr https://www.destructoid.com/all-cards-and-their-effects-in-drunken-goddess-reflux/
g prod "https://prodigygamers.com/2026/12/11/drunken-goddess-reflux-all-cards-upgrade-costs-how-to-tell-good-vs-bad-drinks/"
echo; cat p/st3855809992.txt
echo LINKS; grep -ohE 'href="[^"]*drunken-goddess-reflux[^"]*"' p/meow*.html p/wikily.html p/woth.html | sort -u | head -150
```

Теперь все страницы NiaDB (meowdb) и закреплённый гайд разработчика.

`Bash`
```
cd <tmp>; UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/130 Safari/537.36"
B=https://meowdb.com/db/drunken-goddess-reflux
for s in rules levels souls keys femme-soule 99-showdowns-in-hell turn-planner endings patch-notes; do curl -sL -A "$UA" $B/$s -o p/m_$s.html; python3 strip.py <p/m_$s.html >p/m_$s.txt; echo "=========== $s"; cat p/m_$s.txt | head -c 14000; sleep 1; done; echo ======DRINKS; cat p/meowdrinks.txt
```

`Bash`
```
cd <tmp>; UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/130 Safari/537.36"
B=https://meowdb.com/db/drunken-goddess-reflux
cat p/meowcards.txt; for s in bad-buzz bell-of-confusion breakthrough check cool-off demons-blessing demons-liver doping double-fist heaven-or-hell pukey-kiss resetting-shot; do echo "=========== $s"; curl -sL -A "$UA" $B/cards/$s | python3 strip.py | head -c 5000; sleep 1; done
```

`Bash`
```
cd <tmp>; UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/130 Safari/537.36"
for q in "" "?fp=2" "?fp=3"; do curl -sL -A "$UA" "https://steamcommunity.com/app/4150720/discussions/0/$q" > p/disc.html; python3 - <<'E'
import re,html
s=open('p/disc.html').read()
for m in re.finditer(r'forum_topic_overlay" href="([^"]+)".*?forum_topic_name[^>]*>(.*?)</div>',s,re.S):print(m[1],' '.join(html.unescape(re.sub('<[^>]+>','',m[2])).split()))
E
done; echo; sed -n '/Guide Index/,$p' p/st3853215041.txt | head -c 22000
```

`Bash`
```
sed -n '/All rules\|Femme.s Deception$/,$p' <claude> | grep -v '^ *$' | head -c 26000
```

`Bash`
```
tail -c +2500 <claude> | grep -vE 'Browse|^ *(Database|Story|Progress|Close|Explore|Updates) *$|\[Notice\]|Home Drinks' | head -c 28000
```

`Bash`
```
cd <tmp>; UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/130 Safari/537.36"
curl -sL -A "$UA" "https://steamcommunity.com/app/4150720/discussions/0/564801369037611572/?l=english" | python3 strip.py > p/dev.txt; sed -n '/Strategy Guide/,$p' p/dev.txt | head -c 24000
```

`Bash`
```
cd <tmp>; F='Browse|^ *(Database|Story|Progress|Close|Explore|Updates) *$|\[Notice\]|Home Drinks|^ *Image:|Drinks Drunken Deception|All 11 Endings Femme|Levels & LEVEL 99|^ */ *$|^ *Patch Notes *$|unofficial|cozy fan|Privacy|members archive'
for s in rules levels souls; do echo "=== $s"; grep -vE "$F" p/m_$s.txt; done; echo "=== drinks"; grep -vE "$F" p/meowdrinks.txt
```

`Bash`
```
cd <tmp>; F='Browse|^ *(Database|Story|Progress|Close|Explore|Updates) *$|\[Notice\]|Home Drinks|^ *Image:|Drinks Drunken Deception|All 11 Endings Femme|Levels & LEVEL 99|^ */ *$|^ *Patch Notes *$|unofficial|cozy fan|Privacy|members archive'
for s in 99-showdowns-in-hell femme-soule turn-planner keys patch-notes; do echo "=== $s"; grep -vE "$F" p/m_$s.txt | head -c 9000; done
```

`Bash`
```
cd <tmp>; UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/130 Safari/537.36"
grep -v '^ *$' p/grind.txt | head -c 13000; echo; echo =====PROD; cat p/prod.txt; for s in asmoretto astaquila hellmouth hellquila satavodka water; do echo "== drink $s"; curl -sL -A "$UA" https://meowdb.com/db/drunken-goddess-reflux/drinks/$s | python3 strip.py | sed -n '/Updates\|\[Notice\]/,/Unofficial/p' | head -60;sleep 1; done
```

`WebFetch`
```
https://wikily.gg/drunken-goddess-reflux
```

`WebFetch`
```
https://www.destructoid.com/all-cards-and-their-effects-in-drunken-goddess-reflux/
```

Ядро подтверждено разработчиком. Закрываю пробелы: экономика монет, настройка Strong, ИИ соперницы, интерфейс.

`Bash`
```
cd <tmp>; UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/130 Safari/537.36"
curl -s -A "$UA" "https://store.steampowered.com/events/ajaxgetpartnereventspageable/?clan_accountid=0&appid=4150720&offset=0&count=30&l=english" | python3 -c "
import json,sys
for e in json.load(sys.stdin).get('events',[]):
  print('##',e['event_name'],e['gid'])
  if '1.0' in e['event_name']: print(e['announcement_body']['body'])"
grep -v '^ *$' p/woth.txt | head -c 22000
```

`WebFetch`
```
https://wikily.gg/drunken-goddess-reflux/tricks
```

`WebFetch`
```
https://wikily.gg/drunken-goddess-reflux/souls
```

`WebFetch`
```
https://wikily.gg/drunken-goddess-reflux/drinks
```

`WebSearch`
```
Drunken Goddess Reflux how to earn coins fast per turn change cost bottle payout "coins" guide tips Femme's Deception change price
```

`WebSearch`
```
Drunken Goddess Reflux difficulty setting "Strong" Light Femme AI picks glass random reaction tell shot sound flash
```

Очень полезно: режимы Straight/Strong и экономика. Забираю эти страницы и остаток WOTH.

`Bash`
```
cd <tmp>; UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/130 Safari/537.36"
g(){ curl -sL --max-time 40 -A "$UA" "$2" -o p/$1.html; python3 strip.py < p/$1.html |grep -v '^ *$' > p/$1.txt; echo "$1 $(wc -c < p/$1.txt)"; }
g diff https://drunkengoddessreflux.net/drunken-goddess-reflux-difficulty
g ah https://allthings.how/drunken-goddess-reflux-beginners-guide/
g long https://allthings.how/how-long-is-drunken-goddess-reflux/
g tg https://www.thegamer.com/drunken-goddess-complete-coin-earning-spending-guide/
g sgc https://showgamer.com/en/guides/9304-kak-zarabotat-monety-v-drunken-goddess-reflux-i-na-chto-ih-tratit
g sgb https://showgamer.com/en/guides/9129-drunken-goddess-reflux-pukey-goddess-shot-trick-kak-igrat-i-prohodit-igru
g eta https://etalongame.com/en/pukey-goddess-shot-trick-beginners-guide/
g igm https://igamemag.com/drunken-goddess-reflux-guide/
g trop https://tvtropes.org/pmwiki/pmwiki.php/VideoGame/DrunkenGoddessReflux
g sil https://www.siliconera.com/review-drunken-goddess-reflux-is-fun-whether-you-win-or-lose/
g dgo https://drunkengoddess.org/
grep -n "Change cost\|^ [A-Z].* Effect " p/woth.txt | head -60
for f in diff tg sgc; do echo "######## $f"; head -c 14000 p/$f.txt; done
```

`Bash`
```
cd <tmp>; sleep 25; for f in ah long eta igm sil; do echo "######## $f"; head -c 12000 p/$f.txt; done | cut -c1-900 | head -c 29000
```

`Bash`
```
cd <tmp>; UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/130 Safari/537.36"
g(){ curl -sL --max-time 40 -A "$UA" "$2" -o p/$1.html; python3 strip.py < p/$1.html |grep -v '^ *$' > p/$1.txt; echo "$1 $(wc -c < p/$1.txt)"; }
g over https://etalongame.com/en/pukey-goddess-shot-trick-overkill-final-judgment/
grep -oE 'href="/en/pukey[^"]*"|href="https://etalongame.com/en/pukey[^"]*"' p/eta.html | sort -u
g xmod https://www.xmodhub.com/info/guides/drunken-goddess-reflux-challenge-bonus-and-coin-farming-guide/
g shop https://www.drunkengoddessreflux.shop/en/guide/drunken-goddess-reflux-walkthrough
sed -n '595,700p' p/woth.txt
echo "##### IGM"; sed -n '/1. Do the maths/,/FAQ/p' p/igm.txt | tail -n +2 | head -c 8000
echo "##### OVER"; sed -n '/Expand all/,/Latest news/p' p/over.txt
echo "#### XMOD"; head -c 7000 p/xmod.txt
```

`WebSearch`
```
Drunken Goddess Reflux GamerBlurb "Challenge Bonus" coins 15 20 25 "Change" costs second reroll 10 coins match win reward overkill bonus coins amount
```

`WebSearch`
```
Drunken Goddess Reflux does Femme choose glass randomly or cheat AI behavior which glass Femme picks reddit steam discussion datamine
```

`WebSearch`
```
Drunken Goddess Reflux прохождение карточки монеты смена напитков цена Фамм Суль выбирает стакан механики гайд
```

Найдены страницы с формулой монет. Проверяю их.

`Bash`
```
cd <tmp>; UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/130 Safari/537.36"
g(){ curl -sL --max-time 40 -A "$UA" "$2" -o p/$1.html; python3 strip.py < p/$1.html |grep -v '^ *$' > p/$1.txt; echo "$1 $(wc -c < p/$1.txt)"; }
g rl https://drunkengoddessreflux.online/guides/rules-and-levels/
g orgw https://drunkengoddessreflux.org/wiki/gameplay/
g gt https://www.gametruth.com/guides/drunken-goddess-reflux-flat-broke-coin-costs/
g gwiki https://drunkengoddessreflux-guide.wiki/guides/drunken-goddess-reflux-rules
g apr https://www.aprasi.com/blogs/trending-topics/drunken-goddess-reflux-walkthrough
g bal https://steamcommunity.com/app/4150720/discussions/0/564801682560546521/
g e99 https://etalongame.com/en/pukey-goddess-shot-trick-99-showdowns-in-hell/
g ecards https://etalongame.com/en/pukey-goddess-shot-trick-all-cards/
g esouls https://etalongame.com/en/pukey-goddess-shot-trick-all-souls/
for f in rl gt; do echo "######## $f"; head -c 13000 p/$f.txt; done
```

`Bash`
```
cd <tmp>; sleep 30; for f in orgw gwiki; do echo "######## $f"; head -c 11000 p/$f.txt; done; echo "#### bal"; sed -n '/balance is a mess/,$p' p/bal.txt | tail -n +60 | cut -c1-900 | head -c 7000
```

`WebFetch`
```
https://tvtropes.org/pmwiki/pmwiki.php/VideoGame/DrunkenGoddessReflux
```

`WebFetch`
```
https://www.siliconera.com/review-drunken-goddess-reflux-is-fun-whether-you-win-or-lose/
```

`Bash`
```
cd <tmp>; mkdir -p shots; curl -s "https://store.steampowered.com/api/appdetails?appids=4150720&l=english" | python3 -c "
import json,sys
for i,s in enumerate(json.load(sys.stdin)['4150720']['data']['screenshots']): print(i,s['path_full'])" > shots/list; cat shots/list
while read i u; do curl -s "$u" -o shots/$i.jpg; done < shots/list
which ffmpeg montage; python3 -c "import PIL" 2>&1
U=$(curl -s "https://store.steampowered.com/api/appdetails?appids=4150720" | python3 -c "import json,sys;print(json.load(sys.stdin)['4150720']['data']['movies'][0]['hls_h264'])")
ffmpeg -loglevel error -y -i "$U" -vf "fps=1/2,scale=480:-1,tile=5x8" shots/tr%d.jpg; ls -la shots
ffmpeg -loglevel error -y -pattern_type glob -i 'shots/[0-9]*.jpg' -vf "scale=800:450:force_original_aspect_ratio=decrease,pad=800:450,tile=2x4" shots/sheet%d.jpg; ls shots
for f in e99 ecards esouls; do echo "#### $f"; sed -n '/Expand all/,/Latest news/p' p/$f.txt; done | head -c 24000
```

`WebSearch`
```
Drunken Goddess Reflux "Type Bonus" "House Special" bonus Challenge Bonus multiplier 1.5 two types three types base score coins explained
```

`WebSearch`
```
gamerblurb Drunken Goddess Reflux tips drinks guide Femme Soule reaction drink tells rules list "Femme's Deception" coins win reward
```

`Bash`
```
cd <tmp>; UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/130 Safari/537.36"
g(){ curl -sL --max-time 40 -A "$UA" "$2" -o p/$1.html; python3 strip.py < p/$1.html |grep -v '^ *$' > p/$1.txt; echo "$1 $(wc -c < p/$1.txt)"; }
g gi https://goddessreflux.com/items/
g gb https://gamerblurb.com/articles/drunken-goddess-reflux-drinks-guide
g tells https://drunkengoddessreflux.online/drinks/
g gwb https://drunkengoddessreflux-guide.wiki/guides/drunken-goddess-reflux-beginner-guide
grep -oE 'href="[^"]*(tell|cards|bonus|tips|reaction)[^"]*"' p/tells.html p/gb.html | sort -u | head -40
g tells2 https://drunkengoddessreflux.online/drinks/tells/
sed -n '/./p' p/gi.txt | head -c 9000; echo "#### TELLS2"; head -c 7000 p/tells2.txt; echo "### GWB coins"; grep -niE "coin|bonus|animation|camera|voice|sound" p/gwb.txt | cut -c1-500 | head -30
```

`Bash`
```
cd <tmp>; UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/130 Safari/537.36"
echo PRO; for t in 1 2; do curl -sL -A "$UA" "https://steamcommunity.com/app/4150720/discussions/0/564801369037611572/?ctp=$t&l=english" | python3 strip.py | sed -n '/Showing/,$p' | grep -v '^ *$'; done | grep -iE "coin|random|glass|AI|cancel|draw" | cut -c1-400 | head -30
for q in "femme choose glass random" "challenge bonus" "coins"; do e=$(python3 -c "import urllib.parse,sys;print(urllib.parse.quote(sys.argv[1]))" "$q"); echo "== $q"; curl -sL -A "$UA" "https://steamcommunity.com/app/4150720/discussions/search/?q=$e&l=english" | python3 strip.py | sed -n '/Showing/,$p' | grep -v '^ *$' | cut -c1-500 | head -60; done
echo REVIEWS; curl -s "https://store.steampowered.com/appreviews/4150720?json=1&language=english&num_per_page=100&filter=all" | python3 -c "
import json,sys,re
d=json.load(sys.stdin);print(d['query_summary'])
for r in d['reviews']:
  if re.search(r'random|AI |RNG|animation|camera|sound|voice|mechanic',r['review']) and len(r['review'])>250: print('*',r['review'][:900].replace('\n',' '))" | head -c 9000
```

`Bash`
```
cd <tmp>; UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/130 Safari/537.36"
g(){ curl -sL --max-time 40 -A "$UA" "$2" -o p/$1.html; python3 strip.py < p/$1.html |grep -v '^ *$' > p/$1.txt; echo "$1 $(wc -c < p/$1.txt)"; }
g gi https://goddessreflux.com/items/
g gb https://gamerblurb.com/articles/drunken-goddess-reflux-drinks-guide
g tells https://drunkengoddessreflux.online/drinks/
g gwb https://drunkengoddessreflux-guide.wiki/guides/drunken-goddess-reflux-beginner-guide
grep -oE 'href="[^"]*(tell|cards|bonus|tips|reaction)[^"]*"' p/tells.html p/gb.html | sort -u | head -40
g tells2 https://drunkengoddessreflux.online/drinks/tells/
sed -n '/./p' p/gi.txt | head -c 9000; echo "#### TELLS2"; head -c 7000 p/tells2.txt; echo "### GWB coins"; grep -niE "coin|bonus|animation|camera|voice|sound" p/gwb.txt | cut -c1-500 | head -30
```

`Bash`
```
cd <tmp>; UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/130 Safari/537.36"
echo PRO; for t in 1 2; do curl -sL -A "$UA" "https://steamcommunity.com/app/4150720/discussions/0/564801369037611572/?ctp=$t&l=english" | python3 strip.py | sed -n '/Showing/,$p' | grep -v '^ *$'; done | grep -iE "coin|random|glass|AI|cancel|draw" | cut -c1-400 | head -30
for q in "femme choose glass random" "challenge bonus" "coins"; do e=$(python3 -c "import urllib.parse,sys;print(urllib.parse.quote(sys.argv[1]))" "$q"); echo "== $q"; curl -sL -A "$UA" "https://steamcommunity.com/app/4150720/discussions/search/?q=$e&l=english" | python3 strip.py | sed -n '/Showing/,$p' | grep -v '^ *$' | cut -c1-500 | head -60; done
echo REVIEWS; curl -s "https://store.steampowered.com/appreviews/4150720?json=1&language=english&num_per_page=100&filter=all" | python3 -c "
import json,sys,re
d=json.load(sys.stdin);print(d['query_summary'])
for r in d['reviews']:
  if re.search(r'random|AI |RNG|animation|camera|sound|voice|mechanic',r['review']) and len(r['review'])>250: print('*',r['review'][:900].replace('\n',' '))" | head -c 9000
```

Отличная находка: отчёт об ИИ, она выбирает по позиции стакана. Читаю его целиком и смотрю скриншоты.

`Bash`
```
cd <tmp>; UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/130 Safari/537.36"
g(){ curl -sL --max-time 40 -A "$UA" "$2" -o p/$1.html; python3 strip.py < p/$1.html |grep -v '^ *$' > p/$1.txt; echo "$1 $(wc -c < p/$1.txt)"; }
rm -f p/bug.txt; for t in $(seq 1 77); do curl -sL -A "$UA" "https://steamcommunity.com/app/4150720/discussions/0/564801369037612369/?ctp=$t&l=english" | python3 strip.py | grep -v '^ *$' | sed -n '/Showing/,$p' >> p/bug.txt; sleep 0.3; done; wc p/bug.txt
grep -nE "AI behaviour" -A28 p/bug.txt | cut -c1-900 | head -60
echo ======; grep -niE "probabil|always picks|softlock|negative|hand limit|priorit|formula|stack|tax|limit rule|file(s)? name|decompil|weight" p/bug.txt | cut -c1-450 | head -70
g tells3 https://drunkengoddessreflux.online/drinks/drink-tells/; tail -c +1300 p/tells3.txt | head -c 5000
g gbt https://gamerblurb.com/articles/drunken-goddess-reflux-tips-guide; head -c 14000 p/gbt.txt | grep -iE "coin|femme (pick|choose|drink)|draw|reaction|win " | cut -c1-600
```

`Bash`
```
cd <tmp>/shots; for i in 0 1 2 3 4 5 6; do ffmpeg -loglevel error -y -i $i.jpg -vf "scale=960:540" s$i.png; done; ffmpeg -loglevel error -y -i s0.png -i s1.png -i s2.png -i s3.png -i s4.png -i s5.png -filter_complex "[0][1]hstack[a];[2][3]hstack[b];[4][5]hstack[c];[a][b][c]vstack=3" six.jpg; ls -la six.jpg
UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/130 Safari/537.36"
curl -sL -A "$UA" "https://steamcommunity.com/app/4150720/discussions/search/?q=%22Comprehensive+Review%22&l=english" | grep -oE 'href="https://steamcommunity.com/app/4150720/discussions/0/[0-9]+[^"]*"' | sort -u | head
curl -sL -A "$UA" "https://steamcommunity.com/app/4150720/discussions/search/?q=challenge+bonus&l=english" | grep -oE 'https://steamcommunity.com/app/4150720/discussions/0/[0-9]+' | sort -u
```

`Bash`
```
cd <tmp>; UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/130 Safari/537.36"
for i in 564802226025943925 564802226025944010 564802226025944130 564802226025944203 564802226025944263; do curl -sL -A "$UA" "https://steamcommunity.com/app/4150720/discussions/0/$i/" | python3 strip.py | grep -v '^ *$' | sed -n '/Topic Details/,/Showing\|Date Posted/p' | cut -c1-1200; done | head -c 27000
```

`Bash`
```
cd <tmp>; UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/130 Safari/537.36"
curl -sL -A "$UA" "https://steamcommunity.com/app/4150720/discussions/0/564802226025944263/" | python3 strip.py | grep -v '^ *$' | sed -n '/Topic Details/,/Date Posted/p' | cut -c1-1500 | head -c 9000
echo; echo "#### BUGS mech"; grep -niE "coins?\b" p/bug.txt | grep -iE "win|overkill|draw|bonus|discard|cost|price|[0-9]{2}" | cut -c1-500 | head -30
grep -niE "(hangover|limit|prohibit|brain fog|last call|double.fist|bell|blessing|doping|liver|water).{0,200}(bug|instead|should|even though|doesn|still)" p/bug.txt | cut -c1-600 | head -30
for u in https://drunkengoddessreflux.org/wiki/cards/ https://drunkengoddessreflux.online/cards/ https://drunkengoddessreflux.online/guides/bar-exploration/; do echo "#### $u"; curl -sL -A "$UA" $u | python3 strip.py | grep -v '^ *$' | grep -iE "coin|sound|animation|lighter|syringe|rarity|weight|spawn|random|per (visit|win)|souls appear|objects|walk" | cut -c1-500 | head -25; done
```

`WebSearch`
```
Drunken Goddess Reflux win coins reward "Overkill Bonus" "Victory" coins 50 30 draw 10 discard card coins 20 result screen
```

`WebSearch`
```
Drunken Goddess Reflux review first-person bar exploration animations camera sway UI sound shuffle cards lighter ice pick syringe toast voice Nanahira presentation
```

Экономика монет, судя по всему, расписана в этой части обзора. Читаю её целиком.

`Bash`
```
sed -n '/Coin Economy/,$p' <claude> | cut -c1-700 | head -c 28500
```

`WebFetch`
```
https://kotaku.com/someone-had-to-go-through-a-lot-of-pain-to-make-drunken-goddess-reflux-2001009454
```

`Bash`
```
cd <tmp>; UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/130 Safari/537.36"
sed -n '/Hell.s Liquor and Special/,/How to Reach 99/p' p/woth.txt | tail -n +10 | head -c 7000
for u in 564801369037611516; do curl -sL -A "$UA" "https://steamcommunity.com/app/4150720/discussions/0/$u/" | python3 strip.py | grep -v '^ *$' | sed -n '/①\|ゲームの目的/,/⑦/p' | head -c 6000; done
curl -sL -A "$UA" "https://steamcommunity.com/app/4150720/discussions/0/564802009083942133" | python3 strip.py | grep -v '^ *$' | sed -n '/Topic Details/,/Date Posted/p' | cut -c1-900 | head -c 4000
```

Почти всё есть. Не хватает награды за победу: проверю картинки экрана результатов в вики.

`Bash`
```
cd <tmp>; mkdir -p img; UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/130 Safari/537.36"
curl -sL -A "$UA" https://meowdb.com/db/drunken-goddess-reflux/guides/result.webp -o img/result.webp
curl -sL -A "$UA" https://meowdb.com/db/drunken-goddess-reflux > p/meow.html
grep -ohE '(src|href)="[^"]*\.(webp|jpg|png)[^"]*"' p/meow.html p/m_99*.html p/m_levels.html p/m_rules.html p/over.html p/eta.html| sort -u | head -90
file img/*; ffmpeg -loglevel error -y -i img/result.webp img/result.png; ls -la img
```

`Bash`
```
cd <tmp>; UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/130 Safari/537.36"
curl -sL -A "$UA" "https://www.youtube.com/results?search_query=drunken+goddess+reflux+full+gameplay+no+commentary" | grep -oE '"videoId":"[^"]+"|"title":\{"runs":\[\{"text":"[^"]+"' | uniq | head -30
curl -sL -A "$UA" "https://www.youtube.com/watch?v=qWi-bLNTINw" | grep -oE '"captionTracks":.{0,400}|"shortDescription":"[^"]{0,1500}' | head -5
```

Есть прохождение без комментариев, разбитое на главы. Смотрю в нём экран победы, а заодно картинки вики.

`Bash`
```
cd <tmp>/img; UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/130 Safari/537.36"
n=0; for u in $M/guides/result.webp $E/pgst-series-09/pgst-09-result.webp $M/art/hand-size-limit.webp $M/art/help-level.webp $M/art/difficulty.webp $E/pgst-series-04/pgst-04-rules.webp $M/rules/last-call.webp $M/art/showdowns-tips.webp; do curl -sL -A "$UA" $u -o a$n.src; ffmpeg -loglevel error -y -i a$n.src -vf "scale=900:506:force_original_aspect_ratio=decrease,pad=900:506" a$n.png; n=$((n+1)); done; ls a*.png
ffmpeg -loglevel error -y -i a0.png -i a1.png -i a2.png -i a3.png -i a4.png -i a5.png -i a6.png -i a7.png -filter_complex "[0][1]hstack[a];[2][3]hstack[b];[4][5]hstack[c];[6][7]hstack[d];[a][b][c][d]vstack=4" all.jpg
curl -sL -A "$UA" "https://www.youtube.com/watch?v=CeibuM_5_K4" | grep -oE '"shortDescription":"[^"]{0,2500}'
```

`preview_start`
```
https://www.youtube.com/embed/CeibuM_5_K4?autoplay=1&mute=1
```

`navigate`
```
https://www.youtube.com/watch?v=CeibuM_5_K4&t=3945s
```

Реклама короткая. После неё соберу мозаику кадров около победы.

Попал на рекламу. Даю ей доиграть и повторяю.

`navigate`
```
https://www.youtube.com/watch?v=CeibuM_5_K4&t=3900s
```

Окно согласия: отклоняю необязательные cookies.

`find`
```
Reject
```

Работает. Просматриваю первый раунд от начала до исследования бара.

Метод работает: видно монеты и темп анимаций. Увеличиваю момент победы и начало хода с перемешиванием.

Скрипты наложились друг на друга. Перезагружаю страницу и иду небольшими порциями, по одной.

`navigate`
```
https://www.youtube.com/watch?v=CeibuM_5_K4&t=4310s
```

Реклама мешает. Беру ещё две короткие точечные выборки: уровень 2 и оверкилл на уровне 3+.

`navigate`
```
https://www.youtube.com/watch?v=CeibuM_5_K4&t=4750s
```

Появилась обычная кнопка «Skip». Нажимаю её.

Скрипт досмотрит сам. Тем временем пишу отчёт.

`Bash`
```
mkdir -p research; cat > research/01-mechanics.md <<'EOF'
# 01. Механики оригинала: Drunken Goddess Reflux

Дата исследования: 22.12.2026. Версия игры: 1.0.2 (17.12.2026). Числа карт и правил вики сверяли на сборке 1.0.1; в патчноутах 1.0.1 и 1.0.2 изменений баланса нет, кроме частоты Astaquila на Strong.

## Как читать

- **[П]** подтверждено источником (ссылка по коду из списка внизу).
- **[П1]** есть только в одном неофициальном источнике, независимо не проверено.
- **[В]** мой вывод по косвенным данным, расчёт показан.
- **[Н]** не найдено.

Приоритет при расхождениях: разработчик [DEV] → кадры самой игры [YT], [SS] → вики со сверкой в игре [NIA] → гайды.

## 1. Какая это игра

- **Drunken Goddess Reflux**, она же PUKEY GODDESS SHOT TRICK (японское название и название в русском Steam). Разработка: Alliance Arts и WHO YOU, издатель Alliance Arts. Вышла 8.12.2026 в Steam, app 4150720. [П: STEAM]
- По запросам «drunken goddess» и «reflux» в Steam находятся сама игра, её саундтрек и артбук, а также посторонняя игра Reflux. Написание пользователя совпало с официальным английским, других кандидатов нет.
- Одиночная игра. Соперница: Femme Soule, демон-бармен в адском баре Pandemonium. Есть русский интерфейс, озвучка только японская. [П: STEAM]

## 2. Суть за минуту

1. На столе 3 рюмки. Видно, какие три крепости разлиты, но после перемешивания неизвестно, где какая.
2. Игрок может сыграть карты («пьяные уловки»), затем берёт рюмку. Соперница берёт одну из двух оставшихся, третья пропадает.
3. Крепость (ABV) выпитого прибавляется к опьянению. Кто дошёл до своего максимума, того рвёт, и он проиграл. **Ровно максимум тоже поражение.**
4. Чем ты пьянее, тем больше карт доступно и тем они сильнее. Опьянение одновременно «здоровье», доступ к картам и опыт.
5. Каждые 3 рюмки, выпитые соперницей, она предлагает новое правило.
6. Между матчами игрок ходит по бару от первого лица и покупает «души» (улучшения).

## 3. Термины

| Термин | Что это |
|---|---|
| Ход (Turn) | один цикл: набор → карты → тост |
| Раунд / матч (Round) | ходы до чьей-то рвоты; шкалы начинаются с 0 |
| Уровень истории (Level 1–4) | 3 победы на каждом |
| LEVEL игрока (1–20) | постоянная прокачка, не путать с уровнем истории |
| ABV | сколько очков опьянения даёт рюмка |
| Max Intoxication | предел опьянения |

## 4. Победа, поражение, ничья

| Исход | Условие | Последствие | Статус |
|---|---|---|---|
| Победа | предела достигла только соперница | монеты, прогулка по бару | [П: DEV] |
| Поражение | предела достиг только игрок | минус свеча, прогулка по туалету; без свечей Game Over | [П: DEV] |
| Ничья | предела достигли оба за один тост | матч заново, свеча цела, монеты начисляются | [П: DEV, GB] |
| Оверкилл | предел превышен на 10 и больше | больше монет; с уровня 3 открывает комнату соперницы | [П: DEV, NIA] |

- Максимум безопасного глотка = `max − текущее − 1`. [П: ST1]
- После ничьей штраф от правила Femme's Blessing сохраняется, а стартовых карт в руке нет. [П1: BUG] Возможно, 
```

Метод работает: видно монеты и темп анимаций. Увеличиваю момент победы и начало хода с перемешиванием.

Скрипты наложились друг на друга. Перезагружаю страницу и иду небольшими порциями, по одной.

`navigate`
```
https://www.youtube.com/watch?v=CeibuM_5_K4&t=4310s
```

Реклама мешает. Беру ещё две короткие точечные выборки: уровень 2 и оверкилл на уровне 3+.

`navigate`
```
https://www.youtube.com/watch?v=CeibuM_5_K4&t=4750s
```

Появилась обычная кнопка «Skip». Нажимаю её.

Скрипт досмотрит сам. Тем временем пишу отчёт.

`Bash`
```
mkdir -p research; cat > research/01-mechanics.md <<'EOF'
# 01. Механики оригинала: Drunken Goddess Reflux

Дата исследования: 22.12.2026. Версия игры: 1.0.2 (17.12.2026). Числа карт и правил вики сверяли на сборке 1.0.1; в патчноутах 1.0.1 и 1.0.2 изменений баланса нет, кроме частоты Astaquila на Strong.

## Как читать

- **[П]** подтверждено источником (ссылка по коду из списка внизу).
- **[П1]** есть только в одном неофициальном источнике, независимо не проверено.
- **[В]** мой вывод по косвенным данным, расчёт показан.
- **[Н]** не найдено.

Приоритет при расхождениях: разработчик [DEV] → кадры самой игры [YT], [SS] → вики со сверкой в игре [NIA] → гайды.

## 1. Какая это игра

- **Drunken Goddess Reflux**, она же PUKEY GODDESS SHOT TRICK (японское название и название в русском Steam). Разработка: Alliance Arts и WHO YOU, издатель Alliance Arts. Вышла 8.12.2026 в Steam, app 4150720. [П: STEAM]
- По запросам «drunken goddess» и «reflux» в Steam находятся сама игра, её саундтрек и артбук, а также посторонняя игра Reflux. Написание пользователя совпало с официальным английским, других кандидатов нет.
- Одиночная игра. Соперница: Femme Soule, демон-бармен в адском баре Pandemonium. Есть русский интерфейс, озвучка только японская. [П: STEAM]

## 2. Суть за минуту

1. На столе 3 рюмки. Видно, какие три крепости разлиты, но после перемешивания неизвестно, где какая.
2. Игрок может сыграть карты («пьяные уловки»), затем берёт рюмку. Соперница берёт одну из двух оставшихся, третья пропадает.
3. Крепость (ABV) выпитого прибавляется к опьянению. Кто дошёл до своего максимума, того рвёт, и он проиграл. **Ровно максимум тоже поражение.**
4. Чем ты пьянее, тем больше карт доступно и тем они сильнее. Опьянение одновременно «здоровье», доступ к картам и опыт.
5. Каждые 3 рюмки, выпитые соперницей, она предлагает новое правило.
6. Между матчами игрок ходит по бару от первого лица и покупает «души» (улучшения).

## 3. Термины

| Термин | Что это |
|---|---|
| Ход (Turn) | один цикл: набор → карты → тост |
| Раунд / матч (Round) | ходы до чьей-то рвоты; шкалы начинаются с 0 |
| Уровень истории (Level 1–4) | 3 победы на каждом |
| LEVEL игрока (1–20) | постоянная прокачка, не путать с уровнем истории |
| ABV | сколько очков опьянения даёт рюмка |
| Max Intoxication | предел опьянения |

## 4. Победа, поражение, ничья

| Исход | Условие | Последствие | Статус |
|---|---|---|---|
| Победа | предела достигла только соперница | монеты, прогулка по бару | [П: DEV] |
| Поражение | предела достиг только игрок | минус свеча, прогулка по туалету; без свечей Game Over | [П: DEV] |
| Ничья | предела достигли оба за один тост | матч заново, свеча цела, монеты начисляются | [П: DEV, GB] |
| Оверкилл | предел превышен на 10 и больше | больше монет; с уровня 3 открывает комнату соперницы | [П: DEV, NIA] |

- Максимум безопасного глотка = `max − текущее − 1`. [П: ST1]
- После ничьей штраф от правила Femme's Blessing сохраняется, а стартовых карт в руке нет. [П1: BUG] Возможно, 
```

Новых цифр побед выборка не дала. Дописываю наблюдение по уровню 2 в пробелы и закрываю вкладку.

`Bash`
```
cd research && python3 - <<'EOF'
p='01-mechanics.md';s=open(p).read()
a="формула проверена только на трёх победах уровня 1."
assert s.count(a)==1
s=s.replace(a,a+" На уровне 2 (YT 1:18:40–1:19:22) кошелёк вырос с 580 до 884 при итоге 36/36 и 16, но момент начисления закрыт рекламой: сколько там за победу, а сколько за набор и правило, не разделить.")
open(p,'w').write(s)
EOF
grep -c "580 до 884" 01-mechanics.md; ls
```

Новых цифр побед выборка не дала. Дописываю наблюдение по уровню 2 в пробелы и закрываю вкладку.

`Bash`
```
cd research && python3 - <<'EOF'
p='01-mechanics.md';s=open(p).read()
a="формула проверена только на трёх победах уровня 1."
assert s.count(a)==1
s=s.replace(a,a+" На уровне 2 (YT 1:18:40–1:19:22) кошелёк вырос с 580 до 884 при итоге 36/36 и 16, но момент начисления закрыт рекламой: сколько там за победу, а сколько за набор и правило, не разделить.")
open(p,'w').write(s)
EOF
grep -c "580 до 884" 01-mechanics.md; ls
```

Понял, видео больше не смотрю. Закрываю вкладку и убираю из отчёта совет досматривать прохождение.

`Bash`
```
cd research && python3 - <<'EOF'
p='01-mechanics.md';s=open(p).read()
a="формула проверена только на трёх победах уровня 1."
b=" или дальнейшим просмотром [YT]"
assert s.count(a)==1 and s.count(b)==1
s=s.replace(a,a+" На уровне 2 кошелёк вырос с 580 до 884 при итоге 36/36 и 16, но сколько из этого за победу, а сколько за набор и правило, не разделить.").replace(b,"; иначе числа назначаем сами при настройке баланса")
open(p,'w').write(s)
EOF
grep -n "580 до 884\|назначаем сами" 01-mechanics.md | cut -c1-120
```

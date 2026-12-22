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
W('wall-south-a', 0, 0, KZ, 3.57, Hk, ZB); W('wall-south-b', WX, 0, KZ, 9.7, Hk, ZB)
W('wall-south-over-fridge', 3.57, 2.15, KZ, WX, Hk, ZB, collide=False, conf='фото')
add('fridge-door', 'exit', 3.84, 0, KZ + .1, 4.98, 2.1, KZ + .5, True, 'фото', 'Холодильник с банками в проёме (закрыт)')
W('wall-fridge-l', 3.57, 0, KZ, 3.84, 2.15, ZB, conf='догадка'); W('wall-fridge-r', 4.98, 0, KZ, WX, 2.15, ZB, conf='догадка')
add('tv-hostess', 'prop', 4.05, 2.28, KZ - .08, 5.4, 2.95, KZ, False, 'фото', 'Экран меню')

# гардероб: окно выдачи со стойкой
W('wardrobe-back', 0, 0, 0, .02, Hk, 2.33, collide=False)
W('wardrobe-wall-a', 1.08, 0, 0, 1.31, 3, .45); W('wardrobe-wall-b', 1.08, 0, 1.95, 1.31, 3, 2.33); W('wardrobe-over', 1.08, 2.2, .45, 1.31, 3, 1.95, collide=False, conf='догадка')
add('wardrobe-counter', 'counter', 1.02, 0, .45, 1.45, 1.05, 1.95, True, 'догадка', 'Гардероб: окно выдачи')
add('wardrobe-rail', 'metal', .3, 1.75, .3, .36, 1.8, 2.1, False, 'догадка', 'Вешалка гардероба')

# туалет и второе помещение
add('door-toilet', 'door', 2.98, 0, 2.95, 3.0, 2.1, 3.75, False, 'догадка', 'Туалет: дверь условная', open=True)
W('wc-north', 0, 0, 2.33, 3.15, 3, 2.68); W('wc-mid', 0, 0, 5.35, 2.8, 3, 5.7); W('room2-south', 0, 0, 8.43, 3.15, Hk, 8.79)
W('wc-east-a', 2.8, 0, 2.68, 3.15, 3, 2.95); W('wc-east-over', 2.8, 2.1, 2.95, 3.15, 3, 3.75, collide=False); W('wc-east-b', 2.8, 0, 3.75, 3.15, 3, 7.0)
W('room2-over', 2.8, 2.1, 7.0, 3.15, 3, 7.9, collide=False); W('room2-east', 2.8, 0, 7.9, 3.15, 3, 8.43)
add('door-room2', 'door', 2.98, 0, 7.0, 3.0, 2.1, 7.9, False, 'догадка', 'Второе помещение: дверь и назначение не подтверждены', open=True)
add('red-wall-corridor', 'red', 3.15, 0, 5.0, 3.17, 3, 7.0, False, 'фото', 'Красная стена коридора')
add('wc-ceiling', 'ceiling-black', 0, 2.95, 2.33, 3.15, 3, 8.79, False, 'догадка')
for i, z in enumerate((3.2, 4.2)):
    add(f'wc-sink-{i+1}', 'ceramic', .02, .72, z, .5, .88, z + .6, True, 'догадка', 'Раковина'); add(f'wc-mirror-{i+1}', 'mirror', .02, 1.15, z, .05, 2.0, z + .6, False, 'фото', 'Зеркало')
add('wc-side-mirror', 'mirror', .3, 1.0, 2.68, 1.0, 2.1, 2.71, False, 'фото', 'Зеркало на смежной стене')
for i, x in enumerate((.9, 1.9)):
    W(f'wc-stall-wall-{i+1}', x, 0, 4.2, x + .06, 2.1, 5.35, conf='догадка'); add(f'wc-bowl-{i+1}', 'ceramic', x + .35, 0, 4.85, x + .7, .42, 5.35, True, 'догадка', 'Унитаз')

# коридор
add('merch-main', 'red', 1.5, .3, 2.1, 3.05, 2.7, 2.33, True, 'фото', 'Красная витрина мерча, лицом ко входу')
add('merch-2', 'red', 3.15, .3, 3.95, 3.36, 2.3, 4.95, True, 'фото', 'Вторая витрина мерча')

# --- стена бара со сквозной нишей
a1, a2, aT, sill = P['a1'], P['a2'], P['aT'], P['Hsl']
add('bar-wall', 'plaster', WX0, 0, WZ, WX, Hk, WE, True, 'фото', 'Стена бара', shape='archwall', hole=[a2, a1, sill, aT, .5])
add('bar-arch-frame', 'brass', WX - .04, sill, a2, WX + .05, aT, a1, False, 'фото', 'Латунная рама арки', shape='archframe', hole=[a2, a1, sill, aT, .5], width=.1)
add('bar-shelf-glass', 'glass', WX0 + .02, sill, a2 + .05, WX0 + .04, aT - .1, a1 - .05, False, 'фото', 'Стекло полок со стороны коридора')
for i, y in enumerate((1.48, 1.88, 2.27, 2.69)): add(f'bar-shelf-{i+1}', 'shelf', WX0 + .1, y - .02, a2 + .15, WX - .05, y + .01, a1 - .15, False, 'фото', 'Полка с бутылками')
for i in range(6):
    z = a2 + .15 + i * (a1 - a2 - .3) / 5; add(f'bar-shelf-post-{i+1}', 'metal', WX0 + .1, sill, z - .02, WX - .05, aT - .15, z + .02, False, 'фото')
add('corridor-rail', 'brass', WX0 - .12, .98, a2 - .3, WX0 - .07, 1.03, a1 + .1, False, 'фото', 'Поручень в коридоре')
add('bar-back-counter', 'counter', WX, 0, 1.2, 6.1, .92, 7.6, True, 'фото', 'Рабочий стол бармена')
add('taps', 'brass', 5.8, 1.22, 5.4, 6.05, 1.45, 7.4, False, 'фото', 'Золотая колонна кранов', shape='cylz')
BF, BE, BW = P['BF'], P['BE'], P['BW']; r = .75; d = .5
def Lshape(front, end, r, d, x0, z0):
    arc = lambda cx, cz, rr, n=10: [[round(cx + rr * math.cos(t), 3), round(cz + rr * math.sin(t), 3)] for t in [i * math.pi / 2 / n for i in range(n + 1)]]
    return [[front - d, z0], [front, z0]] + arc(front - r, end - r, r) + [[x0, end], [x0, end - d]] + arc(front - r, end - r, r - d)[::-1]
cols = [[BF - d, BW, BF, BE - .55], [WX, BE - d, BF - .55, BE], [BF - .85, BE - .85, BF - .22, BE - .22]]
add('bar-front', 'counter-wood', WX, 0, BW, BF, Hb - .07, BE, True, 'фото', 'Стойка, фасад из рейки', shape='prism', poly=Lshape(BF - .08, BE - .08, r - .05, d - .12, WX, BW + .04), colliders=cols)
add('bar-top', 'counter-top', WX, Hb - .07, BW, BF, Hb, BE, False, 'фото', 'Столешница стойки', shape='prism', poly=Lshape(BF, BE, r, d, WX, BW))
add('bar-footrail', 'brass', BF + .08, .22, BW + .2, BF + .12, .26, BE - .9, False, 'фото', 'Подножка')
add('bar-column', 'plaster', P['bx0'], 0, P['bz0'], P['bx1'], Hk, P['bz1'], True, 'фото', 'Колонна у стойки')
add('bar-heater', 'prop', P['bx1'], 2.35, 4.98, P['bx1'] + .1, 3.55, 5.2, False, 'фото', 'Белый короб на колонне')
pX, pL, pR, pH = P['pX'], P['pL'], P['pR'], P['pH']
add('hanger-lower', 'brass', pX - .05, pH - .03, pR, pX + .3, pH, pL, False, 'фото', 'Латунный подвес для бокалов'); add('hanger-upper', 'brass', pX + .27, pH + .14, pR, pX + .3, pH + .17, pL, False, 'фото'); add('hanger-upper-b', 'brass', pX - .05, pH + .14, pR, pX - .02, pH + .17, pL, False, 'фото')
for i in range(8):
    z = pR + .15 + i * (pL - pR - .3) / 7
    for s, x in (('a', pX - .04), ('b', pX + .27)): add(f'hanger-rod-{i+1}{s}', 'brass', x, pH, z - .01, x + .02, Hk, z + .01, False, 'фото')
for i, z in enumerate((6.4, 6.9)): add(f'hanger-goose-{i+1}', 'prop', pX + .02, pH, z - .13, pX + .2, pH + .42, z + .13, False, 'фото', 'Деревянный гусь')
for i, n in enumerate(('s1', 's2')): add(f'sconce-bar-{i+1}', 'lamp', WX + .02, P[n + 'y'] - .11, P[n + 'z'] - .11, WX + .24, P[n + 'y'] + .11, P[n + 'z'] + .11, False, 'фото', 'Бра', shape='sphere'); add(f'sconce-bar-board-{i+1}', 'wood', WX, P[n + 'y'] - .18, P[n + 'z'] - .12, WX + .03, P[n + 'y'] + .62, P[n + 'z'] + .12, False, 'фото')
tx, tz = 7.72, P['tz']
for i, y in enumerate((1.41, .62)): add(f'tank-gusi-{i+1}', 'brass', 6.78, y - .37, tz - .74, 8.62, y + .37, tz, True, 'фото', 'Золотой танк GUSI', shape='cylx')
add('rack-bar', 'metal', WX + .05, 0, -.75, WX + .5, 1.8, .0, True, 'фото', 'Чёрный стеллаж')
add('goose-barrel', 'wood', 5.62, 0, 8.36, 6.26, .85, 9.0, True, 'фото', 'Бочка гуся', shape='cyly'); add('goose', 'goose', 5.75, .25, 8.42, 6.1, 1.9, 8.78, False, 'фото', 'Гусь в клетчатых штанах')

# --- окна: отдельные объекты, вид за ними делает games/gusi/exterior
win = [('window-1', WX, P['l0']), ('window-2', P['l1'], P['w0']), ('window-3a', P['w1'], P['d0']), ('window-3b', P['d1'], P['r0']), ('window-4', P['r1'], GX)]
for id, a, b in win:
    add(id, 'window', a, .45, WZ - .03, b, wT, WZ, False, 'фото', 'Окно', window=True); W(id + '-sill', a, 0, WZ - .1, b, .45, WZ + .1, conf='фото')
    n = max(1, round((b - a) / 1.75))
    for i in range(1, n): add(f'{id}-mullion-{i}', 'metal', a + (b - a) * i / n - .04, .45, WZ - .05, a + (b - a) * i / n + .04, wT, WZ + .05, False, 'фото')
add('exit-veranda', 'exit', P['d0'], 0, WZ - .06, P['d1'], 2.1, WZ, True, 'фото', 'Дверь на веранду (закрыта)'); add('window-door-top', 'window', P['d0'], 2.1, WZ - .03, P['d1'], wT, WZ, False, 'фото', 'Окно над дверью', window=True)
add('veranda-guard', 'wall', WX, 0, WZ - .25, GX, .02, WZ - .1, True, 'план', invisible=True)
for id, a, b in (('pillar-window-1', P['l0'], P['l1']), ('pillar-window-2', P['w0'], P['w1']), ('pillar-window-3', P['r0'], P['r1'])): add(id, 'pillar-dark', a, 0, WZ - .1, b, wT, wz, True, 'фото', 'Простенок')
for i, y in enumerate((1.55, 2.05)): add(f'goose-shelf-{i+1}', 'wood', P['w0'] + .08, y - .04, wz, P['w1'] - .08, y, wz + .2, False, 'фото', 'Полка с гусём')
add('window-frieze', 'frieze', WX, wT, WZ - .1, GX, Hk, wz, False, 'фото', 'Тёмный фриз над окнами')
add('pillar-dresser', 'wood', P['w0'] + .02, 0, wz, P['w1'] - .02, .85, wz + .38, True, 'фото', 'Тумба под простенком')

# --- потолки
add('ceiling-black', 'ceiling-black', 0, Hk, WZ - .3, XR, Hk + .1, ZB, False, 'фото', 'Чёрный потолок с трубами')
cx0, cx1, cz0 = P['cx0'], P['cx1'], P['cz0']
xs = [cx0, 9.85, 12.58, 12.92, 14.35, 14.95, 16.43, 16.77, 17.95, cx1]; zs = [cz0, 3.45, 4.95, 5.5, 6.52, 6.86, 8.02, 8.36, 9.5, 9.84, 10.55, KZ]
bxs = [(xs[0], xs[1])] + [(xs[i], xs[i + 1]) for i in (2, 4, 6, 8)]; bzs = [(zs[0], zs[1])] + [(zs[i], zs[i + 1]) for i in (2, 4, 6, 8, 10)]
for i, (a, b) in enumerate(bxs): add(f'coffer-beam-x{i+1}', 'beam', a, Hs, cz0, b, Hs + .45, KZ, False, 'фото', 'Балка кессонов')
for i, (a, b) in enumerate(bzs):
    for j in range(len(bxs) - 1): add(f'coffer-beam-z{i+1}-{j+1}', 'beam', bxs[j][1], Hs, a, bxs[j + 1][0], Hs + .45, b, False, 'фото')
add('coffer-bottom', 'coffer', cx0 + .05, Hs + .45, cz0 + .05, cx1 - .05, Hs + .5, KZ, False, 'фото', 'Дно кессонов')
add('coffer-fascia-bar', 'beam', cx0, Hs, cz0, cx0 + .05, Hk, KZ, False, 'фото', 'Борт кессонов у бара'); add('coffer-fascia-window', 'beam', cx0, Hs, cz0, cx1, Hk, cz0 + .05, False, 'фото', 'Борт кессонов у окон'); add('coffer-fascia-brewery', 'beam', cx1 - .05, Hs, cz0, cx1, Hk, KZ, False, 'фото', 'Борт кессонов у пивоварни')
for i, (x, z) in enumerate(((6.1, 2.), (22.3, 4.6))): add(f'duct-{i+1}', 'metal', x, Hk - .55, WZ, x + .4, Hk - .15, KZ, False, 'фото', 'Вентиляционная труба', shape='cylz')

# --- колонна с филёнками и остров будок
ox0, ox1, oz0, oz1 = P['ox0'], P['ox1'], P['oz0'], P['oz1']
add('column-olive', 'olive', ox0, 0, oz0, ox1, Hs, oz1, True, 'фото', 'Колонна с филёнками')
for n, z0, z1 in (('s', oz1, oz1 + .04), ('n', oz0 - .04, oz0)):
    k = 'osx' if n == 's' else 'osx2'; y = P['osy' if n == 's' else 'osy2']; x = P[k]; zc = oz1 + .15 if n == 's' else oz0 - .15
    add(f'sconce-column-{n}-board', 'wood', x - .13, y - .2, z0, x + .13, y + .75, z1, False, 'фото'); add(f'sconce-column-{n}', 'lamp', x - .13, y - .13, zc - .13, x + .13, y + .13, zc + .13, False, 'фото', 'Бра на колонне', shape='sphere')
t = .24; xA, xD = P['xA'], P['xD']; pz, pzB, pzm, pzT = P['pz'], P['pzB'], P['pzm'], P['pzT']
xb = (13.34, P['xB'] + .03); xc = (P['xC0'], P['xC'] - .06)
def part(id, a, b, c, dd, label='Перегородка'): add(id, 'partition', a, 0, c, b, Hp, dd, True, 'фото', label)
part('part-A-north', xA, xA + t, pzT, 5.53); part('part-A-south', xA, xA + t, P['zAe'], pz); part('part-B', *xb, pzT, pzB); part('part-C', *xc, pzT, pzB)
part('part-D-north', xD - t, xD, pzT, P['zDe']); part('part-D-south', xD - t, xD, P['zAe'], pz)
part('part-AB-mid', xA + t, xb[0], pzm - .12, pzm + .12); part('part-CD-mid', xc[1], xD - t, pzm - .12, pzm + .12); part('part-AB-south', xA + t, xb[0], pz - t, pz); part('part-CD-south', xc[1], xD - t, pz - t, pz)
add('planter-column-w', 'partition', xb[1], 0, oz0, ox0, Hp, oz1, True, 'фото', 'Ящик с зеленью у колонны'); add('planter-column-e', 'partition', ox1, 0, oz0, xc[0], Hp, oz1, True, 'фото', 'Ящик с зеленью у колонны')
add('green-column-w', 'green', xb[1], Hp, oz0, ox0, Hp + .4, oz1, False, 'фото', 'Зелень'); add('green-column-e', 'green', ox1, Hp, oz0, xc[0], Hp + .4, oz1, False, 'фото', 'Зелень')
W('part-window-18', P['xD'] - t, 0, WZ, P['xD'], Hp, .75, conf='план', label='Перегородка между столами 19 и 18'); W('part-window-17a', 21.1, 0, wz, 21.35, Hp, 1.0, conf='план', label='Перегородка у стола 17'); W('part-window-17b', 19.75, 0, .95, 21.35, Hp, 1.2, conf='план', label='Перегородка у стола 17')
def lamp(id, x, z, y, label='Лампа Тиффани'): add(id + '-base', 'metal', x - .09, y, z - .09, x + .09, y + .35, z + .09, False, 'фото', shape='cyly'); add(id, 'tiffany', x - .27, y + .3, z - .27, x + .27, y + .58, z + .27, False, 'фото', label, shape='cone')
lamp('lamp-poinsettia', P['lax'], P['laz'] - .06, Hp, 'Лампа Тиффани, зелёная с красным'); lamp('lamp-white', P['lcx'], P['lcz'] - .06, Hp, 'Лампа Тиффани, бело-золотая'); lamp('lamp-grape', P['lgx'], pzm, Hp, 'Лампа Тиффани, виноград')
lamp('lamp-dragonfly', 13.95, 5.2, Hp + .1, 'Лампа Тиффани, стрекозы'); lamp('lamp-sunflower', 15.2, 5.2, Hp + .1, 'Лампа Тиффани, подсолнухи'); lamp('lamp-rose', 16.6, pzm, Hp, 'Лампа Тиффани, розы')

# --- люстры и шары
for i in (1, 2, 3):
    x, z = P[f'c{i}x'], P[f'c{i}z']; y = P['c1y'] if i == 1 else P['c2y']
    add(f'chandelier-{i}', 'chandelier', x - .55, y, z - .55, x + .55, y + .55, z + .55, False, 'фото', 'Люстра', shape='chandelier', top=Hs if i == 1 else Hk)
import random; random.seed(4)
k = 0
for x in (10.5, 11.7, 13.6, 15.7, 17.4):
    for z in (3.9, 6.0, 7.5, 9.0, 10.3):
        if abs(x - 14.6) < 1.2 and 5.9 < z < 7.6: continue
        k += 1; y = random.choice((2.35, 2.5, 2.7)); xx = x + random.uniform(-.35, .35); zz = z + random.uniform(-.3, .3)
        add(f'globe-{k}', 'globe', xx - .11, y - .11, zz - .11, xx + .11, y + .11, zz + .11, False, 'догадка', 'Стеклянный шар (место условное)', shape='sphere', cord=Hs + .4)

# --- пивоварня
gT, gB = P['gT'], P['gB']
add('brewery-plinth', 'brick', GX, 0, WZ, GX + .3, gB, bz, True, 'фото', 'Кирпичный цоколь'); add('brewery-glass', 'glass', GX + .02, gB, .3, GX + .05, gT, P['g4'], False, 'фото', 'Стекло пивоварни')
W('brewery-over', GX, gT, WZ, GX + .3, Hk, bz, collide=False, conf='фото'); add('brewery-side-n', 'brick', GX, gB, WZ, GX + .3, gT, .3, False, 'догадка'); add('brewery-side-s', 'brick', GX, gB, P['g4'], GX + .3, gT, bz, False, 'фото')
for i, z in enumerate((P['g0'], P['g1'], P['g2'], P['g3'])): add(f'brewery-mullion-{i+1}', 'metal', GX - .02, gB, z - .05, GX + .08, gT, z + .05, False, 'фото')
add('brewery-column', 'plaster', P['kx0'], 0, P['kz0'], P['kx1'], Hk, P['kz1'], True, 'фото', 'Колонна у пивоварни')
W('brewery-back', XR, 0, WZ, XR + .1, Hk, KZ, conf='догадка')
W('brewery-end-n', GX, 0, WZ - .2, XR, Hk, WZ, conf='догадка')
for i, z in enumerate((1.3, 3.3, 6.5, 8.6)): add(f'brew-tank-{i+1}', 'steel' if i < 2 else 'brass', 24.0, .3, z - .75, 25.5, 2.6, z + .75, False, 'догадка', 'Танк пивоварни', shape='cyly')
add('brick-block', 'brick', bx, 0, bz, GX + .3, Hk, ZB, True, 'фото', 'Кирпичный угол с фото')
for i in range(6): add(f'brick-photo-{i+1}', 'mirror', 21.0 + (i % 2) * .5, 1.75 + (i // 2) * .45, bz - .03, 21.42 + (i % 2) * .5, 2.1 + (i // 2) * .45, bz, False, 'фото', 'Чёрно-белое фото в раме')
for j, z in enumerate((9.85,)):
    for i, y in enumerate((.67, 1.6)): add(f'barrel-{i+1}', 'wood', 18.93, y - .32, z, 19.55, y + .32, z + .95, True, 'фото', 'Бочка на стеллаже', shape='cylz')
for i, (x, z) in enumerate(((18.9, 9.95), (19.52, 9.95), (18.9, 10.65), (19.52, 10.65))): add(f'barrel-rack-{i+1}', 'metal', x, 0, z, x + .06, 1.75, z + .06, False, 'фото')
add('shelf-brick', 'wood', 19.2, 0, 10.85, bx, 1.85, KZ, True, 'фото', 'Деревянный стеллаж у кирпича')

# --- открытая кухня
k1a, k1b, k2a, k2b, kT, kB = (P[n] for n in ('k1a', 'k1b', 'k2a', 'k2b', 'kT', 'kB'))
add('kitchen-low', 'slats', k2b, 0, KZ, k1a, kB, KZ + .2, True, 'фото', 'Низ кухонной стены'); add('kitchen-over', 'slats', k2b, kT, KZ, k1a, Hs, KZ + .2, False, 'фото', 'Рейки над окнами кухни')
add('kitchen-slats', 'slats', k2a, kB, KZ - .04, k1b, kT, KZ + .2, True, 'фото', 'Стена из вертикальных реек')
add('kitchen-pass-1', 'opening', k1b, kB, KZ + .1, k1a, kT, KZ + .12, False, 'фото', 'Окно раздачи у пивоварни'); add('kitchen-pass-2', 'opening', k2b, kB, KZ + .1, k2a, kT, KZ + .12, False, 'фото', 'Второе окно кухни у зеркал')
add('kitchen-cabinet-w', 'olive', 9.7, 0, KZ - .1, k2b, Hs, ZB, True, 'фото', 'Оливковые филёнки (проход на кухню закрыт)'); add('kitchen-cabinet-e', 'olive', k1a, 0, KZ, bx, Hs, ZB, True, 'фото', 'Оливковые филёнки (проход закрыт)')
W('kitchen-upper', 9.7, Hs, KZ, bx, Hk, ZB, collide=False, conf='фото')
add('kitchen-ledge', 'partition', 10.4, 0, KZ - .2, 18.2, .95, KZ, True, 'фото', 'Полка с зеленью за диваном'); add('kitchen-greens', 'green', 10.4, .95, KZ - .2, 18.2, 1.2, KZ, False, 'фото', 'Папоротники вдоль дивана')

# --- хостес и зеркала
def hpoly(x0, z0, x1, r, z1, th):
    arc = lambda cx, cz, rr, a, b: [[round(cx + rr * math.cos(a + (b - a) * i / 8), 3), round(cz + rr * math.sin(a + (b - a) * i / 8), 3)] for i in range(9)]
    pi = math.pi
    return [[x0, 11.0]] + arc(x0 + r, z0 + r, r, pi, 1.5 * pi) + arc(x1 - r, z0 + r, r, 1.5 * pi, 2 * pi) + [[x1, z1], [x1 - th, z1]] + arc(x1 - r, z0 + r, r - th, 2 * pi, 1.5 * pi) + arc(x0 + r, z0 + r, r - th, 1.5 * pi, pi) + [[x0 + th, 11.0]]
hc = [[5.6, 10.03, 7.7, 10.35], [5.6, 10.1, 5.95, 11.0], [7.4, 10.1, 7.7, KZ]]
add('hostess-front', 'hostess', 5.6, 0, 10.03, 7.7, 1.15, KZ, True, 'план', 'Стойка хостес', shape='prism', poly=hpoly(5.6, 10.03, 7.7, .4, KZ, .25), colliders=hc)
add('hostess-shelf', 'counter-top', 5.5, .82, 9.8, 7.95, .88, KZ, False, 'фото', 'Белая полка хостес', shape='prism', poly=hpoly(5.45, 9.8, 7.95, .5, 11.2, .3))
add('hostess-back', 'metal', 5.7, 0, 11.4, 7.3, .95, KZ, True, 'фото', 'Тумба хостес'); add('hostess-clock', 'prop', 6.2, 1.9, KZ - .05, 6.6, 2.3, KZ, False, 'фото', 'Часы')
m0, m1, mx, mT = P['m0'], P['m1'], P['mx'], P['mT']; st = (m1 - m0 - .3) / 4
for i in range(5):
    z = m0 + i * st; add(f'mirror-arch-{i+1}', 'mirror', mx - .03, .3, z, mx + .03, mT, z + .3, True, 'фото', 'Зеркало-арка', shape='archpanel'); add(f'mirror-post-{i+1}', 'metal', mx - .02, mT, z + .13, mx + .02, Hk, z + .17, False, 'фото')

# --- столы и места из плана
svg = open(SVG).read(); body = svg[svg.index('x="1131.4"'):]
seats = []; ntab = 0
OVR = {'26': (10.4, 7.0, 1.4, .8), '27': (12.5, 8.4, .78, 1.2), '33': (16.93, 8.4, .78, 1.15), '38': (20.34, 5.59, 1.22, .7), '12': (22.1, 8.35, 1.25, 1.25), '15': (22.2, 2.9, .85, .85)}
def center(n, x, z):
    if n in OVR: return OVR[n][:2]
    i = int(n.split('-')[0]); X, Z = fx(x), z
    if i in range(20, 25): return X - .85, z - .85
    if i in range(16, 20): Z = z - .75
    elif i in range(6, 12): return X + .15, z - .5
    elif i == 5: return X + .25, z - .45
    elif i in (1, 2, 3, 4): return x, z
    elif i in (28, 29, 30, 34, 35, 36): X = {28: 12.4, 29: 12.4, 30: 12.4}.get(i, 16.55)
    elif i in (31, 32): X = 14.6
    if i in (29, 35): Z = 4.83
    if i in (28, 34): Z = 6.75
    if i in (30, 36): Z = 3.1
    if i == 31: Z = 3.65
    if i == 32: Z = 6.85
    if i == 13: Z = 7.0
    if i == 14: Z = 4.2
    return X, Z
for m in re.finditer(r'<(rect|circle) ([^>]*)/>|<text [^>]*font-weight="700">([\d-]+)</text>', body):
    if m.group(3):
        if ntab is None: continue
        n = m.group(3); tb = ntab
        if not isinstance(tb, tuple): continue
        x, z = center(n, tb[0], tb[1]); w, d2 = (OVR[n][2:] if n in OVR else (tb[2], tb[3])); rnd = tb[4]
        lab = f'Стол {n}'; Ht = .77
        add(f'table-{n}', 'table', x - w / 2, Ht - .05, z - d2 / 2, x + w / 2, Ht, z + d2 / 2, True, 'фото' if n in OVR else 'план', lab, shape='cyly' if rnd else 'box')
        add(f'table-{n}-leg', 'metal', x - w * .12, 0, z - d2 * .25, x + w * .12, Ht - .05, z + d2 * .25, False)
        for i, (sx, sz, sw, sd, sofa) in enumerate(seats):
            ox, oz = sx - tb[0], sz - tb[1]
            if n in OVR:
                if rnd: s = (w / 2 + .3) / max(.01, math.hypot(ox, oz)); ox *= s; oz *= s
                else: 
                    if abs(ox) > tb[2] / 2: ox += math.copysign((w - tb[2]) / 2, ox); oz *= d2 / tb[3]
                    else: oz += math.copysign((d2 - tb[3]) / 2, oz); ox *= w / tb[2]
            cx, cz = x + ox, z + oz
            if sofa:
                along_x = sw > sd; dep = .5
                if along_x: hw, hd = sw / 2, dep / 2; cz = z + math.copysign(d2 / 2 + dep / 2 - .02, oz)
                else: hw, hd = dep / 2, sd / 2; cx = x + math.copysign(w / 2 + dep / 2 - .02, ox)
                add(f'sofa-{n}-{i+1}', 'sofa', cx - hw, 0, cz - hd, cx + hw, .45, cz + hd, True, 'план', f'Диван, стол {n}')
                if along_x: q = math.copysign(1, oz); a = cz + q * hd; add(f'sofa-{n}-{i+1}-back', 'sofa', cx - hw, .45, min(a, a - q * .14), cx + hw, .97, max(a, a - q * .14), False)
                else: q = math.copysign(1, ox); a = cx + q * hd * 0 + q * hw; add(f'sofa-{n}-{i+1}-back', 'sofa', min(a, a - q * .14), .45, cz - hd, max(a, a - q * .14), .97, cz + hd, False)
            else:
                horiz = abs(ox) / (w / 2) > abs(oz) / (d2 / 2); q = math.copysign(1, ox if horiz else oz); h = .24
                if not rnd and horiz: cx = x + q * (w / 2 + .2)
                elif not rnd: cz = z + q * (d2 / 2 + .2)
                add(f'chair-{n}-{i+1}', 'chair', cx - h, 0, cz - h, cx + h, .47, cz + h, True, 'план', f'Стул, стол {n}', shape='chair', face=round(math.atan2(x - cx, z - cz), 3))
        seats = []; ntab = 0; continue
    a = dict(re.findall(r'([\w-]+)="([^"]*)"', m.group(2))); f = a.get('fill')
    if m.group(1) == 'rect': w, d2 = float(a['width']) * .02, float(a['height']) * .02; x = (float(a['x']) - 82) * .02 + w / 2; z = (float(a['y']) - 150) * .02 + d2 / 2; rnd = False
    else: w = d2 = float(a['r']) * .04; x = (float(a['cx']) - 82) * .02; z = (float(a['cy']) - 150) * .02; rnd = True
    if f in ('#a4483f', '#4a7a60'): seats.append((x, z, w, d2, f == '#a4483f'))
    elif f in ('#c99b5f', '#ffd34d'): ntab = (x, z, w, d2, rnd)
for i in range(11):
    z = 1.65 + i * .575; add(f'bar-stool-{i+1}', 'stool', BF + .12, 0, z - .2, BF + .52, .72, z + .2, True, 'фото', f'Барный стул {i+1}', shape='stool')

if SCALE != 1:
    for it in items:
        it['min'] = [v * SCALE for v in it['min']]; it['max'] = [v * SCALE for v in it['max']]
        for key in ('poly', 'colliders'): 
            if key in it: it[key] = [[v * SCALE for v in q] for q in it[key]]
        if 'hole' in it: it['hole'] = [v * SCALE for v in it['hole']]
        for key in ('width', 'cord', 'top'):
            if key in it: it[key] *= SCALE
rd = lambda o: round(o, 3) if isinstance(o, float) else [rd(v) for v in o] if isinstance(o, list) else {k: rd(v) for k, v in o.items()} if isinstance(o, dict) else o
items = rd(items); ids = [i['id'] for i in items]; assert len(ids) == len(set(ids)), [i for i in ids if ids.count(i) > 1]
hall = dict(units='м', scale=SCALE, axes='x вправо к пивоварне, y вверх, z от окон к кухне', spawn=dict(pos=[3.9, 1.65, 1.3], yaw=math.pi), bounds=[-.6, WZ - .3, XR, ZB], solved=P, items=items)
with open(os.path.join(ROOT, 'data', 'hall.json'), 'w') as f:
    f.write('{\n' + ',\n'.join(f'"{k}": {json.dumps(v, ensure_ascii=False)}' for k, v in hall.items() if k != 'items') + ',\n"items": [\n' + ',\n'.join(json.dumps(i, ensure_ascii=False) for i in items) + '\n]}\n')

# --- камеры
from observations import PHOTOS
titles = dict(re.findall(r'\| `([^`]+)\.jpg`[^|]*\|[^|]*\| ([^|]+) \|', open(os.path.join(os.path.dirname(SVG), '02-bar.md')).read()))
MANUAL = {  # на глаз: size, x,y,z, yaw°, pitch°, hfov°
 '2gis-koridor-vitrina-krupno': ((1440, 1920), 2.3, 1.45, .75, 180, -12, 62),
 '2gis-tualet-rakovina': ((1440, 1920), 1.15, 1.6, 3.75, 75, -12, 58),
 '2gis-tualet-zerkala': ((1440, 1920), 1.05, 1.55, 3.3, 45, -8, 58)}
cams = []
for n, r_ in sol['photos'].items():
    W_, H_ = PHOTOS[n]['size']; c = r_['cam']; dof = r_['equations'] - 7; ok = dof >= 3 and r_['rms'] <= 13
    cams.append(dict(file=n + '.jpg', title=titles.get(n, n), size=[W_, H_], pos=[round(v * SCALE, 4) for v in c[:3]], yaw=round(c[3], 5), pitch=round(c[4], 5), roll=round(c[5], 5), vfov=round(math.degrees(2 * math.atan(H_ / 2 / r_['f'])), 3),
        status='точно' if ok else 'приблизительно', rms=round(r_['rms'], 1), median=round(r_['median'], 1), max=round(r_['max'], 1), points=r_['points'], spare=dof))
for n, (s, x, y, z, yw, pt, hf) in MANUAL.items():
    cams.append(dict(file=n + '.jpg', title=titles.get(n, n), size=list(s), pos=[x * SCALE, y * SCALE, z * SCALE], yaw=round(math.radians(yw), 5), pitch=round(math.radians(pt), 5), roll=0, vfov=round(math.degrees(2 * math.atan(math.tan(math.radians(hf / 2)) * s[1] / s[0])), 3), status='приблизительно', points=0))
cams.sort(key=lambda c: (c['status'] != 'точно', c['file']))
for i, c in enumerate(cams): c['n'] = i + 1
json.dump(cams, open(os.path.join(ROOT, 'data', 'cameras.json'), 'w'), ensure_ascii=False, indent=1)
print(len(items), 'объёмов;', sum(c['status'] == 'точно' for c in cams), 'точно,', sum(c['status'] != 'точно' for c in cams), 'приблизительно')

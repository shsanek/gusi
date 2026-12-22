#!/usr/bin/env python3
"""Скачивает картинки-образцы по images.json и сверяет их с исходными.
Запуск из корня репозитория: python3 tools/fetch-images.py [папка]
Для записей без прямой ссылки печатает страницу, где искать фото."""
import concurrent.futures as cf, hashlib, json, os, subprocess, sys
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out = sys.argv[1] if len(sys.argv) > 1 else root
man = json.load(open(os.path.join(root, 'images.json'), encoding='utf-8'))
def sha(p): return hashlib.sha256(open(p, 'rb').read()).hexdigest()
def get(item):
    rel, v = item; p = os.path.join(out, rel)
    if os.path.exists(p): return 'есть', rel
    if not v['url']: return 'вручную', f"{rel}\n    {v['note']}\n    {v['page'] or ''}"
    os.makedirs(os.path.dirname(p), exist_ok=True)
    r = subprocess.run(['curl', '-sfL', '-m', '40', '-A', 'Mozilla/5.0', '-o', p, '--', v['url']])
    if r.returncode or not os.path.exists(p) or os.path.getsize(p) < 500: return 'ошибка', f"{rel} {v['url']}"
    return ('скачано' if sha(p) == v['sha256'] else 'отличается от исходного'), rel
res = {}
with cf.ThreadPoolExecutor(8) as ex:
    for s, t in ex.map(get, man.items()): res.setdefault(s, []).append(t)
for s in ('вручную', 'ошибка', 'отличается от исходного'):
    for t in res.get(s, []): print(f'[{s}] {t}')
print({s: len(t) for s, t in res.items()})

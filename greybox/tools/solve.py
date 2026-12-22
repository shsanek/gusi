"""Совместная подгонка камер фото и размеров зала (bundle adjustment).

Запуск: python3 solve.py [--write]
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
    camP.append([p.get('sx', 1.5), .35, 1.5, .8, .4, .06, .22])
cam0 = np.array(cam0, float); camP = np.array(camP)
X0 = np.concatenate([np.array(x0, float), cam0.ravel()])
SG = np.concatenate([np.array(sg, float), camP.ravel()])

def rot(yaw, p, r):
    cy, sy, cp, sp, cr, sr = math.cos(yaw), math.sin(yaw), math.cos(p), math.sin(p), math.cos(r), math.sin(r)
    Ry = np.array([[cy, 0, sy], [0, 1, 0], [-sy, 0, cy]]); Rx = np.array([[1, 0, 0], [0, cp, -sp], [0, sp, cp]])
    Rz = np.array([[cr, -sr, 0], [sr, cr, 0], [0, 0, 1]]); return Ry @ Rx @ Rz

def project(X, c, size):
    q = rot(*c[3:6]).T @ (X - c[:3]); d = max(-q[2], .05); f = math.exp(c[6])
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
for j in range(len(X0)): M[2*len(obs)+j, j] = 1
x = X0
for loss, fs in (('soft_l1', 3.), ('soft_l1', 1.5)):
    res = least_squares(fun, x, jac_sparsity=M, loss=loss, f_scale=fs, x_scale=SG, max_nfev=150); x = res.x
R = raw(x); P = dict(zip(names, x[:NP])); C = x[NP:].reshape(NC, 7)
verbose = '--write' not in sys.argv
result = {}
for ci, pn in enumerate(photos):
    ks = [k for k, o in enumerate(obs) if o[0] == ci]
    e = []
    for k in ks:
        _, co, u, v, s = obs[k]
        d = [abs(R[k][0])] if v is None else [abs(R[k][1])] if u is None else [math.hypot(*R[k])]
        e += d
    e = np.array(e); c = C[ci]; nfull = sum((obs[k][2] is not None) + (obs[k][3] is not None) for k in ks) - sum(names[i][0] == '_' for k in ks for i, _o in obs[k][1] if i >= 0)
    W, H = PHOTOS[pn]['size']
    result[pn] = dict(cam=[float(t) for t in c[:6]], f=math.exp(c[6]), rms=float(np.sqrt((e**2).mean())), median=float(np.median(e)), max=float(e.max()), points=len(ks), equations=nfull)
    if verbose:
        print(f"{pn:44s} n={len(ks):2d} dof={nfull-7:3d} rms={result[pn]['rms']:6.1f} med={np.median(e):5.1f} max={e.max():6.1f} pos=({c[0]:.2f},{c[1]:.2f},{c[2]:.2f}) yaw={math.degrees(c[3]):.0f} pit={math.degrees(c[4]):.0f} roll={math.degrees(c[5]):.1f} hfov={math.degrees(2*math.atan(W/2/math.exp(c[6]))):.0f}")
        for k in ks:
            if np.abs(R[k]).max() > 12: print('      ', PHOTOS[pn]['obs'][ks.index(k)], np.round(R[k]).astype(int))
if verbose:
    for n in names:
        if n[0] != '_': print(f"{n}={P[n]:.2f}({PARAMS[n][0]:.2f})", end='  ')
    print()
json.dump(dict(params={n: float(P[n]) for n in names if n[0] != '_'}, init={n: PARAMS[n][0] for n in PARAMS}, photos=result), open(os.path.join(HERE, 'solution.json'), 'w'), indent=1)

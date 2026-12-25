#!/usr/bin/env python3
"""टिटवी न्यूज: कागदी रंग → ॲपच्या थीमचे रंग.
पडदे (होम, स्टँड, सेटिंग…) ॲपसारखे पांढरे-जांभळे / गडद; फक्त छापील पान (np-sheet, बातमी) कागदी.
एकदाच चालवा: python3 tools/news_theme.py"""
import os, re
P = os.path.join(os.path.dirname(__file__), '..', 'www', 'style.css')
css = open(P, encoding='utf-8').read()
S = '/* ===== टिटवी न्यूज — कागदी वर्तमानपत्र (डिझाईननुसार) ===== */'
E = '/* ===== /टिटवी न्यूज ===== */'
if '/* nwth:done */' in css:
    print('आधीच झालं'); raise SystemExit
a, b = css.index(S) + len(S), css.index(E)
block = css[a:b]

COLOR = {'#1c1915': 'var(--ink)', '#3a342b': 'var(--ink2)', '#5c5446': 'var(--sub)', '#8a7f6c': 'var(--mut)', '#b3261e': 'var(--red)',
         '#cfc3ad': 'var(--tbls)', '#d6cdb8': 'var(--tbls)', '#e8e1cf': 'var(--soft)', '#166534': 'var(--grn)'}
LIGHTTXT = {'#faf7ef', '#fbf8f0', '#f3eee2', '#fff', '#ffffff', '#f6f1e5'}
BORDER = {'#1c1915': 'var(--bd)', '#3a342b': 'var(--bd)', '#b3261e': 'var(--red)', '#d6cdb8': 'var(--bd2)', '#cfc3ad': 'var(--bd2)',
          '#e8e1cf': 'var(--bd2)', '#f3eee2': 'var(--tblt)', '#faf7ef': 'var(--tblt)', '#5c5446': 'var(--sub)', '#8a7f6c': 'var(--mut)'}
BG = {'#b3261e': 'var(--redf)', '#faf7ef': 'var(--card)', '#fbf8f0': 'var(--card)', '#f6f1e5': 'var(--card2)', '#f8f4ea': 'var(--card2)',
      '#f3eee2': 'var(--pap)', '#e8e1cf': 'var(--soft)', '#d6cdb8': 'var(--soft2)', '#cfc3ad': 'var(--soft2)', '#5c5446': 'var(--sub)', '#3a342b': 'var(--ink2)'}
RGB = {'28,25,21': '--ink-rgb', '179,38,30': '--red-rgb', '60,45,25': '--sh-rgb', '243,238,226': '--pap-rgb', '30,24,18': '--tbl-rgb', '120,80,20': '--sh-rgb'}
HEX = re.compile(r'#[0-9a-fA-F]{3,6}\b')
DARKSEL = re.compile(r'\.tbl\b|np-dtop|np-thumbs|nw-ghost\.dark')


def rgba(m):
    k = re.sub(r'\s', '', m.group(1))
    return f'rgba(var({RGB[k]}), {m.group(2).strip()})' if k in RGB else m.group(0)


def conv(sel, prop, val):
    p = prop.strip().lower()
    val = re.sub(r'rgba\(\s*(\d+\s*,\s*\d+\s*,\s*\d+)\s*,\s*([0-9.]+)\s*\)', rgba, val)
    if p in ('border-radius',) or p == '--r':
        val = re.sub(r'^(\s*)([234])px(\s*(!important)?\s*)$', r'\1var(--rad, \2px)\3', val)
        return val
    if '--r,' in val:
        val = val.replace('--r, 4px', '--r, var(--rad, 4px)')
    if p.startswith('background'):
        val = val.replace('#f3eee2 url(img/nw/paper.webp)', 'var(--pap) var(--papimg)')
        if re.fullmatch(r'\s*#1c1915\s*(!important)?\s*', val):
            return val.replace('#1c1915', 'var(--fill)')
        return HEX.sub(lambda m: 'var(--fillc)' if m.group(0).lower() == '#1c1915' else BG.get(m.group(0).lower(), m.group(0)), val)
    if p.startswith(('border', 'outline', 'column-rule')) or p == 'box-shadow':
        return HEX.sub(lambda m: BORDER.get(m.group(0).lower(), m.group(0)), val)
    if p in ('color', '-webkit-text-fill-color', 'fill', 'stroke', 'caret-color', '-webkit-text-stroke-color', 'text-decoration-color', 'text-emphasis-color'):
        def c(m):
            h = m.group(0).lower()
            if h in LIGHTTXT:
                return 'var(--tblt)' if DARKSEL.search(sel) else 'var(--onf)'
            return COLOR.get(h, m.group(0))
        return HEX.sub(c, val)
    return val


def rule(m):
    sel, body = m.group(1), m.group(2)
    out = []
    for d in re.split(r';(?![^(]*\))', body):
        if ':' not in d:
            out.append(d); continue
        prop, val = d.split(':', 1)
        out.append(prop + ':' + conv(sel, prop, val))
    return sel + '{' + ';'.join(out) + '}'


nb = re.sub(r'([^{}]+)\{([^{}]*)\}', rule, block)
left = sorted(set(h.lower() for h in HEX.findall(nb)))
print('राहिलेले रंग:', left)

THEME = '''
/* nwth:done — थीम: पडदे ॲपसारखे (पांढरी/गडद थीम व निवडलेला रंग), फक्त छापील पान कागदी */
.nw-wrap, #nwSheet { --ink: #1e1433; --ink2: #2a1f45; --sub: #6b5b8a; --mut: #8b7fa8; --red: var(--accent, #7c3aed); --redf: var(--accent, #7c3aed); --red-rgb: var(--accent-rgb, 124,58,237); --grn: #15803d;
  --card: #fff; --card2: #f7f3ff; --soft: rgba(124,58,237,.08); --soft2: #ddd5ee; --pap: #fff; --papimg: none; --bd: rgba(124,58,237,.18); --bd2: rgba(124,58,237,.14);
  --fill: linear-gradient(135deg, var(--accent, #7c3aed), var(--accent2, #db2777)); --fillc: var(--accent, #7c3aed); --onf: #fff; --tblt: #1e1433; --tbls: #6b5b8a;
  --ink-rgb: 76,29,149; --sh-rgb: 76,29,149; --pap-rgb: 255,255,255; --tbl-rgb: 246,242,255; --rad: 16px; }
body.theme-dark .nw-wrap, body.theme-dark #nwSheet { --ink: #f1ecff; --ink2: #e5e1f5; --sub: #b9b0d8; --mut: #8f86b0; --red: var(--accent-l, #c084fc); --red-rgb: var(--accent-l-rgb, 192,132,252); --grn: #4ade80;
  --card: #1a2036; --card2: #222a42; --soft: rgba(255,255,255,.08); --soft2: #3a4160; --pap: #1f2640; --bd: rgba(255,255,255,.16); --bd2: rgba(255,255,255,.12); --tblt: #f1ecff; --tbls: #b9b0d8;
  --ink-rgb: 255,255,255; --sh-rgb: 0,0,0; --pap-rgb: 31,38,64; --tbl-rgb: 11,16,32; }
/* छापील पान — कागदी */
.nw-wrap .np-sheet, .nw-wrap .ns, .nw-wrap .np-th, .nw-wrap .np-epimg { --ink: #1c1915; --ink2: #3a342b; --sub: #5c5446; --mut: #8a7f6c; --red: #b3261e; --redf: #b3261e; --red-rgb: 179,38,30; --grn: #166534;
  --card: #faf7ef; --card2: #f6f1e5; --soft: #e8e1cf; --soft2: #d6cdb8; --pap: #f3eee2; --papimg: url(img/nw/paper.webp); --bd: #1c1915; --bd2: #d6cdb8; --fill: #1c1915; --fillc: #1c1915; --onf: #faf7ef;
  --ink-rgb: 28,25,21; --sh-rgb: 60,45,25; --pap-rgb: 243,238,226; --rad: 3px; color: var(--ink); }
.nw-wrap .ns { background: #f3eee2 url(img/nw/paper.webp); background-size: 320px; padding: 14px 14px 18px; border-radius: 16px; box-shadow: 0 8px 24px rgba(var(--sh-rgb), .16); border: 1px solid rgba(60,45,25,.12); }
body.theme-dark .nw-wrap .ns { box-shadow: 0 10px 28px rgba(0,0,0,.45); }
/* पार्श्वभूमी — होमसारखी (ॲपचीच) */
body.nw-full #mainView { background: transparent !important; }
.nw-wrap.np, .nw-wrap.tbl { background: transparent; color: var(--ink); }
.nw-nav, .ns-bar { background: rgba(255,255,255,.97); border-top: 1px solid var(--bd2); box-shadow: 0 -6px 20px rgba(76,29,149,.08); backdrop-filter: blur(10px); }
body.theme-dark .nw-nav, body.theme-dark .ns-bar { background: rgba(17,22,40,.97); box-shadow: 0 -6px 20px rgba(0,0,0,.35); }
#mainView#mainView .nw-wrap .nw-nav button.on { color: var(--accent, #7c3aed); } body.theme-dark #mainView#mainView .nw-wrap .nw-nav button.on { color: var(--accent-l, #c084fc); }
.nw-nav button.on::after { width: 18px; height: 3px; border-radius: 3px; background: var(--fill); }
/* कार्डं, बटणं — ॲपसारखी गोल व मऊ सावली */
.nw-card, #mainView#mainView .nw-wrap .nw-tile { border-color: var(--bd2) !important; box-shadow: 0 4px 16px rgba(var(--sh-rgb), .07); }
body.theme-dark .nw-card, body.theme-dark #mainView#mainView .nw-wrap .nw-tile { box-shadow: none; }
#mainView#mainView .nw-wrap .nw-chip, #nwSheet .nw-chip { --r: 999px; border-color: var(--bd) !important; }
#mainView#mainView .nw-wrap .nw-chip.on, #nwSheet .nw-chip.on, #mainView#mainView .nw-wrap .nw-cta, #nwSheet .nw-cta { border-color: transparent !important; box-shadow: 0 8px 18px rgba(var(--accent-rgb, 124,58,237), .28); }
#mainView#mainView .nw-wrap .nw-cta.light { background: var(--card); color: var(--ink); box-shadow: 0 4px 14px rgba(var(--sh-rgb), .1); }
#mainView#mainView .nw-wrap .nw-rb, #nwSheet .nw-rb { background: var(--card); border-color: var(--bd); box-shadow: 0 4px 12px rgba(var(--sh-rgb), .08); }
#mainView#mainView .nw-wrap .nw-tog.on { background: var(--fill); }
'''
css = css[:a] + nb.rstrip() + '\n' + THEME + css[b:]
open(P, 'w', encoding='utf-8').write(css)
print('झालं')

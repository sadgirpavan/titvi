#!/usr/bin/env python3
"""टिटवी: चॅनल (vd) व म्युझिक (mu) चे गडद रंग → थीम व्हेरिएबल्स.
ॲपची थीम पांढरी (light) असेल तर हे भागही पांढरे-जांभळे दिसतात; गडद असेल तर आधीसारखे.
एकदाच चालवा: python3 tools/theme_vars.py  (आधीच बदललेल्या भागाला पुन्हा हात लावत नाही)"""
import os, re
P = os.path.join(os.path.dirname(__file__), '..', 'www', 'style.css')
css = open(P, encoding='utf-8').read()
if '/* thv:done */' in css:
    print('आधीच झालं'); raise SystemExit

TXT = {  # गडद पार्श्वभूमीवरचा फिकट मजकूर → पांढऱ्या थीममधला गडद मजकूर
    '#fff': '#1e1433', '#ffffff': '#1e1433', '#f4f2fb': '#2a1f45', '#f1ecff': '#2a1f45', '#f8fafc': '#2a1f45', '#e9e3ff': '#2a1f45',
    '#e5e1f5': '#2a1f45', '#e9d5ff': '#4c3b72', '#ede9fe': '#2a1f45', '#ddd6fe': '#4c3b72', '#e5e7eb': '#2a1f45',
    '#c9c1e8': '#6b5b8a', '#b9b0d8': '#6b5b8a', '#a99fd0': '#7a6c96', '#b9b2d6': '#6b5b8a', '#c4b5fd': '#6d28d9', '#cbd5e1': '#64748b', '#d6d0ee': '#6b5b8a',
    '#fdba74': '#c2410c', '#86efac': '#15803d', '#fde68a': '#a16207', '#fde047': '#a16207', '#93c5fd': '#1d4ed8', '#fca5a5': '#b91c1c',
    '#fecaca': '#b91c1c', '#7dd3fc': '#0369a1', '#5eead4': '#0f766e', '#fbcfe8': '#be185d', '#fce7f3': '#9d174d', '#fde7f3': '#9d174d',
    '#fef3c7': '#92400e', '#fde2e2': '#991b1b', '#f9a8d4': '#be185d', '#a5b4fc': '#4338ca', '#e0e7ff': '#3730a3', '#fef9c3': '#854d0e',
}
DARKBG = ['#100a20', '#0e0a1c', '#1c0c33', '#140a27', '#1a0d2e', '#24102f', '#160b2b', '#2a1a4a', '#1b1530', '#120d1d', '#1a0d30', '#2a1450',
          '#1e1433', '#231739', '#2a1f45', '#181127', '#1f1534', '#160f26', '#0f0a1c', '#1a1230', '#201a33', '#3b3354', '#2b2045', '#251a3d']
VARS = {}  # नाव → (गडद मूल्य, पांढरं मूल्य)


def v(name, dark, light):
    VARS[name] = (dark, light)
    return f'var({name}, {dark})'


RGBA_W = re.compile(r'rgba\(\s*255\s*,\s*255\s*,\s*255\s*,\s*(0?\.\d+|1|0)\s*\)')
RGBA_DK = re.compile(r'rgba\(\s*(?:18\s*,\s*9\s*,\s*36|20\s*,\s*8\s*,\s*40|28\s*,\s*12\s*,\s*51|16\s*,\s*10\s*,\s*32|26\s*,\s*13\s*,\s*48)\s*,\s*(0?\.\d+|1)\s*\)')
HEX = re.compile(r'#[0-9a-fA-F]{3,6}\b')


def colored_bg(decls):
    """या नियमाला स्वतःची रंगीत/गडद पार्श्वभूमी आहे का (मग पांढरा मजकूर तसाच ठेवायचा)"""
    for p, val in decls:
        if not p.startswith('background'):
            continue
        val_l = val.lower()
        if 'gradient' in val_l:
            stops = HEX.findall(val_l) + re.findall(r'rgba?\([^)]*\)', val_l)
            if any(not RGBA_W.fullmatch(s) for s in stops) and not all(s in DARKBG for s in HEX.findall(val_l)):
                return True
        if 'rgba(0' in val_l.replace(' ', '') or re.search(r'rgba\(\s*0\s*,\s*0\s*,\s*0', val_l):
            return True
        hx = HEX.findall(val_l)
        if hx and not all(h in DARKBG or h in ('#fff', '#ffffff') for h in hx):
            return True
        if 'var(--accent' in val_l:
            return True
    return False


def wbg(m):
    a = float(m.group(1)); k = m.group(1).replace('.', '').replace('0', '', 0)
    name = '--thw' + str(int(round(a * 100)))
    light = m.group(0) if a >= 0.5 else 'rgba(255,255,255,.94)' if a <= 0.08 else 'rgba(124,58,237,.10)' if a <= 0.16 else 'rgba(124,58,237,.16)'
    return v(name, m.group(0), light)


def wbd(m):
    a = float(m.group(1)); name = '--thb' + str(int(round(a * 100)))
    light = 'rgba(124,58,237,.16)' if a <= 0.2 else 'rgba(124,58,237,.3)'
    return v(name, m.group(0), light)


def conv_decl(p, val, colored):
    pl = p.strip().lower()
    if 'var(--th' in val:
        return val
    if pl in ('color', '-webkit-text-fill-color', 'fill', 'stroke', 'caret-color'):
        if colored:
            return val
        def rep(m):
            h = m.group(0).lower()
            if h in TXT:
                return v('--tht_' + h[1:], m.group(0), TXT[h])
            return m.group(0)
        val = RGBA_W.sub(lambda m: v('--thtw' + str(int(round(float(m.group(1)) * 100))), m.group(0), 'rgba(30,20,51,%.2f)' % max(.55, float(m.group(1)))), val)
        return HEX.sub(rep, val)
    if pl.startswith('background') or pl == 'box-shadow' or pl == 'outline':
        if pl == 'box-shadow':
            return val
        val = RGBA_W.sub(wbg, val)
        if 'gradient' not in val.lower():
            val = RGBA_DK.sub(lambda m: v('--thd' + str(int(round(float(m.group(1)) * 100))), m.group(0), 'rgba(255,255,255,.97)'), val)
        if 'gradient' not in val.lower():
            val = HEX.sub(lambda m: v('--thg_' + m.group(0)[1:].lower(), m.group(0), '#ffffff') if m.group(0).lower() in DARKBG else m.group(0), val)
        return val
    if pl.startswith('border') and 'radius' not in pl:
        val = RGBA_W.sub(wbd, val)
        val = HEX.sub(lambda m: v('--thg_' + m.group(0)[1:].lower(), m.group(0), '#ffffff') if m.group(0).lower() in DARKBG else m.group(0), val)
        return val
    return val


def conv_block(body):
    # body: फक्त घोषणा (selector शिवाय)
    parts = [x for x in re.split(r';(?![^()]*\))', body)]
    decls = []
    for x in parts:
        if ':' in x and x.strip():
            k, val = x.split(':', 1); decls.append((k, val))
    colored = colored_bg([(k.strip().lower(), val) for k, val in decls])
    out = []
    for x in parts:
        if ':' in x and x.strip() and not x.strip().startswith('--'):
            k, val = x.split(':', 1)
            out.append(k + ':' + conv_decl(k, val, colored))
        else:
            out.append(x)
    return ';'.join(out)


def conv_section(s):
    # सर्वात आतले { … } घोषणा-गट बदला (@media/@keyframes मधले सुद्धा)
    res = []; i = 0
    for m in re.finditer(r'([^{}]*)\{([^{}]*)\}', s):
        res.append(s[i:m.start()])
        sel, body = m.group(1), m.group(2)
        if '@keyframes' in sel or re.match(r'\s*(from|to|\d+%)', sel.strip().split('\n')[-1] or ''):
            res.append(m.group(0))
        else:
            res.append(sel + '{' + conv_block(body) + '}')
        i = m.end()
    res.append(s[i:])
    return ''.join(res)


mu_a = css.index('टिटवी म्युझिक v2 — डिझाईननुसार'); mu_a = css.rfind('/*', 0, mu_a)
mu_b = css.index('/* ===== /टिटवी म्युझिक v2 ===== */')
vd_a = css.index('/* ===== टिटवी चॅनल (व्हिडिओ) — डिझाईननुसार ===== */')
pre, mu, mid, vd = css[:mu_a], css[mu_a:mu_b], css[mu_b:vd_a], css[vd_a:]
# keyframes ठेवून बदल
mu2 = conv_section(mu); vd2 = conv_section(vd)
# ब्रँड रंग → ॲपचा निवडलेला रंग (Accent)
vd2 = vd2.replace('linear-gradient(135deg, #ea580c, #db2777 55%, #7c3aed)', 'linear-gradient(135deg, var(--accent, #7c3aed), var(--accent2, #db2777))')
vd2 = vd2.replace('linear-gradient(135deg, #ea580c, #db2777)', 'linear-gradient(135deg, var(--accent, #7c3aed), var(--accent2, #db2777))')

LIGHT_SCOPE = 'body:not(.theme-dark) .vd-wrap:not(.kids), body:not(.theme-dark) .vd-sheet, body:not(.theme-dark) .vd-ov, body:not(.theme-dark) .mu-wrap, body:not(.theme-dark) .mu-sheet, body:not(.theme-dark) .mu-voice, body:not(.theme-dark) .vd-nav'
lv = ' '.join(f'{k}: {l};' for k, (d, l) in sorted(VARS.items()))
dv = ' '.join(f'{k}: {d};' for k, (d, l) in sorted(VARS.items()))
ONIMG = ('.vd-th, .vd-hero, .vd-mhero, .vd-chtop, .vd-chatcard, #vdPlayer, .vd-livebox, .vd-chero, .vd-cth, .vd-flip, .vd-rart, .vd-timer, .vd-top5, '
         '.vd-kv .vd-dur, .vd-mini, .vd-cta, .vd-up, .vd-chip.on, .vd-seg button.on, .vd-speeds button.on, .vd-tabs button.on, .vd-send, .vd-qb, .vd-nextep, .vd-badge, .vd-stepper .cur i')
extra = f'''
/* thv:done — थीमनुसार रंग (tools/theme_vars.py) */
{LIGHT_SCOPE} {{ {lv} }}
body:not(.theme-dark) :is({ONIMG}) {{ {dv} color: #fff; }}
body:not(.theme-dark) .vd-tabs button.on {{ color: #fff !important; background: linear-gradient(135deg, var(--accent, #7c3aed), var(--accent2, #db2777)) !important; }}
/* पांढऱ्या थीममध्ये पानांची पार्श्वभूमी — ॲपसारखी */
body:not(.theme-dark).vd-full #mainView, body:not(.theme-dark).mu-full #mainView {{ background: #f6f2ff !important; }}
body:not(.theme-dark) .vd-wrap:not(.kids) {{ background: radial-gradient(100% 30% at 100% 0%, rgba(var(--accent2-rgb, 236,72,153), .10), rgba(255,255,255,0) 70%), radial-gradient(80% 30% at 0% 20%, rgba(var(--accent-rgb, 124,58,237), .12), rgba(255,255,255,0) 70%), linear-gradient(180deg, #f7f3ff 0%, #fbf7ff 45%, #fdf2f8 100%); color: #1e1433; }}
body:not(.theme-dark) .vd-sbox, body:not(.theme-dark) .vd-quiz, body:not(.theme-dark) .vd-listen, body:not(.theme-dark) .vd-next {{ background: #fff; border-color: rgba(124,58,237,.14); box-shadow: 0 -10px 40px rgba(76,29,149,.18); color: #1e1433; }}
body:not(.theme-dark) .vd-ov {{ background: rgba(30,20,51,.45); }}
body:not(.theme-dark) .vd-nav {{ background: rgba(255,255,255,.97); border-top-color: rgba(124,58,237,.12); box-shadow: 0 -6px 20px rgba(76,29,149,.08); }}
body:not(.theme-dark) .vd-nb {{ color: #7a6c96 !important; }} body:not(.theme-dark) .vd-nb.on {{ color: var(--accent, #7c3aed) !important; }}
body:not(.theme-dark) .vd-up {{ border-color: #fff !important; }}
body:not(.theme-dark) .vd-card, body:not(.theme-dark) .vd-post, body:not(.theme-dark) .vd-course, body:not(.theme-dark) .vd-tile, body:not(.theme-dark) .vd-tool, body:not(.theme-dark) .vd-cm, body:not(.theme-dark) .vd-kpis > div, body:not(.theme-dark) .vd-ext, body:not(.theme-dark) .vd-lesson, body:not(.theme-dark) .vd-chrow, body:not(.theme-dark) .vd-askv, body:not(.theme-dark) .vd-note-r, body:not(.theme-dark) .vd-cmprev, body:not(.theme-dark) .vd-qrow, body:not(.theme-dark) .vd-prof, body:not(.theme-dark) .vd-etiles button, body:not(.theme-dark) .vd-avsel, body:not(.theme-dark) .vd-mi, body:not(.theme-dark) .vd-strow {{ box-shadow: 0 4px 16px rgba(76,29,149,.07); }}
body:not(.theme-dark) .vd-card .vd-note-r, body:not(.theme-dark) .vd-rates > div, body:not(.theme-dark) .vd-poll button, body:not(.theme-dark) .vd-qo, body:not(.theme-dark) .vd-qstats > span, body:not(.theme-dark) .vd-sbox .vd-mi, body:not(.theme-dark) .vd-avsel .vd-chip:not(.on) {{ background: rgba(124,58,237,.06) !important; box-shadow: none; }}
body:not(.theme-dark) .vd-wrap .vd-hshade {{ background: linear-gradient(180deg, rgba(14,10,28,0) 35%, rgba(14,10,28,.85) 85%); }}
body:not(.theme-dark) .vd-chtop::after {{ background: linear-gradient(180deg, rgba(247,243,255,0) 35%, #f7f3ff 100%); }}
body:not(.theme-dark) .vd-chbar, body:not(.theme-dark) .vd-chtop {{ color: #1e1433; }}
body:not(.theme-dark) .vd-top5 .n {{ color: #f7f3ff; -webkit-text-fill-color: #f7f3ff; -webkit-text-stroke-color: var(--accent, #7c3aed); }}
body:not(.theme-dark) .vd-age {{ color: #1e1433; border-color: rgba(30,20,51,.4); background: rgba(255,255,255,.7); }}
body:not(.theme-dark) .vd-hero .vd-age, body:not(.theme-dark) .vd-mhero .vd-age {{ color: #fff; border-color: rgba(255,255,255,.6); background: rgba(0,0,0,.25); }}
body:not(.theme-dark) .vd-ring b, body:not(.theme-dark) .vd-pring b {{ background: #fff; color: #1e1433; }}
body:not(.theme-dark) .vd-stuck {{ color: #a16207 !important; background: #fef9c3 !important; border-color: #facc15 !important; }}
body:not(.theme-dark) #mainView#mainView .vd-wrap:not(.kids) input:not([type=range]):not([type=file]), body:not(.theme-dark) #mainView#mainView .vd-wrap:not(.kids) textarea, body:not(.theme-dark) .vd-sheet .vd-form input:not([type=range]) {{ background: #fff !important; color: #1e1433 !important; -webkit-text-fill-color: #1e1433 !important; border-color: rgba(124,58,237,.22) !important; }}
body:not(.theme-dark) .vd-wrap:not(.kids) input::placeholder, body:not(.theme-dark) .vd-wrap textarea::placeholder, body:not(.theme-dark) .vd-sheet input::placeholder {{ color: #8b7fa8; -webkit-text-fill-color: #8b7fa8; }}
body:not(.theme-dark) .vd-inbar.fix {{ background: rgba(255,255,255,.97); box-shadow: 0 8px 24px rgba(76,29,149,.15); }}
body:not(.theme-dark) .vd-ab > div {{ background: #fff; box-shadow: 0 4px 14px rgba(76,29,149,.08); }}
body:not(.theme-dark) .vd-sbar {{ background: #fff; border-color: rgba(124,58,237,.18); }}
body:not(.theme-dark) .vd-wrap .vd-cprog > span, body:not(.theme-dark) .vd-rbar, body:not(.theme-dark) .vd-heat i:not(.pk), body:not(.theme-dark) .vd-bar::before {{ background: rgba(124,58,237,.15); }}
body:not(.theme-dark) #vdPlayer .vd-bar::before {{ background: rgba(255,255,255,.32); }}
body:not(.theme-dark) .vd-handle {{ background: rgba(124,58,237,.25); }}
body:not(.theme-dark) .vd-sw:not(.on) {{ background: #d9d2ea !important; }}
body:not(.theme-dark) .vd-speeds button:not(.on), body:not(.theme-dark) .vd-seg {{ background: rgba(124,58,237,.08) !important; }}
body:not(.theme-dark) .vd-seg button:not(.on) {{ background: none !important; }}
/* म्युझिक — पांढऱ्या थीममध्ये */
body:not(.theme-dark) .mu-wrap :is([class^="g-"], [class*=" g-"], [class^="md-"], [class*=" md-"], [class^="c-"], [class*=" c-"], [class^="t-"], [class*=" t-"]), body:not(.theme-dark) :is(.mu-hero, .mu-nowcard:not(.flat), .mu-tile, .mu-wbig, .mu-chatcard, .mu-pg.mu-drive, .mu-stprev, .mu-cta, .mu-grad, .mu-chip.on, .mu-seg button.on, .mu-auto, .mu-mini, #miniMusic) {{ {dv} color: #fff; }}
body:not(.theme-dark) .mu-wrap, body:not(.theme-dark) .mu-pg {{ background: radial-gradient(100% 30% at 100% 0%, rgba(236,72,153,.12), rgba(255,255,255,0) 70%), radial-gradient(80% 30% at 0% 22%, rgba(124,58,237,.12), rgba(255,255,255,0) 70%), linear-gradient(180deg, #f7f3ff 0%, #fbf7ff 45%, #fdf2f8 100%); color: #1e1433; }}
body:not(.theme-dark) .mu-pg.sunset {{ background: radial-gradient(90% 40% at 100% 20%, rgba(249,115,22,.16), rgba(255,255,255,0) 70%), radial-gradient(90% 40% at 0% 50%, rgba(124,58,237,.14), rgba(255,255,255,0) 70%), linear-gradient(180deg, #fff7f0, #fbf5ff); }}
body:not(.theme-dark) .mu-pg.teal {{ background: radial-gradient(100% 40% at 100% 0%, rgba(20,184,166,.16), rgba(255,255,255,0) 70%), radial-gradient(80% 35% at 0% 30%, rgba(124,58,237,.12), rgba(255,255,255,0) 70%), linear-gradient(180deg, #f0fdfa, #f7f3ff); }}
body:not(.theme-dark) .mu-pg.gold {{ background: radial-gradient(100% 40% at 100% 0%, rgba(251,191,36,.18), rgba(255,255,255,0) 70%), radial-gradient(80% 35% at 0% 30%, rgba(236,72,153,.12), rgba(255,255,255,0) 70%), linear-gradient(180deg, #fffbeb, #fdf2f8); }}
body:not(.theme-dark) .mu-pg.mu-drive {{ background: radial-gradient(90% 40% at 50% 20%, rgba(249,115,22,.3), rgba(249,115,22,0) 70%), linear-gradient(180deg, #1a1030, #0c0818); color: #fff; }}
body:not(.theme-dark) .mu-sbox {{ background: #fff; border-color: rgba(124,58,237,.14); box-shadow: 0 -10px 40px rgba(76,29,149,.18); color: #1e1433; }}
body:not(.theme-dark) .mu-sheet {{ background: rgba(30,20,51,.45); }}
body:not(.theme-dark) .mu-fixbot {{ background: linear-gradient(180deg, rgba(247,243,255,0), rgba(247,243,255,.96) 35%) !important; }}
body:not(.theme-dark) .mu-ring .in {{ background: radial-gradient(circle at 50% 30%, #ffffff, #f3edff); box-shadow: 0 10px 30px rgba(76,29,149,.12); }}
body:not(.theme-dark) .mu-card, body:not(.theme-dark) .mu-row, body:not(.theme-dark) .mu-srow, body:not(.theme-dark) .mu-mi, body:not(.theme-dark) .mu-hcard img, body:not(.theme-dark) .mu-lang, body:not(.theme-dark) .mu-inst button, body:not(.theme-dark) .mu-times button:not(.on), body:not(.theme-dark) .mu-lycard, body:not(.theme-dark) .mu-dnow, body:not(.theme-dark) .mu-nowcard.flat {{ box-shadow: 0 4px 16px rgba(76,29,149,.07); }}
body:not(.theme-dark) .mu-lycard .p, body:not(.theme-dark) .mu-lycard .n {{ color: #8b7fa8; }}
body:not(.theme-dark) .mu-lycard .c {{ background: linear-gradient(90deg, #c2410c, #be185d); -webkit-background-clip: text; background-clip: text; }}
body:not(.theme-dark) .mu-tile small {{ color: rgba(255,255,255,.9) !important; }}
body:not(.theme-dark) .mu-wrap .mu-ctl img[src*="b_prev"], body:not(.theme-dark) .mu-wrap .mu-ctl img[src*="b_next"] {{ background: linear-gradient(135deg, var(--accent, #7c3aed), var(--accent2, #db2777)); border-radius: 50%; padding: 7px; box-sizing: content-box; box-shadow: 0 6px 14px rgba(124,58,237,.3); }}
'''
out = pre + mu2 + mid + vd2 + extra
open(P, 'w', encoding='utf-8').write(out)
print('व्हेरिएबल्स:', len(VARS))

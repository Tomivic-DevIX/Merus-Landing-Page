import re, os

PH = '/private/tmp/claude-501/s/546334560637/scratchpad/ph'
OUT = '/private/tmp/claude-501/s/546334560637/scratchpad/canvas/project'

B = {
    'logo_light': '/_blob/09608801f13c2c1957cd7ec5f344a19d',
    'logo': '/_blob/1633540ed2847ddd614a3039ff496179',
    'icon': '/_blob/7560e60511446403c945f19b042adbf0',
    'car': '/_blob/2bfe1bbd5a3a295fd090b57bf1233144',
    'bike': '/_blob/1b650b4561e07a8a84da3881cb0187de',
    'pin_a': '/_blob/499caec72b0db78ab7ef3a8ca598b8c6',
    'pin_b': '/_blob/a1fccd63f1aa19ac8cdfc53c0378cd53',
    'rider3d': '/_blob/608e658f1cba98afc26f7c690226b82c',
    'street': '/_blob/25a478273a9acc3a82c4f43f957d9d86',
    'handover': '/_blob/b5cb118e8704db0a03befe82b8df8f03',
    'business': '/_blob/a1c0fe292196d281151e2e0b86ec32c6',
    'rider': '/_blob/85c0b6fb15f366ae34b97ed54d521c9b',
    'route': '/_blob/116c8b3afc6ec3b3d1d14e0741132811',
    'area_ilorin': '/_blob/8a221e699f896768dceffce9b9d6eaaf',
    'area_oyo': '/_blob/b62e1912010e6b4d65db181701339e27',
    'home': '/_blob/bf2de831784c4417e759499603084691',
    'confirm': '/_blob/4b39b9e7482be7c361eb351541a0d789',
    'choose': '/_blob/5160c5b5341defe1149d1edc7d776dd9',
    'parcel': '/_blob/40cfd49cad10d85e298db770dc47dd2f',
    'wallet': '/_blob/4be4deedb369458e898bf8dc7a0c8eed',
    'qr': '/_blob/f1b00fae5886bc3b8463a3f0f663630a',
}

NAVY = '#041F3C'; ORANGE = '#F66001'; INK = '#0B1B2E'; MUTED = '#4A5A6C'; SOFT = '#F5F6F8'; LINE = '#E4E8EE'

ROUTE = "M398 958 L428 952 L474 947 L488 949 L493 951 L498 955 L503 962 L506 971 L521 1032 L592 1027 L595 990 L590 911 L584 865 L710 845 L811 839 L898 828 L965 824 L1006 823 L1070 824 L1077 822 L1087 822 L1148 829 L1203 824 L1225 820 L1231 819 L1242 814 L1252 806 L1271 784 L1319 715 L1347 676 L1353 662 L1364 628 L1386 553 L1389 544 L1394 536 L1402 524 L1398 522 L1383 510 L1348 471 L1321 444 L1315 437 L1309 425 L1301 407 L1253 345 L1244 303 L1243 298 L1244 291 L1249 274 L1251 273 L1269 254 L1283 234 L1309 204 L1321 189 L1331 172 L1337 158 L1341 143 L1346 122 L1348 103 L1348 93 L1350 74 L1334 74 L1334 68"
SIDE = "M1231 819 L1225 820 L1203 824 L1148 829 L1087 822 L1077 822 L1070 824 L1006 823 L965 824 L898 828 L811 839 L710 845 L584 865"


def ic(name, size=20, color='currentColor'):
    s = open(f'{PH}/{name}.svg').read()
    inner = re.sub(r'^<svg[^>]*>|</svg>\s*$', '', s.strip())
    return f'<svg width="{size}" height="{size}" viewBox="0 0 256 256" fill="{color}" aria-hidden="true" style="flex: none">{inner}</svg>'


FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&amp;family=Geist+Mono:wght@400;500&amp;display=swap">'

BASE_CSS = """body{margin:0}
a{color:#C94E00}a:hover{color:#9E3D00}
.h1{font-size:60px;line-height:60px;font-weight:600;letter-spacing:-0.035em;text-wrap:balance}
.h2{font-size:48px;line-height:48px;font-weight:600;letter-spacing:-0.03em;text-wrap:balance}
.h3{font-size:36px;line-height:40px;font-weight:600;letter-spacing:-0.025em;text-wrap:balance}
.h5{font-size:24px;line-height:32px;font-weight:600;letter-spacing:-0.015em;text-wrap:balance}
.grad{background:linear-gradient(90deg,#000000,#666666);-webkit-background-clip:text;background-clip:text;color:transparent}
.btn{transition:transform 300ms cubic-bezier(0.22,1,0.36,1),background-color 300ms cubic-bezier(0.22,1,0.36,1)}.btn:active{transform:scale(0.98)}
.mv{animation-timing-function:cubic-bezier(0.22,1,0.36,1)}"""

REDUCE = '@media (prefers-reduced-motion: reduce){.mv,.mq,.drive,.hp,.w,.qrl,.ql,.bar,.flo{animation:none!important}}'


def doc(title, body, css='', props='{}', logic='renderVals() { return {}; }', w=1440, h=1000):
    import json
    p = json.loads(props); p['$preview'] = {'width': w, 'height': h}
    pj = json.dumps(p).replace("'", '&#39;')
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
{FONTS}
<style>
{BASE_CSS}
{css}
{REDUCE}
</style>
</helmet>
{body}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{pj}'>
class Component extends DCLogic {{
  {logic}
}}
</script>
</body>
</html>
'''


def wrap(inner, bg='#FFFFFF'):
    return f'<div style="font-family: \'Manrope\', system-ui, sans-serif; color: {INK}; background: {bg}; width: 100%; overflow: hidden">\n{inner}\n</div>'


def header(active):
    return f'<dc-import name="Header" active="{active}" hint-size="100%,152px"></dc-import>'


def footer():
    return '<dc-import name="Footer" hint-size="100%,640px"></dc-import>'


def btn(label, href='https://merus.expo.app', kind='primary', size='md', icon=None):
    bg, fg, bd = {'primary': (ORANGE, '#FFFFFF', ORANGE), 'navy': (NAVY, '#FFFFFF', NAVY), 'light': ('#FFFFFF', NAVY, LINE), 'ghost': ('transparent', '#FFFFFF', '#3A5373')}[kind]
    fs = '16px; line-height: 24px' if size == 'md' else '14px; line-height: 20px'
    pad = '12px 16px' if size == 'md' else '8px 12px'
    i = ic(icon, 20 if size == 'md' else 16, fg) if icon else ''
    return f'<a class="btn" href="{href}" style="display: inline-flex; align-items: center; gap: 8px; padding: {pad}; border-radius: 12px; background: {bg}; color: {fg}; border: 1px solid {bd}; text-decoration: none; font-size: {fs}; font-weight: 600">{i}{label}</a>'


def store(kind, dark=True):
    bg, fg, sub = ('#000000', '#FFFFFF', '#C9CED6') if dark else ('#FFFFFF', '#000000', '#4A5A6C')
    border = '#000000' if dark else LINE
    if kind == 'ios':
        g = ic('apple-logo', 24, fg); t1, t2, href = 'Download on the', 'App Store', '#app-store'
    else:
        g = ic('google-play-logo', 24, fg); t1, t2, href = 'Get it on', 'Google Play', '#google-play'
    return f'<a class="btn" href="{href}" style="display: inline-flex; align-items: center; gap: 12px; padding: 8px 16px 8px 12px; border-radius: 12px; background: {bg}; border: 1px solid {border}; color: {fg}; text-decoration: none">{g}<span style="display: flex; flex-direction: column"><span style="font-size: 12px; line-height: 16px; font-weight: 500; color: {sub}">{t1}</span><span style="font-size: 18px; line-height: 20px; font-weight: 600">{t2}</span></span></a>'


def phone(img, w=280, alt='MERUS app screen', h=None):
    sw = w - 16
    sh = h if h else int(sw * 1774 / 964)
    return f'<div style="width: {w}px; height: {sh + 8}px; overflow: hidden; border-radius: 48px 48px 0 0; background: #0B0F14; padding: 8px 8px 0; box-sizing: border-box; box-shadow: 0 24px 48px rgba(4,31,60,0.18)"><img src="{img}" alt="{alt}" style="display: block; width: {sw}px; height: {sh}px; object-fit: cover; object-position: top; border-radius: 40px 40px 0 0"></div>'


def eyebrow(text, dark=False):
    c = '#FFB27D' if dark else '#C94E00'
    return f'<p style="margin: 0 0 16px; font-size: 14px; line-height: 20px; font-weight: 600; color: {c}">{text}</p>'


def faq(items, dark=False):
    out = []
    for q, a in items:
        out.append(f'<details style="border-bottom: 1px solid {LINE}; padding: 24px 0"><summary style="cursor: pointer; list-style: none; display: flex; justify-content: space-between; gap: 16px; font-size: 18px; line-height: 28px; font-weight: 500">{q}{ic("plus", 20, INK)}</summary><p style="margin: 12px 0 0; font-size: 16px; line-height: 24px; color: {MUTED}; max-width: 680px; text-wrap: pretty">{a}</p></details>')
    return '\n'.join(out)


def section(inner, bg='#FFFFFF', pad='96px 40px', id=None, color=INK):
    i = f' id="{id}"' if id else ''
    return f'<section{i} style="background: {bg}; color: {color}; padding: {pad}"><div style="max-width: 1200px; margin: 0 auto">{inner}</div></section>'


def write(name, s):
    os.makedirs(OUT, exist_ok=True)
    open(f'{OUT}/{name}', 'w').write(s)
    print(name, len(s))

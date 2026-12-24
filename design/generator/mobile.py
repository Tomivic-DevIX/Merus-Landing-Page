src = open('pages.py').read()
exec(src[:src.index('# ===================== RIDE')])
hs = open('home.py').read()
exec(hs[hs.index('# ---------- wallet replica'):hs.index('# ---------- safety')].split("wallet = section(")[0])

MCSS = CSS + """
.mq{animation:mq 30s linear infinite}
@keyframes mq{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.drive{offset-rotate:0deg;offset-anchor:50% 100%;animation:dr 16s cubic-bezier(0.22,1,0.36,1) infinite}
@keyframes dr{from{offset-distance:0%}to{offset-distance:100%}}
.rise{animation:rise 500ms cubic-bezier(0.22,1,0.36,1) both}
@keyframes rise{from{transform:translateY(24px);opacity:0}to{transform:none;opacity:1}}
@media (prefers-reduced-motion: reduce){.rise{animation:none!important}}"""

strip = f'''<div style="height: 40px; background: {NAVY}; color: #FFFFFF; overflow: hidden; display: flex; align-items: center">
<div class="mq" style="display: flex; flex: none; white-space: nowrap; font-size: 12px; line-height: 16px">''' + ''.join(f'<span style="display: inline-flex; align-items: center; gap: 8px; padding: 0 24px">{ic("map-pin", 16, ORANGE)}<b style="font-weight: 600">{n}</b><span style="color: #9FB2C8">{s} · Rides and parcels</span></span>' for n, s in [('Ilorin', 'Kwara State'), ('Oyo', 'Oyo State')] * 4) + '</div></div>'

bar = f'''<div style="padding: 12px 12px 0"><div style="display: flex; align-items: center; justify-content: space-between; padding: 8px 8px 8px 16px; border-radius: 9999px; background: rgba(255,255,255,0.8); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); border: 1px solid rgba(4,31,60,0.08); box-shadow: 0 8px 24px rgba(4,31,60,0.08)">
<a href="Main.dc.html" style="display: flex; align-items: center; gap: 8px; color: {NAVY}; text-decoration: none"><img src="{B['logo']}" alt="" style="width: 32px; height: 20px; object-fit: contain"><span style="font-size: 18px; line-height: 28px; font-weight: 700">MERUS</span></a>
<div style="display: flex; gap: 8px"><a href="Language.dc.html" aria-label="Change language" style="height: 44px; padding: 0 12px; border-radius: 9999px; background: {SOFT}; display: flex; align-items: center; gap: 4px; color: {NAVY}; text-decoration: none; font-size: 14px; line-height: 20px; font-weight: 600">{ic("translate", 16, NAVY)}EN</a><a href="MobileMenu.dc.html" aria-label="Open menu" aria-expanded="false" style="width: 44px; height: 44px; border-radius: 9999px; background: {NAVY}; display: flex; align-items: center; justify-content: center">{ic("list", 20, "#FFFFFF")}</a></div>
</div></div>'''

S = lambda inner, bg='#FFFFFF', pad='64px 16px': f'<section style="background: {bg}; padding: {pad}">{inner}</section>'

hero = S(f'''<a href="Area.dc.html" style="display: inline-flex; align-items: center; gap: 8px; padding: 4px 12px 4px 8px; border-radius: 9999px; background: #FFFFFF; border: 1px solid {LINE}; color: {INK}; text-decoration: none; font-size: 12px; line-height: 16px; font-weight: 500"><span style="width: 8px; height: 8px; border-radius: 9999px; background: #1FA855"></span>Live now in Ilorin and Oyo State</a>
<h1 class="grad" style="margin: 16px 0 0; font-size: 48px; line-height: 48px; font-weight: 600; letter-spacing: -0.035em">Your city.<br>Your journey.<br>Connected.</h1>
<p style="margin: 16px 0 0; font-size: 16px; line-height: 24px; color: {MUTED}">Book a car or a bike, send a parcel and pay from one wallet. See the price before you book.</p>
<a class="btn" href="https://merus.expo.app" style="margin-top: 24px; display: flex; justify-content: center; align-items: center; gap: 8px; padding: 12px 16px; border-radius: 12px; background: {ORANGE}; color: #FFFFFF; text-decoration: none; font-size: 16px; line-height: 24px; font-weight: 600">{ic("car", 20, "#FFFFFF")}Book a ride on the web</a>
<div style="margin-top: 12px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px">{store("ios")}{store("android")}</div>
<div style="margin-top: 32px; position: relative; height: 440px; border-radius: 24px; overflow: hidden">{photo(B['street'], 'A car and a rider on a street in Ilorin')}<div style="position: absolute; left: 50%; margin-left: -110px; bottom: 0">{phone(B['home'], 220, 'The MERUS home screen')}</div></div>''', bg=SOFT, pad='32px 16px 48px')

mp = S(f'''{eyebrow("Live tracking")}<h2 style="margin: 0; font-size: 36px; line-height: 40px; font-weight: 600; letter-spacing: -0.025em">Follow every trip, street by street.</h2>
<div style="margin-top: 24px; position: relative; height: 360px; border-radius: 24px; overflow: hidden; background: #E8EBEF; perspective: 900px">
<div style="position: absolute; left: 50%; top: 50%; width: 1800px; height: 1100px; margin: -550px 0 0 -900px; transform: translate(-120px, 60px) scale(0.42) rotateX(48deg) rotateZ(-8deg); transform-style: preserve-3d">
<img src="{B['route']}" alt="Map of central Ilorin with a dotted route" style="position: absolute; inset: 0; width: 1800px; height: 1100px">
<img class="drive" src="{B['car']}" alt="" style="position: absolute; left: 0; top: 0; width: 140px; height: 76px; offset-path: path('{ROUTE}'); offset-distance: 52%; transform: rotateX(-48deg); transform-origin: 50% 100%">
</div>
<div style="position: absolute; left: 12px; right: 12px; bottom: 12px; padding: 16px; border-radius: 16px; background: rgba(255,255,255,0.92)"><p style="margin: 0; font-size: 18px; line-height: 28px; font-weight: 600">Driver arriving in 3 min</p><p style="margin: 0; font-size: 14px; line-height: 20px; color: {MUTED}">Car · 1.2 km away on Ibrahim Taiwo Road</p></div>
</div>''')

chips = ''.join(f'<span style="flex: none; padding: 8px 16px; border-radius: 9999px; font-size: 14px; line-height: 20px; font-weight: 600; background: {NAVY if k == 0 else SOFT}; color: {"#FFFFFF" if k == 0 else MUTED}">{t}</span>' for k, t in enumerate(['Ride', 'Send', 'Business', 'Drive']))
svc = S(f'''{eyebrow("What you can do")}<h2 style="margin: 0; font-size: 36px; line-height: 40px; font-weight: 600; letter-spacing: -0.025em">One app for every trip.</h2>
<div role="tablist" style="margin-top: 24px; display: flex; gap: 8px; overflow-x: auto">{chips}</div>
<div style="margin-top: 16px; border-radius: 24px; background: {SOFT}; overflow: hidden"><div style="padding: 24px"><p style="margin: 0; font-size: 24px; line-height: 32px; font-weight: 600">A car or a bike, priced before you book.</p><p style="margin: 8px 0 0; font-size: 16px; line-height: 24px; color: {MUTED}">Home and Work in one tap, a live map and a receipt for every trip.</p></div><div style="display: flex; justify-content: center; height: 300px; overflow: hidden">{phone(B['confirm'], 220)}</div></div>''')

wal = S(f'''{eyebrow("Wallet")}<h2 style="margin: 0; font-size: 36px; line-height: 40px; font-weight: 600; letter-spacing: -0.025em">Your money, in one wallet.</h2>
<p style="margin: 16px 0 0; display: flex; align-items: center; gap: 8px; font-size: 12px; line-height: 16px; color: {MUTED}">{ic("eye", 16, MUTED)}Tap your wallet to see your cards</p>
<div style="margin-top: 16px; height: 216px; position: relative"><div style="position: absolute; left: 50%; top: 0; margin-left: -210px; transform: scale(0.83); transform-origin: top center">{wallet_closed.replace('onClick="{{ toggleWallet }}"', '')}</div></div>''', bg=SOFT)

fab_bar = f'''<div style="position: fixed; left: 0; right: 0; bottom: 0; z-index: 20; padding: 12px 16px 16px; background: rgba(255,255,255,0.9); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); border-top: 1px solid {LINE}; display: flex; gap: 8px; align-items: center">
<a class="btn" href="Prices.dc.html" style="flex: 1; display: flex; justify-content: center; padding: 12px 16px; border-radius: 12px; background: {NAVY}; color: #FFFFFF; text-decoration: none; font-size: 16px; line-height: 24px; font-weight: 600">See prices</a>
<a href="Menu.dc.html" aria-label="Quick actions" style="width: 48px; height: 48px; border-radius: 9999px; background: {ORANGE}; display: flex; align-items: center; justify-content: center">{ic("plus", 24, "#FFFFFF")}</a>
</div>'''

body = f'''<div style="width: 390px; min-height: 2900px; position: relative; font-family: 'Manrope', system-ui, sans-serif; color: {INK}; background: {SOFT}; overflow: hidden">
<div style="position: sticky; top: 0; z-index: 10">{strip}{bar}</div>
<main id="main">{hero}{mp}{svc}{wal}<div style="height: 96px"></div></main>
{fab_bar}
</div>'''
write('Mobile.dc.html', doc('MERUS home on a phone', body, MCSS, w=390, h=2900))

links = ['Ride', 'Send', 'Business', 'Drive', 'Prices', 'About']
items = ''.join(f'<a class="rise" href="{l}.dc.html" style="display: flex; justify-content: space-between; align-items: center; padding: 16px 0; border-bottom: 1px solid {LINE}; color: {INK}; text-decoration: none; font-size: 30px; line-height: 36px; font-weight: 600; letter-spacing: -0.02em; animation-delay: {k * 60}ms">{l}</a>' for k, l in enumerate(links))
mm = f'''<div style="width: 390px; height: 844px; position: relative; font-family: 'Manrope', system-ui, sans-serif; color: {INK}; background: rgba(245,246,248,0.96); backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px); display: flex; flex-direction: column">
<div style="padding: 12px 12px 0"><div style="display: flex; align-items: center; justify-content: space-between; padding: 8px 8px 8px 16px; border-radius: 9999px; background: #FFFFFF; border: 1px solid rgba(4,31,60,0.08)">
<a href="Main.dc.html" style="display: flex; align-items: center; gap: 8px; color: {NAVY}; text-decoration: none"><img src="{B['logo']}" alt="" style="width: 32px; height: 20px; object-fit: contain"><span style="font-size: 18px; line-height: 28px; font-weight: 700">MERUS</span></a>
<a href="Mobile.dc.html" aria-label="Close menu" aria-expanded="true" style="width: 44px; height: 44px; border-radius: 9999px; background: {NAVY}; display: flex; align-items: center; justify-content: center">{ic("x", 20, "#FFFFFF")}</a>
</div></div>
<nav aria-label="Main" style="padding: 24px 24px 0">{items}</nav>
<div class="rise" style="margin-top: auto; padding: 24px; display: flex; flex-direction: column; gap: 12px; animation-delay: 360ms">
<a href="Language.dc.html" style="display: flex; align-items: center; justify-content: space-between; padding: 12px 16px; border-radius: 12px; background: #FFFFFF; color: {INK}; text-decoration: none; font-size: 16px; line-height: 24px; font-weight: 500"><span style="display: flex; align-items: center; gap: 8px">{ic("translate", 20, NAVY)}Language</span><span style="color: {MUTED}">English</span></a>
<a class="btn" href="https://merus.expo.app" style="display: flex; justify-content: center; padding: 12px 16px; border-radius: 12px; background: {ORANGE}; color: #FFFFFF; text-decoration: none; font-size: 16px; line-height: 24px; font-weight: 600">Open web app</a>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px">{store("ios")}{store("android")}</div>
</div>
</div>'''
write('MobileMenu.dc.html', doc('MERUS phone menu', mm, MCSS, w=390, h=844))

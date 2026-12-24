from kit import *

css = """.drive{offset-rotate:0deg;offset-anchor:50% 100%;animation:dr 16s cubic-bezier(0.22,1,0.36,1) infinite}
@keyframes dr{from{offset-distance:0%}to{offset-distance:100%}}
.flo{animation:flo 6s cubic-bezier(0.22,1,0.36,1) infinite alternate}
@keyframes flo{from{transform:translateY(8px)}to{transform:translateY(-8px)}}
.bar{animation:bar 16s cubic-bezier(0.22,1,0.36,1) infinite}
@keyframes bar{from{transform:scaleX(0.04)}to{transform:scaleX(1)}}
.w{animation:w 800ms cubic-bezier(0.22,1,0.36,1) both}
@keyframes w{from{color:rgba(11,27,46,0.28)}to{color:#0B1B2E}}
.qrl{animation-duration:16s;animation-iteration-count:infinite;animation-timing-function:cubic-bezier(0.22,1,0.36,1)}
@keyframes qscan{0%{clip-path:inset(0 0 100% 0);opacity:1}18%{clip-path:inset(0 0 0 0);opacity:1}25%{opacity:1}25.5%,100%{opacity:0}}
@keyframes qrip{0%{clip-path:circle(0% at 50% 50%);opacity:1}18%{clip-path:circle(75% at 50% 50%);opacity:1}25%{opacity:1}25.5%,100%{opacity:0}}
@keyframes qswarm{0%{transform:translateY(48px) scale(0.6);filter:blur(8px);opacity:0}18%{transform:none;filter:blur(0);opacity:1}25%{opacity:1}25.5%,100%{opacity:0}}
@keyframes qsmoke{0%{transform:translateY(16px);filter:blur(16px);opacity:0}18%{transform:none;filter:blur(0);opacity:1}25%{opacity:1}25.5%,100%{opacity:0}}
.ql{animation:ql 16s cubic-bezier(0.22,1,0.36,1) infinite}
@keyframes ql{0%,24%{background:#041F3C;color:#FFFFFF}25%,100%{background:transparent;color:#4A5A6C}}"""

# ---------- hero
hero = f'''<section style="background: {SOFT}; padding: 48px 40px 96px">
<div style="max-width: 1200px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 48px; align-items: center">
<div style="flex: 1 1 480px; min-width: 0">
<a href="Area.dc.html" style="display: inline-flex; align-items: center; gap: 8px; padding: 4px 12px 4px 8px; border-radius: 9999px; background: #FFFFFF; border: 1px solid {LINE}; text-decoration: none; color: {INK}; font-size: 14px; line-height: 20px; font-weight: 500"><span style="width: 8px; height: 8px; border-radius: 9999px; background: #1FA855"></span>Live now in Ilorin and Oyo State</a>
<h1 class="h1 grad" style="margin: 24px 0 0; max-width: 680px">Your city. Your journey.<br>Connected.</h1>
<p style="margin: 24px 0 0; max-width: 680px; font-size: 18px; line-height: 28px; font-weight: 500; color: {MUTED}; text-wrap: pretty">Book a car or a bike, send a parcel to anyone and pay from one wallet. You see the price before you book, then watch the trip move on a live map.</p>
<div style="margin-top: 32px">{btn("Book a ride on the web", icon="car")}</div>
<div style="margin-top: 24px; display: flex; gap: 12px; flex-wrap: wrap; align-items: center">{store("ios")}{store("android")}<a href="Prices.dc.html" style="margin-left: 8px; font-size: 14px; line-height: 20px; font-weight: 600; color: {NAVY}">See prices</a></div>
</div>
<div style="flex: 1 1 520px; min-width: 0; position: relative; height: 600px; border-radius: 24px; overflow: hidden; background: #DCE6EF">
<img src="{B['street']}" alt="A car and a delivery rider on a sunny street in Ilorin" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover">
<div style="position: absolute; right: 32px; bottom: 0">{phone(B['home'], 248, 'The MERUS home screen with a live map')}</div>
<div class="flo mv" style="position: absolute; left: 24px; top: 24px; width: 272px; padding: 16px; border-radius: 16px; background: rgba(255,255,255,0.86); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); box-shadow: 0 16px 32px rgba(4,31,60,0.16)">
<div style="display: flex; align-items: center; gap: 8px"><img src="{B['logo']}" alt="" style="width: 24px; height: 16px; object-fit: contain"><span style="font-size: 12px; line-height: 16px; font-weight: 500; color: {MUTED}">Live trip</span></div>
<p style="margin: 8px 0 0; font-size: 18px; line-height: 28px; font-weight: 600">Driver arriving in 3 min</p>
<p style="margin: 0 0 12px; font-size: 14px; line-height: 20px; color: {MUTED}">Ibrahim Taiwo Road</p>
<div style="height: 4px; border-radius: 9999px; background: {LINE}; overflow: hidden"><div class="bar" style="height: 4px; width: 100%; background: {ORANGE}; transform-origin: left; transform: scaleX(0.6)"></div></div>
</div>
<div class="flo mv" style="position: absolute; left: 24px; bottom: 24px; display: flex; align-items: center; gap: 12px; padding: 12px 16px 12px 12px; border-radius: 16px; background: {NAVY}; color: #FFFFFF; animation-delay: -3s">
<span style="width: 40px; height: 40px; border-radius: 12px; background: #123A63; display: flex; align-items: center; justify-content: center">{ic("wallet", 20, "#FFFFFF")}</span>
<span><span style="display: block; font-size: 12px; line-height: 16px; color: #9FB2C8">Paid from wallet</span><span style="display: block; font-size: 16px; line-height: 24px; font-weight: 600; font-family: 'Geist Mono', monospace">₦2,658.90</span></span>
</div>
</div>
</div>
</section>'''

# ---------- live map
pin = lambda src, x, y: f'<img src="{src}" alt="" style="position: absolute; left: {x - 22}px; top: {y - 52}px; width: 44px; height: 52px; transform: rotateX(-50deg); transform-origin: 50% 100%">'
maps = f'''<section style="background: #FFFFFF; padding: 96px 40px">
<div style="max-width: 1200px; margin: 0 auto">
<div style="display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; flex-wrap: wrap">
<div>{eyebrow("Live tracking")}<h2 class="h2" style="margin: 0; max-width: 680px">Follow every trip,<br>street by street.</h2></div>
<p style="margin: 0; max-width: 440px; font-size: 16px; line-height: 24px; color: {MUTED}; text-wrap: pretty">This is Ilorin on Google Maps. The car follows a real route from Stadium Road to Sabo Line, the same way your driver moves in the app.</p>
</div>
<div style="margin-top: 48px; position: relative; height: 640px; border-radius: 24px; overflow: hidden; background: #E8EBEF; perspective: 1400px">
<div style="position: absolute; left: 50%; top: 50%; width: 1800px; height: 1100px; margin: -550px 0 0 -900px; transform: translateY(40px) scale(0.8) rotateX(50deg) rotateZ(-8deg); transform-style: preserve-3d">
<img src="{B['route']}" alt="Map of central Ilorin with a dotted route" style="position: absolute; inset: 0; width: 1800px; height: 1100px">
{pin(B['pin_a'], 398, 958)}
{pin(B['pin_b'], 1334, 68)}
<sc-if value="{{{{ isRide }}}}" hint-placeholder-val="{{{{ true }}}}">
<img class="drive" src="{B['car']}" alt="" style="position: absolute; left: 0; top: 0; width: 120px; height: 64px; offset-path: path('{ROUTE}'); offset-distance: 52%; transform: rotateX(-50deg); transform-origin: 50% 100%">
<img class="drive" src="{B['bike']}" alt="" style="position: absolute; left: 0; top: 0; width: 52px; height: 64px; offset-path: path('{SIDE}'); offset-distance: 30%; transform: rotateX(-50deg); transform-origin: 50% 100%; animation-duration: 11s">
</sc-if>
<sc-if value="{{{{ isParcel }}}}" hint-placeholder-val="{{{{ false }}}}">
<img class="drive" src="{B['bike']}" alt="" style="position: absolute; left: 0; top: 0; width: 60px; height: 74px; offset-path: path('{ROUTE}'); offset-distance: 52%; transform: rotateX(-50deg); transform-origin: 50% 100%">
<img class="drive" src="{B['car']}" alt="" style="position: absolute; left: 0; top: 0; width: 100px; height: 54px; offset-path: path('{SIDE}'); offset-distance: 30%; transform: rotateX(-50deg); transform-origin: 50% 100%; animation-duration: 11s">
</sc-if>
</div>
<div style="position: absolute; left: 24px; top: 24px; width: 320px; padding: 24px; border-radius: 16px; background: rgba(255,255,255,0.9); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); box-shadow: 0 16px 32px rgba(4,31,60,0.12)">
<p style="margin: 0; font-size: 14px; line-height: 20px; font-weight: 500; color: {MUTED}">Show me</p>
<div role="group" aria-label="Trip type" style="margin-top: 8px; display: flex; gap: 4px; padding: 4px; border-radius: 12px; background: #EEF1F5">
<button type="button" onClick="{{{{ showRide }}}}" aria-pressed="{{{{ isRide }}}}" style="flex: 1; border: 0; cursor: pointer; padding: 8px 12px; border-radius: 8px; font-family: inherit; font-size: 14px; line-height: 20px; font-weight: 600; background: {{{{ rideBg }}}}; color: {{{{ rideFg }}}}">A ride</button>
<button type="button" onClick="{{{{ showParcel }}}}" aria-pressed="{{{{ isParcel }}}}" style="flex: 1; border: 0; cursor: pointer; padding: 8px 12px; border-radius: 8px; font-family: inherit; font-size: 14px; line-height: 20px; font-weight: 600; background: {{{{ parcelBg }}}}; color: {{{{ parcelFg }}}}">A parcel</button>
</div>
<p style="margin: 24px 0 0; font-size: 24px; line-height: 32px; font-weight: 600">{{{{ eta }}}}</p>
<p style="margin: 4px 0 16px; font-size: 14px; line-height: 20px; color: {MUTED}">{{{{ etaNote }}}}</p>
<div style="height: 4px; border-radius: 9999px; background: {LINE}; overflow: hidden"><div class="bar" style="height: 4px; width: 100%; background: {ORANGE}; transform-origin: left; transform: scaleX(0.52)"></div></div>
<p style="margin: 16px 0 0; display: flex; align-items: center; gap: 8px; font-size: 12px; line-height: 16px; color: {MUTED}"><span style="width: 8px; height: 8px; border-radius: 9999px; background: #1FA855"></span>Location updated just now</p>
</div>
<p style="position: absolute; right: 24px; bottom: 24px; margin: 0; padding: 8px 12px; border-radius: 9999px; background: rgba(255,255,255,0.9); font-size: 12px; line-height: 16px; color: {MUTED}">Map data ©2026 Google</p>
</div>
</div>
</section>'''

# ---------- tagline reveal
words = "Get across town, or get a parcel home. No cash, no guessing, no waiting on the roadside.".split()
spans = ' '.join(f'<span class="w" style="color: {INK}; animation-delay: {i * 120}ms">{w}</span>' for i, w in enumerate(words))
tagline = section(f'<p class="h1" style="margin: 0 auto; max-width: 680px; text-align: center">{spans}</p>', bg=SOFT, pad='128px 40px')

# ---------- morphing tabs
panels = {
 'ride': ('Ride', 'A car or a bike, priced before you book.', [('Fare up front', 'the full price shows before you confirm.'), ('Home and Work in one tap', 'save the places you go most.'), ('Receipts for every trip', 'find them any time in your activity.')], ('Book a ride on the web', 'https://merus.expo.app'), f'<div style="height: 100%; background: {SOFT}; display: flex; justify-content: center; align-items: flex-end; padding-top: 40px">{phone(B["confirm"], 264, "The MERUS route screen from pickup to destination")}</div>'),
 'send': ('Send', 'Send a parcel to anyone in town.', [('Up to 80 kg', '15 kg by bike, 80 kg by car.'), ('Pick from your contacts', 'choose who receives it in two taps.'), ('Handover with a code', 'the parcel changes hands only when the code matches.')], ('Send a parcel', 'Send.dc.html'), f'<div style="position: relative; height: 100%"><img src="{B["handover"]}" alt="A rider hands a parcel to a customer at her front door" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover"></div>'),
 'business': ('Business', 'Deliveries for shops and brands.', [('Many drops, one run', 'group orders and track each stop.'), ('Your team inside', 'staff can book and follow deliveries.'), ('A Business API', 'sign up and manage your business in code today.')], ('See MERUS for business', 'Business.dc.html'), f'<div style="position: relative; height: 100%"><img src="{B["business"]}" alt="A shop owner packing an order into a box" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover"></div>'),
 'drive': ('Drive', 'Earn on your own time.', [('Requests near you', 'trips and parcels come to your phone.'), ('Daily goals', 'set a target and watch your earnings grow.'), ('Withdraw to your bank', 'move your earnings out when you want.')], ('Start driving', 'Drive.dc.html'), f'<div style="position: relative; height: 100%"><img src="{B["rider"]}" alt="A MERUS rider standing beside his motorbike" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 20%"></div>'),
}
pan = ''
for key, (tab, title, bullets, cta, media) in panels.items():
    bl = ''.join(f'<li style="display: flex; gap: 12px; font-size: 16px; line-height: 24px; color: {MUTED}">{ic("check", 20, ORANGE)}<span><b style="font-weight: 600; color: {INK}">{a}</b>, {b}</span></li>' for a, b in bullets)
    pan += f'''<sc-if value="{{{{ t_{key} }}}}" hint-placeholder-val="{{{{ {'true' if key == 'ride' else 'false'} }}}}">
<div style="display: flex; flex-wrap: wrap; min-height: 520px">
<div style="flex: 1 1 400px; min-width: 0; padding: 48px; box-sizing: border-box; display: flex; flex-direction: column; justify-content: center">
<h3 class="h3" style="margin: 0">{title}</h3>
<ul style="margin: 32px 0 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 16px">{bl}</ul>
<div style="margin-top: 40px">{btn(cta[0], cta[1], kind="navy")}</div>
</div>
<div style="flex: 1 1 440px; min-width: 0; min-height: 520px">{media}</div>
</div>
</sc-if>'''

tabs = section(f'''<div style="text-align: center">{eyebrow("What you can do")}<h2 class="h2" style="margin: 0 auto; max-width: 680px">One app for every trip you take.</h2></div>
<div style="margin-top: 48px; border-radius: 24px; background: #E9EDF2; padding: 8px">
<div role="tablist" aria-label="MERUS services" style="display: flex; gap: 4px; padding: 0 8px">
<sc-for list="{{{{ tabs }}}}" as="t" hint-placeholder-count="4">
<button type="button" role="tab" aria-selected="{{{{ t.on }}}}" onClick="{{{{ t.pick }}}}" style="position: relative; border: 0; cursor: pointer; font-family: inherit; display: flex; align-items: center; gap: 8px; padding: 12px 24px; border-radius: 16px 16px 0 0; font-size: 16px; line-height: 24px; font-weight: 600; background: {{{{ t.bg }}}}; color: {{{{ t.fg }}}}; transition: background-color 300ms cubic-bezier(0.22,1,0.36,1)">{{{{ t.label }}}}
<sc-if value="{{{{ t.on }}}}" hint-placeholder-val="{{{{ false }}}}"><span aria-hidden="true" style="position: absolute; left: -16px; bottom: 0; width: 16px; height: 16px; border-bottom-right-radius: 16px; box-shadow: 4px 4px 0 4px #FFFFFF"></span><span aria-hidden="true" style="position: absolute; right: -16px; bottom: 0; width: 16px; height: 16px; border-bottom-left-radius: 16px; box-shadow: -4px 4px 0 4px #FFFFFF"></span></sc-if>
</button>
</sc-for>
</div>
<div role="tabpanel" style="background: #FFFFFF; border-radius: 16px; overflow: hidden">{pan}</div>
</div>''')

# ---------- how it works
steps = [('1', 'Tell us where you are going', 'Search, pick Home or Work, or drop a pin on the map.', B['home']), ('2', 'Check the route', 'See the pickup, the destination and the way there.', B['confirm']), ('3', 'Pick a ride, see the price', 'Choose a car or a bike and confirm the fare.', B['choose'])]
cards = ''.join(f'''<div style="border-radius: 24px; background: {SOFT}; padding: 32px 32px 0; overflow: hidden; display: flex; flex-direction: column; gap: 32px">
<div><span style="display: inline-flex; width: 32px; height: 32px; align-items: center; justify-content: center; border-radius: 9999px; background: {NAVY}; color: #FFFFFF; font-size: 14px; line-height: 20px; font-weight: 600; font-family: 'Geist Mono', monospace">{n}</span><p style="margin: 16px 0 0; font-size: 20px; line-height: 28px; font-weight: 500">{t}</p><p style="margin: 8px 0 0; font-size: 16px; line-height: 24px; color: {MUTED}">{d}</p></div>
<div style="display: flex; justify-content: center; height: 400px; overflow: hidden; align-items: flex-start">{phone(img, 264, t)}</div>
</div>''' for n, t, d, img in steps)
how = section(f'''<div style="display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; flex-wrap: wrap">{'<div>' + eyebrow("How it works") + '<h2 class="h2" style="margin: 0; max-width: 680px">Booked in three taps.</h2></div>'}<p style="margin: 0; max-width: 400px; font-size: 16px; line-height: 24px; color: {MUTED}">These are real screens from the MERUS app.</p></div>
<div style="margin-top: 48px; display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 24px">{cards}</div>''')

# ---------- wallet replica (from card-art.tsx)
P1 = 'M1 27C19 9 47 1 75 1H132C168 1 176 26 210 26S252 1 288 1H345C373 1 401 9 419 27V155Q419 175 399 175H21Q1 175 1 155Z'
P2 = 'M10 36C28 18 56 10 84 10H132C168 10 176 35 210 35S252 10 288 10H336C364 10 392 18 410 36V146Q410 166 390 166H30Q10 166 10 146Z'
Q1 = 'M1 27C19 9 47 1 75 1H114C150 1 158 26 192 26S234 1 270 1H309C337 1 365 9 383 27V159Q383 179 363 179H21Q1 179 1 159Z'
Q2 = 'M10 36C28 18 56 10 84 10H114C150 10 158 35 192 35S234 10 270 10H300C328 10 356 18 374 36V150Q374 170 354 170H30Q10 170 10 150Z'
defs = '<defs><linearGradient id="pk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0D2E55"/><stop offset="1" stop-color="#041B36"/></linearGradient></defs>'
lining = f'''<div style="width: 384px; height: 242px; border-radius: 22px; background: linear-gradient(135deg,#FF8A3D,#F66001 50%,#D95300); padding: 14px 20px; box-sizing: border-box; color: #FFFFFF">
<div style="display: flex; justify-content: space-between; align-items: flex-start"><div><div style="display: flex; align-items: center; gap: 8px"><span style="font-size: 20px; line-height: 28px; font-weight: 700">MERUS</span><span style="width: 9px; height: 9px; background: #FFFFFF; border-radius: 2px; transform: rotate(45deg)"></span></div><p style="margin: 0; font-size: 12px; line-height: 16px; font-weight: 500; letter-spacing: 2.4px; color: rgba(255,255,255,0.8)">TOLU ADEYEMI</p></div><span style="padding: 2px 12px; border-radius: 9999px; background: rgba(255,255,255,0.2); font-size: 12px; line-height: 16px; font-weight: 600">Wallet</span></div>
</div>'''
eye = ic('eye', 16, 'rgba(255,255,255,0.6)')
wallet_closed = f'''<div style="position: relative; width: 420px; height: 258px">
<div style="position: absolute; left: 42px; top: 8px; width: 336px; height: 24px; border-radius: 14px; background: #5B7192"></div>
<button type="button" onClick="{{{{ toggleWallet }}}}" aria-label="Open wallet to see your cards" aria-expanded="false" style="position: absolute; left: 18px; top: 16px; border: 0; padding: 0; background: none; cursor: pointer; font-family: inherit; text-align: left">{lining}</button>
<div style="position: absolute; left: 0; top: 82px; width: 420px; height: 176px">
<svg width="420" height="176" style="position: absolute; inset: 0" aria-hidden="true">{defs}<path d="{P1}" fill="url(#pk)" stroke="#FFFFFF" stroke-opacity="0.12"/><path d="{P2}" fill="none" stroke="#FFFFFF" stroke-opacity="0.32" stroke-width="1.2" stroke-dasharray="6 5"/></svg>
<div style="position: absolute; left: 0; right: 0; top: 38px; text-align: center; color: #FFFFFF"><p style="margin: 0; display: inline-flex; align-items: center; gap: 8px; font-size: 14px; line-height: 20px; font-weight: 500; color: rgba(255,255,255,0.6)">Total balance{eye}</p><p style="margin: 0; font-size: 30px; line-height: 36px; font-weight: 700">₦48,250.75</p></div>
<div style="position: absolute; left: 22px; right: 22px; bottom: 18px; display: flex; gap: 10px"><span style="flex: 1; height: 46px; border-radius: 9999px; background: {ORANGE}; color: #FFFFFF; display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 14px; line-height: 20px; font-weight: 600">{ic("plus", 16, "#FFFFFF")}Add money</span><span style="flex: 1; height: 46px; border-radius: 9999px; border: 1px solid rgba(255,255,255,0.2); background: rgba(255,255,255,0.12); color: #FFFFFF; display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 14px; line-height: 20px; font-weight: 600">{ic("credit-card", 16, "#FFFFFF")}Withdraw</span></div>
</div>
</div>'''
rings = ''.join(f'<circle cx="-20" cy="-28" r="{72 + i * 24}" fill="none" stroke="#FFFFFF" stroke-opacity="{0.3 - i * 0.009:.3f}" stroke-width="1.5"/>' for i in range(18))
bank = f'''<div style="position: relative; flex: none; width: 384px; height: 242px; border-radius: 18px; overflow: hidden; background: linear-gradient(135deg,#565B64,#2C3038 48%,#15171B); color: #FFFFFF; transform: scale(0.92); opacity: 0.9">
<svg width="384" height="242" viewBox="0 0 640 404" preserveAspectRatio="none" style="position: absolute; inset: 0" aria-hidden="true">{rings}</svg>
<div style="position: relative; height: 100%; padding: 20px; box-sizing: border-box; display: flex; flex-direction: column; justify-content: space-between">
<div style="display: flex; justify-content: space-between"><span style="font-size: 20px; line-height: 28px; font-weight: 700">VISA</span><span style="width: 42px; height: 40px; border-radius: 8px; background: #D9D6CF; border: 1px solid rgba(0,0,0,0.3)"></span></div>
<p style="margin: 0; font-size: 18px; line-height: 28px; letter-spacing: 3px; font-family: 'Geist Mono', monospace">•••• •••• •••• 4821</p>
<div style="display: flex; justify-content: space-between; align-items: flex-end"><span style="font-size: 12px; line-height: 16px; letter-spacing: 2.4px; color: rgba(255,255,255,0.7)">TOLU ADEYEMI</span><span style="text-align: right"><span style="display: block; font-size: 12px; line-height: 16px; letter-spacing: 2.4px; color: rgba(255,255,255,0.5)">EXPIRY</span><span style="font-size: 14px; line-height: 20px">08/29</span></span></div>
</div></div>'''
wallet_open = f'''<div style="position: relative; width: 420px; height: 394px; overflow: visible">
<div style="position: absolute; left: 18px; top: 16px; display: flex; gap: 12px">
<button type="button" onClick="{{{{ toggleWallet }}}}" aria-label="Close wallet" aria-expanded="true" style="position: relative; flex: none; border: 0; padding: 0; background: none; cursor: pointer; font-family: inherit; text-align: left; border-radius: 22px; box-shadow: 0 16px 26px -14px rgba(4,31,60,0.6)">{lining}
<span style="position: absolute; left: 0; top: 62px; width: 384px; height: 180px; display: block">
<svg width="384" height="180" style="position: absolute; inset: 0" aria-hidden="true">{defs}<path d="{Q1}" fill="url(#pk)" stroke="#FFFFFF" stroke-opacity="0.12"/><path d="{Q2}" fill="none" stroke="#FFFFFF" stroke-opacity="0.32" stroke-width="1.2" stroke-dasharray="6 5"/></svg>
<span style="position: absolute; left: 0; right: 0; bottom: 16px; text-align: center; color: #FFFFFF"><span style="display: block; font-size: 12px; line-height: 16px; color: rgba(255,255,255,0.7)">Wallet balance</span><span style="display: block; font-size: 30px; line-height: 36px; font-weight: 700">₦48,250.75</span></span>
</span></button>
{bank}
</div>
<div style="position: absolute; left: 18px; width: 384px; top: 272px">
<div style="display: flex; justify-content: center; gap: 6px"><span style="width: 18px; height: 6px; border-radius: 9999px; background: {ORANGE}"></span><span style="width: 6px; height: 6px; border-radius: 9999px; background: #9AA6B4"></span><span style="width: 6px; height: 6px; border-radius: 9999px; background: #9AA6B4"></span></div>
<div style="display: flex; gap: 10px; margin-top: 14px"><span style="flex: 1; height: 46px; border-radius: 9999px; background: {ORANGE}; color: #FFFFFF; display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 14px; line-height: 20px; font-weight: 600">{ic("plus", 16, "#FFFFFF")}Add money</span><span style="flex: 1; height: 46px; border-radius: 9999px; border: 1px solid #D5DBE3; background: #FFFFFF; color: {NAVY}; display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 14px; line-height: 20px; font-weight: 600">{ic("credit-card", 16, NAVY)}Withdraw</span></div>
<p style="margin: 12px 0 0; text-align: center; font-size: 14px; line-height: 20px; color: {MUTED}">Swipe to see your payment cards</p>
</div>
</div>'''
tx = [('Refund', '16 Dec, 03:59', '+₦2,182.28', '#11733B', '#E3F5EA', 'plus'), ('Parcel payment', '16 Dec, 03:58', '−₦2,182.28', INK, '#FFF1E7', 'package'), ('Parcel payment', '16 Dec, 00:27', '−₦2,658.90', INK, '#FFF1E7', 'package'), ('Ride payment', '15 Dec, 19:42', '−₦1,947.35', INK, '#E8EEF6', 'car')]
txl = ''.join(f'<div style="display: flex; align-items: center; gap: 12px; padding: 12px 0; border-bottom: 1px solid {LINE}"><span style="width: 40px; height: 40px; border-radius: 9999px; background: {bg}; display: flex; align-items: center; justify-content: center">{ic(i, 20, ORANGE if i == "package" else (NAVY if i == "car" else "#11733B"))}</span><span style="flex: 1"><span style="display: block; font-size: 16px; line-height: 24px; font-weight: 500">{t}</span><span style="display: block; font-size: 12px; line-height: 16px; color: {MUTED}">{d}</span></span><span style="font-family: \'Geist Mono\', monospace; font-size: 14px; line-height: 20px; font-weight: 500; color: {c}">{a}</span></div>' for t, d, a, c, bg, i in tx)
wallet = section(f'''<div style="display: flex; flex-wrap: wrap; gap: 64px; align-items: center">
<div style="flex: 1 1 460px; min-width: 0; display: flex; flex-direction: column; align-items: center; gap: 16px">
<p style="margin: 0; display: flex; align-items: center; gap: 8px; font-size: 12px; line-height: 16px; font-weight: 500; color: {MUTED}">{ic("eye", 16, MUTED)}{{{{ walletHint }}}}</p>
<div style="min-height: 394px">
<sc-if value="{{{{ walletClosed }}}}" hint-placeholder-val="{{{{ true }}}}">{wallet_closed}</sc-if>
<sc-if value="{{{{ walletOpen }}}}" hint-placeholder-val="{{{{ false }}}}">{wallet_open}</sc-if>
</div>
</div>
<div style="flex: 1 1 440px; min-width: 0">
{eyebrow("Wallet")}<h2 class="h2" style="margin: 0">Your money,<br>in one wallet.</h2>
<p style="margin: 24px 0 0; font-size: 18px; line-height: 28px; color: {MUTED}; max-width: 480px">Top up once and pay for rides and parcels without cash. Every naira in and out has a receipt.</p>
<div style="margin-top: 32px; padding: 8px 24px; border-radius: 16px; background: #FFFFFF; border: 1px solid {LINE}">{txl}</div>
</div>
</div>''', bg=SOFT, id='wallet')

# ---------- safety
saf = [('seal-check', 'Checked riders', 'Every rider sends ID, vehicle papers and documents before going online.'), ('users', 'Trusted contacts', 'Share your trip so the people you choose can follow along.'), ('siren', 'SOS', 'Reach help in one tap from any trip screen.'), ('lock', 'Delivery code', 'A parcel changes hands only when the code matches.')]
safety = section(f'''<div style="display: flex; flex-wrap: wrap; gap: 48px; align-items: flex-start">
<div style="flex: 1 1 360px; min-width: 0">{eyebrow("Safety", True)}<h2 class="h2" style="margin: 0; color: #FFFFFF">Safety is part<br>of every trip.</h2><p style="margin: 24px 0 0; font-size: 16px; line-height: 24px; color: #C9D4E2; max-width: 400px">Built into the app for riders, drivers and customers, not added on after.</p></div>
<div style="flex: 2 1 560px; min-width: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px">''' + ''.join(f'<div style="border-radius: 16px; background: #0A2B50; padding: 24px"><span style="width: 48px; height: 48px; border-radius: 12px; background: #123A63; display: flex; align-items: center; justify-content: center">{ic(i, 24, "#FFB27D")}</span><p style="margin: 24px 0 0; font-size: 18px; line-height: 28px; font-weight: 500; color: #FFFFFF">{t}</p><p style="margin: 8px 0 0; font-size: 14px; line-height: 20px; color: #C9D4E2">{d}</p></div>' for i, t, d in saf) + '</div></div>', bg=NAVY, id='safety', color='#FFFFFF')

# ---------- QR
layers = [('qscan', '0s'), ('qrip', '4s'), ('qswarm', '8s'), ('qsmoke', '12s')]
qimgs = ''.join(f'<img class="qrl" src="{B["qr"]}" alt="{"QR code that opens the MERUS web app" if k == 0 else ""}" style="position: absolute; inset: 0; width: 264px; height: 264px; animation-name: {n}; animation-delay: {d}; opacity: {1 if k == 0 else 0}">' for k, (n, d) in enumerate(layers))
qlabels = ''.join(f'<span class="ql" style="padding: 4px 12px; border-radius: 9999px; font-size: 12px; line-height: 16px; font-weight: 600; color: {MUTED}; animation-delay: {d}">{n}</span>' for n, d in [('Scan', '0s'), ('Ripple', '4s'), ('Swarm', '8s'), ('Smoke', '12s')])
qr = section(f'''{eyebrow("Get the app")}<h2 class="h2" style="margin: 0">It is easier in the app.</h2>
<div style="margin-top: 48px; display: grid; grid-template-columns: repeat(auto-fit, minmax(440px, 1fr)); gap: 24px">
<div style="border-radius: 24px; border: 1px solid {LINE}; padding: 32px; display: flex; gap: 32px; align-items: center; flex-wrap: wrap">
<div style="display: flex; flex-direction: column; align-items: center; gap: 16px">
<div style="position: relative; width: 264px; height: 264px; border-radius: 24px; overflow: hidden; background: #FFFFFF; box-shadow: 0 1px 2px rgba(4,31,60,0.06), 0 16px 32px rgba(4,31,60,0.08)">{qimgs}<img src="{B["icon"]}" alt="" style="position: absolute; left: 108px; top: 108px; width: 48px; height: 48px; border-radius: 12px"></div>
<div aria-hidden="true" style="display: flex; gap: 4px; padding: 4px; border-radius: 9999px; background: {SOFT}">{qlabels}</div>
</div>
<div style="flex: 1 1 200px"><p style="margin: 0; font-size: 24px; line-height: 32px; font-weight: 600">Open MERUS on your phone</p><p style="margin: 8px 0 0; font-size: 16px; line-height: 24px; color: {MUTED}">Point your camera at the code. It opens the web app, with no download needed.</p></div>
</div>
<div style="border-radius: 24px; background: {SOFT}; padding: 32px; display: flex; flex-direction: column; justify-content: space-between; gap: 32px">
<div style="perspective: 600px"><img class="flo mv" src="{B["icon"]}" alt="MERUS app icon" style="width: 96px; height: 96px; border-radius: 24px; transform: rotateX(12deg) rotateY(-14deg); box-shadow: 2px 2px 0 #C94E00, 4px 4px 0 #A63F00, 24px 32px 40px rgba(4,31,60,0.24)"></div>
<div><p style="margin: 0; font-size: 24px; line-height: 32px; font-weight: 600">Download the app</p><p style="margin: 8px 0 0; font-size: 16px; line-height: 24px; color: {MUTED}">One app for riders, drivers and businesses, on iPhone and Android.</p></div>
<div style="display: flex; gap: 12px; flex-wrap: wrap">{store("ios")}{store("android")}</div>
</div>
</div>''')

# ---------- FAQ + final CTA
faqs = [('How do I pay for a trip?', 'From your MERUS wallet or a saved bank card. MERUS does not take cash, so you never need change.'),
        ('Will I know the price before I book?', 'Yes. The full fare shows on the booking screen before you confirm. See how we charge on the prices page.'),
        ('Where does MERUS work?', 'Ilorin in Kwara State and Oyo State today. Set a pickup in the app to check that your street is covered.'),
        ('How heavy can my parcel be?', 'Up to 15 kg by bike and up to 80 kg by car.'),
        ('How does the delivery code work?', 'The receiver gets a code. The rider hands over the parcel only after the receiver shares that code.'),
        ('Can I use MERUS without downloading it?', 'Yes. Open the web app in your browser and add it to your home screen.'),
        ('How do I become a driver or rider?', 'Sign up in the app, add your ID, vehicle and documents, and go online once you are approved.'),
        ('Can my business connect to MERUS?', 'Yes. Open a business account in the app, or build on the Business API, which covers sign up, log in and your business profile today.')]
faqsec = section(f'''<div style="display: flex; flex-wrap: wrap; gap: 48px">
<div style="flex: 1 1 320px">{eyebrow("Questions")}<h2 class="h2" style="margin: 0">Good to know<br>before you go.</h2></div>
<div style="flex: 2 1 560px; min-width: 0">{faq(faqs)}</div>
</div>''')

final = section(f'''<div style="border-radius: 24px; background: {SOFT}; padding: 80px 40px; text-align: center">
<h2 class="h2 grad" style="margin: 0 auto; max-width: 680px">Your city. Your journey.<br>Connected.</h2>
<p style="margin: 24px auto 0; max-width: 560px; font-size: 18px; line-height: 28px; color: {MUTED}">Free to download. You see the price before you book.</p>
<div style="margin-top: 32px">{btn("Book a ride on the web", icon="car")}</div>
<div style="margin-top: 24px; display: flex; gap: 12px; justify-content: center; flex-wrap: wrap">{store("ios")}{store("android")}</div>
</div>''', pad='0 40px 96px')

fab = f'<a href="Menu.dc.html" aria-label="Quick actions" style="position: fixed; right: 24px; bottom: 24px; z-index: 20; width: 56px; height: 56px; border-radius: 9999px; background: {ORANGE}; display: flex; align-items: center; justify-content: center; box-shadow: 0 16px 32px rgba(246,96,1,0.32)">{ic("plus", 24, "#FFFFFF")}</a>'

body = wrap('\n'.join([header('home'), '<main id="main">', hero, maps, tagline, tabs, how, wallet, safety, qr, faqsec, final, '</main>', footer(), fab]), bg=SOFT)

logic = '''renderVals() {
    const tab = this.state.tab ?? 'ride';
    const mode = this.state.mode ?? 'ride';
    const open = !!this.state.walletOpen;
    const labels = [['ride','Ride'],['send','Send'],['business','Business'],['drive','Drive']];
    const tabs = labels.map(([id, label]) => ({ label, on: id === tab, bg: id === tab ? '#FFFFFF' : 'transparent', fg: id === tab ? '#041F3C' : '#4A5A6C', pick: () => this.setState({ tab: id }) }));
    const ride = mode === 'ride';
    return {
      tabs, t_ride: tab === 'ride', t_send: tab === 'send', t_business: tab === 'business', t_drive: tab === 'drive',
      isRide: ride, isParcel: !ride,
      rideBg: ride ? '#FFFFFF' : 'transparent', rideFg: ride ? '#041F3C' : '#4A5A6C',
      parcelBg: ride ? 'transparent' : '#FFFFFF', parcelFg: ride ? '#4A5A6C' : '#041F3C',
      eta: ride ? 'Driver arriving in 3 min' : 'Parcel arriving in 9 min',
      etaNote: ride ? 'Car · 1.2 km away on Ibrahim Taiwo Road' : 'Bike · on Ibrahim Taiwo Road, 2.4 km to go',
      showRide: () => this.setState({ mode: 'ride' }), showParcel: () => this.setState({ mode: 'parcel' }),
      walletOpen: open, walletClosed: !open,
      walletHint: open ? 'Tap the wallet to close it' : 'Tap your wallet to see your cards',
      toggleWallet: () => this.setState({ walletOpen: !open })
    };
  }'''

write('Main.dc.html', doc('MERUS: rides and parcels in one app', body, css, logic=logic, h=8800))

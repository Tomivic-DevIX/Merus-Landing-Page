src = open('pages.py').read()
exec(src[:src.index('# ===================== RIDE')])

# ===================== PRICES
def line(label, value, note=''):
    n = f'<span style="display: block; font-size: 12px; line-height: 16px; color: {MUTED}">{note}</span>' if note else ''
    return f'<div style="display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 16px 0; border-bottom: 1px dashed {LINE}"><span><span style="display: block; font-size: 16px; line-height: 24px; font-weight: 500">{label}</span>{n}</span>{value}</div>'

receipt = f'''<div style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; background: {NAVY}">
<div class="flo" style="width: 380px; border-radius: 24px; background: #FFFFFF; padding: 32px; box-shadow: 0 32px 64px rgba(0,0,0,0.3)">
<div style="display: flex; justify-content: space-between; align-items: center"><img src="{B['logo']}" alt="" style="width: 40px; height: 24px; object-fit: contain"><span style="font-size: 12px; line-height: 16px; color: {MUTED}">Fare before you book</span></div>
<p style="margin: 24px 0 0; font-size: 14px; line-height: 20px; color: {MUTED}">Stadium Road to Sabo Line</p>
<p style="margin: 4px 0 0; font-size: 14px; line-height: 20px; color: {MUTED}">4.1 km · about 10 min · Car</p>
<div style="margin-top: 16px">{line("Base fare", ph("base fare"))}{line("Distance", ph("per km"), "4.1 km")}{line("Time", ph("per minute"), "about 10 min")}</div>
<div style="display: flex; justify-content: space-between; align-items: center; padding-top: 16px"><span style="font-size: 18px; line-height: 28px; font-weight: 600">You pay</span>{ph("example fare")}</div>
</div></div>'''

tbl_rows = [('Base fare', 'base', 'base', 'base'), ('Per km', 'per km', 'per km', 'per km'), ('Per minute', 'per min', 'per min', 'per min'), ('Minimum fare', 'minimum', 'minimum', 'minimum')]
th = lambda t: f'<th scope="col" style="text-align: left; padding: 16px; font-size: 14px; line-height: 20px; font-weight: 600; color: {MUTED}">{t}</th>'
td = lambda t: f'<td style="padding: 16px; border-top: 1px solid {LINE}">{t}</td>'
table = f'''<div style="overflow-x: auto; border-radius: 16px; border: 1px solid {LINE}; background: #FFFFFF"><table style="width: 100%; border-collapse: collapse; min-width: 640px">
<thead><tr>{th("")}{th("Car ride")}{th("Bike ride")}{th("Parcel")}</tr></thead>
<tbody>''' + ''.join(f'<tr><th scope="row" style="text-align: left; padding: 16px; border-top: 1px solid {LINE}; font-size: 16px; line-height: 24px; font-weight: 500">{r[0]}</th>{td(ph("car " + r[1]))}{td(ph("bike " + r[2]))}{td(ph("parcel " + r[3]))}</tr>' for r in tbl_rows) + '</tbody></table></div>'

page('Prices.dc.html', 'How MERUS charges', 'prices', [
    hero('Prices', 'How we charge.', 'You always see the full price before you book. Here is what goes into it, for rides, bikes and parcels.', btn('See your fare in the app', icon='receipt'), receipt),
    section(f'''{eyebrow("What makes up a fare")}<h2 class="h2" style="margin: 0; max-width: 680px">Three parts.<br>One price up front.</h2>
<div style="margin-top: 48px; display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px">''' + ''.join(f'<div style="border-radius: 16px; background: {SOFT}; padding: 32px"><span style="font-family: \'Geist Mono\', monospace; font-size: 14px; line-height: 20px; color: #C94E00">{n}</span><p style="margin: 16px 0 0; font-size: 24px; line-height: 32px; font-weight: 600">{t}</p><p style="margin: 8px 0 0; font-size: 16px; line-height: 24px; color: {MUTED}">{d}</p></div>' for n, t, d in [('01', 'Base fare', 'A fixed amount that starts every trip.'), ('02', 'Distance', 'A rate for each kilometre on the route.'), ('03', 'Time', 'A rate for each minute the trip takes.')]) + '</div>'),
    section(f'{eyebrow("Rates")}<h2 class="h2" style="margin: 0 0 48px; max-width: 680px">Rates by ride type.</h2>{table}<p style="margin: 16px 0 0; font-size: 14px; line-height: 20px; color: {MUTED}">Rates are in naira and include the MERUS service charge. Parcel prices also depend on whether a bike or a car carries it.</p>', bg=SOFT),
    benefits('Fair, clear and cashless.', [('receipt', 'Price before you book', 'The amount on the booking screen is the amount you agree to.'), ('wallet', 'Wallet or card', 'Pay from your MERUS wallet or a saved bank card. No cash.'), ('credit-card', 'Refunds to your wallet', 'If a trip is refunded, the money goes back to your wallet.'), ('clock', 'Cancellations', f'{ph("cancellation policy")}')]),
    faqsec('Price questions.', [('Why is my fare different from last time?', 'Fares depend on the route distance and the time the trip takes, so the same trip can cost a little more in heavy traffic.'), ('Do prices go up at busy times?', f'{ph("busy time pricing policy")}'), ('Is there a booking fee?', f'{ph("booking fee")}'), ('How do I get a receipt?', 'Every trip and delivery has a receipt in your activity, with the full breakdown.'), ('How do refunds work?', 'Refunds go back to your MERUS wallet, and you can withdraw them to your bank.'), ('Do I pay the driver directly?', 'No. You pay through the app, and the driver is paid by MERUS.')]),
    final('See your fare in seconds.', 'Set a pickup and a destination to get your price before you book.', btn('See your fare in the app', icon='receipt')),
], h=4900)

# ===================== ABOUT
area_card = lambda img, name, note: f'<div style="border-radius: 24px; overflow: hidden; border: 1px solid {LINE}; background: #FFFFFF"><div style="height: 280px; position: relative">{photo(img, "Map of the " + name + " service area")}</div><div style="padding: 24px; display: flex; justify-content: space-between; align-items: center; gap: 16px"><span><span style="display: block; font-size: 24px; line-height: 32px; font-weight: 600">{name}</span><span style="display: block; font-size: 14px; line-height: 20px; color: {MUTED}">{note}</span></span><span style="display: flex; align-items: center; gap: 8px; padding: 4px 12px; border-radius: 9999px; background: #E3F5EA; color: #11733B; font-size: 12px; line-height: 16px; font-weight: 600"><span style="width: 6px; height: 6px; border-radius: 9999px; background: #1FA855"></span>Live</span></div></div>'
page('About.dc.html', 'About MERUS', 'about', [
    hero('About MERUS', 'Built for the way<br>our cities move.', 'MERUS brings rides and parcel deliveries together in one app. We started in Ilorin, we now serve Oyo State, and we are building for the next city.', btn('Try MERUS on the web'), photo(B['street'], 'A street in Ilorin with a car and a delivery rider')),
    tag('Getting around and getting things moved should be simple, safe and priced up front, wherever you live.'),
    section(f'''<div style="display: flex; flex-wrap: wrap; gap: 48px; align-items: flex-start">
<div style="flex: 1 1 400px">{eyebrow("What we do")}<h2 class="h2" style="margin: 0">One platform,<br>four ways in.</h2><p style="margin: 24px 0 0; max-width: 440px; font-size: 18px; line-height: 28px; color: {MUTED}">Customers ride and send. Businesses deliver to their customers. Drivers and riders earn. Everyone uses the same app.</p></div>
<div style="flex: 1 1 520px; display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px">''' + ''.join(f'<a href="{h}" style="display: block; border-radius: 16px; border: 1px solid {LINE}; padding: 24px; color: {INK}; text-decoration: none">{ic(i, 24, ORANGE)}<span style="display: block; margin-top: 16px; font-size: 18px; line-height: 28px; font-weight: 500">{t}</span><span style="display: block; margin-top: 4px; font-size: 14px; line-height: 20px; color: {MUTED}">{d}</span></a>' for i, t, d, h in [('car', 'Ride', 'Cars and bikes across town.', 'Ride.dc.html'), ('package', 'Send', 'Parcels to anyone, with a code.', 'Send.dc.html'), ('storefront', 'Business', 'Deliveries for shops and brands.', 'Business.dc.html'), ('steering-wheel', 'Drive', 'Earn on your own time.', 'Drive.dc.html')]) + '</div></div>'),
    section(f'{eyebrow("Where we operate")}<h2 class="h2" style="margin: 0; max-width: 680px">Live in two places today.</h2><p style="margin: 16px 0 0; max-width: 560px; font-size: 16px; line-height: 24px; color: {MUTED}">Our service areas come straight from the MERUS platform, so this list is always current.</p><div style="margin-top: 48px; display: grid; grid-template-columns: repeat(auto-fit, minmax(360px, 1fr)); gap: 24px">{area_card(B["area_ilorin"], "Ilorin", "Kwara State")}{area_card(B["area_oyo"], "Oyo", "Oyo State")}</div>', bg=SOFT),
    section(f'{eyebrow("How we work")}<h2 class="h2" style="margin: 0; max-width: 680px">What we hold ourselves to.</h2><div style="margin-top: 48px; display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px">' + ''.join(f'<div style="border-radius: 16px; background: {SOFT}; padding: 32px">{ic(i, 32, NAVY)}<p style="margin: 24px 0 0; font-size: 24px; line-height: 32px; font-weight: 600">{t}</p><p style="margin: 8px 0 0; font-size: 16px; line-height: 24px; color: {MUTED}">{d}</p></div>' for i, t, d in [('receipt', 'Price first', 'Nobody should agree to a trip without knowing what it costs.'), ('shield-check', 'Safety by default', 'Checked riders, trusted contacts, SOS and delivery codes in every trip.'), ('map-pin', 'Local first', 'We build for the streets we serve, starting with Ilorin.')]) + '</div>'),
    section(f'''<div style="display: flex; flex-wrap: wrap; gap: 48px; align-items: center">
<div style="flex: 1 1 400px">{eyebrow("The company", True)}<h2 class="h2" style="margin: 0; color: #FFFFFF">Who is behind MERUS.</h2><p style="margin: 24px 0 0; max-width: 480px; font-size: 18px; line-height: 28px; color: #C9D4E2">MERUS is built and run by Velaris Technologies Limited, a Nigerian technology company.</p></div>
<div style="flex: 1 1 400px; display: grid; gap: 16px">''' + ''.join(f'<div style="display: flex; gap: 16px; align-items: center; padding: 24px; border-radius: 16px; background: #0A2B50">{ic(i, 24, "#FFB27D")}<span><span style="display: block; font-size: 14px; line-height: 20px; color: #9FB2C8">{t}</span><span style="display: block; font-size: 16px; line-height: 24px; font-weight: 500; color: #FFFFFF">{v}</span></span></div>' for i, t, v in [('headset', 'Support', '[support email]'), ('phone', 'Phone', '[support phone]'), ('map-pin', 'Office', '[office address]')]) + '</div></div>', bg=NAVY, color='#FFFFFF'),
    final('Come along for the ride.', 'Free to download. Live in Ilorin and Oyo State.', btn('Try MERUS on the web')),
], h=5600)

# ===================== 404
css404 = """.spot{animation:spot 9s cubic-bezier(0.22,1,0.36,1) infinite alternate}
@keyframes spot{from{transform:translate(-160px,-40px)}to{transform:translate(160px,40px)}}
@media (prefers-reduced-motion: reduce){.spot{animation:none!important}}"""
lists = [('For riders', [('Book a ride', 'https://merus.expo.app'), ('How we charge', 'Prices.dc.html'), ('Ride with MERUS', 'Ride.dc.html')]), ('For senders', [('Send a parcel', 'Send.dc.html'), ('Delivery code', 'Send.dc.html'), ('Parcel sizes', 'Send.dc.html')]), ('For drivers', [('Start driving', 'Drive.dc.html'), ('What you need', 'Drive.dc.html'), ('Earnings', 'Drive.dc.html')]), ('More links', [('MERUS for business', 'Business.dc.html'), ('Business API docs', 'Business.dc.html#api'), ('About us', 'About.dc.html')])]
lst = ''.join(f'<div><p style="margin: 0 0 16px; font-size: 20px; line-height: 28px; font-weight: 600">{t}</p><div style="display: flex; flex-direction: column; gap: 12px">' + ''.join(f'<a href="{h}" style="font-size: 16px; line-height: 24px; color: {INK}; text-decoration: underline; text-underline-offset: 4px">{l}</a>' for l, h in links) + '</div></div>' for t, links in lists)
nf = f'''<section style="padding: 48px 40px 96px; background: #FFFFFF">
<div style="max-width: 1200px; margin: 0 auto">
<div style="position: relative; height: 560px; border-radius: 24px; overflow: hidden; background: #181818; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center">
<div class="spot" aria-hidden="true" style="position: absolute; left: 50%; top: 50%; width: 560px; height: 560px; margin: -280px 0 0 -280px; border-radius: 9999px; background: radial-gradient(circle, rgba(255,255,255,0.14), rgba(255,255,255,0) 60%)"></div>
<p aria-hidden="true" style="position: relative; margin: 0; font-size: 128px; line-height: 128px; font-weight: 600; letter-spacing: -0.04em; color: rgba(255,255,255,0.12)">404</p>
<h1 class="h3" style="position: relative; margin: 24px 0 0; color: #FFFFFF">This street is not on our map.</h1>
<p style="position: relative; margin: 12px 0 0; max-width: 480px; font-size: 16px; line-height: 24px; color: #A3A3A3">The page you asked for has moved or never existed. Pick a destination below and we will take you there.</p>
<div style="position: relative; margin-top: 32px; display: flex; gap: 12px; flex-wrap: wrap; justify-content: center">{btn("Back home", "Main.dc.html", "light", icon="house")}{btn("See where we operate", "Area.dc.html", "ghost", icon="map-pin")}</div>
</div>
<div style="margin-top: 80px; display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 40px">{lst}</div>
</div>
</section>'''
body = wrap('\n'.join([header('none'), '<main id="main">', nf, '</main>', footer()]), bg='#FFFFFF')
write('NotFound.dc.html', doc('Page not found', body, CSS + '\n' + css404, h=1700))

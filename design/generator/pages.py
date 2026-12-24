from kit import *

B['sedan'] = '/_blob/5aad2cb5528d415015f4c376aa81e179'
CSS = """.flo{animation:flo 6s cubic-bezier(0.22,1,0.36,1) infinite alternate}
@keyframes flo{from{transform:translateY(8px)}to{transform:translateY(-8px)}}
.w{animation:w 800ms cubic-bezier(0.22,1,0.36,1) both}
@keyframes w{from{color:rgba(11,27,46,0.28)}to{color:#0B1B2E}}"""


def ph(text):
    return f'<span style="padding: 2px 8px; border-radius: 8px; background: #FFF1E7; color: #9E3D00; font-family: \'Geist Mono\', monospace; font-size: 14px; line-height: 20px">[{text}]</span>'


def hero(eb, h1, sub, cta, visual, extra=''):
    return f'''<section style="background: {SOFT}; padding: 48px 40px 96px">
<div style="max-width: 1200px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 48px; align-items: center">
<div style="flex: 1 1 480px; min-width: 0">
{eyebrow(eb)}
<h1 class="h1 grad" style="margin: 0; max-width: 680px">{h1}</h1>
<p style="margin: 24px 0 0; max-width: 680px; font-size: 18px; line-height: 28px; font-weight: 500; color: {MUTED}; text-wrap: pretty">{sub}</p>
<div style="margin-top: 32px">{cta}</div>
{extra}
</div>
<div style="flex: 1 1 520px; min-width: 0; position: relative; height: 560px; border-radius: 24px; overflow: hidden; background: #DCE6EF">{visual}</div>
</div>
</section>'''


def photo(src, alt, pos='center'):
    return f'<img src="{src}" alt="{alt}" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: {pos}">'


def benefits(title, items, sub=''):
    cards = ''.join(f'<div style="border-radius: 16px; border: 1px solid {LINE}; padding: 24px; background: #FFFFFF"><span style="width: 48px; height: 48px; border-radius: 12px; background: #FFF1E7; display: flex; align-items: center; justify-content: center">{ic(i, 24, ORANGE)}</span><p style="margin: 24px 0 0; font-size: 18px; line-height: 28px; font-weight: 500">{t}</p><p style="margin: 8px 0 0; font-size: 14px; line-height: 20px; color: {MUTED}; text-wrap: pretty">{d}</p></div>' for i, t, d in items)
    s = f'<p style="margin: 0; max-width: 400px; font-size: 16px; line-height: 24px; color: {MUTED}">{sub}</p>' if sub else ''
    return section(f'<div style="display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; flex-wrap: wrap"><div>{eyebrow("Why MERUS")}<h2 class="h2" style="margin: 0; max-width: 680px">{title}</h2></div>{s}</div><div style="margin-top: 48px; display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px">{cards}</div>')


def steps(title, items, bg=SOFT):
    cards = ''.join(f'''<div style="border-radius: 24px; background: #FFFFFF; padding: 32px 32px 0; overflow: hidden; display: flex; flex-direction: column; gap: 32px">
<div><span style="display: inline-flex; width: 32px; height: 32px; align-items: center; justify-content: center; border-radius: 9999px; background: {NAVY}; color: #FFFFFF; font-size: 14px; line-height: 20px; font-weight: 600; font-family: 'Geist Mono', monospace">{k + 1}</span><p style="margin: 16px 0 0; font-size: 20px; line-height: 28px; font-weight: 500">{t}</p><p style="margin: 8px 0 0; font-size: 16px; line-height: 24px; color: {MUTED}">{d}</p></div>
<div style="display: flex; justify-content: center; height: 360px; overflow: hidden; align-items: flex-start">{media}</div>
</div>''' for k, (t, d, media) in enumerate(items))
    return section(f'{eyebrow("How it works")}<h2 class="h2" style="margin: 0; max-width: 680px">{title}</h2><div style="margin-top: 48px; display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 24px">{cards}</div>', bg=bg)


def faqsec(title, items):
    return section(f'<div style="display: flex; flex-wrap: wrap; gap: 48px"><div style="flex: 1 1 320px">{eyebrow("Questions")}<h2 class="h2" style="margin: 0">{title}</h2></div><div style="flex: 2 1 560px; min-width: 0">{faq(items)}</div></div>')


def final(h, sub, cta, stores=True):
    st = f'<div style="margin-top: 24px; display: flex; gap: 12px; justify-content: center; flex-wrap: wrap">{store("ios")}{store("android")}</div>' if stores else ''
    return section(f'''<div style="border-radius: 24px; background: {SOFT}; padding: 80px 40px; text-align: center">
<h2 class="h2 grad" style="margin: 0 auto; max-width: 680px">{h}</h2>
<p style="margin: 24px auto 0; max-width: 560px; font-size: 18px; line-height: 28px; color: {MUTED}">{sub}</p>
<div style="margin-top: 32px">{cta}</div>{st}
</div>''', pad='0 40px 96px')


def tag(text):
    words = text.split()
    spans = ' '.join(f'<span class="w" style="color: {INK}; animation-delay: {i * 120}ms">{w}</span>' for i, w in enumerate(words))
    return section(f'<p class="h2" style="margin: 0 auto; max-width: 680px; text-align: center">{spans}</p>', bg=SOFT, pad='128px 40px')


def page(name, title, active, parts, h, logic='renderVals() { return {}; }'):
    body = wrap('\n'.join([header(active), '<main id="main">'] + parts + ['</main>', footer()]), bg='#FFFFFF')
    write(name, doc(title, body, CSS, logic=logic, h=h))


def vcard(img, w, hgt, title, note, bg=SOFT):
    return f'<div style="border-radius: 24px; background: {bg}; padding: 32px; display: flex; flex-direction: column; gap: 24px"><div style="height: 240px; display: flex; align-items: center; justify-content: center"><img src="{img}" alt="" style="width: {w}px; height: {hgt}px; object-fit: contain"></div><div><p style="margin: 0; font-size: 24px; line-height: 32px; font-weight: 600">{title}</p><p style="margin: 8px 0 0; font-size: 16px; line-height: 24px; color: {MUTED}">{note}</p></div></div>'


# ===================== RIDE
ride_visual = photo(B['street'], 'A car on a quiet Ilorin street') + f'<div style="position: absolute; right: 40px; bottom: 0">{phone(B["choose"], 248, "Choosing between a car and a bike with the fare shown")}</div><div class="flo" style="position: absolute; left: 24px; top: 24px; padding: 12px 16px; border-radius: 16px; background: rgba(255,255,255,0.88); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px)"><p style="margin: 0; font-size: 12px; line-height: 16px; color: {MUTED}">Fare shown before you book</p><p style="margin: 0; font-size: 24px; line-height: 32px; font-weight: 600; font-family: \'Geist Mono\', monospace">₦2,658.90</p></div>'
page('Ride.dc.html', 'Ride with MERUS', 'ride', [
    hero('Ride', 'Get there in a car<br>or on a bike.', 'Request a ride from where you stand. See the route and the full fare before you confirm, then follow your driver on the map until they reach you.', btn('Book a ride on the web', icon='car'), ride_visual,
         f'<div style="margin-top: 24px; display: flex; gap: 12px; flex-wrap: wrap">{store("ios")}{store("android")}</div>'),
    section(f'{eyebrow("Choose your ride")}<h2 class="h2" style="margin: 0; max-width: 680px">Two ways to get there.</h2><div style="margin-top: 48px; display: grid; grid-template-columns: repeat(auto-fit, minmax(360px, 1fr)); gap: 24px">{vcard(B["sedan"], 420, 202, "Car", "Room for you and your bags, with the windows up and the air on.")}{vcard(B["rider3d"], 208, 240, "Bike", "Quick trips through traffic when you are on your own.")}</div>'),
    benefits('Everything you need for the trip.', [('receipt', 'Fare up front', 'The full price shows on the booking screen before you confirm.'), ('house', 'Home and Work in one tap', 'Save the places you go most and book them in one tap.'), ('navigation-arrow', 'Live on the map', 'Watch your driver move in real time, even from your lock screen.'), ('wallet', 'Pay without cash', 'Pay from your MERUS wallet or a saved bank card.'), ('users', 'Share your trip', 'Trusted contacts can follow along until you arrive.'), ('chat-circle', 'Chat with your driver', 'Agree the pickup spot without a phone call.')]),
    steps('Booked in three taps.', [('Tell us where you are going', 'Search, pick Home or Work, or set a pin.', phone(B['home'], 248)), ('Check the route', 'See the pickup, the destination and the way there.', phone(B['confirm'], 248)), ('Pick a ride, see the price', 'Choose a car or a bike and confirm the fare.', phone(B['choose'], 248))]),
    faqsec('Ride questions.', [('How is my fare worked out?', 'The fare depends on the distance and time of your trip. The full amount shows before you book. See the prices page for the details.'), ('How do I pay?', 'From your MERUS wallet or a saved bank card. MERUS does not take cash.'), ('How do I know my driver is coming?', 'Your driver moves on the live map. On iPhone the trip also shows on your lock screen as a Live Activity.'), ('Can someone follow my trip?', 'Yes. Add trusted contacts and share the trip from the trip screen.'), ('I left something in the car. What now?', 'Open the trip receipt and report it, or chat with support in the app.'), ('Where can I ride?', 'In Ilorin and Oyo State today. Set a pickup in the app to check your street.')]),
    final('Your ride is a few taps away.', 'Free to download. You see the price before you book.', btn('Book a ride on the web', icon='car')),
], h=5600)

# ===================== SEND
send_visual = photo(B['handover'], 'A rider hands a parcel to a customer at her front door') + f'<div style="position: absolute; right: 40px; bottom: 0">{phone(B["parcel"], 248, "The send a parcel screen with pickup and drop off")}</div>'
code = ''.join(f'<span style="width: 56px; height: 64px; border-radius: 12px; background: {bg}; color: {fg}; display: flex; align-items: center; justify-content: center; font-size: 30px; line-height: 36px; font-weight: 600; font-family: \'Geist Mono\', monospace">{d}</span>' for d, bg, fg in [('4', '#FFFFFF', INK), ('8', '#FFFFFF', INK), ('2', '#FFFFFF', INK), ('7', NAVY, '#FFFFFF')])
page('Send.dc.html', 'Send a parcel with MERUS', 'send', [
    hero('Send', 'Send a parcel to<br>anyone in town.', 'Book a rider or a car, pick the receiver from your contacts and follow the parcel to their door. It changes hands only when the code matches.', btn('Send a parcel on the web', icon='package'), send_visual,
         f'<div style="margin-top: 24px; display: flex; gap: 12px; flex-wrap: wrap">{store("ios")}{store("android")}</div>'),
    section(f'{eyebrow("Pick the right size")}<h2 class="h2" style="margin: 0; max-width: 680px">Small parcels.<br>Big ones too.</h2><div style="margin-top: 48px; display: grid; grid-template-columns: repeat(auto-fit, minmax(360px, 1fr)); gap: 24px">{vcard(B["rider3d"], 208, 240, "By bike, up to 15 kg", "Documents, food, phones and everyday parcels across town.")}{vcard(B["sedan"], 420, 202, "By car, up to 80 kg", "Bigger boxes, stock for your shop and things that should not get wet.")}</div>'),
    section(f'''<div style="display: flex; flex-wrap: wrap; gap: 48px; align-items: center"><div style="flex: 1 1 440px">{eyebrow("Delivery code", True)}<h2 class="h2" style="margin: 0; color: #FFFFFF">Handed to the<br>right person.</h2><p style="margin: 24px 0 0; max-width: 480px; font-size: 18px; line-height: 28px; color: #C9D4E2">The receiver gets a four digit code. The rider asks for it at the door and hands over the parcel only when it matches.</p></div><div style="flex: 1 1 360px; display: flex; flex-direction: column; align-items: center; gap: 16px"><div style="display: flex; gap: 12px">{code}</div><p style="margin: 0; display: flex; align-items: center; gap: 8px; font-size: 14px; line-height: 20px; color: #9FDDB5">{ic("check", 16, "#9FDDB5")}Code matches. Parcel delivered.</p></div></div>''', bg=NAVY, color='#FFFFFF'),
    steps('From your door to theirs.', [('Set pickup and drop off', 'Use your location, a saved place or any address.', phone(B['parcel'], 248)), ('Choose who receives it', 'Pick a contact so the rider knows who to call.', f'<div style="width: 280px; height: 360px; border-radius: 24px 24px 0 0; background: {SOFT}; padding: 24px; box-sizing: border-box"><p style="margin: 0 0 16px; font-size: 14px; line-height: 20px; font-weight: 600">Receiver</p>' + ''.join(f'<div style="display: flex; align-items: center; gap: 12px; padding: 12px; border-radius: 12px; background: {"#FFFFFF" if k == 0 else "transparent"}; border: 1px solid {ORANGE if k == 0 else "transparent"}"><span style="width: 40px; height: 40px; border-radius: 9999px; background: #E8EEF6; display: flex; align-items: center; justify-content: center; font-size: 14px; line-height: 20px; font-weight: 600; color: {NAVY}">{n[0]}</span><span><span style="display: block; font-size: 16px; line-height: 24px; font-weight: 500">{n}</span><span style="display: block; font-size: 12px; line-height: 16px; color: {MUTED}">{p}</span></span></div>' for k, (n, p) in enumerate([('Amaka Obi', '0803 412 7795'), ('Kunle Bello', '0816 220 9341'), ('Hauwa Musa', '0907 558 1026')])) + '</div>'), ('Follow it to the door', 'Watch the rider on the map, then share the code.', phone(B['confirm'], 248))]),
    benefits('Built for parcels that matter.', [('navigation-arrow', 'Live tracking', 'See the parcel move from pickup to the door.'), ('lock', 'Code at handover', 'No code, no handover.'), ('wallet', 'Pay from your wallet', 'No cash for you or the receiver.'), ('receipt', 'Proof it arrived', 'Every delivery ends with a receipt in your activity.')]),
    faqsec('Parcel questions.', [('How heavy can my parcel be?', 'Up to 15 kg by bike and up to 80 kg by car.'), ('What can I not send?', f'Items on the restricted list cannot be sent. {ph("restricted items list")}'), ('Who pays for the delivery?', 'The sender pays when booking, from the wallet or a saved card.'), ('What if the receiver is not home?', f'The rider calls the receiver first. {ph("missed delivery policy")}'), ('Can I send from my shop every day?', 'Yes. A business account saves your pickup address and lets your team book deliveries.'), ('Where can I send to?', 'Anywhere inside our service areas in Ilorin and Oyo State.')]),
    final('Send your first parcel today.', 'Free to download. You see the price before you book.', btn('Send a parcel on the web', icon='package')),
], h=6000)

# ===================== BUSINESS
endpoints = [('POST', '/v1/auth/register', 'Create an account'), ('POST', '/v1/auth/otp/verify', 'Verify the email code'), ('POST', '/v1/auth/login', 'Log in'), ('POST', '/v1/auth/refresh', 'Refresh tokens'), ('GET', '/v1/business-types', 'List business types'), ('POST', '/v1/business', 'Create the business'), ('GET', '/v1/business', 'Get the business'), ('PATCH', '/v1/business', 'Update the business')]
rows = ''.join(f'<div style="display: flex; gap: 16px; padding: 12px 0; border-bottom: 1px solid #1B3D63; font-size: 14px; line-height: 20px"><span style="width: 56px; font-family: \'Geist Mono\', monospace; color: {"#7FD1A3" if m == "GET" else "#FFB27D"}">{m}</span><span style="flex: 1; font-family: \'Geist Mono\', monospace; color: #FFFFFF">{p}</span><span style="color: #9FB2C8">{d}</span></div>' for m, p, d in endpoints)
api = section(f'''<div style="display: flex; flex-wrap: wrap; gap: 48px">
<div style="flex: 1 1 400px">{eyebrow("Business API", True)}<h2 class="h2" style="margin: 0; color: #FFFFFF">Build on MERUS.</h2><p style="margin: 24px 0 0; max-width: 440px; font-size: 18px; line-height: 28px; color: #C9D4E2">Create your account, verify your email and manage your business profile from your own systems. Delivery and wallet endpoints are next.</p>
<div style="margin-top: 32px; display: flex; gap: 12px; flex-wrap: wrap">{btn("Read the API docs", "#docs", "primary", icon="code")}{btn("Open a business account", "https://merus.expo.app", "ghost")}</div>
<p style="margin: 24px 0 0; font-size: 14px; line-height: 20px; color: #9FB2C8">Base URL <span style="font-family: \'Geist Mono\', monospace; color: #FFFFFF">https://staging-api.merusride.com/v1</span></p></div>
<div style="flex: 1 1 520px; min-width: 0">
<div style="border-radius: 16px; background: #031629; border: 1px solid #1B3D63; overflow: hidden"><div style="padding: 12px 16px; border-bottom: 1px solid #1B3D63; font-size: 12px; line-height: 16px; color: #9FB2C8">Create the business</div><pre style="margin: 0; padding: 24px; font-family: \'Geist Mono\', monospace; font-size: 14px; line-height: 20px; color: #C9D4E2; white-space: pre-wrap">curl -X POST https://staging-api.merusride.com/v1/business \\
  -H "Authorization: Bearer $TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{{"name": "Adunni Fabrics", "business_type_id": "..."}}'</pre></div>
<div style="margin-top: 16px; padding: 8px 24px; border-radius: 16px; background: #0A2B50">{rows}</div>
</div></div>''', bg=NAVY, id='api', color='#FFFFFF')
page('Business.dc.html', 'MERUS for business', 'business', [
    hero('Business', 'Deliveries for<br>your business.', 'Shops, kitchens and brands send orders with MERUS from one business account. Your team books, tracks and pays from a shared business wallet.', btn('Open a business account', icon='storefront'), photo(B['business'], 'A boutique owner packing an order into a box'),
         f'<p style="margin: 24px 0 0; font-size: 14px; line-height: 20px; color: {MUTED}">Building your own system? <a href="#api" style="font-weight: 600">Read the Business API docs</a></p>'),
    benefits('Run deliveries without the phone calls.', [('package', 'New delivery in seconds', 'Your pickup address is saved, so you only add where it is going.'), ('map-pin', 'Many drops, one run', 'Group orders and track each stop on one screen.'), ('users', 'Your team inside', 'Invite staff to book and follow deliveries.'), ('wallet', 'A business wallet', 'Top up once and pay for every delivery from it.'), ('receipt', 'Receipts and reports', 'Every delivery is ready for your books.'), ('navigation-arrow', 'Live tracking', 'Share where an order is with your customer.')]),
    steps('Start sending in a day.', [('Sign up and verify your email', 'Create your account in the app or with the API.', phone(B['home'], 248)), ('Add your business', 'Pick your business type and save your pickup address.', f'<div style="position: relative; width: 100%; height: 360px; border-radius: 16px 16px 0 0; overflow: hidden">{photo(B["business"], "A shop owner packing an order")}</div>'), ('Send your first delivery', 'Add the drop off and follow it to your customer.', phone(B['parcel'], 248))]),
    api,
    faqsec('Business questions.', [('Who can open a business account?', 'Any registered or growing business in our service areas, from one person shops to larger teams.'), ('How do we pay?', 'Top up the business wallet and every delivery is paid from it.'), ('Can my staff use one account?', 'Yes. Invite team members to book and track deliveries.'), ('What does the API cover today?', 'Sign up, email verification, log in, token refresh and your business profile. Deliveries and wallets are next.'), ('Is there a production API?', 'Not yet. The API runs on staging today, so do not put real customer data in it.'), ('Do you offer volume pricing?', f'{ph("volume pricing")}')]),
    final('Move your orders with MERUS.', 'Open a business account in a few minutes.', btn('Open a business account', icon='storefront'), stores=False),
], h=5600)

# ===================== DRIVE
page('Drive.dc.html', 'Drive with MERUS', 'drive', [
    hero('Drive', 'Earn on your<br>own time.', 'Drive a car or ride a bike with MERUS. Sign up in the app, send your documents and go online once you are approved.', btn('Sign up to drive', icon='steering-wheel'), photo(B['rider'], 'A MERUS rider standing beside his motorbike', 'center 25%'),
         f'<div style="margin-top: 24px; display: flex; gap: 12px; flex-wrap: wrap">{store("ios")}{store("android")}</div>'),
    section(f'{eyebrow("Two ways to earn")}<h2 class="h2" style="margin: 0; max-width: 680px">Bring a car or a bike.</h2><div style="margin-top: 48px; display: grid; grid-template-columns: repeat(auto-fit, minmax(360px, 1fr)); gap: 24px">{vcard(B["sedan"], 420, 202, "Drive a car", "Take rides and larger parcels up to 80 kg.")}{vcard(B["rider3d"], 208, 240, "Ride a bike", "Take quick rides and parcels up to 15 kg.")}</div>'),
    benefits('Tools that work for you.', [('lightning', 'Requests near you', 'Trips and parcels come to your phone when you are online.'), ('clock', 'Your hours', 'Go online when you want and offline when you are done.'), ('seal-check', 'Daily goals', 'Set a target for the day and watch your earnings move.'), ('wallet', 'Withdraw your earnings', 'Move money from your MERUS wallet to your bank.'), ('siren', 'SOS on every trip', 'Reach help in one tap if something goes wrong.')]),
    section(f'''<div style="display: flex; flex-wrap: wrap; gap: 48px">
<div style="flex: 1 1 360px">{eyebrow("What you need")}<h2 class="h2" style="margin: 0">Ready in<br>a few steps.</h2></div>
<div style="flex: 2 1 560px; display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px">''' + ''.join(f'<div style="display: flex; gap: 16px; padding: 24px; border-radius: 16px; background: #FFFFFF; border: 1px solid {LINE}">{ic(i, 24, ORANGE)}<span><span style="display: block; font-size: 18px; line-height: 28px; font-weight: 500">{t}</span><span style="display: block; margin-top: 4px; font-size: 14px; line-height: 20px; color: {MUTED}">{d}</span></span></div>' for i, t, d in [('phone', 'A phone number and email', 'You verify both when you sign up.'), ('seal-check', 'A valid ID', 'We check who you are before you go online.'), ('motorcycle', 'Your vehicle details', 'Plate number, model and photos.'), ('receipt', 'Vehicle documents', f'Papers for the car or bike you will use. {ph("document list")}'), ('users', 'A next of kin', 'Someone we can reach in an emergency.'), ('credit-card', 'A bank account', 'Where your earnings go when you withdraw.')]) + '</div></div>', bg=SOFT),
    steps('From sign up to your first trip.', [('Sign up and verify', 'Confirm your phone number and email in the app.', phone(B['home'], 248)), ('Send your documents', 'Add your ID, vehicle and papers. We check them for you.', f'<div style="width: 280px; height: 360px; border-radius: 24px 24px 0 0; background: {SOFT}; padding: 24px; box-sizing: border-box"><p style="margin: 0 0 16px; font-size: 14px; line-height: 20px; font-weight: 600">Your application</p>' + ''.join(f'<div style="display: flex; align-items: center; gap: 12px; padding: 12px 0; border-bottom: 1px solid {LINE}">{ic("check" if s else "clock", 20, "#1FA855" if s else ORANGE)}<span style="flex: 1; font-size: 14px; line-height: 20px; font-weight: 500">{t}</span><span style="font-size: 12px; line-height: 16px; color: {MUTED}">{"Done" if s else "Checking"}</span></div>' for t, s in [('Identity', True), ('Vehicle', True), ('Documents', False)]) + '</div>'), ('Go online', 'Once approved, switch on and take your first request.', f'<div style="position: relative; width: 100%; height: 360px; border-radius: 16px 16px 0 0; overflow: hidden">{photo(B["rider"], "A rider ready to go online", "center 20%")}</div>')], bg='#FFFFFF'),
    faqsec('Driver questions.', [('How long does approval take?', f'We check every application before you can go online. {ph("approval time")}'), ('What happens while I wait?', 'You can explore the app, but you cannot go online until you are approved.'), ('How do I get paid?', 'Your earnings land in your MERUS wallet. Withdraw them to your bank when you want.'), ('What does MERUS take from each trip?', f'{ph("commission rate")}'), ('Do I need my own vehicle?', 'Yes. You add the car or bike you will use during sign up.'), ('Can I drive in any city?', 'You can take trips inside our service areas in Ilorin and Oyo State.')]),
    final('Start earning with MERUS.', 'Sign up in the app and send your documents today.', btn('Sign up to drive', icon='steering-wheel')),
], h=6200)

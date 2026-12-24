src = open('pages.py').read()
exec(src[:src.index('# ===================== RIDE')])
hs = open('home.py').read()
exec(hs[hs.index('# ---------- hero'):hs.index('# ---------- live map')])

MCSS = CSS + """
.unfold{animation:unfold 500ms cubic-bezier(0.22,1,0.36,1) both}
@keyframes unfold{from{clip-path:inset(50% 50% 50% 50% round 24px);opacity:0.4}to{clip-path:inset(0 0 0 0 round 24px);opacity:1}}
.pill{animation:pill 500ms cubic-bezier(0.22,1,0.36,1) both}
@keyframes pill{from{transform:translateY(24px) scale(0.6);opacity:0}to{transform:none;opacity:1}}
.rise{animation:rise 500ms cubic-bezier(0.22,1,0.36,1) both}
@keyframes rise{from{transform:translateY(24px);opacity:0}to{transform:none;opacity:1}}
@media (prefers-reduced-motion: reduce){.unfold,.pill,.rise{animation:none!important}}"""


def backdrop(inner, w=1440, h=900):
    return f'''<div style="position: relative; width: {w}px; height: {h}px; overflow: hidden; font-family: 'Manrope', system-ui, sans-serif; color: {INK}; background: {SOFT}">
<div aria-hidden="true" style="position: absolute; inset: 0">{header('home')}{hero}</div>
<div style="position: absolute; inset: 0; background: rgba(4,31,60,0.44); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px)"></div>
{inner}
</div>'''


close = f'<button type="button" aria-label="Close" style="position: absolute; right: 16px; top: 16px; width: 40px; height: 40px; border-radius: 9999px; border: 0; background: {SOFT}; display: flex; align-items: center; justify-content: center; cursor: pointer">{ic("x", 20, INK)}</button>'

# ---------- welcome modal
opts = [('car', 'Get a ride', 'A car or a bike, priced before you book.', 'Ride.dc.html'), ('package', 'Send a parcel', 'To anyone in town, handed over with a code.', 'Send.dc.html'), ('storefront', 'Deliver for my business', 'One account for your shop and your team.', 'Business.dc.html'), ('steering-wheel', 'Drive and earn', 'With your own car or bike.', 'Drive.dc.html')]
rows = ''.join(f'<a class="rise" href="{h}" style="display: flex; align-items: center; gap: 16px; padding: 16px; border-radius: 16px; border: 1px solid {LINE}; color: {INK}; text-decoration: none; animation-delay: {200 + k * 60}ms"><span style="width: 48px; height: 48px; border-radius: 12px; background: #FFF1E7; display: flex; align-items: center; justify-content: center">{ic(i, 24, ORANGE)}</span><span style="flex: 1"><span style="display: block; font-size: 16px; line-height: 24px; font-weight: 500">{t}</span><span style="display: block; font-size: 14px; line-height: 20px; color: {MUTED}">{d}</span></span><span style="display: flex; transform: rotate(-90deg)">{ic("caret-down", 20, MUTED)}</span></a>' for k, (i, t, d, h) in enumerate(opts))
welcome = f'''<div role="dialog" aria-modal="true" aria-labelledby="wt" class="unfold" style="position: absolute; left: 50%; top: 50%; width: 560px; margin-left: -280px; transform: translateY(-50%); border-radius: 24px; background: #FFFFFF; padding: 40px; box-sizing: border-box; box-shadow: 0 32px 64px rgba(4,31,60,0.32)">
{close}
<img src="{B['logo']}" alt="" style="width: 56px; height: 32px; object-fit: contain">
<h2 id="wt" class="h3" style="margin: 24px 0 0">Welcome to MERUS.</h2>
<p style="margin: 8px 0 0; font-size: 16px; line-height: 24px; color: {MUTED}">What would you like to do today? We will take you to the right place.</p>
<div style="margin-top: 32px; display: flex; flex-direction: column; gap: 8px">{rows}</div>
<div style="margin-top: 24px; display: flex; justify-content: space-between; align-items: center"><span style="display: flex; align-items: center; gap: 8px; font-size: 12px; line-height: 16px; color: {MUTED}"><span style="width: 8px; height: 8px; border-radius: 9999px; background: #1FA855"></span>Live in Ilorin and Oyo State</span><a href="Main.dc.html" style="font-size: 14px; line-height: 20px; font-weight: 600; color: {NAVY}">Just looking</a></div>
</div>'''
write('Welcome.dc.html', doc('Welcome to MERUS', backdrop(welcome), MCSS, h=900))

# ---------- service area modal
area = f'''<div role="dialog" aria-modal="true" aria-labelledby="at" class="unfold" style="position: absolute; left: 50%; top: 50%; width: 960px; margin-left: -480px; transform: translateY(-50%); border-radius: 24px; background: #FFFFFF; overflow: hidden; display: flex; box-shadow: 0 32px 64px rgba(4,31,60,0.32)">
<div style="flex: 1 1 480px; position: relative; min-height: 600px; background: #E8EBEF">
<sc-if value="{{{{ isIlorin }}}}" hint-placeholder-val="{{{{ true }}}}">{photo(B['area_ilorin'], 'Map of the Ilorin service area with its boundary')}</sc-if>
<sc-if value="{{{{ isOyo }}}}" hint-placeholder-val="{{{{ false }}}}">{photo(B['area_oyo'], 'Map of the Oyo State service area with its boundary')}</sc-if>
<p style="position: absolute; left: 16px; bottom: 16px; margin: 0; padding: 4px 12px; border-radius: 9999px; background: rgba(255,255,255,0.9); font-size: 12px; line-height: 16px; color: {MUTED}">Boundary from the MERUS platform · Map data ©2026 Google</p>
</div>
<div style="flex: 1 1 400px; position: relative; padding: 40px; box-sizing: border-box; display: flex; flex-direction: column">
{close}
{eyebrow("Where we operate")}
<h2 id="at" class="h3" style="margin: 0">Live service areas.</h2>
<div role="tablist" aria-label="Service areas" style="margin-top: 24px; display: flex; gap: 4px; padding: 4px; border-radius: 12px; background: #EEF1F5">
<sc-for list="{{{{ areas }}}}" as="a" hint-placeholder-count="2"><button type="button" role="tab" aria-selected="{{{{ a.on }}}}" onClick="{{{{ a.pick }}}}" style="flex: 1; border: 0; cursor: pointer; padding: 8px 12px; border-radius: 8px; font-family: inherit; font-size: 14px; line-height: 20px; font-weight: 600; background: {{{{ a.bg }}}}; color: {{{{ a.fg }}}}">{{{{ a.name }}}}</button></sc-for>
</div>
<div style="margin-top: 24px; padding: 24px; border-radius: 16px; background: {SOFT}">
<div style="display: flex; justify-content: space-between; align-items: center"><span style="font-size: 24px; line-height: 32px; font-weight: 600">{{{{ name }}}}</span><span style="display: flex; align-items: center; gap: 8px; padding: 4px 12px; border-radius: 9999px; background: #E3F5EA; color: #11733B; font-size: 12px; line-height: 16px; font-weight: 600"><span style="width: 6px; height: 6px; border-radius: 9999px; background: #1FA855"></span>Live</span></div>
<p style="margin: 4px 0 0; font-size: 14px; line-height: 20px; color: {MUTED}">{{{{ note }}}}</p>
<div style="margin-top: 16px; display: flex; gap: 8px; flex-wrap: wrap"><span style="display: flex; align-items: center; gap: 8px; padding: 4px 12px; border-radius: 9999px; background: #FFFFFF; font-size: 14px; line-height: 20px">{ic("car", 16, NAVY)}Rides</span><span style="display: flex; align-items: center; gap: 8px; padding: 4px 12px; border-radius: 9999px; background: #FFFFFF; font-size: 14px; line-height: 20px">{ic("package", 16, NAVY)}Parcels</span></div>
</div>
<label for="addr" style="margin-top: 24px; font-size: 14px; line-height: 20px; font-weight: 500">Check your street</label>
<div style="margin-top: 8px; display: flex; gap: 8px"><input id="addr" type="text" placeholder="For example, 12 Unity Road" style="flex: 1; min-width: 0; padding: 12px 16px; border-radius: 12px; border: 1px solid {LINE}; font-family: inherit; font-size: 16px; line-height: 24px"><button type="button" style="padding: 12px 16px; border-radius: 12px; border: 0; background: {NAVY}; color: #FFFFFF; font-family: inherit; font-size: 16px; line-height: 24px; font-weight: 600; cursor: pointer">Check</button></div>
<p style="margin: 12px 0 0; display: flex; align-items: center; gap: 8px; font-size: 14px; line-height: 20px; color: #11733B">{ic("check", 16, "#11733B")}Unity Road is inside the Ilorin service area.</p>
<div style="margin-top: auto; padding-top: 24px">{btn("Book a ride here", icon="car")}</div>
</div>
</div>'''
alogic = '''renderVals() {
    const cur = this.state.area ?? 'ilorin';
    const list = [['ilorin','Ilorin','Kwara State'],['oyo','Oyo','Oyo State']];
    const areas = list.map(([id, name]) => ({ name, on: id === cur, bg: id === cur ? '#FFFFFF' : 'transparent', fg: id === cur ? '#041F3C' : '#4A5A6C', pick: () => this.setState({ area: id }) }));
    const hit = list.find((a) => a[0] === cur);
    return { areas, isIlorin: cur === 'ilorin', isOyo: cur === 'oyo', name: hit[1], note: hit[2] + ' · rides and parcels in the app today' };
  }'''
write('Area.dc.html', doc('MERUS service areas', backdrop(area), MCSS, logic=alogic, h=900))

# ---------- liquid action menu (open)
acts = [('car', 'Book a ride', 'https://merus.expo.app'), ('package', 'Send a parcel', 'Send.dc.html'), ('receipt', 'See prices', 'Prices.dc.html'), ('qr-code', 'Get the app', 'Main.dc.html'), ('code', 'Business API docs', 'Business.dc.html#api'), ('headset', 'Talk to support', '#support')]
pills = ''.join(f'<a class="pill" href="{h}" style="display: flex; align-items: center; gap: 8px; padding: 12px 16px; border-radius: 9999px; background: #FFFFFF; border: 1px solid {LINE}; color: {INK}; text-decoration: none; font-size: 14px; line-height: 20px; font-weight: 600; box-shadow: 0 8px 24px rgba(4,31,60,0.12); transform-origin: right bottom; animation-delay: {(len(acts) - 1 - k) * 60}ms">{ic(i, 16, ORANGE)}{l}</a>' for k, (i, l, h) in enumerate(acts))
menu = f'''<div style="position: absolute; right: 24px; bottom: 24px; display: flex; flex-direction: column; align-items: flex-end; gap: 8px">
<p style="margin: 0 0 8px; padding: 4px 12px; border-radius: 9999px; background: rgba(255,255,255,0.9); font-size: 12px; line-height: 16px; color: {MUTED}">Quick actions</p>
<nav aria-label="Quick actions" style="display: flex; flex-direction: column; align-items: flex-end; gap: 8px">{pills}</nav>
<a href="Main.dc.html" aria-label="Close quick actions" aria-expanded="true" style="margin-top: 8px; width: 56px; height: 56px; border-radius: 9999px; background: {ORANGE}; display: flex; align-items: center; justify-content: center; box-shadow: 0 16px 32px rgba(246,96,1,0.32)"><span style="display: flex; transform: rotate(45deg)">{ic("plus", 24, "#FFFFFF")}</span></a>
</div>'''
write('Menu.dc.html', doc('MERUS quick actions open', backdrop(menu).replace('rgba(4,31,60,0.44)', 'rgba(4,31,60,0.16)'), MCSS, h=900))

# ---------- language menu
langs = [('en', 'English', 'English'), ('yo', 'Yorùbá', 'Yoruba'), ('ha', 'Hausa', 'Hausa'), ('ig', 'Igbo', 'Igbo'), ('pcm', 'Naija', 'Nigerian Pidgin')]
lang = f'''<div style="position: absolute; left: 50%; top: 120px; margin-left: 210px; width: 320px; border-radius: 16px; background: #FFFFFF; padding: 8px; box-shadow: 0 24px 48px rgba(4,31,60,0.24)" class="rise" role="listbox" aria-label="Language">
<p style="margin: 0; padding: 12px 12px 8px; font-size: 12px; line-height: 16px; font-weight: 600; color: {MUTED}">Choose your language</p>
<sc-for list="{{{{ langs }}}}" as="l" hint-placeholder-count="5"><button type="button" role="option" aria-selected="{{{{ l.on }}}}" onClick="{{{{ l.pick }}}}" style="width: 100%; border: 0; cursor: pointer; font-family: inherit; display: flex; align-items: center; justify-content: space-between; padding: 12px; border-radius: 8px; text-align: left; background: {{{{ l.bg }}}}"><span><span style="display: block; font-size: 16px; line-height: 24px; font-weight: 500; color: {INK}">{{{{ l.native }}}}</span><span style="display: block; font-size: 12px; line-height: 16px; color: {MUTED}">{{{{ l.en }}}}</span></span><sc-if value="{{{{ l.on }}}}" hint-placeholder-val="{{{{ false }}}}">{ic("check", 20, ORANGE)}</sc-if></button></sc-for>
<p style="margin: 0; padding: 12px; border-top: 1px solid {LINE}; font-size: 12px; line-height: 16px; color: {MUTED}">Prices in naira (₦). Region: Nigeria.</p>
</div>
<div class="unfold" style="position: absolute; left: 40px; bottom: 40px; width: 640px; padding: 32px; border-radius: 24px; background: #FFFFFF">
<p style="margin: 0; font-size: 12px; line-height: 16px; font-weight: 600; color: {MUTED}">Preview of the hero in {{{{ cur }}}}</p>
<p class="h3 grad" style="margin: 12px 0 0">{{{{ headline }}}}</p>
<p style="margin: 12px 0 0; font-size: 16px; line-height: 24px; color: {MUTED}">{{{{ sub }}}}</p>
</div>'''
L = {
 'en': ('English', 'Your city. Your journey. Connected.', 'Book a ride, send a parcel and pay from one wallet.'),
 'yo': ('Yorùbá', 'Ìlú rẹ. Ìrìnàjò rẹ. Ní ìsopọ̀.', 'Pe ọkọ̀, fi ẹrù ránṣẹ́, kí o sì sanwó láti inú àpò owó kan.'),
 'ha': ('Hausa', 'Garinka. Tafiyarka. A haɗe.', 'Kira mota, aika kaya, ka biya daga walat ɗaya.'),
 'ig': ('Igbo', 'Obodo gị. Njem gị. Jikọtara ọnụ.', "Kpọọ ụgbọ, zipu ngwugwu, ma kwụọ ụgwọ site n'otu obere akpa ego."),
 'pcm': ('Naija', 'Your city. Your waka. E don connect.', 'Book ride, send parcel, pay from one wallet.'),
}
import json
llogic = '''renderVals() {
    const cur = this.state.lang ?? 'en';
    const L = ''' + json.dumps(L, ensure_ascii=False) + ''';
    const order = ''' + json.dumps([[a, b, c] for a, b, c in langs], ensure_ascii=False) + ''';
    const langs = order.map(([id, native, en]) => ({ native, en, on: id === cur, bg: id === cur ? '#F5F6F8' : 'transparent', pick: () => this.setState({ lang: id }) }));
    return { langs, cur: L[cur][0], headline: L[cur][1], sub: L[cur][2] };
  }'''
write('Language.dc.html', doc('MERUS language menu', backdrop(lang).replace('rgba(4,31,60,0.44)', 'rgba(4,31,60,0.24)'), MCSS, logic=llogic, h=900))

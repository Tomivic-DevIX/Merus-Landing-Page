from kit import *

css = """.mq{animation:mq 36s linear infinite}
@keyframes mq{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.drive{offset-rotate:0deg;offset-anchor:50% 70%;animation:dr 14s cubic-bezier(0.22,1,0.36,1) infinite}
@keyframes dr{from{offset-distance:0%}to{offset-distance:100%}}
.hp{animation:hp 2s cubic-bezier(0.22,1,0.36,1) infinite}
@keyframes hp{from{transform:scale(0.6);opacity:0.8}to{transform:scale(2.6);opacity:0}}"""

hdr = f'''<div style="font-family: 'Manrope', system-ui, sans-serif; color: {INK}; width: 100%; background: transparent">
<div style="height: 40px; background: {NAVY}; color: #FFFFFF; display: flex; align-items: stretch; overflow: hidden">
<div style="flex: none; display: flex; align-items: center; gap: 8px; padding: 0 16px 0 24px; font-size: 12px; line-height: 16px; font-weight: 600; background: #0A2B50"><span style="position: relative; width: 8px; height: 8px"><span class="hp" style="position: absolute; inset: 0; border-radius: 9999px; background: #3DDC84"></span><span style="position: absolute; inset: 0; border-radius: 9999px; background: #3DDC84"></span></span>Live service areas</div>
<div style="flex: 1; min-width: 0; overflow: hidden; display: flex; align-items: center">
<div class="mq" style="display: flex; flex: none; white-space: nowrap">
<sc-for list="{{{{ loop }}}}" as="a" hint-placeholder-count="8">
<a href="Area.dc.html" style="display: inline-flex; align-items: center; gap: 12px; padding: 0 32px; color: #FFFFFF; text-decoration: none; font-size: 14px; line-height: 20px">{ic("map-pin", 16, ORANGE)}<span style="font-weight: 600">{{{{ a.name }}}}</span><span style="color: #9FB2C8">{{{{ a.note }}}}</span><span style="padding: 2px 8px; border-radius: 9999px; border: 1px solid #1B3D63; font-size: 12px; line-height: 16px; color: #C9D4E2">Rides and parcels</span></a>
</sc-for>
</div>
</div>
<a href="Area.dc.html" style="flex: none; display: flex; align-items: center; gap: 8px; padding: 0 24px; color: #FFFFFF; text-decoration: none; font-size: 12px; line-height: 16px; font-weight: 600; background: #0A2B50">Is my street covered?</a>
</div>
<div style="padding: 16px 24px 0; display: flex; justify-content: center">
<div style="position: relative; display: flex; align-items: center; gap: 24px; padding: 8px 8px 8px 16px; border-radius: 9999px; background: rgba(255,255,255,0.78); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); border: 1px solid rgba(4,31,60,0.08); box-shadow: 0 1px 2px rgba(4,31,60,0.04), 0 16px 32px rgba(4,31,60,0.08); flex-wrap: wrap">
<a href="Main.dc.html" style="display: flex; align-items: center; gap: 8px; text-decoration: none; color: {NAVY}"><img src="{B['logo']}" alt="" style="width: 40px; height: 24px; object-fit: contain"><span style="font-size: 20px; line-height: 28px; font-weight: 700; letter-spacing: -0.02em">MERUS</span></a>
<nav aria-label="Main" style="display: flex; gap: 4px">
<sc-for list="{{{{ nav }}}}" as="n" hint-placeholder-count="6">
<a href="{{{{ n.href }}}}" aria-current="{{{{ n.current }}}}" style="padding: 8px 12px; border-radius: 9999px; text-decoration: none; font-size: 14px; line-height: 20px; font-weight: 500; background: {{{{ n.bg }}}}; color: {{{{ n.fg }}}}">{{{{ n.label }}}}</a>
</sc-for>
</nav>
<div style="display: flex; align-items: center; gap: 8px">
<a class="btn" href="Language.dc.html" aria-label="Change language, English selected" style="display: flex; align-items: center; gap: 8px; padding: 8px 12px; border-radius: 9999px; color: {NAVY}; text-decoration: none; font-size: 14px; line-height: 20px; font-weight: 600; background: {SOFT}">{ic("translate", 16, NAVY)}EN</a>
<a class="btn" href="https://merus.expo.app" style="padding: 8px 12px; border-radius: 9999px; background: {NAVY}; color: #FFFFFF; text-decoration: none; font-size: 14px; line-height: 20px; font-weight: 600">Open web app</a>
</div>
<div aria-hidden="true" style="position: absolute; left: 40px; right: 40px; bottom: -12px; height: 12px">
<div style="position: absolute; left: 0; right: 0; top: 5px; border-top: 2px dotted #F9B88C"></div>
<img class="drive" src="{B['car']}" alt="" style="position: absolute; left: 0; top: -6px; width: 32px; height: 18px; offset-path: path('M0 6 L700 6'); offset-distance: 35%">
</div>
</div>
</div>
</div>'''

logic = '''renderVals() {
    const active = this.props.active ?? 'home';
    const areas = [{ name: 'Ilorin', note: 'Kwara State' }, { name: 'Oyo', note: 'Oyo State' }];
    const loop = [...areas, ...areas, ...areas, ...areas, ...areas, ...areas, ...areas, ...areas];
    const items = [['ride','Ride','Ride.dc.html'],['send','Send','Send.dc.html'],['business','Business','Business.dc.html'],['drive','Drive','Drive.dc.html'],['prices','Prices','Prices.dc.html'],['about','About','About.dc.html']];
    const nav = items.map(([id, label, href]) => ({ label, href, current: id === active ? 'page' : 'false', bg: id === active ? '#EEF1F5' : 'transparent', fg: id === active ? '#041F3C' : '#4A5A6C' }));
    return { loop, nav };
  }'''

write('Header.dc.html', doc('MERUS header', hdr, css, props='{"active":{"editor":"enum","options":["home","ride","send","business","drive","prices","about"],"default":"home"}}', logic=logic, h=152))

col = lambda title, links: f'<div style="display: flex; flex-direction: column; gap: 12px"><p style="margin: 0 0 4px; font-size: 16px; line-height: 24px; font-weight: 600; color: #FFFFFF">{title}</p>' + ''.join(f'<a href="{h}" style="font-size: 14px; line-height: 20px; color: #C9D4E2; text-decoration: none">{t}</a>' for t, h in links) + '</div>'

pill = lambda icon, label, href: f'<a class="btn" href="{href}" style="display: flex; align-items: center; gap: 8px; padding: 8px 12px; border-radius: 9999px; background: #0E2A47; color: #FFFFFF; text-decoration: none; font-size: 14px; line-height: 20px; font-weight: 600">{ic(icon, 16, "#FFFFFF")}{label}</a>'

ftr = f'''<footer style="font-family: 'Manrope', system-ui, sans-serif; width: 100%; background: {NAVY}; color: #C9D4E2; padding: 80px 40px 40px; box-sizing: border-box">
<div style="max-width: 1200px; margin: 0 auto">
<div style="display: flex; justify-content: space-between; align-items: center; gap: 24px; flex-wrap: wrap">
<a href="Main.dc.html" style="display: flex; align-items: center; gap: 8px; color: #FFFFFF; text-decoration: none"><img src="{B['logo_light']}" alt="" style="width: 40px; height: 24px; object-fit: contain"><span style="font-size: 20px; line-height: 28px; font-weight: 700">MERUS</span></a>
<a class="btn" href="#help" style="display: flex; align-items: center; gap: 8px; padding: 8px 12px; border-radius: 12px; border: 1px solid #3A5373; color: #FFFFFF; text-decoration: none; font-size: 14px; line-height: 20px; font-weight: 600">{ic("headset", 16, "#FFFFFF")}Get help in the app</a>
</div>
<div style="margin-top: 64px; display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 40px">
{col("Company", [("About us", "About.dc.html"), ("How we charge", "Prices.dc.html"), ("Where we operate", "Area.dc.html"), ("Contact support", "#support")])}
{col("Products", [("Ride", "Ride.dc.html"), ("Send a parcel", "Send.dc.html"), ("Wallet", "Main.dc.html#wallet"), ("Web app", "https://merus.expo.app")])}
{col("Work with us", [("Drive with MERUS", "Drive.dc.html"), ("MERUS for business", "Business.dc.html"), ("Business API docs", "Business.dc.html#api")])}
{col("Safety and legal", [("Safety", "Main.dc.html#safety"), ("Privacy", "#privacy"), ("Terms", "#terms"), ("Delete your account", "#delete")])}
</div>
<div style="margin-top: 64px; display: flex; justify-content: space-between; align-items: center; gap: 24px; flex-wrap: wrap">
<div style="display: flex; gap: 12px; flex-wrap: wrap">{store("android")}{store("ios")}</div>
<div style="display: flex; gap: 8px">{pill("translate", "English", "Language.dc.html")}{pill("map-pin", "Ilorin", "Area.dc.html")}</div>
</div>
<div style="margin-top: 48px; padding-top: 24px; border-top: 1px solid #1B3D63; display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; font-size: 12px; line-height: 16px; color: #9FB2C8">
<p style="margin: 0">© 2026 Velaris Technologies Limited</p>
<div style="display: flex; gap: 24px"><a href="#privacy" style="color: #9FB2C8; text-decoration: none">Privacy</a><a href="#accessibility" style="color: #9FB2C8; text-decoration: none">Accessibility</a><a href="#terms" style="color: #9FB2C8; text-decoration: none">Terms</a></div>
</div>
</div>
</footer>'''

write('Footer.dc.html', doc('MERUS footer', ftr, h=640))

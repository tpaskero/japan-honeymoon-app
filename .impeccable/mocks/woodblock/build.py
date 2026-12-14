"""Modern Woodblock: phone screens + laptop page for the honeymoon app.
Run: python3 build.py  -> writes *.html next to this file."""
import os

HERE = os.path.dirname(os.path.abspath(__file__))
MAP = "https://vgbujcuwptvheqijyjbe.supabase.co/storage/v1/object/public/hmac-uploads/projects/e7b62921-fb12-4f5b-842b-0d926b4fc90f/content-assets/map-asakusa-3d-light/map-light.jpg"
FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Shippori+Mincho+B1:wght@600;800&family=Zen+Kaku+Gothic+New:wght@400;500;700&display=swap">'

ICON = {
    "today": '<path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/><circle cx="12" cy="12" r="4"/>',
    "trip": '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/>',
    "explore": '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    "quests": '<path d="M12 3 4 7v5c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V7l-8-4z"/><path d="m9 12 2 2 4-4"/>',
    "money": '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M16 15h2"/>',
    "minus": '<path d="M5 12h14"/>',
    "plus": '<path d="M12 5v14M5 12h14"/>',
    "nav": '<path d="m4 11 16-7-7 16-2-7-7-2z"/>',
    "clock": '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
    "chev": '<path d="m9 6 6 6-6 6"/>',
    "grip": '<path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01"/>',
    "walk": '<circle cx="13" cy="4.5" r="1.5"/><path d="m10 21 2-6-3-3 1-4 4 3 3 1M9 12l-2 3"/>',
    "train": '<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M8 21l2-4M16 21l-2-4M9 14h.01M15 14h.01"/>',
    "heart": '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    "bag": '<path d="M5 8h14l-1 12H6L5 8zM9 8V6a3 3 0 0 1 6 0v2"/>',
    "bowl": '<path d="M4 11h16a8 8 0 0 1-16 0zM9 4c0 2 2 2 2 4M14 4c0 2 2 2 2 4"/>',
    "more": '<path d="M6 12h.01M12 12h.01M18 12h.01"/>',
    "check": '<path d="m5 12 5 5 9-10"/>',
    "edit": '<path d="M4 20h4L19 9l-4-4L4 16v4zM14 6l4 4"/>',
}


def ic(name, size=20, cls=""):
    return (f'<svg class="ic {cls}" width="{size}" height="{size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" '
            f'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{ICON[name]}</svg>')


BASE_CSS = """
:root{--ink:#16213a;--ink2:#4c5568;--ink3:#666d7e;--paper:#f7f4ee;--card:#fffdf9;--rule:#e6e0d4;--indigo:#1f3b66;--sky1:#1c3d6e;--sky2:#4f78a8;--dusk:#e9b7a3;--peach:#f6dcc9;--ver:#c8361d;--verInk:#a92b15;--moss:#2f6b4a;--mossBg:#e4efe6;--gold:#a8741a}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:"Zen Kaku Gothic New",-apple-system,system-ui,sans-serif;color:var(--ink);background:var(--paper);-webkit-font-smoothing:antialiased;font-feature-settings:"tnum" 1}
a{color:inherit;text-decoration:none}
.mincho{font-family:"Shippori Mincho B1",serif}
.ic{flex:none}
.seal{flex:none;width:34px;height:34px;border-radius:7px;display:grid;place-items:center;font-family:"Zen Kaku Gothic New",sans-serif;font-weight:700;font-size:16px;line-height:1;padding-bottom:.04em;font-feature-settings:"lnum" 1,"tnum" 1;font-variant-numeric:lining-nums;border:1.75px solid var(--ink);color:var(--ink);background:var(--card)}
.seal.next{background:var(--card);border:2.25px solid var(--ver);color:var(--ver)}
.seal.done{background:var(--ver);border-color:var(--ver);color:var(--card);transform:rotate(-6deg)}
.seal.lg{width:44px;height:44px;font-size:22px;border-radius:9px}
.seal.sm{width:26px;height:26px;font-size:13px;border-radius:6px}
.slip{writing-mode:vertical-rl;background:#f8f0e2;color:var(--ink);font-family:"Shippori Mincho B1",serif;font-weight:800;font-size:20px;letter-spacing:.06em;padding:10px 8px;border:2px solid var(--ver);outline:1px solid rgba(248,240,226,.8);outline-offset:2px;display:flex;align-items:center;gap:6px;box-shadow:0 8px 18px -6px rgba(8,18,40,.45)}
.slip small{font-size:12px;color:var(--ver)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;height:44px;padding:0 18px;border-radius:999px;font-weight:700;font-size:15px;white-space:nowrap}
.btn.primary{background:var(--ver);color:#fff8ef}
.btn.line{border:1.5px solid var(--ink);color:var(--ink)}
.btn.quiet{background:#ece6da;color:var(--ink)}
.tag{display:inline-flex;align-items:center;gap:4px;font-size:11.5px;font-weight:700;padding:2px 8px;border-radius:999px}
.tag.booked{background:var(--mossBg);color:var(--moss)}
.tag.quest{background:#f6e7c8;color:#7a5410}
.meta{font-size:13px;color:var(--ink2)}
"""

PHONE_CSS = """
body{width:390px;height:844px;overflow:hidden;position:relative}
.sky{position:absolute;inset:0 0 auto 0;height:236px;background:linear-gradient(180deg,var(--sky1) 0%,var(--sky2) 38%,var(--dusk) 78%,var(--peach) 100%)}
.map{position:absolute;left:0;right:0;top:150px;height:250px;background:url('MAP') center 42%/cover;filter:saturate(.8) sepia(.12) contrast(1.04);-webkit-mask:linear-gradient(180deg,transparent 0,#000 64px,#000 100%)}
.status{position:absolute;top:14px;left:30px;right:26px;display:flex;justify-content:space-between;color:#fff;font:600 15px -apple-system,system-ui}
.head{position:absolute;top:50px;left:20px;right:18px;display:flex;justify-content:space-between;align-items:flex-start;color:#fff}
.head .date{font-size:13.5px;font-weight:500;opacity:.92}
.head .place{font-size:30px;font-weight:700;letter-spacing:-.01em;line-height:1.15;margin-top:2px}
.head .wx{font-size:13px;opacity:.88;margin-top:4px;display:flex;align-items:center;gap:6px}
.pin{position:absolute;display:flex;align-items:center;gap:6px;background:var(--card);border-radius:9px;padding:3px 9px 3px 3px;font-size:12.5px;font-weight:700;box-shadow:0 6px 14px -4px rgba(16,24,48,.35)}
.pin .seal{width:24px;height:24px;font-size:13px;border-radius:6px}
.pin.dim{opacity:.72}
.sheet{position:absolute;left:0;right:0;bottom:0;background:var(--paper);border-radius:26px 26px 0 0;box-shadow:0 -10px 30px -12px rgba(16,24,48,.3);padding:8px 20px 120px}
.grab{width:36px;height:5px;border-radius:9px;background:#d8d1c3;margin:0 auto 12px}
.title{font-family:"Shippori Mincho B1",serif;font-weight:800;font-size:25px;line-height:1.15;letter-spacing:-.01em}
.tabbar{position:absolute;left:14px;right:14px;bottom:24px;height:62px;border-radius:999px;background:rgba(255,253,249,.94);border:1px solid var(--rule);box-shadow:0 10px 26px -10px rgba(16,24,48,.35);display:flex;justify-content:space-around;align-items:center;padding:0 6px}
.tabbar a{display:flex;flex-direction:column;align-items:center;gap:3px;font-size:11px;font-weight:700;color:var(--ink3);width:62px;padding:6px 0;border-radius:999px}
.tabbar a.on{color:var(--indigo);background:#e8ecf3}
.home{position:absolute;bottom:8px;left:50%;width:134px;height:5px;margin-left:-67px;border-radius:9px;background:var(--ink)}
.scrim{position:absolute;inset:0;background:rgba(14,22,40,.42)}
.iconbtn{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.18);color:#fff}
.row{display:flex;align-items:center;gap:12px;padding:12px 0;border-top:1px solid var(--rule)}
.row .main{flex:1;min-width:0}
.row b{display:block;font-size:15.5px;font-weight:700;line-height:1.3}
.row span.s{font-size:12.5px;color:var(--ink2)}
.time{width:44px;font-size:13px;font-weight:700;color:var(--ink2);text-align:right;flex:none}
"""


def tabbar(on):
    items = [("today", "Today"), ("trip", "Trip"), ("explore", "Explore"), ("quests", "Quests"), ("money", "Money")]
    out = '<nav class="tabbar">'
    for i, (k, label) in enumerate(items):
        out += f'<a id="tab-{k}" class="{"on" if k == on else ""}" href="#">{ic(k, 22)}{label}</a>'
    return out + '</nav><div class="home"></div>'


def page(body, css, w=390, h=844):
    return (f'<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width={w}">{FONTS}'
            f'<style>{BASE_CSS}{css.replace("MAP", MAP)}</style></head><body><div id="root">{body}</div></body></html>')


def sky_head(date, place, wx, slip, slipsub):
    return (f'<div class="sky"></div><div class="map"></div>'
            f'<div class="status"><span>9:18</span><span>5G</span></div>'
            f'<div class="head"><div><div class="place">{place}</div>'
            f'<div class="wx">{date} · {wx}</div></div><div class="slip">{slip}<small>{slipsub}</small></div></div>')


ROUTE_SVG = ('<svg style="position:absolute;left:0;top:150px" width="390" height="250" viewBox="0 0 390 250" fill="none">'
             '<path d="M70 150 C 120 120, 150 130, 178 128 S 250 160, 282 190" stroke="#c8361d" stroke-width="3" '
             'stroke-dasharray="2 7" stroke-linecap="round"/></svg>')

# ---------------------------------------------------------------- Today
TODAY_CSS = PHONE_CSS + """
.sheet{top:318px}
.next{margin-top:6px!important}
.fade{position:absolute;left:0;right:0;bottom:0;height:150px;background:linear-gradient(180deg,rgba(247,244,238,0),var(--paper) 45%)}
.toprow{display:flex;justify-content:space-between;align-items:flex-start;gap:12px}
.editlink{white-space:nowrap}
.editlink{font-size:15px;font-weight:700;color:var(--indigo);padding-top:4px}
.next{margin-top:14px;background:var(--card);border:1px solid var(--rule);border-radius:20px;padding:14px}
.next .top{display:flex;gap:12px;align-items:center}
.next b{font-size:18px;font-weight:700;display:block;line-height:1.25}
.leave{display:flex;align-items:center;gap:6px;font-size:13.5px;color:var(--ink);font-weight:500;margin-top:3px}
.leave em{font-style:normal;color:var(--verInk);font-weight:700}
.how{font-size:12.5px;color:var(--ink2);display:flex;align-items:center;gap:5px;margin-top:2px}
.acts{display:flex;gap:8px;margin-top:12px}.acts .btn{flex:1}
.list{margin-top:10px}
.row.past b{color:var(--ink3);font-weight:500}
.free{display:flex;align-items:center;gap:12px;margin:4px 0;padding:12px 14px;border:1.5px dashed #cfc6b4;border-radius:16px;background:#fbf8f2}
.free .main{flex:1}.free b{font-size:14.5px;display:block}.free span{font-size:12.5px;color:var(--ink2)}
"""


DARK_CSS = """
:root{--ink:#ece6da;--ink2:#b5b0a6;--ink3:#9a968e;--paper:#121722;--card:#1a2130;--rule:#2b3344;--indigo:#9db6e0;--sky1:#060d1c;--sky2:#13284a;--dusk:#3d3556;--peach:#1d2131;--ver:#e0583d;--verInk:#f07a5f;--moss:#7cc49a;--mossBg:#1f3a2b}
.map{background-image:url('MAPDARK')!important;filter:saturate(.7) brightness(.95)!important}
.btn.primary,.seal.done{color:#fff8ef}
.tabbar{background:rgba(26,33,48,.94)}.tabbar a.on{background:#24314a}
.free{background:#161c29;border-color:#3a4254}
.fade{background:linear-gradient(180deg,rgba(18,23,34,0),var(--paper) 45%)}
.slip{background:#efe5d2;color:#16213a}
.pin{background:var(--card);color:var(--ink)}
.home{background:#ece6da}
"""


def today(dark=False):
    b = sky_head("Sat, Dec 11", "Asakusa", "8° clear · sunset 4:29", "浅草", "二")
    b += ROUTE_SVG
    b += '<div class="pin dim" style="top:282px;left:34px"><span class="seal sm done">1</span>Senso-ji</div>'
    b += '<div class="pin" style="top:262px;left:150px"><span class="seal sm next">2</span>Kappabashi</div>'
    b += '<div class="pin" style="top:326px;left:250px;opacity:.0"></div>'
    b += '<div class="sheet"><div class="grab"></div>'
    b += ('<div class="toprow"><div><div class="title">Temples, knives &amp; neon</div>'
          '<div class="meta" style="margin-top:4px">Day 2 of 17 · 1 of 4 stops done</div></div>'
          '<a id="edit-day" class="editlink" href="#">Edit</a></div>')
    b += ('<div class="next"><div class="top"><span class="seal lg next">2</span><div>'
          '<b>Kappabashi knife street</b>'
          f'<div class="leave">Leave by 9:30 · <em>in 12 min</em></div>'
          f'<div class="how">{ic("train", 14)}Ginza line, 2 stops · 11 min</div></div></div>'
          f'<div class="acts"><a id="go" class="btn primary" href="#">{ic("nav", 17)}Directions</a>'
          f'<a id="late" class="btn line" href="#">{ic("clock", 17)}Running late</a></div></div>')
    b += ('<div class="row past" style="border-top:0;margin-top:10px;padding:6px 0"><span class="time">8:00</span><span class="seal sm done">1</span><div class="main">'
          '<b style="font-size:14px">Senso-ji · done 8:40</b></div><span class="s" style="font-size:12.5px;color:var(--moss);font-weight:700">+3 pts</span></div>')
    b += '<div class="list">'
    b += ('<div class="row"><span class="time">13:00</span><span class="seal">3</span><div class="main">'
          '<b>Lunch at Asakusa Imahan</b><span class="s">Sukiyaki · 1 h 30</span></div><span class="tag booked">Booked</span></div>')
    b += (f'<a id="free" class="free" href="#">{ic("explore", 20)}<div class="main"><b>Free 2:30 – 6:00</b>'
          f'<span>6 saved places within 15 min</span></div>{ic("chev", 18)}</a>')
    b += ('<div class="row"><span class="time">18:00</span><span class="seal">4</span><div class="main">'
          '<b>Hoppy Street izakaya crawl</b><span class="s">Walk 8 min from hotel</span></div></div>')
    b += '</div></div><div class="fade"></div>' + tabbar("today")
    return page(b, TODAY_CSS + (DARK_CSS.replace('MAPDARK', MAP.replace('light', 'dark')) if dark else ''))


# ---------------------------------------------------------------- Trip (plan)
TRIP_CSS = PHONE_CSS + """
.sky{height:200px}
.map{top:120px;height:150px;-webkit-mask:linear-gradient(180deg,transparent 0,#000 50px,#000 70%,transparent)}
.head .place{font-size:28px}
.days{position:absolute;top:190px;left:0;right:0;display:flex;gap:8px;padding:0 20px;overflow:hidden}
.day{flex:none;width:50px;padding:6px 0 7px;box-shadow:0 6px 14px -8px rgba(16,24,48,.35);border-radius:14px;background:var(--card);border:1px solid var(--rule);display:flex;flex-direction:column;align-items:center;gap:2px;font-size:11px;font-weight:700;color:var(--ink2)}
.day .n{font-variant-numeric:lining-nums;font-feature-settings:"lnum" 1;font-family:"Shippori Mincho B1",serif;font-weight:800;font-size:19px;color:var(--ink);line-height:1.1}
.day .dot{width:7px;height:7px;border-radius:50%;margin-top:3px}
.day.on{background:var(--ink);border-color:var(--ink);color:#c9cfdb}.day.on .n{color:#fff}
.sheet{top:262px;border-radius:24px 24px 0 0;box-shadow:none;background:var(--paper);padding-top:16px}
.days{top:190px!important;z-index:2}
.city{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:700;color:var(--ink2)}
.city i{width:8px;height:8px;border-radius:50%;background:var(--indigo)}
.dayhead{display:flex;justify-content:space-between;align-items:center;margin-top:6px}
.legline{display:flex;align-items:center;gap:8px;padding:2px 0 2px 58px;font-size:12px;color:var(--ink3);height:30px}
.legline .ln{position:absolute}
.add{display:flex;align-items:center;gap:8px;margin:2px 0 2px 58px;height:34px;padding:0 12px;border-radius:10px;border:1.5px dashed #cfc6b4;color:var(--indigo);font-size:13.5px;font-weight:700;width:fit-content}
.grip{color:var(--ink3)}
.row{padding:11px 0}
.row.lift{background:var(--card);border:1px solid #c9c0ad;border-radius:14px;padding:11px 10px;margin:0 -10px;box-shadow:0 14px 28px -12px rgba(16,24,48,.4)}
.ideas{margin-top:14px;font-size:13px;font-weight:700;color:var(--ink2);display:flex;justify-content:space-between}
.chips{display:flex;gap:8px;margin-top:8px}
.fade{position:absolute;left:0;right:0;bottom:0;height:130px;background:linear-gradient(180deg,rgba(247,244,238,0),var(--paper) 50%)}
.chip{padding:8px 12px;border-radius:12px;background:#ece6da;font-size:13px;font-weight:700;white-space:nowrap}
"""


def trip():
    b = ('<div class="sky"></div><div class="map"></div><div class="status"><span>9:18</span><span>5G</span></div>'
         f'<div class="head"><div><div class="place">Our trip</div><div class="wx">Dec 10 – 26 · 17 days</div></div>'
         f'<div style="display:flex;gap:8px"><a id="trip-more" class="iconbtn" href="#" aria-label="More: bookings, phrases, memories">{ic("more", 22)}</a>'
         f'<a id="trip-add" class="iconbtn" href="#" aria-label="Add stop">{ic("plus", 22)}</a></div></div>')
    cities = {"tokyo": "#1f3b66", "shibu": "#2a7f84", "kana": "#a8741a", "kyoto": "#6b3a5a"}
    days = [("Fri", 10, "tokyo"), ("Sat", 11, "tokyo"), ("Sun", 12, "tokyo"), ("Mon", 13, "shibu"), ("Tue", 14, "kana"), ("Wed", 15, "kyoto")]
    b += '<div class="days">'
    for wd, n, c in days:
        on = " on" if n == 11 else ""
        b += f'<a id="d{n}" class="day{on}" href="#">{wd}<span class="n">{n}</span><span class="dot" style="background:{cities[c]}"></span></a>'
    b += '</div>'
    b += '<div class="sheet">'
    b += (f'<div class="dayhead" style="margin-top:0"><div class="title">Temples, knives &amp; neon</div>'
          f'<a id="day-more" href="#" style="color:var(--ink2)" aria-label="Day options">{ic("more", 24)}</a></div>')
    b += '<div class="city" style="margin-top:4px"><i></i>Tokyo · Asakusa · night 2 of 3 · 1 of 4 done</div>'
    b += '<div style="margin-top:10px">'
    stops = [("8:00", "1", "done", "Senso-ji before the crowds", "1 h · Done"),
             ("9:30", "2", "next", "Kappabashi knife street", "2 h · Shopping"),
             ("13:00", "3", "", "Lunch at Asakusa Imahan", "1 h 30 · Booked"),
             ("18:00", "4", "", "Hoppy Street izakaya crawl", "2 h · Walk 8 min from hotel")]
    legs = ["Ginza line · 11 min", None, "Walk · 9 min"]
    for i, (t, n, st, name, sub) in enumerate(stops):
        lift = " lift" if i == 2 else ""
        b += (f'<div class="row{lift}"><span class="time">{t}</span><span class="seal {st}">{n}</span><div class="main"><b>{name}</b>'
              f'<span class="s">{sub}</span></div>{ic("grip", 22, "grip")}</div>')
        if i == 0:
            b += f'<div class="legline">{ic("train", 14)}Ginza line · 11 min</div>'
        if i == 1:
            b += f'<a id="add-gap" class="add" href="#">{ic("plus", 16)}Add stop · 11:30 – 13:00 free</a>'
        if i == 2:
            b += f'<a id="add-gap2" class="add" href="#">{ic("plus", 16)}Add stop · 2:30 – 6:00 free</a>'
    b += '</div>'
    b += '<div class="ideas"><span>Ideas for today</span><a id="ideas-all" href="#" style="color:var(--indigo)">See all</a></div>'
    b += '<div class="chips"><span class="chip">Sumida river walk</span><span class="chip">Kama-asa knives</span><span class="chip">Melon pan</span></div>'
    b += '</div><div class="fade"></div>' + tabbar("trip")
    return page(b, TRIP_CSS)


# ---------------------------------------------------------------- Stop edit
FORM_CSS = PHONE_CSS + """
.sheet{top:118px;padding:0 0 40px;border-radius:22px 22px 0 0}
.bar{display:flex;justify-content:space-between;align-items:center;padding:14px 18px 10px;font-size:16px}
.bar a{color:var(--indigo);font-weight:500}.bar a.done{font-weight:700}
.bar b{font-weight:700}
.namebox{margin:6px 18px 0;display:flex;gap:12px;align-items:center}
.namebox .nm{font-family:"Shippori Mincho B1",serif;font-weight:800;font-size:23px;line-height:1.2}
.group{margin:16px 18px 0;background:var(--card);border:1px solid var(--rule);border-radius:14px;overflow:hidden}
.li{display:flex;align-items:center;justify-content:space-between;min-height:48px;padding:0 14px;font-size:15.5px;border-top:1px solid var(--rule)}
.li:first-child{border-top:0}
.li .v{color:var(--ink2);display:flex;align-items:center;gap:6px}
.pill{background:#ece6da;color:var(--ink);font-weight:700;padding:5px 10px;border-radius:8px;font-size:15px}
.step{display:flex;border:1px solid var(--rule);border-radius:9px;overflow:hidden}.step span{width:44px;height:32px;display:grid;place-items:center;font-size:20px;color:var(--ink)}
.step span+span{border-left:1px solid var(--rule)}
.tog{width:51px;height:31px;border-radius:999px;background:var(--moss);position:relative}.tog:after{content:"";position:absolute;right:2px;top:2px;width:27px;height:27px;border-radius:50%;background:#fff;box-shadow:0 2px 4px rgba(0,0,0,.2)}
.note{min-height:74px;align-items:flex-start;padding:12px 14px;color:var(--ink);font-size:15px;line-height:1.45}
.cap{margin:16px 32px 0;font-size:12.5px;color:var(--ink3)}
.danger{color:var(--verInk);font-weight:700}
"""


def stop_edit():
    b = sky_head("Sat, Dec 11", "Asakusa", "8° clear", "浅草", "二")
    b += '<div class="scrim"></div><div class="sheet">'
    b += '<div class="bar"><a id="cancel" href="#">Cancel</a><b>Edit stop</b><a id="save" class="done" href="#">Done</a></div>'
    b += '<div class="namebox"><span class="seal lg">3</span><div><div class="nm">Lunch at Asakusa Imahan</div><div class="meta">Sukiyaki · 3-1-12 Nishiasakusa</div></div></div>'
    b += '<div class="group">'
    b += f'<div class="li">Day<span class="v">Sat, Dec 11 {ic("chev", 16)}</span></div>'
    b += '<div class="li">Starts<span class="pill">1:00 PM</span></div>'
    b += '<div class="li">How long<span class="v"><span style="color:var(--ink);font-weight:700;margin-right:6px">1 h 30</span><span class="step"><span aria-label="Shorter">'+ic("minus",18)+'</span><span aria-label="Longer">'+ic("plus",18)+'</span></span></span></div>'
    b += '</div><div class="group">'
    b += '<div class="li">Booked<span class="tog"></span></div>'
    b += f'<div class="li">Confirmation<span class="v">IMH-2291 {ic("chev", 16)}</span></div>'
    b += f'<div class="li">Quest<span class="v"><span class="tag quest">Side · +1</span>Eat sukiyaki {ic("chev", 16)}</span></div>'
    b += '</div><div class="group"><div class="li note">Ask for the counter seats. Card OK. Lindsey: no raw egg, ask for it cooked.</div></div>'
    b += '<div class="cap">Changes save for both of you.</div>'
    b += '<div class="group"><a id="move" class="li" href="#" style="color:var(--indigo);font-weight:700">Move to another day</a>'
    b += '<a id="remove" class="li danger" href="#">Remove from this day</a></div>'
    b += '</div>'
    return page(b, FORM_CSS)


# ---------------------------------------------------------------- Running late
LATE_CSS = FORM_CSS + """
.sheet{top:150px}
.seg{margin:14px 18px 0;display:flex;background:#ece6da;border-radius:11px;padding:3px}
.seg span{flex:1;text-align:center;padding:8px 0;font-size:14.5px;font-weight:700;color:var(--ink2);border-radius:9px}
.seg span.on{background:var(--card);color:var(--ink);box-shadow:0 2px 6px rgba(16,24,48,.15)}
.h{margin:18px 18px 0;font-size:13px;font-weight:700;color:var(--ink2)}
.opt{display:flex;gap:12px;align-items:flex-start;padding:12px 14px;border-top:1px solid var(--rule)}
.opt:first-child{border-top:0}
.radio{flex:none;width:22px;height:22px;border-radius:50%;border:2px solid #bdb4a2;margin-top:1px}
.radio.on{border:7px solid var(--indigo)}
.opt b{display:block;font-size:15px}.opt span{font-size:12.5px;color:var(--ink2)}
.pv{display:flex;align-items:center;gap:10px;padding:9px 14px;border-top:1px solid var(--rule);font-size:14.5px}
.pv:first-child{border-top:0}
.pv .old{width:42px;color:var(--ink3);text-decoration:line-through;font-size:13px}
.pv .new{width:46px;font-weight:700}
.pv .nm{flex:1}
.cta{position:absolute;left:18px;right:18px;bottom:34px}.cta .btn{width:100%;height:52px;font-size:16px}
"""


def late():
    b = sky_head("Sat, Dec 11", "Asakusa", "8° clear", "浅草", "二")
    b += '<div class="scrim"></div><div class="sheet">'
    b += '<div class="bar"><a id="late-cancel" href="#">Cancel</a><b>Running late</b><span style="width:52px"></span></div>'
    b += '<div class="seg"><span>15 min</span><span class="on">30 min</span><span>45 min</span><span>1 hour</span></div>'
    b += '<div class="h">Lunch is booked for 1:00, so something has to give</div>'
    b += '<div class="group" style="margin-top:8px">'
    b += '<div class="opt"><span class="radio on"></span><div><b>Shorten Kappabashi</b><span>Keeps lunch on time. 1 h 30 instead of 2 h.</span></div></div>'
    b += '<div class="opt"><span class="radio"></span><div><b>Push everything 30 min</b><span>Lunch would start at 1:30. Call Imahan first.</span></div></div>'
    b += '<div class="opt"><span class="radio"></span><div><b>Skip Kappabashi today</b><span>Moves it to your ideas for Sun, Dec 12.</span></div></div>'
    b += '</div><div class="h">Your day after this</div><div class="group" style="margin-top:8px">'
    b += '<div class="pv"><span class="old">9:30</span><span class="new">10:00</span><span class="seal sm next">2</span><span class="nm">Kappabashi · until 11:30</span></div>'
    b += '<div class="pv"><span class="old"></span><span class="new">13:00</span><span class="seal sm">3</span><span class="nm">Imahan lunch</span></div>'
    b += '<div class="pv"><span class="old"></span><span class="new">18:00</span><span class="seal sm">4</span><span class="nm">Hoppy Street</span></div>'
    b += '</div><div class="cta"><a id="apply-late" class="btn primary" href="#">Update today</a></div></div>'
    return page(b, LATE_CSS)


# ---------------------------------------------------------------- Explore (free time)
EXP_CSS = PHONE_CSS + """
.sky{height:190px}.map{top:120px;height:230px}
.head .place{font-size:28px}
.sheet{top:300px}
.seg{display:flex;background:#ece6da;border-radius:11px;padding:3px}
.seg span{flex:1;text-align:center;padding:8px 0;font-size:14px;font-weight:700;color:var(--ink2);border-radius:9px}
.seg span.on{background:var(--card);color:var(--ink);box-shadow:0 2px 6px rgba(16,24,48,.15)}
.ctx{margin-top:12px;font-size:13.5px;color:var(--ink2)}
.ctx b{color:var(--ink)}
.cat{flex:none;width:40px;height:40px;border-radius:10px;display:grid;place-items:center;background:#ece6da;color:var(--ink)}
.add{flex:none;height:34px;padding:0 13px;border-radius:999px;background:var(--ink);color:#fff;font-size:13.5px;font-weight:700;display:flex;align-items:center;gap:4px}
.who{display:inline-flex;margin-left:4px;vertical-align:-3px}.who i{width:17px;height:17px;border-radius:50%;font-style:normal;font-size:9.5px;font-weight:700;color:#fff;display:grid;place-items:center;border:1.5px solid var(--paper)}
.who i+i{margin-left:-5px}
.here{position:absolute;width:20px;height:20px;border-radius:50%;background:var(--indigo);border:3.5px solid #fff;box-shadow:0 0 0 8px rgba(31,59,102,.22),0 4px 10px rgba(16,24,48,.35)}
.mk{position:absolute;width:26px;height:26px;border-radius:50%;background:var(--ink);color:#fff;font-size:12.5px;font-weight:700;display:grid;place-items:center;border:2px solid #fff;box-shadow:0 4px 10px -2px rgba(16,24,48,.4)}
.cat{position:relative}
"""


def explore():
    b = ('<div class="sky"></div><div class="map"></div><div class="status"><span>2:24</span><span>5G</span></div>'
         f'<div class="head"><div><div class="place">Near Imahan</div><div class="wx">Free until 6:00</div></div>'
         f'<a id="exp-search" class="iconbtn" href="#">{ic("explore", 20)}</a></div>')
    b += '<div class="here" style="top:232px;left:170px"></div>'
    for k, (t, l) in enumerate([(176, 82), (204, 292), (262, 236), (286, 96)]):
        b += f'<div class="mk" style="top:{t}px;left:{l}px">{k + 1}</div>'
    b += '<div class="sheet"><div class="grab"></div>'
    b += '<div class="seg"><span class="on">Everything</span><span>Food</span><span>Do</span><span>Shops</span></div>'
    b += '<div class="ctx"><b>6 saved places</b> you can reach and still be back by 6:00</div>'
    rows = [("bag", "Kama-asa knives", "Shop · 3 min walk", True),
            ("walk", "Sumida river walk", "Do · 12 min walk · sunset 4:29", True),
            ("bowl", "Pelican bakery", "Food · 6 min walk · closes 5:00", False),
            ("quests", "Hoppy Street early drink", "Side quest +1 · 10 min walk", True)]
    for i, (icn, name, sub, both) in enumerate(rows):
        who = '<span class="who"><i style="background:#1f3b66">T</i><i style="background:#2a7f84">L</i></span>' if both else '<span class="who"><i style="background:#2a7f84">L</i></span>'
        b += (f'<div class="row"><span class="cat">{ic(icn, 20)}<i class="mk" style="top:-6px;left:-6px;width:19px;height:19px;font-size:10px;font-style:normal;border-width:1.5px">{i + 1}</i></span><div class="main"><b>{name}{who}</b>'
              f'<span class="s">{sub}</span></div><a id="add-{i}" class="add" href="#">{ic("plus", 15)}Add</a></div>')
    b += '</div>' + tabbar("explore")
    return page(b, EXP_CSS)


# ---------------------------------------------------------------- Laptop
WEB_CSS = """
body{width:1440px;height:900px;overflow:hidden;position:relative}
.top{position:absolute;inset:0 0 auto 0;height:64px;background:var(--paper);border-bottom:1px solid var(--rule);display:flex;align-items:center;padding:0 24px;gap:28px;z-index:3}
.brand{display:flex;align-items:center;gap:10px;font-weight:700;font-size:17px;width:252px}
.brand .seal{width:30px;height:30px;font-size:15px}
.tabs{display:flex;gap:4px}.tabs a{display:flex;align-items:center;gap:7px;padding:9px 14px;border-radius:999px;font-size:14.5px;font-weight:700;color:var(--ink2)}
.tabs a.on{background:#e8ecf3;color:var(--indigo)}
.right{margin-left:auto;display:flex;align-items:center;gap:12px}
.av{display:flex}.av i{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;font-style:normal;color:#fff;font-weight:700;font-size:13px;border:2px solid var(--paper)}.av i+i{margin-left:-8px}
.rail{position:absolute;top:64px;bottom:0;left:0;width:300px;background:var(--paper);border-right:1px solid var(--rule);padding:18px 16px;overflow:hidden}
.cityh{display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:700;color:var(--ink2);margin:14px 6px 6px}
.cityh i{width:8px;height:8px;border-radius:50%}
.dr{display:flex;align-items:center;gap:12px;padding:8px 10px;border-radius:12px}
.dr .dn{width:32px;text-align:center;font-family:"Shippori Mincho B1",serif;font-weight:800;font-size:20px;color:var(--ink2)}
.dr b{font-size:14.5px;display:block;line-height:1.25}.dr span{font-size:12px;color:var(--ink2)}
.dr.on{background:var(--ink);color:#fff}.dr.on span{color:#c9cfdb}.dr.on .dn{color:#fff}
.stage{position:absolute;top:64px;bottom:0;left:300px;right:440px;overflow:hidden}
.stage .sky{position:absolute;inset:0 0 auto 0;height:300px;background:linear-gradient(180deg,var(--sky1) 0%,var(--sky2) 40%,var(--dusk) 80%,var(--peach) 100%)}
.stage .map{position:absolute;inset:150px 0 0 0;background:url('MAP') center 45%/cover;filter:saturate(.8) sepia(.12) contrast(1.04);-webkit-mask:linear-gradient(180deg,transparent 0,#000 110px)}
.stage .head{position:absolute;top:30px;left:36px;right:36px;display:flex;justify-content:space-between;color:#fff}
.stage .date{font-size:15px;opacity:.92}.stage .place{font-size:40px;font-weight:700;letter-spacing:-.01em;margin-top:2px}
.stage .wx{font-size:14.5px;opacity:.9;margin-top:4px}
.stage .slip{font-size:26px;padding:14px 10px}
.pin{position:absolute;display:flex;align-items:center;gap:7px;background:var(--card);border-radius:10px;padding:4px 11px 4px 4px;font-size:14px;font-weight:700;box-shadow:0 8px 16px -6px rgba(16,24,48,.38)}
.pin .seal{width:28px;height:28px;font-size:14px;border-radius:7px}
.panel{position:absolute;top:64px;bottom:0;right:0;width:440px;background:var(--paper);border-left:1px solid var(--rule);padding:26px 28px}
.title{font-family:"Shippori Mincho B1",serif;font-weight:800;font-size:30px;line-height:1.15;letter-spacing:-.01em}
.toprow{display:flex;justify-content:space-between;align-items:flex-start}
.editlink{font-size:15px;font-weight:700;color:var(--indigo);padding-top:8px;white-space:nowrap}
.next{margin-top:18px;background:var(--card);border:1px solid var(--rule);border-radius:20px;padding:16px}
.next .t{display:flex;gap:14px;align-items:center}.next b{font-size:19px;display:block}
.leave{font-size:14px;margin-top:3px}.leave em{font-style:normal;color:var(--verInk);font-weight:700}
.how{font-size:13px;color:var(--ink2);display:flex;gap:5px;align-items:center;margin-top:2px}
.acts{display:flex;gap:8px;margin-top:14px}.acts .btn{flex:1}
.row{display:flex;align-items:center;gap:12px;padding:12px 0;border-top:1px solid var(--rule)}
.row .main{flex:1}.row b{display:block;font-size:15.5px}.row span.s{font-size:12.5px;color:var(--ink2)}
.time{width:44px;font-size:13px;font-weight:700;color:var(--ink2);text-align:right}
.grip{color:var(--ink3)}
.free{display:flex;align-items:center;gap:12px;margin:6px 0;padding:12px 14px;border:1.5px dashed #cfc6b4;border-radius:16px;background:#fbf8f2}
.free .main{flex:1}.free b{font-size:14.5px;display:block}.free span{font-size:12.5px;color:var(--ink2)}
.row.past b{color:var(--ink3);font-weight:500}
.foot{position:absolute;left:28px;right:28px;bottom:22px;display:flex;justify-content:space-between;font-size:13px;color:var(--ink2);border-top:1px solid var(--rule);padding-top:14px}
.foot b{color:var(--ink)}
"""


def web():
    tabs = [("today", "Today"), ("trip", "Trip"), ("explore", "Explore"), ("quests", "Quests"), ("money", "Money")]
    b = '<header class="top"><div class="brand">Trent &amp; Lindsey in Japan</div><nav class="tabs">'
    for k, l in tabs:
        b += f'<a id="w-{k}" class="{"on" if k == "today" else ""}" href="#">{ic(k, 18)}{l}</a>'
    b += (f'</nav><div class="right"><a id="w-add" class="btn" href="#" style="height:38px;background:var(--ink);color:#fff">{ic("plus", 16)}Add</a>'
          '<span class="av"><i style="background:#1f3b66">T</i><i style="background:#2a7f84">L</i></span></div></header>')
    b += '<aside class="rail">'
    groups = [("Tokyo · Asakusa", "#1f3b66", [(10, "Fri", "Arrive, Asakusa at night", ""), (11, "Sat", "Temples, knives & neon", "on"), (12, "Sun", "Food tour + Ueno", "")]),
              ("Shibu Onsen", "#2a7f84", [(13, "Mon", "Snow monkeys", "")]),
              ("Kanazawa → Kyoto", "#a8741a", [(14, "Tue", "Gardens, then the train", "")]),
              ("Kyoto", "#6b3a5a", [(15, "Wed", "Couples shoot + food tour", ""), (16, "Thu", "Kaomise kabuki", ""), (17, "Fri", "Nara deer day", "")])]
    for name, col, ds in groups:
        b += f'<div class="cityh"><i style="background:{col}"></i>{name}</div>'
        for n, wd, t, on in ds:
            b += f'<a id="r{n}" class="dr {on}" href="#"><span class="dn">{n}</span><div><b>{t.replace("&", "&amp;")}</b><span>{wd}, Dec {n}</span></div></a>'
    b += '</aside>'
    b += ('<main class="stage"><div class="sky"></div><div class="map"></div>'
          '<div class="head"><div><div class="place">Asakusa</div>'
          '<div class="wx">Sat, Dec 11 · day 2 of 17 · 8° clear · sunset 4:29</div></div><div class="slip">浅草<small>二</small></div></div>'
          '<svg style="position:absolute;left:0;top:150px" width="700" height="686" viewBox="0 0 700 686" fill="none">'
          '<path d="M150 300 C 230 250, 300 270, 340 262 S 470 330, 520 400" stroke="#c8361d" stroke-width="3.5" stroke-dasharray="2 8" stroke-linecap="round"/></svg>'
          '<div class="pin" style="top:430px;left:96px;opacity:.75"><span class="seal done">1</span>Senso-ji</div>'
          '<div class="pin" style="top:392px;left:300px"><span class="seal next">2</span>Kappabashi</div>'
          '<div class="pin" style="top:530px;left:480px"><span class="seal">3</span>Imahan</div></main>')
    b += '<section class="panel">'
    b += ('<div class="toprow"><div><div class="title">Temples, knives &amp; neon</div><div class="meta" style="margin-top:5px">1 of 4 stops done · free 2:30 – 6:00</div></div>'
          '<a id="w-edit" class="editlink" href="#">Edit day</a></div>')
    b += ('<div class="next"><div class="t"><span class="seal lg next">2</span><div><b>Kappabashi knife street</b>'
          '<div class="leave">Leave by 9:30 · <em>in 12 min</em></div>'
          f'<div class="how">{ic("train", 14)}Ginza line, 2 stops · 11 min</div></div></div>'
          f'<div class="acts"><a id="w-go" class="btn primary" href="#">{ic("nav", 17)}Directions</a>'
          f'<a id="w-late" class="btn line" href="#">{ic("clock", 17)}Running late</a></div></div>')
    b += '<div style="margin-top:12px">'
    b += '<div class="row past"><span class="time">8:00</span><span class="seal done">1</span><div class="main"><b>Senso-ji before the crowds</b><span class="s">Done 8:40 · +3 quest points</span></div></div>'
    b += f'<div class="row"><span class="time">13:00</span><span class="seal">3</span><div class="main"><b>Lunch at Asakusa Imahan</b><span class="s">Sukiyaki · 1 h 30</span></div><span class="tag booked">Booked</span>{ic("grip", 20, "grip")}</div>'
    b += f'<a id="w-free" class="free" href="#">{ic("explore", 20)}<div class="main"><b>Free 2:30 – 6:00</b><span>6 saved places within 15 min</span></div>{ic("chev", 18)}</a>'
    b += f'<div class="row"><span class="time">18:00</span><span class="seal">4</span><div class="main"><b>Hoppy Street izakaya crawl</b><span class="s">Walk 8 min from hotel</span></div>{ic("grip", 20, "grip")}</div>'
    b += '</div><div class="foot"><span>Spent today <b>¥8,400</b></span><span>Trip <b>$6,240</b> of $9,000</span><span>Quests <b>42 pts</b></span></div>'
    b += '</section>'
    return page(b, BASE_CSS.replace(BASE_CSS, "") + WEB_CSS, 1440, 900)


if __name__ == "__main__":
    for name, fn in [("today", today), ("today-dark", lambda: today(True)), ("trip", trip), ("stop", stop_edit), ("late", late), ("explore", explore), ("web", web)]:
        with open(os.path.join(HERE, f"{name}.html"), "w") as f:
            f.write(fn())
    print("ok")

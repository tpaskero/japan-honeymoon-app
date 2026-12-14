#!/usr/bin/env python3
"""Desktop website sketches (1440x900) for the three decision looks."""
import pathlib

HERE = pathlib.Path(__file__).parent
M = "https://vgbujcuwptvheqijyjbe.supabase.co/storage/v1/object/public/hmac-uploads/projects/e7b62921-fb12-4f5b-842b-0d926b4fc90f/content-assets/map-asakusa-3d-light/map-light.jpg"

DAYS = [("Fri 10", "Arrive Tokyo", "Tokyo"), ("Sat 11", "Asakusa", "Tokyo"), ("Sun 12", "Akihabara", "Tokyo"),
        ("Mon 13", "Snow monkeys", "Shibu"), ("Tue 14", "Kanazawa → Kyoto", "Kanazawa"), ("Wed 15", "Gion & photo shoot", "Kyoto"),
        ("Thu 16", "Kaomise kabuki", "Kyoto"), ("Fri 17", "Nara", "Kyoto"), ("Sat 18", "Fushimi Inari", "Osaka"),
        ("Sun 19", "Dotonbori", "Osaka"), ("Mon 20", "Universal Studios", "Osaka"), ("Tue 21", "To-ji market → Hakone", "Hakone"),
        ("Wed 22", "Shibuya", "Tokyo"), ("Thu 23", "Sumo & Tsukiji", "Tokyo"), ("Fri 24", "Harry Potter & Christmas Eve", "Tokyo"),
        ("Sat 25", "teamLab", "Tokyo"), ("Sun 26", "Fly home", "Tokyo")]
STOPS = [("7:00", "Senso-ji before the crowds", "Done 8:40 · 3 photos", "done"),
         ("9:30", "Kappabashi knife street", "Ginza line, 2 stops · 11 min", "next"),
         ("13:00", "Lunch at Asakusa Imahan", "Sukiyaki · booked #A4F29 · ¥18,000", "booked"),
         ("14:30", "Free until 18:00", "3 ideas nearby from your list", "gap"),
         ("18:00", "Tokyo food tour", "Meet at Kaminarimon · booked", "booked")]
ICONS = {"Today": "M12 3v2m0 14v2M3 12h2m14 0h2M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z", "Plan": "M4 5h16v15H4zM4 9h16M8 3v4m8-4v4",
         "Food & Drink": "M7 3v8a2 2 0 0 0 4 0V3M9 11v10M17 3c-2 2-2 6 0 8v10", "Do": "M4 20h16M6 20V10m12 10V10M3 7h18M5 4h14l-2 3H7z",
         "Budget": "M3 7h18v12H3zM3 11h18M16 15h2", "More": "M5 12h.01M12 12h.01M19 12h.01"}


def nav(cls_on, cls_off):
    return "".join(f'<a id="nav-{k.split()[0].lower()}" href="#{k.split()[0].lower()}" class="{cls_on if i == 0 else cls_off}"><svg viewBox="0 0 24 24"><path d="{d}"/></svg>{k}</a>'
                   for i, (k, d) in enumerate(ICONS.items()))


def doc(fonts, css, body):
    return (f'<!DOCTYPE html><html><head><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?{fonts}&display=swap">'
            f'<style>*{{box-sizing:border-box;margin:0}}body{{width:1440px;height:900px;overflow:hidden}}a{{text-decoration:none;color:inherit}}'
            f'svg.i{{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}}{css}</style></head><body>{body}</body></html>')


# ------------------------------------------------------------ WOODBLOCK
W_CSS = """body{font-family:"Zen Kaku Gothic New",-apple-system,sans-serif;color:#1b2333;background:#f3f1ec}
.m{font-family:"Shippori Mincho B1",serif;font-weight:800}
header{height:64px;background:#13294b;color:#fff;display:flex;align-items:center;padding:0 28px;gap:28px}
header .brand{font-size:20px;display:flex;align-items:center;gap:10px}header .brand i{font-style:normal;background:#c8361d;padding:2px 7px;font-size:14px}
header nav{display:flex;gap:4px;margin-left:24px}header nav a{display:flex;gap:7px;align-items:center;padding:8px 14px;border-radius:999px;font-size:14px;font-weight:700;color:#b7c3d6}
header nav a.on{background:#fff;color:#13294b}header nav svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
header .add{margin-left:auto;background:#c8361d;color:#fff;font-weight:700;font-size:14px;padding:9px 18px;border-radius:999px}
.av{display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;font-size:13px;font-weight:700;color:#fff;border:2px solid #13294b}
.grid{display:grid;grid-template-columns:260px 1fr 430px;height:836px}
aside{border-right:1px solid #dcd8cf;padding:18px 0;overflow:hidden;background:#f8f6f1}
aside h3{font-size:12px;letter-spacing:.08em;color:#6a7385;padding:0 22px 8px;font-weight:700}
.city{font-size:11.5px;font-weight:700;color:#c8361d;padding:10px 22px 4px;letter-spacing:.06em}
.d{display:grid;grid-template-columns:28px 1fr auto;gap:10px;align-items:center;padding:6px 22px;font-size:13.5px}
.d .n{width:26px;height:26px;border-radius:50%;border:1.5px solid #13294b;display:grid;place-items:center;font-size:12px;font-family:"Shippori Mincho B1";font-weight:800;color:#13294b}
.d.on{background:#13294b;color:#fff}.d.on .n{background:#c8361d;border-color:#c8361d;color:#fff}.d small{font-size:11.5px;color:#8a91a0}.d.on small{color:#b7c3d6}
.d.past{color:#8a91a0}
.stage{position:relative;overflow:hidden}
.sky{position:absolute;inset:0 0 auto 0;height:330px;background:linear-gradient(180deg,#1c3d6e 0%,#4f78a8 35%,#e9b7a3 75%,#f6dcc9 100%)}
.map{position:absolute;top:150px;left:0;right:0;bottom:0;background:url('MAP') center 35%/cover;filter:saturate(.55) contrast(1.15) sepia(.25) hue-rotate(-8deg);-webkit-mask:linear-gradient(180deg,transparent 0,#000 90px)}
.head{position:absolute;top:26px;left:30px;color:#fff}.head small{font-size:13px;opacity:.9}.head h1{font-size:44px;line-height:1.05;margin-top:4px}.head p{font-size:14px;opacity:.9;margin-top:6px}
.slip{position:absolute;top:24px;right:28px;width:58px;min-height:150px;background:#f7efe2;border:2px solid #c8361d;outline:1px solid #f7efe2;outline-offset:3px;writing-mode:vertical-rl;display:flex;align-items:center;justify-content:center;font-size:26px;color:#1b2333;box-shadow:0 8px 18px rgba(10,20,40,.3)}
.pin{position:absolute;display:flex;align-items:center;gap:7px;background:#fff;border-radius:999px;padding:4px 12px 4px 4px;font-size:13.5px;font-weight:700;box-shadow:0 5px 12px rgba(20,30,50,.25)}
.pin i{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;color:#fff;font-style:normal;font-size:12px;font-family:"Shippori Mincho B1"}
.legend{position:absolute;left:30px;bottom:24px;display:flex;gap:8px}.legend span{background:rgba(255,255,255,.92);border-radius:999px;padding:7px 14px;font-size:13px;font-weight:700}
.panel{padding:24px 26px;background:#fbfaf7;border-left:1px solid #dcd8cf;overflow:hidden}
.panel h2{font-size:26px;line-height:1.1}.panel .meta{font-size:13px;color:#5b6577;margin-top:4px}
.next{margin-top:16px;background:#13294b;color:#fff;border-radius:18px;padding:16px;display:grid;grid-template-columns:50px 1fr;gap:14px}
.st{width:50px;height:50px;border-radius:50%;border:2px solid #fff;display:grid;place-items:center;font-size:20px;background:#c8361d;font-family:"Shippori Mincho B1";font-weight:800}
.next .lv{font-size:12px;font-weight:700;letter-spacing:.06em;color:#f6c9b4}.next b{font-size:18px;display:block}.next span{font-size:13px;color:#c9d3e3}
.acts{grid-column:1/3;display:flex;gap:8px}.acts a{flex:1;text-align:center;border-radius:999px;padding:10px;font-weight:700;font-size:14px}.go{background:#c8361d}.tx{background:rgba(255,255,255,.14)}
.r{display:grid;grid-template-columns:40px 1fr auto;gap:12px;align-items:center;padding:12px 0;border-bottom:1px solid #e7e4dc}
.r .st{width:36px;height:36px;font-size:15px;background:#fff;color:#13294b;border-color:#13294b}.r b{font-size:15px;display:block}.r span{font-size:12.5px;color:#5b6577}
.r.done .st{background:#c8361d;color:#fff;border-color:#c8361d}.r.done b{text-decoration:line-through;color:#8a91a0}
.r.gap{border:1.5px dashed #b9c1cf;border-radius:14px;padding:10px 12px;margin:8px 0}.r.gap .st{border-style:dashed;color:#6a7385}
.tm{font-size:14px;font-weight:700;font-variant-numeric:tabular-nums;color:#13294b}
.foot{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:16px}.foot div{background:#efe9dd;border-radius:14px;padding:12px 14px}.foot small{font-size:12px;color:#5b6577;font-weight:700}.foot b{display:block;font-size:22px;font-family:"Shippori Mincho B1";font-weight:800}
""".replace("MAP", M)
city_prev = None
wd = []
for i, (d, n, c) in enumerate(DAYS[:14]):
    if c != city_prev:
        wd.append(f'<div class="city">{c.upper()}</div>')
        city_prev = c
    cls = "on" if i == 1 else ("past" if i < 1 else "")
    wd.append(f'<a id="day-{i}" href="#day" class="d {cls}"><span class="n">{i+1}</span><span>{n}</span><small>{d.split()[1]}</small></a>')
wr = []
for i, (t, n, s, k) in enumerate(STOPS):
    if k == "next":
        continue
    num = {0: "1", 2: "3", 3: "", 4: "4"}[i]
    tag = '<span style="font-size:11px;font-weight:700;color:#2f7d4f;background:#e3f1e8;padding:2px 8px;border-radius:999px">Booked</span>' if k == "booked" else f'<span class="tm">{t}</span>'
    wr.append(f'<div class="r {k}"><div class="st m">{num or "+"}</div><div><b>{n}</b><span>{(t + " · ") if k != "done" else ""}{s}</span></div>{tag}</div>')
wood = doc("family=Shippori+Mincho+B1:wght@700;800&family=Zen+Kaku+Gothic+New:wght@400;500;700", W_CSS, f"""
<header><div class="brand m">Trent &amp; Lindsey <i>日本</i></div><nav>{nav('on','')}</nav><a id="add" href="#add" class="add">+ Add</a><span class="av" style="background:#0a64c8">T</span><span class="av" style="background:#d9385e;margin-left:-14px">L</span></header>
<div class="grid"><aside><h3>17 DAYS · DEC 10–26</h3>{''.join(wd)}</aside>
<div class="stage"><div class="sky"></div><div class="map"></div>
<div class="head"><small>Saturday, December 11 · 8° clear · sunrise 6:41 · sunset 4:29</small><h1 class="m">Asakusa</h1><p>Day 2 of 17 · the sky follows the time of day</p></div>
<div class="slip m">浅草 二</div>
<div class="pin" style="top:360px;left:360px"><i style="background:#c8361d">2</i>Kappabashi</div>
<div class="pin" style="top:300px;left:150px;opacity:.75"><i style="background:#8a91a0">1</i>Senso-ji</div>
<div class="pin" style="top:470px;left:520px"><i style="background:#13294b">H</i>The Gate Hotel</div>
<div class="pin" style="top:560px;left:260px"><i style="background:#c8361d">3</i>Imahan</div>
<div class="legend"><span>Today</span><span>Saved places</span><span>Quests · 42 pts</span></div></div>
<section class="panel"><h2 class="m">Temples, knives &amp; neon</h2><div class="meta">4 stops · 9 h 30 · ¥24,000 planned · 2 booked</div>
<div class="next"><div class="st">2</div><div><div class="lv">LEAVE IN 12 MIN · 9:30</div><b>Kappabashi knife street</b><span>Ginza line, 2 stops · 11 min</span></div><div class="acts"><a id="go" href="#go" class="go">Directions</a><a id="taxi" href="#taxi" class="tx">Taxi card</a></div></div>
{''.join(wr)}
<div class="foot"><div><small>BUDGET</small><b>$6,240 <span style="font-size:13px;color:#5b6577;font-family:Zen Kaku Gothic New">of $9,000</span></b></div><div><small>TEAM QUESTS</small><b style="color:#c8361d">42 pts</b></div></div></section></div>""")
(HERE / "web-assigned.html").write_text(wood)

# ------------------------------------------------------------ TRAIN LINE
LINES = {"Tokyo": "#f39700", "Shibu": "#00a7db", "Kanazawa": "#9b7cb6", "Kyoto": "#e60012", "Osaka": "#009944", "Hakone": "#00ada9"}
T_CSS = """body{font-family:"Zen Kaku Gothic New",-apple-system,sans-serif;color:#15171a;background:#fff}
header{height:64px;border-bottom:1px solid #e6e7ea;display:flex;align-items:center;padding:0 28px;gap:24px}
header .brand{font-weight:900;font-size:19px;display:flex;gap:8px;align-items:center}header .brand i{width:26px;height:26px;border-radius:50%;border:5px solid #f39700;display:inline-block}
header nav{display:flex;gap:2px}header nav a{display:flex;gap:7px;align-items:center;padding:8px 14px;border-radius:10px;font-size:14px;font-weight:700;color:#5d636b}
header nav a.on{background:#15171a;color:#fff}header nav svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
header .add{margin-left:auto;background:#f39700;color:#15171a;font-weight:900;font-size:14px;padding:9px 18px;border-radius:999px}
.grid{display:grid;grid-template-columns:300px 1fr 420px;height:836px}
aside{border-right:1px solid #e6e7ea;padding:20px 22px;overflow:hidden}
aside h3{font-size:12px;font-weight:900;letter-spacing:.08em;color:#7a7f87;margin-bottom:10px}
.ln{position:relative;padding-left:40px}
.d{position:relative;display:flex;justify-content:space-between;align-items:center;padding:5px 0;font-size:13.5px;font-weight:700}
.d:before{content:"";position:absolute;left:-29px;top:-6px;bottom:-6px;width:6px;background:var(--c)}
.d .r{position:absolute;left:-38px;width:24px;height:24px;border-radius:50%;background:#fff;border:4px solid var(--c);display:grid;place-items:center;font-size:10px;font-weight:900}
.d small{font-size:11.5px;color:#7a7f87;font-weight:500}
.d.on{color:#15171a}.d.on .r{background:var(--c);color:#fff;width:28px;height:28px;left:-40px;box-shadow:0 0 0 4px #fff,0 0 0 6px var(--c)}
.d.past{color:#9aa0a8}
.city{font-size:11px;font-weight:900;color:var(--c);margin:8px 0 2px;letter-spacing:.06em}
.stage{position:relative;overflow:hidden;background:#eef0f2}
.map{position:absolute;inset:0;background:url('MAP') center 35%/cover;filter:grayscale(.75) contrast(1.05) brightness(1.06)}
.top{position:absolute;top:0;left:0;right:0;background:#f39700;color:#fff;padding:18px 26px;display:flex;justify-content:space-between;align-items:center}
.top small{font-size:13px;font-weight:700;opacity:.92}.top h1{font-size:34px;font-weight:900;line-height:1.05}
.code{width:64px;height:64px;border-radius:14px;background:#fff;color:#f39700;display:grid;place-items:center;text-align:center;font-weight:900;font-size:14px;line-height:1;outline:3px solid #fff;border:3px solid #f39700}.code b{display:block;font-size:24px;color:#15171a}
.route{position:absolute;inset:0;width:100%;height:100%}
.lbl{position:absolute;background:#fff;border-radius:8px;padding:5px 10px;font-size:13px;font-weight:900;box-shadow:0 3px 10px rgba(0,0,0,.15)}
.panel{padding:22px 26px;overflow:hidden}
.panel h2{font-size:24px;font-weight:900}.panel .meta{font-size:13px;color:#5d636b;margin-top:2px}
.list{position:relative;margin-top:14px}.rail{position:absolute;left:23px;top:24px;bottom:30px;width:8px;background:#f39700;border-radius:4px}
.s{position:relative;display:grid;grid-template-columns:54px 1fr auto;gap:12px;align-items:center;padding:8px 0}
.s .r{width:54px;height:54px;border-radius:50%;background:#fff;border:7px solid #f39700;display:grid;place-items:center;font-weight:900;font-size:11px;line-height:1;text-align:center;z-index:1}.s .r b{display:block;font-size:17px}
.s.done .r{border-color:#c9ccd1;color:#9aa0a8}.s.done .t{color:#9aa0a8;text-decoration:line-through}
.s.next .r{background:#f39700;color:#fff;box-shadow:0 0 0 6px #fde3bd}
.t{font-size:16px;font-weight:900}.ds{font-size:12.5px;color:#5d636b;font-weight:500}.tm{font-size:15px;font-weight:900;font-variant-numeric:tabular-nums}
.leave{margin:2px 0 6px 66px;background:#15171a;color:#fff;border-radius:14px;padding:11px 12px;display:flex;justify-content:space-between;align-items:center;font-size:14px;font-weight:700}
.leave a{background:#f39700;color:#15171a;border-radius:999px;padding:7px 14px;font-weight:900}
.gap{margin:4px 0 4px 66px;font-size:13px;font-weight:700;color:#0086b3;border:2px dashed #9ad6ea;border-radius:12px;padding:9px 12px}
.foot{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px}.foot div{border:1px solid #e6e7ea;border-radius:14px;padding:12px 14px}.foot small{font-size:12px;font-weight:900;color:#7a7f87}.foot b{display:block;font-size:22px;font-weight:900}
""".replace("MAP", M)
td, prev = [], None
for i, (d, n, c) in enumerate(DAYS):
    col = LINES[c]
    if c != prev:
        td.append(f'<div class="city" style="--c:{col}">{c.upper()} LINE</div>')
        prev = c
    cls = "on" if i == 1 else ("past" if i < 1 else "")
    td.append(f'<a id="tday-{i}" href="#day" class="d {cls}" style="--c:{col}"><span class="r">{i+1:02d}</span><span>{n}</span><small>{d}</small></a>')
ts = []
for i, (t, n, s, k) in enumerate(STOPS):
    if k == "gap":
        ts.append(f'<div class="gap">Free 14:30–18:00 · 3 ideas nearby →</div>')
        continue
    num = {0: 1, 1: 2, 2: 3, 4: 4}[i]
    ts.append(f'<div class="s {k}"><div class="r">TK<b>{num}</b></div><div><div class="t">{n}</div><div class="ds">{s}</div></div><div class="tm">{t}</div></div>')
    if k == "next":
        ts.append('<div class="leave"><span>Leave in 12 min · Ginza line G19 → G17</span><a id="tgo" href="#go">Directions</a></div>')
train = doc("family=Zen+Kaku+Gothic+New:wght@500;700;900", T_CSS, f"""
<header><div class="brand"><i></i>Trent &amp; Lindsey · Japan</div><nav>{nav('on','')}</nav><a id="tadd" href="#add" class="add">+ Add</a></header>
<div class="grid"><aside><h3>TRIP MAP · 17 DAYS</h3><div class="ln">{''.join(td)}</div></aside>
<div class="stage"><div class="map"></div>
<svg class="route" viewBox="0 0 690 836"><path d="M120 640 C 200 600, 250 470, 330 450 S 470 330, 560 250" stroke="#f39700" stroke-width="10" fill="none" stroke-linecap="round"/>
<circle cx="120" cy="640" r="12" fill="#fff" stroke="#c9ccd1" stroke-width="7"/><circle cx="330" cy="450" r="14" fill="#f39700" stroke="#fff" stroke-width="5"/><circle cx="450" cy="345" r="12" fill="#fff" stroke="#f39700" stroke-width="7"/><circle cx="560" cy="250" r="12" fill="#fff" stroke="#f39700" stroke-width="7"/></svg>
<div class="lbl" style="left:70px;top:665px;color:#9aa0a8">TK1 Senso-ji</div><div class="lbl" style="left:350px;top:465px">TK2 Kappabashi · 9:30</div><div class="lbl" style="left:470px;top:350px">TK3 Imahan</div><div class="lbl" style="left:575px;top:262px">TK4</div>
<div class="top"><div><small>Saturday, December 11 · Day 2 · 8° clear · sunset 4:29</small><h1>Asakusa line</h1></div><div class="code">TK<b>02</b></div></div></div>
<section class="panel"><h2>Temples, knives &amp; neon</h2><div class="meta">4 stops · 9 h 30 · ¥24,000 planned · 2 booked</div>
<div class="list"><div class="rail"></div>{''.join(ts)}</div>
<div class="foot"><div><small>BUDGET</small><b>$6,240 <span style="font-size:13px;color:#7a7f87">/ $9,000</span></b></div><div><small>TEAM QUESTS</small><b>42 pts</b></div></div></section></div>""")
(HERE / "web-pick.html").write_text(train)

# ------------------------------------------------------------ THE USUAL (glass)
G_CSS = """body{font-family:-apple-system,"SF Pro Text",Inter,system-ui,sans-serif;color:#1d1d1f;background:url('MAP') center 35%/cover}
.glass{background:radial-gradient(120% 60% at 20% 0%,rgba(255,255,255,.6),transparent 60%),linear-gradient(160deg,rgba(255,255,255,.74),rgba(255,255,255,.42) 48%,rgba(255,255,255,.6));backdrop-filter:blur(28px) saturate(200%);-webkit-backdrop-filter:blur(28px) saturate(200%);border:1px solid rgba(255,255,255,.85);box-shadow:inset 0 1.5px 0 #fff,0 20px 50px rgba(0,0,0,.18)}
.top{position:absolute;top:18px;left:50%;transform:translateX(-50%);border-radius:999px;padding:6px;display:flex;gap:2px}
.top a{display:flex;gap:7px;align-items:center;padding:9px 16px;border-radius:999px;font-size:14px;font-weight:600}.top a.on{background:#fff;color:#e5402b;box-shadow:0 4px 14px rgba(0,0,0,.12)}
.top svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.days{position:absolute;left:18px;top:18px;bottom:18px;width:270px;border-radius:28px;padding:18px;overflow:hidden}
.days h3{font-size:13px;color:#6e6e73;font-weight:600;margin-bottom:8px}
.d{display:flex;justify-content:space-between;padding:8px 10px;border-radius:12px;font-size:14px;font-weight:600}.d small{color:#6e6e73;font-weight:500}.d.on{background:#e5402b;color:#fff}.d.on small{color:#ffe1dc}
.panel{position:absolute;right:18px;top:18px;bottom:18px;width:420px;border-radius:28px;padding:22px}
.panel small{font-size:13px;color:#6e6e73;font-weight:600}.panel h2{font-size:28px;font-weight:700;letter-spacing:-.02em;margin-top:2px}
.next{margin-top:14px;background:rgba(255,255,255,.8);border-radius:20px;padding:14px}
.next .lv{font-size:12px;font-weight:700;color:#e5402b}.next b{font-size:18px;display:block;margin-top:4px}.next span{font-size:13px;color:#6e6e73}
.acts{display:flex;gap:8px;margin-top:10px}.acts a{flex:1;text-align:center;border-radius:999px;padding:10px;font-weight:600;font-size:14px}.go{background:linear-gradient(180deg,#ff6a55,#e5402b);color:#fff}.tx{background:#fff}
.r{display:grid;grid-template-columns:44px 1fr;gap:12px;align-items:center;padding:10px 0;border-bottom:1px solid rgba(110,110,115,.18)}
.r i{width:44px;height:44px;border-radius:14px;display:grid;place-items:center;color:#fff;font-style:normal;font-weight:700;font-size:12.5px}.r b{font-size:15px;display:block}.r span{font-size:12.5px;color:#6e6e73}
.pin{position:absolute;display:flex;align-items:center;gap:6px;border-radius:999px;padding:4px 12px 4px 4px;font-size:13.5px;font-weight:600}
.pin i{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;color:#fff;font-style:normal;font-size:12px;font-weight:700}
""".replace("MAP", M)
gd = "".join(f'<a id="gday-{i}" href="#day" class="d {"on" if i == 1 else ""}"><span>{n}</span><small>{d}</small></a>' for i, (d, n, c) in enumerate(DAYS[:15]))
gr = "".join(f'<div class="r"><i style="background:{c}">{t}</i><div><b>{n}</b><span>{s}</span></div></div>' for t, n, s, c in
             [("✓", "Senso-ji before the crowds", "Done 8:40", "#28a745"), ("13:00", "Lunch at Asakusa Imahan", "Booked #A4F29", "#0071e3"), ("18:00", "Tokyo food tour", "Booked · Kaminarimon", "#28a745")])
glass = doc("family=Inter:wght@400;600;700", G_CSS, f"""
<div class="glass top">{nav('on','')}</div>
<div class="glass days"><h3>17 days · Dec 10–26</h3>{gd}</div>
<div class="glass pin" style="left:640px;top:300px"><i style="background:#e5402b">2</i>Kappabashi</div>
<div class="glass pin" style="left:760px;top:430px"><i style="background:#0071e3">H</i>The Gate Hotel</div>
<div class="glass pin" style="left:420px;top:380px"><i style="background:#ffb800">Q</i>River at dusk</div>
<div class="glass panel"><small>Sat, Dec 11 · Day 2 · Asakusa</small><h2>Temples, knives, neon</h2>
<div class="next"><div class="lv">NEXT · LEAVE IN 12 MIN · 9:30</div><b>Kappabashi knife street</b><span>Ginza line, 2 stops · 11 min</span><div class="acts"><a id="ggo" href="#go" class="go">Directions</a><a id="gtx" href="#taxi" class="tx">Taxi card</a></div></div>
{gr}</div>""")
(HERE / "web-canon.html").write_text(glass)
print("ok")

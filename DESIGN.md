---
name: Trent & Lindsey in Japan
description: The live honeymoon plan, printed like a modern Hiroshige woodblock over a real 3D map.
colors:
  ink: "#16213a"
  ink-2: "#4c5568"
  ink-3: "#666d7e"
  paper: "#f7f4ee"
  card: "#fffdf9"
  rule: "#e6e0d4"
  fill: "#ece6da"
  dash: "#cfc6b4"
  grab: "#d8d1c3"
  free-bg: "#fbf8f2"
  indigo: "#1f3b66"
  indigo-wash: "#e8ecf3"
  sky-indigo: "#1c3d6e"
  sky-blue: "#4f78a8"
  sky-dusk: "#e9b7a3"
  sky-peach: "#f6dcc9"
  vermilion: "#c8361d"
  vermilion-ink: "#a92b15"
  on-vermilion: "#fff8ef"
  slip-paper: "#f8f0e2"
  moss: "#2f6b4a"
  moss-wash: "#e4efe6"
  quest-wash: "#f6e7c8"
  quest-ink: "#7a5410"
  radio-off: "#bdb4a2"
  scrim: "rgba(14,22,40,.42)"
  city-tokyo: "#1f3b66"
  city-shibu: "#2a7f84"
  city-kanazawa: "#a8741a"
  city-kyoto: "#6b3a5a"
  dark-ink: "#ece6da"
  dark-ink-2: "#b5b0a6"
  dark-ink-3: "#9a968e"
  dark-paper: "#121722"
  dark-card: "#1a2130"
  dark-rule: "#2b3344"
  dark-indigo: "#9db6e0"
  dark-indigo-wash: "#24314a"
  dark-sky-indigo: "#060d1c"
  dark-sky-blue: "#13284a"
  dark-sky-dusk: "#3d3556"
  dark-sky-peach: "#1d2131"
  dark-vermilion: "#e0583d"
  dark-vermilion-ink: "#f07a5f"
  dark-moss: "#7cc49a"
  dark-moss-wash: "#1f3a2b"
  dark-free-bg: "#161c29"
  dark-dash: "#3a4254"
  dark-slip-paper: "#efe5d2"
typography:
  place:
    fontFamily: "Zen Kaku Gothic New, -apple-system, system-ui, sans-serif"
    fontSize: "30px"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  day-title:
    fontFamily: "Shippori Mincho B1, serif"
    fontSize: "25px"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  stop-title:
    fontFamily: "Shippori Mincho B1, serif"
    fontSize: "23px"
    fontWeight: 800
    lineHeight: 1.2
  name-slip:
    fontFamily: "Shippori Mincho B1, serif"
    fontSize: "20px"
    fontWeight: 800
    letterSpacing: "0.06em"
  day-numeral:
    fontFamily: "Shippori Mincho B1, serif"
    fontSize: "19px"
    fontWeight: 800
    lineHeight: 1.1
    fontFeature: "\"lnum\" 1"
  next-name:
    fontFamily: "Zen Kaku Gothic New, -apple-system, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 700
    lineHeight: 1.25
  row-title:
    fontFamily: "Zen Kaku Gothic New, -apple-system, system-ui, sans-serif"
    fontSize: "15.5px"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "Zen Kaku Gothic New, -apple-system, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.45
  button:
    fontFamily: "Zen Kaku Gothic New, -apple-system, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 700
  meta:
    fontFamily: "Zen Kaku Gothic New, -apple-system, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    fontFeature: "\"tnum\" 1"
  sub:
    fontFamily: "Zen Kaku Gothic New, -apple-system, system-ui, sans-serif"
    fontSize: "12.5px"
    fontWeight: 400
  label:
    fontFamily: "Zen Kaku Gothic New, -apple-system, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 700
  seal-numeral:
    fontFamily: "Zen Kaku Gothic New, sans-serif"
    fontSize: "16px"
    fontWeight: 700
    lineHeight: 1
    fontFeature: "\"lnum\" 1, \"tnum\" 1"
rounded:
  seal-sm: "6px"
  seal: "7px"
  seal-lg: "9px"
  control: "9px"
  segment: "11px"
  chip: "12px"
  group: "14px"
  free: "16px"
  next: "20px"
  sheet: "26px"
  pill: "999px"
spacing:
  hair: "4px"
  xs: "8px"
  sm: "12px"
  md: "14px"
  gutter-form: "18px"
  gutter: "20px"
  tabbar-inset: "14px"
components:
  button-primary:
    backgroundColor: "{colors.vermilion}"
    textColor: "{colors.on-vermilion}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    height: "44px"
    padding: "0 18px"
  button-primary-cta:
    backgroundColor: "{colors.vermilion}"
    textColor: "{colors.on-vermilion}"
    rounded: "{rounded.pill}"
    height: "52px"
    width: "100%"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    height: "44px"
    padding: "0 18px"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.card}"
    rounded: "{rounded.pill}"
    height: "34px"
    padding: "0 13px"
  button-quiet:
    backgroundColor: "{colors.fill}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "44px"
    padding: "0 18px"
  seal:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    typography: "{typography.seal-numeral}"
    rounded: "{rounded.seal}"
    size: "34px"
  seal-next:
    backgroundColor: "{colors.card}"
    textColor: "{colors.vermilion}"
    rounded: "{rounded.seal}"
    size: "34px"
  seal-done:
    backgroundColor: "{colors.vermilion}"
    textColor: "{colors.card}"
    rounded: "{rounded.seal}"
    size: "34px"
  seal-lg:
    rounded: "{rounded.seal-lg}"
    size: "44px"
  seal-sm:
    rounded: "{rounded.seal-sm}"
    size: "26px"
  name-slip:
    backgroundColor: "{colors.slip-paper}"
    textColor: "{colors.ink}"
    typography: "{typography.name-slip}"
    padding: "10px 8px"
  sheet:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.sheet}"
    padding: "8px 20px 120px"
  next-block:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.next}"
    padding: "14px"
  stop-row:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    padding: "12px 0"
  free-slot:
    backgroundColor: "{colors.free-bg}"
    rounded: "{rounded.free}"
    padding: "12px 14px"
  tabbar:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.pill}"
    height: "62px"
  tab-active:
    backgroundColor: "{colors.indigo-wash}"
    textColor: "{colors.indigo}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    width: "62px"
  tab:
    textColor: "{colors.ink-3}"
    typography: "{typography.label}"
    width: "62px"
  segmented:
    backgroundColor: "{colors.fill}"
    rounded: "{rounded.segment}"
    padding: "3px"
  segmented-on:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "8px 0"
  form-group:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.group}"
  form-row:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    height: "48px"
    padding: "0 14px"
  tag-booked:
    backgroundColor: "{colors.moss-wash}"
    textColor: "{colors.moss}"
    rounded: "{rounded.pill}"
    padding: "2px 8px"
  tag-quest:
    backgroundColor: "{colors.quest-wash}"
    textColor: "{colors.quest-ink}"
    rounded: "{rounded.pill}"
    padding: "2px 8px"
  day-chip:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.group}"
    width: "50px"
  day-chip-on:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.card}"
    rounded: "{rounded.group}"
    width: "50px"
  map-pin:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "3px 9px 3px 3px"
---

# Design System: Trent & Lindsey in Japan

<!-- Recorded 2026-12-14 from the approved "modern Woodblock" build: .impeccable/mocks/woodblock/build.py and its generated today, today-dark, trip, stop, late, explore (390x844) and web (1440x900) pages. Direction contract: .impeccable/surfaces/app.md. Where PRODUCT.md's older six-tab list and "iOS 26 glass" wording conflict with this file, this file and the surface brief win: Trent approved the Woodblock look and the Today / Trip / Explore / Quests / Money tab bar on 2026-12-14. -->

## Overview

**Creative North Star: "The Day as a Single Print"**

Every screen reads top to bottom like one Hiroshige Tōkaidō print: a bokashi sky band with the place name, the real 3D map as the landscape, then a warm paper sheet where the day's route runs as numbered vermilion seals. The first glance always answers "what's next and when do we leave": the place, today's title, the Next block with a leave-by time, and one Directions button. Done stops are stamped and collapse into one quiet line; free time points at saved places that are close; a slipping day is fixed in the Running late sheet, with a preview before anything changes.

It is modern, not antique: a humanist Japanese gothic carries every working line, the Mincho appears only for day titles, stop names in sheets, day numerals and the vertical name slip, and platform patterns (bottom sheets, grouped form rows, segmented controls, a floating tab bar) are kept exactly as people expect them. The map is the place; the paper floats over it and never hides it for long. It rejects the travel-app card feed where every stop is an equal tile, and it replaces the earlier frosted-glass look: surfaces are opaque printed paper, not blur.

**Key Characteristics:**
- Sky band (indigo to dusk peach) at the top of each screen only, never as a section background.
- Warm paper sheets with hairline rules between rows; shadows only on things floating over the map.
- One vermilion, spent on seals and the single primary action per screen.
- Seals are the only stop markers: ink outline (upcoming), vermilion outline upright (next), filled vermilion rotated -6deg (done).
- Two families: Shippori Mincho B1 for titles and numerals of place, Zen Kaku Gothic New for everything else, tabular figures throughout.
- Light and dark follow the phone; dark is a night print (indigo-black paper, cream ink, brighter vermilion).

## Colors

A woodblock palette: Prussian-indigo sky, warm paper, deep blue-black ink and a single vermilion seal colour, with moss and ochre as small functional washes.

### Primary
- **Seal Vermilion** (#c8361d; dark #e0583d): stop seals (next outline, done fill), the route dash on the map, the slip border, and the one primary action per screen (Directions on Today; Update today in Running late). Text on it is On-Vermilion cream (#fff8ef).
- **Deep Vermilion Ink** (#a92b15; dark #f07a5f): vermilion as text only: the leave-by countdown ("in 12 min") and destructive row text ("Remove from this day").

### Secondary
- **Hiroshige Indigo** (#1f3b66; dark #9db6e0): interactive text (Edit, Cancel, Done, See all, Move to another day, Add stop), the active tab label on Indigo Wash (#e8ecf3; dark #24314a), the selected radio, the "you are here" dot.
- **Sky band**: Sky Indigo #1c3d6e → Sky Blue #4f78a8 (38%) → Dusk #e9b7a3 (78%) → Peach #f6dcc9 (100%). Dark: #060d1c → #13284a → #3d3556 → #1d2131. Text on the band is white.

### Tertiary
- **Moss** (#2f6b4a on Moss Wash #e4efe6; dark #7cc49a on #1f3a2b): Booked tags, quest points earned ("+3 pts"), the on state of toggles.
- **Quest Ochre** (#7a5410 on #f6e7c8): quest tags ("Side · +1").
- **City dots** (Tokyo #1f3b66, Shibu Onsen #2a7f84, Kanazawa #a8741a, Kyoto #6b3a5a): 7–8px dots on day chips, the days rail and city lines only. The Lindsey avatar reuses #2a7f84, Trent's #1f3b66.

### Neutral
- **Ink** (#16213a; dark #ece6da): titles, row titles, seal outline, line button border.
- **Ink 2** (#4c5568; dark #b5b0a6): meta lines, times, subtitles, section headers.
- **Ink 3** (#666d7e; dark #9a968e): inactive tab labels, done-row titles, grips, captions, legs between stops. Set at #666d7e for outdoor legibility; do not lighten.
- **Paper** (#f7f4ee; dark #121722): sheets and page background.
- **Card** (#fffdf9; dark #1a2130): Next block, form groups, seal interiors, map pins, tab bar, on-segment.
- **Rule** (#e6e0d4; dark #2b3344): every hairline.
- **Fill** (#ece6da): segmented track, quiet buttons, chips, value pills, category tiles. **Dash** (#cfc6b4; dark #3a4254) for dashed free-time and add-stop outlines. **Free Paper** (#fbf8f2; dark #161c29) inside the free-time slot. **Grabber** (#d8d1c3). **Radio Off** (#bdb4a2). **Slip Paper** (#f8f0e2; dark #efe5d2, ink stays #16213a). **Scrim** rgba(14,22,40,.42) behind modal sheets.

### Named Rules
**The One Vermilion Rule.** Vermilion marks seals, the route and the single primary action on a screen, nothing else: no vermilion icons, headings, borders, badges or decoration. If a screen has two vermilion buttons, one of them is wrong.

**The Sky-Only-At-The-Top Rule.** The bokashi gradient lives in the top band of each screen (236px Today, 200px Trip, 190px Explore, 300px laptop stage) and nowhere else.

## Typography

**Display Font:** Shippori Mincho B1 (600, 800), fallback serif. A brush-edged Mincho that gives day titles and place names the voice of a print's cartouche.
**Body Font:** Zen Kaku Gothic New (400, 500, 700), fallback -apple-system, system-ui, sans-serif. A calm Japanese gothic for every working line, set with `font-feature-settings: "tnum" 1` on the body so times align.

### Hierarchy
- **Place** (Gothic 700, 30px phone / 28px Trip and Explore / 40px laptop, 1.15, -0.01em): the place name in the sky band, white.
- **Day title** (Mincho 800, 25px phone / 30px laptop, 1.15, -0.01em): the day's name on the sheet ("Temples, knives & neon").
- **Stop title** (Mincho 800, 23px, 1.2): the stop name at the top of an edit sheet.
- **Name slip** (Mincho 800, 20px phone / 26px laptop, 0.06em, vertical-rl): the kanji place name ("浅草") with the day-in-city kanji ("二") at 12px in vermilion.
- **Day numeral** (Mincho 800, 19px chip / 20px rail, lining figures): day-of-month on day chips and the laptop rail.
- **Next name** (Gothic 700, 18px phone / 19px laptop, 1.25): the next stop in the Next block.
- **Row title** (Gothic 700, 15.5px, 1.3): stop rows and list rows; done rows drop to 500 in Ink 3.
- **Body** (Gothic 400, 15–15.5px, 1.45): form rows and notes.
- **Button** (Gothic 700, 15px; 16px on the full-width CTA).
- **Meta** (Gothic 500, 13–13.5px, Ink 2): date and progress lines, times (700), section headers (700).
- **Sub** (Gothic 400, 12.5px, Ink 2): second lines of rows.
- **Label** (Gothic 700, 11–11.5px): tab labels and tags.
- **Seal numeral** (Gothic 700, 16px / 22px lg / 13px sm, line-height 1, lining + tabular figures).

### Named Rules
**The Gothic Numeral Rule.** Seal numerals are always Zen Kaku Gothic New bold with lining figures. Mincho numerals are old-style and sit off-centre in a square.

**The Title-Stands-Alone Rule.** Nothing sits above a title: no eyebrow, kicker or small-caps label. Context (day count, progress, city) goes in a meta line under the title.

## Layout

Phone first at 390pt wide, one column, one hand. Every primary screen stacks: sky band (place, date · weather · sunset, name slip right), map strip with seal pins and the dotted vermilion route, then a paper sheet whose top edge sits at y≈318 (Today), 262 (Trip), 300 (Explore). Modal sheets start at y≈118 (Edit stop) or 150 (Running late) over a scrim, with the sky head still visible above.

- **Gutters:** 20px on main sheets; 18px on modal sheets and form groups; tab bar inset 14px left/right, 24px from the bottom.
- **Rhythm:** 12px row padding and 12px gap between time, seal and text; 8px between paired buttons; 14px inside the Next block; 16px between form groups; 4–6px between a title and its meta line.
- **Time column:** 44px, right-aligned, Ink 2 bold, so seals line up in one vertical.
- **Bottom clearance:** sheets pad 120px at the bottom so content clears the floating tab bar; a paper fade (130–150px, transparent to Paper at 45–50%) sits behind the tab bar.
- **Laptop (1440):** 64px top bar (title, tabs, Add, avatars), 300px days rail on the left grouped by city, map stage in the centre with a 300px sky band, 440px day panel on the right holding the same title, Next block and rows as the phone, with a footer line of totals (Spent today ¥ · Trip $ of $9,000 · Quests pts).

## Elevation & Depth

Flat paper, separated by hairlines. Shadows exist only where something floats over the map or over other content; rows, groups and the Next block never cast a shadow.

**Shadow Vocabulary:**
- **Sheet lift** (`0 -10px 30px -12px rgba(16,24,48,.3)`): the Today sheet's top edge over the map.
- **Tab bar float** (`0 10px 26px -10px rgba(16,24,48,.35)`): the floating tab bar.
- **Map pin** (`0 6px 14px -4px rgba(16,24,48,.35)`; laptop `0 8px 16px -6px rgba(16,24,48,.38)`): seal pins on the map.
- **Name slip** (`0 8px 18px -6px rgba(8,18,40,.45)`): the slip over the sky.
- **Day chip** (`0 6px 14px -8px rgba(16,24,48,.35)`): day chips that straddle the map and sheet on Trip.
- **Dragging row** (`0 14px 28px -12px rgba(16,24,48,.4)`, border #c9c0ad, Card fill): a stop row while it is being reordered.
- **Segment thumb** (`0 2px 6px rgba(16,24,48,.15)`): the selected segment.

### Named Rules
**The Hairline Rule.** Rows are separated by a 1px Rule line, never by shadows or by turning each stop into its own card. Only the Next block, form groups and the free-time slot are contained.

## Shapes

Soft rectangles and full pills. Seals are squares with small radii (6 / 7 / 9px) so they read as stamps, not chips. Containers round at 14px (form groups, day chips), 16px (free-time slot), 20px (Next block), 22–26px (sheet tops). Every button, tag and the tab bar is a full pill (999px). Borders: seals 1.75px ink, next seal 2.25px vermilion; line button 1.5px ink; dashed 1.5px Dash for free time and add-stop; the name slip has a 2px vermilion border plus a 1px cream outline offset 2px, like a printed cartouche.

## Components

### Seal (signature)
*The vermilion stamp that numbers each stop; the route is a column of seals.*
- **Upcoming:** Card fill, 1.75px Ink border, Ink numeral, upright.
- **Next:** Card fill, 2.25px Vermilion border, Vermilion numeral, upright. Exactly one per day.
- **Done:** Vermilion fill and border, Card numeral, rotated -6deg (stamped).
- **Sizes:** 34px / 7px radius (rows), 44px / 9px with 22px numeral (Next block, edit sheet header), 26px / 6px with 13px numeral (done line, map pins at 24px, Running late preview).
- Numerals are optically centred (padding-bottom .04em, lining figures). The seal never carries an icon or letter, only the stop's order in the day.

### Name slip
*The vertical cartouche at the top right of every place screen.* Slip Paper fill, Mincho 800 kanji written vertical-rl, the day-in-city kanji below it at 12px in vermilion, 2px vermilion border, 1px cream outline offset 2px, slip shadow. Stays light in dark mode.

### Tab bar
*A floating paper pill, not glass.* 62px tall, inset 14px, 24px from the bottom, Card at 94% opacity (dark rgba(26,33,48,.94)), 1px Rule border, tab-bar shadow. Five tabs in this order: **Today, Trip, Explore, Quests, Money**, each a 22px 1.8-stroke line icon over an 11px bold label. Inactive Ink 3; active Indigo on an Indigo Wash pill (62px wide). Everything else (bookings, phrases, memories, settings) is behind the "…" button on Trip; on laptop, behind the avatars. On laptop the same five tabs sit in the top bar as 18px icon + 14.5px label pills.

### Sheets
- **Day sheet:** Paper, 26px top radius, 36×5px Grabber centred, 20px gutters, sheet-lift shadow. Holds title row (day title + Indigo "Edit"), meta line, Next block, done line, rows.
- **Modal sheet** (Edit stop, Running late): over the Scrim, 22px top radius, no grabber; a bar of Indigo "Cancel" (500) left, bold centred title, Indigo "Done" (700) right (empty spacer when the sheet's action is a bottom CTA).

### Next block
*The answer to "what's next and when do we leave".* Card, 1px Rule, 20px radius, 14px padding. Large next seal, then the stop name (18px bold), "Leave by 9:30 · **in 12 min**" (countdown in Deep Vermilion Ink), then the leg with a 14px transit icon ("Ginza line, 2 stops · 11 min"). Two equal buttons: **Directions** (primary, navigation icon) and **Running late** (line, clock icon).

### Rows
- **Stop row:** time column, seal, title + sub line, optional trailing tag (Booked) and grip (Trip, laptop). 12px padding, 1px Rule on top.
- **Done line:** collapsed to one line, 6px padding, no top rule: time, small done seal, "Senso-ji · done 8:40" in Ink 3 500, "+3 pts" in Moss bold at the end.
- **Leg line** (Trip): indented 58px, 12px Ink 3 with a 14px mode icon ("Ginza line · 11 min").
- **Add stop in a gap** (Trip): 34px dashed pill-rectangle (10px radius), Indigo bold, "+ Add stop · 11:30 – 13:00 free".
- **Free-time slot:** dashed 1.5px Dash border, Free Paper fill, 16px radius; search icon, "Free 2:30 – 6:00" bold over "6 saved places within 15 min", chevron. Opens Explore in free-time mode.
- **Place row** (Explore): 40px Fill category tile with a 19px numbered ink marker on its corner (matching the map marker), name with who-saved-it avatars (17px T/L circles), sub line "Shop · 3 min walk", trailing ink **+ Add** button.

### Buttons
- **Primary** (Vermilion, cream text, 44px pill, 15px bold, 17px icon at 7px gap): one per screen. The full-width bottom CTA is 52px, 16px text, pinned 34px from the bottom with 18px gutters.
- **Line** (1.5px Ink border, Ink text, transparent): the paired secondary action (Running late).
- **Ink** (Ink fill, white text): small "+ Add" (34px) on place rows and the laptop top-bar Add (38px).
- **Quiet** (Fill, Ink text): low-emphasis actions.
- **Text actions:** Indigo, 15px; bold for confirm ("Done", "Edit"), regular for "Cancel".
- **Icon buttons on the sky:** 40px circles, white at 18% fill, white 22px icon ("…" and "+" on Trip, search on Explore), each with an aria-label.

### Segmented control
Fill track, 11px radius, 3px padding; segments 8px vertical, 14–14.5px bold Ink 2; selected segment Card with Ink text, 9px radius, segment-thumb shadow. Used for delay amounts (15 min / 30 min / 45 min / 1 hour) and Explore filters (Everything / Food / Do / Shops).

### Form groups
Card, 1px Rule, 14px radius, 18px side margin, 16px between groups. Rows 48px minimum, 14px padding, 15.5px, hairlines between rows. Values right-aligned in Ink 2 with a 16px chevron; time values in a Fill pill (8px radius, bold); durations as bold value + a two-segment stepper (44×32px, Rule borders, minus/plus icons); booleans as a 51×31px toggle, Moss when on. Notes are a multiline row. A 12.5px Ink 3 caption sits under the groups ("Changes save for both of you."). Destructive and navigational actions live in their own last group: Indigo bold "Move to another day", Deep Vermilion Ink bold "Remove from this day".

### Radio options
22px circle, 2px Radio Off border; selected becomes a 7px Indigo ring. Option title 15px bold, explanation 12.5px Ink 2 below.

### Tags
Pill, 11.5px bold, 2px 8px: **Booked** (Moss on Moss Wash), quest (**Side · +1**, Quest Ochre on Quest Wash).

### Map overlays
The map is the live MapLibre 3D map (the mocks use a screenshot placeholder), filtered toward the print (saturate .8, sepia .12, contrast 1.04; dark saturate .7, brightness .95) and masked so it fades up into the sky. Stop pins are Card labels with a 24px seal and the short name, pin shadow; done pins at 72% opacity. The route is a 3px vermilion dotted line (dash 2 7, round caps). Saved places in Explore are 26px Ink circles with white numerals and 2px white border; "you are here" is a 20px Indigo dot with a 3.5px white ring and an 8px Indigo halo at 22%.

### Day chips and rail
Trip: 50px chips straddling the map and sheet; weekday label, Mincho day numeral, city dot; selected chip is Ink with white numeral. Laptop rail: city headers with dots, rows of Mincho numeral + day title + "Sat, Dec 11"; selected row Ink fill, 12px radius.

### Flows and copy patterns
**Today.** Sky: place / "Sat, Dec 11 · 8° clear · sunset 4:29" / slip. Sheet: day title, "Day 2 of 17 · 1 of 4 stops done", Edit. Next block: "{stop}", "Leave by {h:mm} · in {n} min", "{line}, {n} stops · {n} min", [Directions] [Running late]. Done line: "{short name} · done {h:mm}" + "+{n} pts". Remaining rows; any free gap of 2h+ becomes a free-time slot "Free {start} – {end}" / "{n} saved places within 15 min".

**Running late.** Sheet title "Running late". Segmented 15 min / 30 min / 45 min / 1 hour (30 min preselected). When a booking constrains the day, a header states the constraint in plain words: "Lunch is booked for 1:00, so something has to give". Three options, each title + consequence: "Shorten {stop}" / "Keeps lunch on time. 1 h 30 instead of 2 h."; "Push everything {n} min" / "Lunch would start at 1:30. Call Imahan first."; "Skip {stop} today" / "Moves it to your ideas for {next day}." Then "Your day after this": preview rows with the old time struck through in Ink 3, the new time bold, seal, "{name} · until {h:mm}". Nothing changes until the full-width primary **Update today**.

**Free time (Explore).** Sky: "Near {place}" / "Free until {h:mm}", search icon. Segmented Everything / Food / Do / Shops. Context line: "**{n} saved places** you can reach and still be back by {h:mm}". Place rows sub-lines: "{Kind} · {n} min walk", plus the one fact that matters ("sunset 4:29", "closes 5:00", "Side quest +1"). Each row has **+ Add**, which drops it into the gap.

**Edit stop.** "Cancel / Edit stop / Done". Header: large seal + Mincho stop name + "Sukiyaki · {address}". Groups: Day, Starts, How long · Booked, Confirmation, Quest · Notes · caption "Changes save for both of you." · Move to another day, Remove from this day.

**Trip.** Sky: "Our trip" / "Dec 10 – 26 · 17 days", "…" and "+" buttons. Day chips. Sheet: day title with "…" day options, "Tokyo · Asakusa · night 2 of 3 · 1 of 4 done", rows with grips, leg lines, add-stop gaps, "Ideas for today" + "See all" with Fill chips.

## Do's and Don'ts

### Do:
- **Do** use the three seal states exactly: ink outline upcoming, vermilion outline upright next (one per day), filled vermilion rotated -6deg done.
- **Do** keep vermilion (#c8361d / dark #e0583d) for seals, the route and one primary action per screen.
- **Do** separate rows with 1px Rule (#e6e0d4 / dark #2b3344) hairlines.
- **Do** put the place, title, Next block with leave-by time and Directions in the first viewport of Today.
- **Do** preview every schedule change ("Your day after this") before the user commits with one primary button.
- **Do** keep the five tabs Today, Trip, Explore, Quests, Money, with everything else behind "…" on Trip.
- **Do** set every surface from tokens in both light and dark (dark follows the phone via `light-dark()` or `prefers-color-scheme`).
- **Do** keep tap targets at 44px or more (buttons 44px, form rows 48px, tabs 62px wide).
- **Do** give icon-only buttons an aria-label and respect reduced motion.

### Don't:
- **Don't** put an eyebrow, kicker or small label above any title.
- **Don't** use vermilion for icons, headings, decorative borders or a second button.
- **Don't** turn each stop into a shadowed card; only the Next block is a contained card.
- **Don't** set seal numerals in Mincho.
- **Don't** use backdrop blur or frosted glass for sheets or the tab bar; surfaces are opaque paper.
- **Don't** run the sky gradient anywhere below the top band.
- **Don't** add a sixth tab or more vermilion to make something feel important.
- **Don't** lighten Ink 3 below #666d7e; it is read outdoors.

## Open items (not shipped)

Recorded from the finish review as the remaining ceiling; none of these is in the approved build, so do not treat them as existing tokens:
- Paper grain raster on sheets.
- Bokashi pigment edge (an uneven printed edge where the sky band meets the map).
- Map styled to the print palette in MapLibre itself (today only a CSS filter on a screenshot).
- Seal-press motion when a stop is completed (stamp down and settle at -6deg; must respect reduced motion).
- Dark mode is built for Today only; other screens take the dark tokens above without a reviewed render.

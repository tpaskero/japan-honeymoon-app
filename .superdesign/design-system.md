# Honeymoon app design system

## Product context
A private iPhone-first web app (installable to the home screen) for exactly two people, Trent and Lindsey, to plan and then carry their Japan honeymoon (Dec 10 to 26, 2027). Route: Tokyo Asakusa (3 nights) → Shibu Onsen ryokan (1) → Kanazawa day stop → Kyoto (4) → Osaka (3) → Hakone ryokan (1) → Tokyo Shibuya (4). Food-first trip (splurge lunches, casual dinners), Lindsey loves photos, Trent has a mild fear of heights, they play a team Quest Log game (Main 3 pts, Side 1, Boss 5). Budget $8 to 10k cash, points tracked separately (Hyatt, Marriott, Amex, Capital One).

Jobs to be done: "what's next today and how do we get there", "rearrange our days", "find a vetted place near us that's open now", "how much have we spent", "log a memory / finish a quest".

## Screens
Sign-in (email, then 6-digit code) · Today · Plan (day board) · Food & Drink · Do (incl. Shopping) · Budget · More (Quests, Memories, Find each other, Phrases, Ask, Gmail import, Trip book, Reminders).

## Signature layout
- A REAL 3D city map fills the whole screen behind every tab (tilted MapLibre view: beige extruded buildings, blue river, green tree blobs, vermilion temples with dark roofs). In designs, use the supplied map screenshot as a full-bleed fixed background image. Never a flat color or gradient in its place.
- Content floats over the map in iOS 26 "Liquid Glass" panels: a bottom sheet with a grab handle (peek / half / full detents), small floating glass chips at the top, and glass map pins.
- Floating glass pill tab bar at the bottom, 6 tabs: Today, Plan, Food & Drink, Do, Budget, More. Active tab = brighter glass chip with vermilion icon + label.
- Map pins: glass capsule with a colored 28px circle icon + label. Stop pins use the day's color; hotels blue (#0071e3) with "H"; temples vermilion with 寺; quests gold (#ffb800) with "Q"; memories show a photo thumbnail.
- Leave the map visible: the sheet covers at most ~55% of the screen at its default detent.

## Color (light / dark)
- bg #f5f5f7 / #000 · ink #1d1d1f / #f5f5f7 · mute #6e6e73 / #a1a1a6
- card #fff / #1c1c1e · line #e5e5ea / #2c2c2e · fill #f2f2f7 / #2c2c2e
- accent vermilion #e5402b / #ff5a45 (primary actions, active tab, "now" marker)
- blue #0071e3 / #2997ff (links, hotels, "Go") · pink #ff2d55 (hearts, Lindsey) · green #28a745 / #30d158 (booked, under budget) · gold #ffb800 (quests, points)
- Day colors cycle: vermilion, blue, green, purple #af52de, orange #ff9500, teal #30b0c7, pink.
- Person colors: Trent blue, Lindsey pink. Avatars are 24px circles with initials T / L.
- Follows the phone's light or dark mode; the map has night colors in dark mode.

## Type
- -apple-system, "SF Pro Display/Text", Inter fallback. No serif, no decorative fonts. Japanese text (addresses, phrases) in the system font, e.g. Hiragino Sans.
- Large title 34/700, -0.022em. Sheet title 28 to 30/700. Section header 13/600 uppercase-free, mute color. Row title 16 to 17/600. Secondary 14 to 15/400 mute. Caption 12 to 13/600.
- Numbers tabular-nums (times, yen, codes).

## Glass recipe (use exactly)
```
background: radial-gradient(120% 60% at 20% 0%, rgba(255,255,255,.55), transparent 60%), linear-gradient(160deg, rgba(255,255,255,.66), rgba(255,255,255,.24) 48%, rgba(255,255,255,.44));
backdrop-filter: blur(28px) saturate(230%) brightness(1.05);
border: 1px solid rgba(255,255,255,.8);
box-shadow: inset 0 1.5px 0 #fff, inset 0 -1px 1px rgba(255,255,255,.5), inset 0 0 24px rgba(255,255,255,.3), 0 20px 50px rgba(0,0,0,.2), 0 2px 6px rgba(0,0,0,.08);
```
Dark: same structure with white at .12/.17/.04/.09 and border rgba(255,255,255,.22). Small icon tiles and pins add a gloss: linear-gradient(180deg, rgba(255,255,255,.38), transparent 55%) over their color.

## Shape and spacing
- Radii: sheet 32 (top corners), cards inside sheets 20, icon tiles 14 (44px), chips and buttons 999, inputs 14.
- Spacing on a 4pt grid; sheet padding 20; row height ≥ 56; tap targets ≥ 44.
- Rows separated by hairlines (1px mute at 22%), not boxes. Inset grouped lists like iOS Settings where it helps.
- Icons: SF Symbols-style line icons, 1.8 stroke, rounded caps.

## Components
- Bottom sheet (glass) with grab handle, title, subtitle line ("Sat, Dec 11 · Day 2 · Asakusa").
- Stop row: 44px colored time tile (e.g. "7:00") · title + detail line (walk/train time) · trailing action (Go / Card / Book).
- Travel connector between stops: dotted line with "🚶 6 min" or "🚇 Ginza line · 11 min".
- Segmented control (glass), filter chips (glass pills, selected = ink fill).
- Place card: photo thumb, name, neighborhood · type · price, tags (Reservation, Opens Mar 1, Heights ⚠︎), two heart toggles (T blue, L pink).
- Primary button: vermilion gradient pill, white text, soft vermilion shadow.
- Progress ring (conic gradient) for team score and budget.
- Taxi card: large Japanese address, English below, "Show driver" full-screen.

## Motion
Spring sheet detents, pins drop in with a slight bounce, tab change cross-fades the sheet while the map flies (1.2s ease) to the new area. Respect reduced motion.

## Tone
Warm, personal, a bit playful (stamp book, team score), never cluttered. Copy is plain and short. No onboarding tips or notification spam.

## Interaction principles (round 2: easy to flow, read, edit and adjust)
- One-thumb use: every primary action within the bottom 60% of the screen. Tab bar + sheet, no top-only controls for key actions.
- Everything is editable in place: tap any stop, place, spend or day title to open its edit sheet. No separate "edit mode" pages.
- Universal "+" quick add: a vermilion glass circle button sits just above the tab bar on every tab; it opens one sheet to add a Stop, Place idea, Spend, Memory/photo or Note, pre-filled with today, current city and location.
- Direct manipulation: long-press then drag to reorder stops or drop them onto another day in the day strip. Swipe a stop row right = Done ✓ (green), left = Skip / Move (orange / blue).
- Day strip: a horizontally scrolling row of compact day pills ("Sat 11 · Asakusa") with the day's color dot; today is marked; tap to jump, drop a dragged stop onto a pill to move it there.
- Always reversible: every change shows a glass toast at the top "Moved Kappabashi to Sun 12 · Undo".
- Live together: tiny T/L avatars show who changed what ("L moved this 2 min ago"); a glowing dot on a day if the other person is editing it.
- Running late: one tap "Running 30 min late" shifts the rest of today's times and flags bookings that would be missed.
- Plain status language: Booked (green), Needs booking (orange, with open date), Idea (grey), Done (struck through, green check).
- Gaps are visible: open time between stops shows as a light dashed slot "1 h 40 free · 3 ideas nearby" that opens suggestions.

# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Exactly two people: Trent and Lindsey, newlyweds (wedding Dec 3, 2027) on their Japan honeymoon, Dec 10 to 26, 2027. Before the trip they plan together on phones and laptops; during the trip they use it one-handed on an iPhone in Tokyo, Kyoto and Osaka streets, often in cold weather, on 4G, sometimes with no signal. Nobody else ever signs in.

## Product Purpose
A private, installable web app that becomes the live plan for the trip: what we're doing today and how to get there, the day-by-day plan both of us can rearrange, vetted places to eat and do (with "near us" and "open now"), bookings, budget and spending, and the fun layer (team Quest Log, memories pinned to the map). Success: they stop using Wanderlog, the Master Plan doc and screenshots, and open this instead while in Japan.

## Positioning
It is their own trip, already vetted and decided, on a real 3D map of the exact neighborhoods they'll walk, shared live between the two of them. No travel app can show their stops, their hearts, their quests and their budget on that map.

## Operating Context
Route: Tokyo Asakusa (3 nights) → Shibu Onsen ryokan (1) → Kanazawa day stop → Kyoto (4) → Osaka (3) → Hakone ryokan (1) → Tokyo Shibuya (4). Food-first (splurge lunches, casual dinners). Bags forwarded Dec 12 and Dec 20. Anchors: snow monkeys, Kaomise kabuki, Nara, USJ, sumo practice, Harry Potter studio tour, Christmas Eve dinner, teamLab. Google Maps and airline apps handle live transit and flights.

## Capabilities and Constraints
- Next.js 16 on Vercel Hobby, Supabase (Postgres, Auth, Realtime, Storage), all free tiers. MapLibre GL 3D maps built from Overture/OSM data per neighborhood, plus a whole-Japan terrain layer.
- Sign-in: emailed 6-digit code, two allowed emails only.
- Six tabs: Today, Plan, Food & Drink, Do (incl. Shopping), Budget, More (Quests, Memories, Find each other, Phrases, Ask, Gmail import, Trip book, Reminders).
- Everything editable by both, live. Offline viewing of core views. Location only while the app is open.
- Budget: $8–10k cash; points tracked separately (Hyatt, Marriott, Amex, Capital One); USD and JPY.
- Non-goals: live train times, background tracking, other users, auto-planner.

## Brand Commitments
- Binding (Trent, 2026-12-13): "look like a current Apple app (iOS 26 glass style) with real 3D maps of every stop." Design doc: "iOS 26 style glass panels over a full-screen 3D map, with a glass tab bar." Light and dark mode follow the phone.
- Trent judged the first glass build "a little outdated" (2026-12-14) and rejected four alternative styles (editorial paper, neon night, bento tiles, calm ryokan) as not loved.
- Quest Log points stay Main 3 / Side 1 / Boss 5; they play as a team, never head-to-head.

## Evidence on Hand
- Real trip data: 17 days, 107 stops, 19 bookings, 69 quests (seed/legacy.json, imported at deploy).
- 3D map proven in mockup v2 (Asakusa: 23,000 buildings, colored landmarks, ~2,700 trees): /mnt/project-files/honeymoon-site/mockups/.
- No real photos yet; Lindsey's photos come during the trip.

## Product Principles
1. The map is the place; the UI floats over it and never hides it for long.
2. Today first: the next thing, when to leave and how to get there, in one glance.
3. Everything adjustable in place, reversible, and visible to the other person.
4. Their taste, not a travel catalog: only vetted places, their hearts, their budget.
5. Calm by default: no notification spam, no onboarding tips.

## Accessibility & Inclusion
Readable outdoors on a phone; large tap targets for one-handed use; respects reduced motion and the phone's light/dark setting. Trent has a mild fear of heights (flag tall or exposed places).

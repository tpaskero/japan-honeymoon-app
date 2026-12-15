import type { IconName } from '@/components/print/Icon';
/** Kinds of stop, each with its own colour and icon, so a day reads at a glance. */
export const KINDS = ['food', 'drink', 'sight', 'shopping', 'show', 'experience', 'hotel', 'transport'] as const;
export type Kind = (typeof KINDS)[number];

export const KIND_INFO: Record<Kind, { label: string; color: string; icon: IconName; placeTypes: string[] }> = {
  food: { label: 'Food', color: '#b3641b', icon: 'bowl', placeTypes: ['restaurant'] },
  drink: { label: 'Drinks', color: '#7b3b6a', icon: 'cup', placeTypes: ['bar', 'cafe'] },
  sight: { label: 'Sights', color: '#1f3b66', icon: 'torii', placeTypes: ['tourist_attraction'] },
  shopping: { label: 'Shopping', color: '#2a7f84', icon: 'bag', placeTypes: ['store'] },
  show: { label: 'Shows & fun', color: '#8c3b2e', icon: 'ticket', placeTypes: ['performing_arts_theater', 'amusement_park', 'amusement_center'] },
  experience: { label: 'Experiences', color: '#2f6b4a', icon: 'onsen', placeTypes: ['spa', 'tourist_attraction'] },
  hotel: { label: 'Hotel', color: '#4c5568', icon: 'bed', placeTypes: ['lodging'] },
  transport: { label: 'Getting around', color: '#666d7e', icon: 'train', placeTypes: ['train_station'] },
};

// Checked in order; the first match wins. Words are matched on the title first, then the notes.
const RULES: [Kind, RegExp][] = [
  ['transport', /\b(train to|shinkansen|flight|airport|landing|immigration|bus to|transfer|forward(ed)? bags|bags forwarded|haneda|narita)\b/i],
  ['hotel', /\b(check[- ]?in|check[- ]?out|hotel|ryokan stay|bed\b|sleep)\b/i],
  ['show', /\b(kabuki|sumo|teamlab|usj|universal studios|studio tour|harry potter|show|theater|theatre|concert|arcade|game center|karaoke|robot)\b/i],
  ['drink', /\b(bar|bars|nightcap|sake|whisk(e)?y|cocktail|beer|hoppy|izakaya|golden gai|brewery|drinks?)\b/i],
  ['food', /\b(breakfast|lunch|dinner|brunch|ramen|sushi|monja|okonomiyaki|takoyaki|tempura|udon|soba|kaiseki|yakitori|wagyu|kobe|sukiyaki|shabu|tonkatsu|unagi|food tour|food hall|depachika|market|bakery|sweets|dessert|matcha|cafe|coffee|eat|snack|street food|omakase|curry)\b/i],
  ['shopping', /\b(shop|shopping|knife|knives|kappabashi|onitsuka|grand seiko|seiko|thrift|vintage|store|mall|don quijote|donki|uniqlo|department|souvenir|nakamise|akihabara|ginza six|buy)\b/i],
  ['experience', /\b(onsen|bath|photo ?shoot|photographer|tea ceremony|class|workshop|kimono|snow monkeys?|massage|spa|cooking)\b/i],
  ['sight', /\b(temple|shrine|-ji\b|jinja|taisha|castle|garden|park|tower|skytree|view|museum|deer|bamboo|crossing|torii|pagoda|walk|gate|palace|district|lights|illumination|observatory)\b/i],
];

/** Best guess for a stop's kind from its words; null if nothing fits. */
export function guessKind(title: string, notes?: string | null): Kind | null {
  for (const text of [title, notes ?? '']) {
    const hit = RULES.find(([, re]) => re.test(text));
    if (hit) return hit[0];
  }
  return null;
}

export const kindOf = (s: { kind?: string | null; title: string; notes?: string | null }): Kind | null =>
  (KINDS as readonly string[]).includes(s.kind ?? '') ? (s.kind as Kind) : guessKind(s.title, s.notes);

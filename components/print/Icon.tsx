const P = {
  nav: <path d="m4 11 16-7-7 16-2-7-7-2z" />,
  clock: <><circle cx="12" cy="12" r="8" /><path d="M12 8v4l3 2" /></>,
  chev: <path d="m9 6 6 6-6 6" />,
  walk: <><circle cx="13" cy="4.5" r="1.5" /><path d="m10 21 2-6-3-3 1-4 4 3 3 1M9 12l-2 3" /></>,
  train: <><rect x="5" y="3" width="14" height="14" rx="3" /><path d="M5 11h14M8 21l2-4M16 21l-2-4M9 14h.01M15 14h.01" /></>,
  more: <path d="M6 12h.01M12 12h.01M18 12h.01" />,
  plus: <path d="M12 5v14M5 12h14" />,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>,
  up: <path d="m6 15 6-6 6 6" />,
  down: <path d="m6 9 6 6 6-6" />,
  // Kinds of stop
  bowl: <><path d="M4 12h16a8 8 0 0 1-16 0zM9 20h6" /><path d="m14 3-3 7M19 4l-5 6" /></>,
  cup: <><path d="M7 4h10l-1.5 15a1.5 1.5 0 0 1-1.5 1.3h-4.5A1.5 1.5 0 0 1 8 19z" /><path d="M7.5 9h9" /></>,
  torii: <path d="M3 5c3 1 15 1 18 0M5 9h14M7 6v15M17 6v15M12 6v3" />,
  bag: <><path d="M5 8h14l-1 13H6z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>,
  ticket: <><path d="M4 7h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4z" /><path d="M14 7v10" strokeDasharray="2 2" /></>,
  onsen: <><path d="M4 16c2 2 14 2 16 0M4 20h16" /><path d="M9 4c-1.5 2 1.5 3 0 6M13 3c-1.5 2 1.5 3 0 6M17 4c-1.5 2 1.5 3 0 6" /></>,
  bed: <><path d="M3 19V6M3 15h18v4M21 15v-3a3 3 0 0 0-3-3h-7v6" /><circle cx="7" cy="11" r="1.6" /></>,
};
export type IconName = keyof typeof P;

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: 'none' }}>
      {P[name]}
    </svg>
  );
}

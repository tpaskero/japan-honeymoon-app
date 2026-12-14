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
};
export type IconName = keyof typeof P;

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: 'none' }}>
      {P[name]}
    </svg>
  );
}

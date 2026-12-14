# Routes (Next.js file routing)
- / -> redirects (app/page.tsx)
- /login -> app/(auth)/login/page.tsx (glass card, email then 6-digit code)
- /today -> app/(app)/today/page.tsx, layout app/(app)/layout.tsx (placeholder glass panel with h1)
- /plan -> app/(app)/plan/page.tsx, layout app/(app)/layout.tsx (placeholder glass panel with h1)
- /food -> app/(app)/food/page.tsx, layout app/(app)/layout.tsx (placeholder glass panel with h1)
- /do -> app/(app)/do/page.tsx, layout app/(app)/layout.tsx (placeholder glass panel with h1)
- /budget -> app/(app)/budget/page.tsx, layout app/(app)/layout.tsx (placeholder glass panel with h1)
- /more -> app/(app)/more/page.tsx, layout app/(app)/layout.tsx (placeholder glass panel with h1)

### `app/page.tsx`
```tsx
import { redirect } from 'next/navigation';

// The proxy sends signed-in visitors to Today during the trip; this is the fallback.
export default function Home() {
  redirect('/plan');
}
```

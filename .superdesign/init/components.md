# Components (custom, CSS Modules, no UI library). Next.js 16 App Router, React, TypeScript.

### `components/glass/GlassPanel.tsx`
```tsx
import type { ComponentPropsWithoutRef, ElementType } from 'react';
import styles from './glass.module.css';

type Props<T extends ElementType> = { as?: T; className?: string } & Omit<ComponentPropsWithoutRef<T>, 'as' | 'className'>;

export function GlassPanel<T extends 'div' | 'section' | 'nav' = 'div'>({ as, className, ...rest }: Props<T>) {
  const Tag = (as ?? 'div') as ElementType;
  return <Tag className={className ? `${styles.glass} ${className}` : styles.glass} {...rest} />;
}
```

### `components/glass/glass.module.css`
```css
.glass{
  --a:light-dark(rgba(255,255,255,.66),rgba(255,255,255,.17));
  --b:light-dark(rgba(255,255,255,.24),rgba(255,255,255,.04));
  --c:light-dark(rgba(255,255,255,.44),rgba(255,255,255,.09));
  background:radial-gradient(120% 60% at 20% 0%,light-dark(rgba(255,255,255,.55),rgba(255,255,255,.12)),transparent 60%),linear-gradient(160deg,var(--a),var(--b) 48%,var(--c));
  -webkit-backdrop-filter:blur(28px) saturate(230%) brightness(1.05);
  backdrop-filter:blur(28px) saturate(230%) brightness(1.05);
  border:1px solid light-dark(rgba(255,255,255,.8),rgba(255,255,255,.22));
  box-shadow:inset 0 1.5px 0 light-dark(#fff,rgba(255,255,255,.45)),inset 0 -1px 1px light-dark(rgba(255,255,255,.5),rgba(255,255,255,.1)),inset 0 0 24px light-dark(rgba(255,255,255,.3),rgba(255,255,255,.05)),0 20px 50px rgba(0,0,0,.2),0 2px 6px rgba(0,0,0,.08);
}
```

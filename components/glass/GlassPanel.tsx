import type { ComponentPropsWithoutRef, ElementType } from 'react';
import styles from './glass.module.css';

type Props<T extends ElementType> = { as?: T; className?: string } & Omit<ComponentPropsWithoutRef<T>, 'as' | 'className'>;

export function GlassPanel<T extends 'div' | 'section' | 'nav' = 'div'>({ as, className, ...rest }: Props<T>) {
  const Tag = (as ?? 'div') as ElementType;
  return <Tag className={className ? `${styles.glass} ${className}` : styles.glass} {...rest} />;
}

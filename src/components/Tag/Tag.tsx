import type { HTMLAttributes, ReactNode } from 'react';
import './Tag.css';

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  /** Meaning carried by the color. */
  variant?: 'neutral' | 'information' | 'success' | 'alert';
  /** Label, up to 3 words. */
  children: ReactNode;
}

/** Communicates status, count, and group category. */
export function Tag({ variant = 'neutral', className, ...props }: TagProps) {
  return <span className={['sp-tag', `sp-tag--${variant}`, className].filter(Boolean).join(' ')} {...props} />;
}

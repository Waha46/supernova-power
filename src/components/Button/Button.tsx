import type { ButtonHTMLAttributes, ReactNode } from 'react';
import './Button.css';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Level of emphasis of the action. */
  variant?: 'primary' | 'secondary' | 'ghost';
  /** Height and font size of the button. */
  size?: 'm' | 's';
  /** Label of the action. */
  children: ReactNode;
}

/** Lets user perform an action with a single click or tap. */
export function Button({ variant = 'primary', size = 'm', type = 'button', className, ...props }: ButtonProps) {
  const classes = ['sp-button', `sp-button--${variant}`, `sp-button--${size}`, className].filter(Boolean).join(' ');
  return <button type={type} className={classes} {...props} />;
}

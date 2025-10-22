import clsx from 'clsx';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  icon?: ReactNode;
}

const baseClasses =
  'inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2';

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-gradient-to-r from-atlanta-teal to-atlanta-blue text-white shadow-md hover:shadow-lg focus-visible:ring-atlanta-teal',
  secondary:
    'border border-atlanta-blue/20 bg-white text-atlanta-navy hover:border-atlanta-blue/40 hover:bg-atlanta-sky/70 focus-visible:ring-atlanta-blue',
  ghost:
    'text-atlanta-navy/70 hover:text-atlanta-navy hover:bg-atlanta-sky/60 focus-visible:ring-atlanta-blue'
};

export function Button({ variant = 'primary', icon, children, className, ...props }: ButtonProps) {
  return (
    <button className={clsx(baseClasses, variantClasses[variant], className)} {...props}>
      {icon ? <span className="mr-2 inline-flex items-center">{icon}</span> : null}
      {children}
    </button>
  );
}

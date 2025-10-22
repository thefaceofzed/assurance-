import type { ReactNode } from 'react';
import clsx from 'clsx';

interface SectionCardProps {
  title: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function SectionCard({ title, description, actions, children, className }: SectionCardProps) {
  return (
    <section
      className={clsx(
        'rounded-3xl border border-white/60 bg-white/90 p-6 shadow-card backdrop-blur-sm',
        className
      )}
    >
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-atlanta-navy">{title}</h2>
          {description ? <p className="mt-1 text-sm text-atlanta-navy/60">{description}</p> : null}
        </div>
        {actions ? <div className="flex items-center gap-2">{actions}</div> : null}
      </header>
      <div className="mt-6">{children}</div>
    </section>
  );
}

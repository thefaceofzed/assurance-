import { ArrowTrendingDownIcon, ArrowTrendingUpIcon } from '@heroicons/react/24/solid';
import clsx from 'clsx';

interface StatCardProps {
  title: string;
  value: string;
  delta?: string;
  trend?: 'up' | 'down';
  subtitle?: string;
  icon?: React.ComponentType<React.ComponentProps<'svg'>>;
}

export function StatCard({ title, value, delta, trend, subtitle, icon: Icon }: StatCardProps) {
  return (
    <div className="group rounded-3xl border border-white/80 bg-gradient-to-br from-white via-white to-atlanta-sky/30 p-6 shadow-card transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-1">
          <span className="text-xs font-semibold uppercase tracking-widest text-atlanta-navy/40">
            {title}
          </span>
          <span className="text-2xl font-semibold text-atlanta-navy">{value}</span>
        </div>
        {Icon ? (
          <span className="rounded-2xl bg-atlanta-teal/10 p-3 text-atlanta-teal">
            <Icon className="h-6 w-6" />
          </span>
        ) : null}
      </div>
      <div className="mt-4 flex items-center justify-between text-sm text-atlanta-navy/60">
        <div className="inline-flex items-center gap-2">
          {delta && trend ? (
            <span
              className={clsx(
                'inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold',
                trend === 'up'
                  ? 'bg-atlanta-teal/10 text-atlanta-teal'
                  : 'bg-rose-100 text-rose-600'
              )}
            >
              {trend === 'up' ? (
                <ArrowTrendingUpIcon className="h-4 w-4" />
              ) : (
                <ArrowTrendingDownIcon className="h-4 w-4" />
              )}
              {delta}
            </span>
          ) : null}
          {subtitle ? <span>{subtitle}</span> : null}
        </div>
      </div>
    </div>
  );
}

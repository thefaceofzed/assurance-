import clsx from 'clsx';

interface BadgeProps {
  label: string;
  tone?: 'primary' | 'success' | 'warning' | 'danger' | 'neutral';
}

const toneClasses: Record<NonNullable<BadgeProps['tone']>, string> = {
  primary: 'bg-atlanta-teal/15 text-atlanta-teal',
  success: 'bg-emerald-100 text-emerald-700',
  warning: 'bg-amber-100 text-amber-700',
  danger: 'bg-rose-100 text-rose-600',
  neutral: 'bg-slate-100 text-slate-600'
};

export function Badge({ label, tone = 'neutral' }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold capitalize',
        toneClasses[tone]
      )}
    >
      {label}
    </span>
  );
}

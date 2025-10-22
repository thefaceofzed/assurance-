import clsx from 'clsx';

const toneMap: Record<string, string> = {
  Actif: 'bg-emerald-100 text-emerald-700',
  Inactive: 'bg-slate-200 text-slate-700',
  Maintenance: 'bg-amber-100 text-amber-700',
  'En renégociation': 'bg-amber-100 text-amber-700',
  Résilié: 'bg-rose-100 text-rose-600',
  Ouvert: 'bg-amber-100 text-amber-700',
  'En expertise': 'bg-indigo-100 text-indigo-700',
  Clôturé: 'bg-emerald-100 text-emerald-700',
  Critique: 'bg-rose-100 text-rose-600',
  Modéré: 'bg-amber-100 text-amber-700',
  Mineur: 'bg-sky-100 text-sky-700',
  Payée: 'bg-emerald-100 text-emerald-700',
  'En retard': 'bg-rose-100 text-rose-600',
  'A émettre': 'bg-slate-200 text-slate-700',
  'En attente': 'bg-amber-100 text-amber-700',
  Validée: 'bg-emerald-100 text-emerald-700',
  'En litige': 'bg-rose-100 text-rose-600',
  Réceptionnée: 'bg-sky-100 text-sky-700'
};

interface StatusPillProps {
  value: string;
}

export function StatusPill({ value }: StatusPillProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold capitalize',
        toneMap[value] ?? 'bg-slate-100 text-slate-600'
      )}
    >
      {value}
    </span>
  );
}

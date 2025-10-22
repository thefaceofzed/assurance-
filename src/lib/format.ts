export function formatCurrency(value: number, options?: Intl.NumberFormatOptions) {
  return new Intl.NumberFormat('fr-MA', {
    style: 'currency',
    currency: 'MAD',
    maximumFractionDigits: 0,
    ...options
  }).format(value);
}

export function formatNumber(value: number, options?: Intl.NumberFormatOptions) {
  return new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2, ...options }).format(value);
}

export function formatDate(value: string) {
  if (!value) return '—';
  return new Intl.DateTimeFormat('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }).format(
    new Date(value)
  );
}

export function formatDuration(months: number) {
  if (months < 12) {
    return `${months} mois`;
  }
  const years = Math.floor(months / 12);
  const rest = months % 12;
  return `${years} an${years > 1 ? 's' : ''}${rest ? ` ${rest} mois` : ''}`;
}

import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';
import type { InputHTMLAttributes } from 'react';

interface SearchInputProps extends InputHTMLAttributes<HTMLInputElement> {
  placeholder?: string;
}

export function SearchInput({ className, placeholder = 'Rechercher…', ...props }: SearchInputProps) {
  return (
    <div className={clsx('relative flex items-center', className)}>
      <MagnifyingGlassIcon className="pointer-events-none absolute left-4 h-5 w-5 text-atlanta-navy/40" />
      <input
        type="search"
        className="w-full rounded-2xl border border-atlanta-sky/70 bg-white py-3 pl-12 pr-4 text-sm text-atlanta-navy placeholder:text-atlanta-navy/40 focus:border-atlanta-teal focus:outline-none focus:ring-2 focus:ring-atlanta-teal/40"
        placeholder={placeholder}
        {...props}
      />
    </div>
  );
}

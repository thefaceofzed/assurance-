import type { ReactNode } from 'react';
import clsx from 'clsx';

export interface Column<T> {
  id: string;
  header: string;
  accessor: (row: T) => ReactNode;
  width?: string;
  align?: 'left' | 'center' | 'right';
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  emptyState?: ReactNode;
  dense?: boolean;
}

export function DataTable<T>({ data, columns, emptyState, dense = false }: DataTableProps<T>) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm shadow-atlanta-navy/5">
      <table className={clsx('min-w-full divide-y divide-slate-100', dense ? 'text-sm' : 'text-base')}>
        <thead className="bg-atlanta-sky/70 text-xs uppercase tracking-wide text-atlanta-navy/60">
          <tr>
            {columns.map((column) => (
              <th
                key={column.id}
                scope="col"
                style={{ width: column.width }}
                className={clsx(
                  'px-5 py-4 text-left font-semibold',
                  column.align === 'center' && 'text-center',
                  column.align === 'right' && 'text-right'
                )}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white/90 text-sm text-atlanta-navy">
          {data.map((row, index) => (
            <tr key={index} className="transition hover:bg-atlanta-sky/40">
              {columns.map((column) => (
                <td
                  key={column.id}
                  className={clsx(
                    'px-5',
                    dense ? 'py-3' : 'py-4',
                    column.align === 'center' && 'text-center',
                    column.align === 'right' && 'text-right'
                  )}
                >
                  {column.accessor(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {!data.length && emptyState ? (
        <div className="px-6 py-12 text-center text-sm text-slate-500">{emptyState}</div>
      ) : null}
    </div>
  );
}

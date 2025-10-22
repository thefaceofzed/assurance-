import { Bars3Icon, BellIcon } from '@heroicons/react/24/outline';
import { Fragment, useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import clsx from 'clsx';
import { useAuth } from '../../providers/AuthProvider';
import { filiales } from '../../data/filiales';

interface AppTopbarProps {
  onMenuToggle: () => void;
}

export function AppTopbar({ onMenuToggle }: AppTopbarProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const filiale = filiales.find((f) => f.id === user?.filialeId);

  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (!menuRef.current) return;
      if (e.target instanceof Node && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('click', onDoc);
    return () => document.removeEventListener('click', onDoc);
  }, []);

  return (
    <div className="sticky top-0 z-30 flex h-20 items-center gap-4 bg-white/90 px-6 backdrop-blur lg:px-10">
      <button
        onClick={onMenuToggle}
        className="inline-flex items-center justify-center rounded-xl border border-atlanta-sky/60 bg-white/80 p-2 text-atlanta-navy transition hover:bg-white lg:hidden"
      >
        <Bars3Icon className="h-6 w-6" />
      </button>
      <div className="hidden flex-1 items-center gap-3 rounded-2xl border border-atlanta-sky/50 bg-white/60 px-4 py-2 text-sm text-atlanta-navy/70 shadow-sm sm:flex">
        <span className="font-semibold text-atlanta-navy">Filiale active :</span>
        <span>{filiale?.nom ?? 'Toutes filiales'}</span>
      </div>
      <div className="flex flex-1 items-center justify-end gap-4">
        <button className="relative rounded-full border border-atlanta-sky/60 p-2 text-atlanta-navy/70 transition hover:border-atlanta-teal hover:text-atlanta-teal">
          <BellIcon className="h-5 w-5" />
          <span className="absolute -right-0.5 -top-0.5 inline-flex h-3 w-3 items-center justify-center rounded-full bg-atlanta-teal text-[8px] text-white">
            3
          </span>
        </button>
        <div className="relative inline-block text-left">
          <button
            onClick={() => setOpen((s) => !s)}
            aria-haspopup="true"
            aria-expanded={open}
            className="inline-flex items-center gap-3 rounded-2xl border border-transparent bg-white px-4 py-2 text-left shadow-sm shadow-atlanta-navy/10 transition hover:border-atlanta-sky/70"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-atlanta-teal to-atlanta-blue text-sm font-semibold uppercase text-white shadow-md">
              {user?.displayName
                ?.split(' ')
                .map((n) => n[0])
                .join('')
                .slice(0, 2)}
            </span>
            <span className="hidden text-sm sm:flex sm:flex-col">
              <span className="font-medium text-atlanta-navy">{user?.displayName}</span>
              <span className="text-xs text-atlanta-navy/60">{filiale?.code ?? 'ATL'}</span>
            </span>
          </button>

          {open && (
            <div ref={menuRef} className="absolute right-0 mt-3 w-56 origin-top-right divide-y divide-slate-100 overflow-hidden rounded-2xl bg-white shadow-xl shadow-atlanta-navy/10 ring-1 ring-black/5 focus:outline-none">
              <div className="px-4 py-4">
                <p className="text-sm font-medium text-atlanta-navy">{user?.displayName}</p>
                <p className="text-xs text-atlanta-navy/60">{filiale?.nom}</p>
              </div>
              <button
                onClick={() => {
                  logout();
                  setOpen(false);
                  navigate('/login', { replace: true });
                }}
                className={clsx('flex w-full items-center gap-2 px-4 py-3 text-sm font-medium text-atlanta-navy/80 transition', 'hover:bg-atlanta-sky')}
              >
                Se déconnecter
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

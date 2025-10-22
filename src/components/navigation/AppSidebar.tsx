// lightweight replacement for HeadlessUI Dialog (removed dependency)
import {
  BuildingOffice2Icon,
  BuildingOfficeIcon,
  ChartBarIcon,
  ClipboardDocumentCheckIcon,
  DocumentCheckIcon,
  ListBulletIcon,
  RectangleGroupIcon,
  ShieldCheckIcon,
  UserGroupIcon,
  UsersIcon
} from '@heroicons/react/24/outline';
import { Link, NavLink } from 'react-router-dom';
import clsx from 'clsx';

const navItems = [
  { name: 'Tableau de bord', to: '/dashboard', icon: ChartBarIcon },
  { name: 'Filiales', to: '/filiales', icon: BuildingOffice2Icon },
  { name: 'Utilisateurs', to: '/utilisateurs', icon: UsersIcon },
  { name: 'Rôles & permissions', to: '/roles', icon: ShieldCheckIcon },
  { name: 'Types de contrat', to: '/contrats', icon: ClipboardDocumentCheckIcon },
  { name: 'Biens assurés', to: '/biens', icon: BuildingOfficeIcon },
  { name: 'Sinistres', to: '/sinistres', icon: RectangleGroupIcon },
  { name: 'Conducteurs', to: '/conducteurs', icon: UserGroupIcon },
  { name: 'Finances', to: '/finance', icon: DocumentCheckIcon }
];

interface AppSidebarProps {
  open: boolean;
  onClose: () => void;
}

export function AppSidebar({ open, onClose }: AppSidebarProps) {
  return (
    <>
      {/* Mobile drawer (simple replacement for HeadlessUI Dialog) */}
      {open && (
        <div className="relative z-50 lg:hidden">
          <div className="fixed inset-0 bg-black/25" aria-hidden="true" onClick={onClose} />
          <div className="fixed inset-y-0 left-0 z-50 flex w-72 flex-col overflow-y-auto bg-white px-6 py-6 shadow-xl">
            <div className="flex items-center justify-between">
              <Link to="/" onClick={onClose} className="flex items-center gap-3">
                <img src="/Logo-AS-Horizontal-VF.png" alt="Atlantasand" className="h-9 w-auto" />
              </Link>
              <button onClick={onClose} className="text-sm font-semibold text-atlanta-navy">
                Fermer
              </button>
            </div>
            <nav className="mt-10 space-y-2">
              {navItems.map((item) => (
                <NavItem key={item.name} {...item} onNavigate={onClose} />
              ))}
            </nav>
          </div>
        </div>
      )}

      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 flex-col border-r border-white/30 bg-gradient-to-b from-atlanta-navy via-atlanta-navy/95 to-atlanta-navy/85 px-6 py-10 text-white shadow-2xl lg:flex">
        <Link to="/" className="flex items-center gap-3">
          <img src="/Logo-AS-Horizontal-VF.png" alt="Atlantasand" className="h-10 w-auto drop-shadow-lg" />
        </Link>
        <p className="mt-8 text-xs uppercase tracking-[0.3em] text-white/50">
          Portail corporate
        </p>
        <nav className="mt-6 flex-1 space-y-2">
          {navItems.map((item) => (
            <NavItem key={item.name} {...item} />
          ))}
        </nav>
        <div className="rounded-xl bg-white/10 p-5 text-sm text-white/70">
          <p className="font-medium text-white">Support Atlantasand</p>
          <p className="mt-1 leading-relaxed">
            Besoin d&apos;assistances pour vos opérations ? Contactez support@atlantasand.ma
          </p>
        </div>
      </aside>
    </>
  );
}

interface NavItemProps {
  name: string;
  to: string;
  // heroicons export components typed as ForwardRefExoticComponent; accept any component type for SVGs
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  onNavigate?: () => void;
}

function NavItem({ name, to, icon: Icon, onNavigate }: NavItemProps) {
  return (
    <NavLink
      to={to}
      onClick={onNavigate}
      className={({ isActive }) =>
        clsx(
          'group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-150',
          isActive
            ? 'bg-white text-atlanta-navy shadow-lg shadow-atlanta-navy/15'
            : 'text-white/70 hover:bg-white/10 hover:text-white'
        )
      }
    >
      <Icon className="h-5 w-5" />
      {name}
      <ListBulletIcon className="ml-auto h-4 w-4 opacity-0 transition-opacity group-hover:opacity-40" />
    </NavLink>
  );
}

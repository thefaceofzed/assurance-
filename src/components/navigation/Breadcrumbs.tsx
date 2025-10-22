import { Link, useLocation } from 'react-router-dom';
import { ChevronRightIcon, HomeIcon } from '@heroicons/react/20/solid';

const breadcrumbLabels: Record<string, string> = {
  dashboard: 'Dashboard',
  filiales: 'Filiales',
  utilisateurs: 'Utilisateurs',
  roles: 'Rôles',
  biens: 'Biens',
  contrats: 'Contrats',
  sinistres: 'Sinistres',
  conducteurs: 'Conducteurs',
  finance: 'Finances'
};

export function Breadcrumbs() {
  const { pathname } = useLocation();
  const segments = pathname.split('/').filter(Boolean);

  if (!segments.length) {
    return null;
  }

  return (
    <nav className="flex items-center text-sm text-atlanta-navy/60" aria-label="Breadcrumb">
      <Link to="/dashboard" className="inline-flex items-center gap-1 text-atlanta-navy hover:text-atlanta-teal">
        <HomeIcon className="h-4 w-4" />
        Accueil
      </Link>
      {segments.map((segment, index) => {
        const path = `/${segments.slice(0, index + 1).join('/')}`;
        const label = breadcrumbLabels[segment] ?? segment;

        return (
          <span key={path} className="inline-flex items-center">
            <ChevronRightIcon className="mx-2 h-4 w-4 text-atlanta-navy/30" />
            <Link to={path} className="capitalize text-atlanta-navy/80 hover:text-atlanta-teal">
              {label}
            </Link>
          </span>
        );
      })}
    </nav>
  );
}

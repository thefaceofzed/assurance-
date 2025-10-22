import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AppSidebar } from '../components/navigation/AppSidebar';
import { AppTopbar } from '../components/navigation/AppTopbar';
import { Breadcrumbs } from '../components/navigation/Breadcrumbs';
import { useAuth } from '../providers/AuthProvider';

const pageLabels: Record<string, string> = {
  '/dashboard': 'Tableau de bord',
  '/filiales': 'Gestion des filiales',
  '/utilisateurs': 'Utilisateurs & rôles',
  '/roles': 'Rôles & permissions',
  '/biens': 'Parc de biens assurés',
  '/contrats': 'Contrats',
  '/sinistres': 'Sinistres',
  '/conducteurs': 'Conducteurs',
  '/finance': 'Finances & règlements'
};

export function AppLayout() {
  const location = useLocation();
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pageTitle = pageLabels[location.pathname] ?? 'Atlantasand Assurance';

  // hide main navigation when selecting filiale or listing filiales
  const hideNavigation = location.pathname === '/select-filiale' || location.pathname === '/filiales' || !user?.filialeId;

  return (
    <div className="flex min-h-screen bg-atlanta-gray">
      {!hideNavigation && <AppSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />}
      <div className="relative flex flex-1 flex-col pl-0 lg:pl-72">
        {!hideNavigation && <AppTopbar onMenuToggle={() => setSidebarOpen((prev) => !prev)} />}
        <header className="z-10 flex flex-col gap-2 bg-gradient-to-r from-white via-white to-transparent px-6 py-6 shadow-sm lg:px-10">
          <Breadcrumbs />
          <h1 className="text-2xl font-semibold text-atlanta-navy">{pageTitle}</h1>
        </header>
        <main className="flex-1 px-6 pb-12 pt-8 lg:px-10">
          <div className="mx-auto max-w-7xl space-y-10">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

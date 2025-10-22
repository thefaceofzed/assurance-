import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-atlanta-sky via-white to-atlanta-sky">
      <div className="relative hidden w-1/2 overflow-hidden bg-atlanta-navy/95 text-white lg:flex">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.2),_transparent_60%)]" />
        <div className="relative z-10 flex flex-1 flex-col justify-between p-16">
          <div>
            <img src="/Logo-AS-Horizontal-VF.png" alt="Atlantasand" className="h-12 w-auto" />
            <h1 className="mt-12 text-4xl font-semibold leading-tight">
              Suite de pilotage assurance Atlantasand
            </h1>
            <p className="mt-6 text-lg text-white/80">
              Gérez vos filiales, contrats, sinistres et partenaires dans un portail unifié conçu
              pour la performance opérationnelle et la conformité.
            </p>
          </div>
          <div className="space-y-4 text-sm text-white/70">
            <p>⟶ Accès sécurisé à vos données stratégiques.</p>
            <p>⟶ Workflow end-to-end pour vos opérations assurance.</p>
            <p>⟶ Suivi temps réel des indicateurs clés et du portefeuille.</p>
            <p className="text-white/40">
              © {new Date().getFullYear()} Atlantasand Assurance. Tous droits réservés.
            </p>
          </div>
        </div>
      </div>
      <div className="flex w-full max-w-xl flex-1 flex-col justify-center px-8 py-12 sm:px-12 lg:px-16">
        <Link to="/" className="block text-center lg:hidden">
          <img src="/Logo-AS-Horizontal-VF.png" alt="Atlantasand" className="mx-auto h-10 w-auto" />
        </Link>
        <div className="mt-12 rounded-3xl bg-white/80 p-10 shadow-xl backdrop-blur">
          {children}
        </div>
      </div>
    </div>
  );
}

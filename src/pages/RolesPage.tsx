import { ShieldCheckIcon } from '@heroicons/react/24/outline';
import { roles } from '../data/roles';
import { SectionCard } from '../components/ui/SectionCard';
import { Button } from '../components/ui/Button';

export function RolesPage() {
  return (
    <div className="space-y-8">
      <SectionCard
        title="Catalogue des rôles"
        description="Structurez la gouvernance et les autorisations par filiale et par métier."
        actions={<Button>Créer un rôle</Button>}
      >
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {roles.map((role) => (
            <article
              key={role.id}
              className="flex flex-col gap-4 rounded-3xl border border-atlanta-sky/60 bg-white p-6 shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="flex items-center gap-2 text-sm font-semibold uppercase text-atlanta-teal">
                    <ShieldCheckIcon className="h-5 w-5" />
                    {role.libelle}
                  </p>
                  {role.description ? (
                    <p className="mt-2 text-sm text-atlanta-navy/60">{role.description}</p>
                  ) : null}
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-atlanta-navy/40">
                  Périmètre
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {role.scope.map((scope) => (
                    <span
                      key={scope}
                      className="rounded-full bg-atlanta-sky/80 px-3 py-1 text-xs font-semibold text-atlanta-navy"
                    >
                      {scope}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-atlanta-navy/40">
                  Permissions
                </p>
                <ul className="mt-3 space-y-2 text-sm text-atlanta-navy/70">
                  {role.permissions.map((permission) => (
                    <li
                      key={permission}
                      className="rounded-2xl border border-atlanta-sky/80 bg-atlanta-sky/60 px-3 py-2 font-mono text-xs uppercase tracking-wide text-atlanta-navy/80"
                    >
                      {permission}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        title="Modélisation JSON des permissions"
        description="Structure type pour l’intégration back-office."
      >
        <pre className="rounded-3xl bg-atlanta-navy/90 p-6 text-xs text-atlanta-sky/90">
{`{
  "libelle": "Responsable filiale",
  "scope": ["Filiale", "Assurance"],
  "permissions": {
    "filiales": ["read"],
    "contrats": ["read", "manage"],
    "sinistres": ["manage"],
    "finances": ["read"]
  }
}`}
        </pre>
      </SectionCard>
    </div>
  );
}

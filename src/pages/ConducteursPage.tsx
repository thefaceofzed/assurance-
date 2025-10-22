import { useMemo, useState } from 'react';
import { PlusIcon } from '@heroicons/react/24/outline';
import { conducteurs } from '../data/conducteurs';
import { filiales } from '../data/filiales';
import { SectionCard } from '../components/ui/SectionCard';
import { SearchInput } from '../components/forms/SearchInput';
import { DataTable } from '../components/tables/DataTable';
import { StatusPill } from '../components/ui/StatusPill';
import { Button } from '../components/ui/Button';
import { formatDate } from '../lib/format';

export function ConducteursPage() {
  const [search, setSearch] = useState('');

  const filteredConducteurs = useMemo(() => {
    const term = search.toLowerCase();
    return conducteurs.filter(
      (conducteur) =>
        conducteur.nom.toLowerCase().includes(term) ||
        conducteur.prenom.toLowerCase().includes(term) ||
        conducteur.matricule.toLowerCase().includes(term)
    );
  }, [search]);

  return (
    <div className="space-y-8">
      <SectionCard
        title="Parc conducteurs"
        description="Référentiel des conducteurs habilités par filiale et suivi des permis."
        actions={<Button icon={<PlusIcon className="h-4 w-4" />}>Ajouter un conducteur</Button>}
      >
        <SearchInput
          placeholder="Rechercher par nom, matricule..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="max-w-md"
        />
        <div className="mt-6">
          <DataTable
            data={filteredConducteurs}
            columns={[
              {
                id: 'identite',
                header: 'Identité',
                accessor: (conducteur) => (
                  <div>
                    <p className="font-semibold text-atlanta-navy">
                      {conducteur.prenom} {conducteur.nom}
                    </p>
                    <p className="text-xs text-atlanta-navy/40">{conducteur.matricule}</p>
                  </div>
                )
              },
              {
                id: 'contact',
                header: 'Contact',
                accessor: (conducteur) => (
                  <div className="text-sm text-atlanta-navy/70">
                    <p>{conducteur.email}</p>
                    <p className="text-xs text-atlanta-navy/40">{conducteur.telephone}</p>
                  </div>
                )
              },
              {
                id: 'filiale',
                header: 'Filiale',
                accessor: (conducteur) => {
                  const filiale = filiales.find((f) => f.id === conducteur.filialeId);
                  return (
                    <div className="text-sm text-atlanta-navy/70">
                      <p className="font-medium text-atlanta-navy">{filiale?.nom}</p>
                      <p className="text-xs uppercase tracking-[0.4em] text-atlanta-navy/40">
                        {filiale?.code}
                      </p>
                    </div>
                  );
                }
              },
              {
                id: 'permis',
                header: 'Permis',
                accessor: (conducteur) => (
                  <div className="text-sm text-atlanta-navy/70">
                    <p>N° {conducteur.numPermis}</p>
                    <p className="text-xs text-atlanta-navy/40">
                      Exp. {formatDate(conducteur.dateExpPermis)}
                    </p>
                  </div>
                )
              },
              {
                id: 'statut',
                header: 'Statut',
                accessor: (conducteur) => <StatusPill value={conducteur.actif ? 'Actif' : 'Inactive'} />
              }
            ]}
          />
        </div>
      </SectionCard>

      <SectionCard
        title="Checklist conformité"
        description="Points de contrôle avant habilitation d’un conducteur."
      >
        <ul className="grid gap-3 md:grid-cols-2 text-sm text-atlanta-navy/70">
          {checklist.map((item) => (
            <li
              key={item}
              className="rounded-2xl border border-atlanta-sky/70 bg-atlanta-sky/60 px-4 py-3"
            >
              {item}
            </li>
          ))}
        </ul>
      </SectionCard>
    </div>
  );
}

const checklist = [
  'Permis de conduire en cours de validité',
  'Formation sécurité / conduite défensive',
  'Affectation filiale confirmée et contrat signé',
  'Visite médicale périodique à jour',
  'Aucun incident majeur non clôturé',
  'Signature charte de conduite Atlantasand'
];

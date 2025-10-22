import { useMemo, useState } from 'react';
import { PlusIcon } from '@heroicons/react/24/outline';
import { biens } from '../data/assets';
import { filiales } from '../data/filiales';
import { typeContrats } from '../data/contracts';
import { SectionCard } from '../components/ui/SectionCard';
import { SearchInput } from '../components/forms/SearchInput';
import { DataTable } from '../components/tables/DataTable';
import { StatusPill } from '../components/ui/StatusPill';
import { Button } from '../components/ui/Button';
import { formatDate } from '../lib/format';

export function AssetsPage() {
  const [search, setSearch] = useState('');
  const [filialeFilter, setFilialeFilter] = useState<number | 'all'>('all');

  const filteredBiens = useMemo(() => {
    const term = search.toLowerCase();
    return biens.filter((bien) => {
      const matchSearch =
        bien.libelle.toLowerCase().includes(term) ||
        bien.marque.toLowerCase().includes(term) ||
        bien.modele.toLowerCase().includes(term);
      const matchFiliale = filialeFilter === 'all' || bien.filialeId === filialeFilter;
      return matchSearch && matchFiliale;
    });
  }, [search, filialeFilter]);

  return (
    <div className="space-y-8">
      <SectionCard
        title="Parc de biens assurés"
        description="Référentiel des biens rattachés aux filiales et aux contrats."
        actions={<Button icon={<PlusIcon className="h-4 w-4" />}>Ajouter un bien</Button>}
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <SearchInput
            placeholder="Rechercher un bien par libellé, marque..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="lg:max-w-md"
          />
          <select
            value={filialeFilter}
            onChange={(event) =>
              setFilialeFilter(event.target.value === 'all' ? 'all' : Number(event.target.value))
            }
            className="w-full rounded-2xl border border-atlanta-sky/70 bg-white px-4 py-2 text-sm text-atlanta-navy focus:border-atlanta-teal focus:outline-none focus:ring-2 focus:ring-atlanta-teal/30 lg:w-auto"
          >
            <option value="all">Toutes les filiales</option>
            {filiales.map((filiale) => (
              <option key={filiale.id} value={filiale.id}>
                {filiale.code} — {filiale.nom}
              </option>
            ))}
          </select>
        </div>
        <div className="mt-6">
          <DataTable
            data={filteredBiens}
            columns={[
              {
                id: 'libelle',
                header: 'Bien',
                accessor: (bien) => (
                  <div>
                    <p className="font-semibold text-atlanta-navy">{bien.libelle}</p>
                    <p className="text-xs text-atlanta-navy/50">
                      {bien.marque} · {bien.modele}
                    </p>
                  </div>
                )
              },
              {
                id: 'filiale',
                header: 'Filiale',
                accessor: (bien) => {
                  const filiale = filiales.find((f) => f.id === bien.filialeId);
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
                id: 'contrat',
                header: 'Type de contrat',
                accessor: (bien) => {
                  const type = typeContrats.find((t) => t.id === bien.typeContratId);
                  return <div className="text-sm text-atlanta-navy/70">{type?.libelle}</div>;
                }
              },
              {
                id: 'date',
                header: 'Mise en service',
                accessor: (bien) => (
                  <div className="text-sm text-atlanta-navy/70">{formatDate(bien.dateMiseEnService)}</div>
                )
              },
              {
                id: 'statut',
                header: 'Statut',
                accessor: (bien) => <StatusPill value={bien.statut} />
              }
            ]}
          />
        </div>
      </SectionCard>

      <SectionCard
        title="Modèle de fiche bien assuré"
        description="Template d’informations techniques à capturer pour chaque bien."
      >
        <dl className="grid gap-4 md:grid-cols-3 text-sm text-atlanta-navy/70">
          <div className="rounded-2xl border border-atlanta-sky/70 bg-atlanta-sky/70 p-4">
            <dt className="text-xs font-semibold uppercase text-atlanta-navy/50">Identité</dt>
            <dd className="mt-2 space-y-1">
              <p>Marque / Modèle</p>
              <p>Numéro de série</p>
              <p>Localisation</p>
            </dd>
          </div>
          <div className="rounded-2xl border border-atlanta-sky/70 bg-atlanta-sky/70 p-4">
            <dt className="text-xs font-semibold uppercase text-atlanta-navy/50">
              Informations d&apos;assurance
            </dt>
            <dd className="mt-2 space-y-1">
              <p>Contrat associé</p>
              <p>Garanties & franchises</p>
              <p>Valeur déclarée</p>
            </dd>
          </div>
          <div className="rounded-2xl border border-atlanta-sky/70 bg-atlanta-sky/70 p-4">
            <dt className="text-xs font-semibold uppercase text-atlanta-navy/50">Cycle de vie</dt>
            <dd className="mt-2 space-y-1">
              <p>Dates mise en service / fin de vie</p>
              <p>Statut opérationnel</p>
              <p>Maintenance & incidents</p>
            </dd>
          </div>
        </dl>
      </SectionCard>
    </div>
  );
}

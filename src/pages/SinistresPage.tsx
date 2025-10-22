import { useMemo, useState } from 'react';
import { PlusIcon } from '@heroicons/react/24/outline';
import { sinistres } from '../data/sinistres';
import { biens } from '../data/assets';
import { conducteurs } from '../data/conducteurs';
import { SectionCard } from '../components/ui/SectionCard';
import { SearchInput } from '../components/forms/SearchInput';
import { DataTable } from '../components/tables/DataTable';
import { StatusPill } from '../components/ui/StatusPill';
import { Button } from '../components/ui/Button';
import { formatCurrency, formatDate } from '../lib/format';

export function SinistresPage() {
  const [search, setSearch] = useState('');
  const filteredSinistres = useMemo(() => {
    const term = search.toLowerCase();
    return sinistres.filter(
      (sinistre) =>
        sinistre.numSinistre.toLowerCase().includes(term) ||
        sinistre.typeSinistre.toLowerCase().includes(term) ||
        biens.find((bien) => bien.id === sinistre.bienId)?.libelle.toLowerCase().includes(term)
    );
  }, [search]);

  return (
    <div className="space-y-8">
      <SectionCard
        title="Gestion des sinistres"
        description="Suivi complet des sinistres du portefeuille, de la déclaration à la clôture."
        actions={<Button icon={<PlusIcon className="h-4 w-4" />}>Déclarer un sinistre</Button>}
      >
        <SearchInput
          placeholder="Rechercher par numéro de sinistre, type, bien..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="max-w-lg"
        />
        <div className="mt-6">
          <DataTable
            data={filteredSinistres}
            columns={[
              {
                id: 'numero',
                header: 'Numéro',
                accessor: (sinistre) => (
                  <div>
                    <p className="font-semibold text-atlanta-navy">{sinistre.numSinistre}</p>
                    <p className="text-xs text-atlanta-navy/50">{sinistre.typeSinistre}</p>
                  </div>
                )
              },
              {
                id: 'bien',
                header: 'Bien impacté',
                accessor: (sinistre) => {
                  const bien = biens.find((b) => b.id === sinistre.bienId);
                  return (
                    <div className="text-sm text-atlanta-navy/70">
                      <p className="font-medium text-atlanta-navy">{bien?.libelle}</p>
                      <p className="text-xs text-atlanta-navy/40">
                        {bien?.marque} · {bien?.modele}
                      </p>
                    </div>
                  );
                }
              },
              {
                id: 'conducteur',
                header: 'Conducteur',
                accessor: (sinistre) => {
                  const conducteur = conducteurs.find((c) => c.id === sinistre.conducteurId);
                  return (
                    <div className="text-sm text-atlanta-navy/70">
                      <p className="font-medium text-atlanta-navy">
                        {conducteur?.prenom} {conducteur?.nom}
                      </p>
                      <p className="text-xs text-atlanta-navy/40">{conducteur?.numPermis}</p>
                    </div>
                  );
                }
              },
              {
                id: 'montants',
                header: 'Montants',
                accessor: (sinistre) => (
                  <div className="text-xs text-atlanta-navy/70">
                    <p>Devis : {formatCurrency(sinistre.montantDevis)}</p>
                    <p>Facture : {formatCurrency(sinistre.montantFacture)}</p>
                    <p>Réglé : {formatCurrency(sinistre.montantRegle)}</p>
                  </div>
                )
              },
              {
                id: 'dates',
                header: 'Dates',
                accessor: (sinistre) => (
                  <div className="text-sm text-atlanta-navy/70">
                    <p>Survenance : {formatDate(sinistre.dateSurvenance)}</p>
                    <p>Clôture : {formatDate(sinistre.dateCloture ?? '')}</p>
                  </div>
                )
              },
              {
                id: 'statut',
                header: 'Statut',
                accessor: (sinistre) => (
                  <div className="flex flex-col gap-2">
                    <StatusPill value={sinistre.statut} />
                    <StatusPill value={sinistre.gravite} />
                  </div>
                )
              }
            ]}
          />
        </div>
      </SectionCard>

      <SectionCard
        title="Workflow sinistre"
        description="Étapes recommandées pour traiter un sinistre."
      >
        <ol className="grid gap-4 md:grid-cols-3">
          {steps.map((step) => (
            <li
              key={step.id}
              className="rounded-3xl border border-atlanta-sky/70 bg-atlanta-sky/80 p-6 text-sm text-atlanta-navy/70"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-atlanta-navy/40">
                Étape {step.id}
              </p>
              <p className="mt-2 text-base font-semibold text-atlanta-navy">{step.title}</p>
              <p className="mt-3 leading-relaxed">{step.description}</p>
            </li>
          ))}
        </ol>
      </SectionCard>
    </div>
  );
}

const steps = [
  {
    id: 1,
    title: 'Déclaration & qualification',
    description:
      'Enregistrer le sinistre, vérifier les garanties contractuelles et déclencher les notifications internes/assureur.'
  },
  {
    id: 2,
    title: 'Expertise & suivi',
    description:
      'Mandater un cabinet, suivre les devis et les rapports, mettre à jour les montants provisionnés.'
  },
  {
    id: 3,
    title: 'Clôture & retour',
    description:
      'Vérifier les règlements, archiver les documents, capitaliser sur les retours d’expérience pour prévention.'
  }
];

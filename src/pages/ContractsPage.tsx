import { PlusIcon } from '@heroicons/react/24/outline';
import { useState } from 'react';
import { contrats, typeContrats } from '../data/contracts';
import { filiales } from '../data/filiales';
import { biens } from '../data/assets';
import { prestataires } from '../data/prestataires';
import { SectionCard } from '../components/ui/SectionCard';
import { Button } from '../components/ui/Button';
import { DataTable } from '../components/tables/DataTable';
import { StatusPill } from '../components/ui/StatusPill';
import { formatCurrency, formatDate, formatDuration } from '../lib/format';

export function ContractsPage() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="space-y-8">
      <SectionCard
        title="Types de contrat"
        description="Référentiel des contrats disponibles pour les filiales Atlantasand."
        actions={<>
          <Button icon={<PlusIcon className="h-4 w-4" />} onClick={() => setOpen(true)}>Nouveau contrat</Button>
          <Button icon={<PlusIcon className="h-4 w-4" />}>Nouveau type</Button>
        </>}
      >
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {typeContrats.map((type) => (
            <article
              key={type.id}
              className="rounded-3xl border border-atlanta-sky/70 bg-white/90 p-5 shadow-sm"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-atlanta-navy/40">
                {`TC-${String(type.id).padStart(2, '0')}`}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-atlanta-navy">{type.libelle}</h3>
              <p className="mt-3 text-sm text-atlanta-navy/70">{type.description}</p>
              <p className="mt-4 rounded-2xl bg-atlanta-sky/60 p-3 text-xs text-atlanta-navy/70">
                {type.parametres}
              </p>
            </article>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        title="Contrats actifs & en cours"
        description="Synthèse des contrats par filiale, avec échéances et rattachements."
      >
        <DataTable
          data={contrats}
          columns={[
            {
              id: 'numero',
              header: 'Contrat',
              accessor: (contrat) => (
                <div>
                  <p className="font-semibold text-atlanta-navy">{contrat.numero}</p>
                  <span className="text-xs text-atlanta-navy/50">
                    Type: {typeContrats.find((t) => t.id === contrat.typeContratId)?.libelle}
                  </span>
                </div>
              )
            },
            {
              id: 'filiale',
              header: 'Filiale',
              accessor: (contrat) => {
                const filiale = filiales.find((f) => f.id === contrat.filialeId);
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
              id: 'assureur',
              header: 'Assureur',
              accessor: (contrat) => (
                <div className="text-sm text-atlanta-navy/70">{contrat.assureur}</div>
              )
            },
            {
              id: 'prime',
              header: 'Prime',
              accessor: (contrat) => (
                <div className="text-sm font-semibold text-atlanta-navy">
                  {formatCurrency(contrat.prime)}
                </div>
              )
            },
            {
              id: 'echeance',
              header: 'Échéance',
              accessor: (contrat) => (
                <div className="text-sm text-atlanta-navy/70">
                  <p>
                    Du {formatDate(contrat.dateEffet)} au {formatDate(contrat.dateExpiration)}
                  </p>
                  <p className="text-xs text-atlanta-navy/40">{formatDuration(contrat.dureeMois)}</p>
                </div>
              )
            },
            {
              id: 'biens',
              header: 'Biens assurés',
              accessor: (contrat) => (
                <div className="flex flex-wrap gap-2 text-xs">
                  {contrat.biens.map((bienId) => {
                    const bien = biens.find((b) => b.id === bienId);
                    return (
                      <span
                        key={bienId}
                        className="rounded-full bg-atlanta-sky/80 px-3 py-1 font-medium text-atlanta-navy"
                      >
                        {bien?.libelle}
                      </span>
                    );
                  })}
                </div>
              )
            },
            {
              id: 'statut',
              header: 'Statut',
              accessor: (contrat) => <StatusPill value={contrat.statut} />
            }
          ]}
        />
      </SectionCard>

      <SectionCard
        title="Référentiel prestataires"
        description="Prestataires clés associés au portefeuille assurance."
      >
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {prestataires.map((prestataire) => {
            const filiale = filiales.find((f) => f.id === prestataire.filialeId);
            return (
              <div
                key={prestataire.id}
                className="rounded-3xl border border-atlanta-sky/70 bg-white/90 p-5 shadow-sm"
              >
                <p className="text-xs uppercase tracking-[0.3em] text-atlanta-navy/40">Prestataire</p>
                <h3 className="mt-2 text-lg font-semibold text-atlanta-navy">{prestataire.nom}</h3>
                <p className="mt-1 text-xs font-medium uppercase text-atlanta-teal">
                  {prestataire.type}
                </p>
                <div className="mt-4 text-sm text-atlanta-navy/70">
                  <p>{prestataire.contact}</p>
                  <p>{prestataire.email}</p>
                  <p className="text-xs text-atlanta-navy/40">{prestataire.telephone}</p>
                </div>
                <p className="mt-3 text-xs text-atlanta-navy/50">
                  Filiale : {filiale?.code} — {filiale?.nom}
                </p>
              </div>
            );
          })}
        </div>
      </SectionCard>
  </div>
  {open && (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
        <div className="w-[720px] rounded-2xl bg-white p-6 shadow-xl">
          <h3 className="text-lg font-semibold text-atlanta-navy">Ajouter un nouveau contrat</h3>
          <p className="mt-2 text-sm text-atlanta-navy/70">Remplissez les informations essentielles pour créer un contrat.</p>
          <form className="mt-4 grid gap-4 grid-cols-2">
            <input placeholder="Numéro de police" className="col-span-2 rounded-2xl border px-4 py-2" />
            <select className="rounded-2xl border px-4 py-2">
              {filiales.map((f) => <option key={f.id} value={f.id}>{f.nom}</option>)}
            </select>
            <input placeholder="Assureur" className="rounded-2xl border px-4 py-2" />
            <input placeholder="Prime annuelle" className="rounded-2xl border px-4 py-2" />
            <div className="col-span-2 mt-4 flex justify-end gap-2">
              <Button variant="secondary" onClick={() => setOpen(false)}>Annuler</Button>
              <Button onClick={() => setOpen(false)}>Créer</Button>
            </div>
          </form>
        </div>
      </div>
    )}
    </>
  );
}

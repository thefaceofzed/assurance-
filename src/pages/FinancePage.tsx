import { AdjustmentsVerticalIcon, BanknotesIcon, DocumentTextIcon } from '@heroicons/react/24/outline';
import { factures, primes, reglements } from '../data/finance';
import { contrats } from '../data/contracts';
import { filiales } from '../data/filiales';
import { SectionCard } from '../components/ui/SectionCard';
import { StatCard } from '../components/ui/StatCard';
import { DataTable } from '../components/tables/DataTable';
import { StatusPill } from '../components/ui/StatusPill';
import { formatCurrency, formatDate } from '../lib/format';

export function FinancePage() {
  const encours = primes.reduce((acc, prime) => acc + prime.primeTotale, 0);
  const regle = reglements.reduce((acc, reglement) => acc + reglement.montant, 0);
  const resteAPayer = encours - regle;

  return (
    <div className="space-y-8">
      <div className="grid gap-6 md:grid-cols-3">
        <StatCard
          title="Encours primes"
          value={formatCurrency(encours)}
          delta="+12%"
          trend="up"
          subtitle="vs. période précédente"
          icon={BanknotesIcon}
        />
        <StatCard
          title="Montants réglés"
          value={formatCurrency(regle)}
          delta="+7%"
          trend="up"
          subtitle="12 derniers mois"
          icon={DocumentTextIcon}
        />
        <StatCard
          title="Reste à payer"
          value={formatCurrency(resteAPayer)}
          delta="-5%"
          trend="down"
          subtitle="Objectif clôture trimestre"
          icon={AdjustmentsVerticalIcon}
        />
      </div>

      <SectionCard
        title="Primes"
        description="Suivi des primes à émettre, en attente ou réglées."
      >
        <DataTable
          data={primes}
          columns={[
            {
              id: 'contrat',
              header: 'Contrat',
              accessor: (prime) => {
                const contrat = contrats.find((c) => c.id === prime.contratId);
                return (
                  <div>
                    <p className="font-semibold text-atlanta-navy">{contrat?.numero}</p>
                    <p className="text-xs text-atlanta-navy/50">
                      Filiale {filiales.find((f) => f.id === contrat?.filialeId)?.code}
                    </p>
                  </div>
                );
              }
            },
            {
              id: 'echeance',
              header: 'Échéance',
              accessor: (prime) => <span className="text-sm text-atlanta-navy/70">{formatDate(prime.dateEcheance)}</span>
            },
            {
              id: 'montants',
              header: 'Montants',
              accessor: (prime) => (
                <div className="text-xs text-atlanta-navy/70">
                  <p>Nette : {formatCurrency(prime.primeNette)}</p>
                  <p>Taxe : {formatCurrency(prime.taxe)}</p>
                  <p>Total : {formatCurrency(prime.primeTotale)}</p>
                </div>
              )
            },
            {
              id: 'mode',
              header: 'Mode',
              accessor: (prime) => (
                <div className="text-sm text-atlanta-navy/70">
                  <p>{prime.modePaiement}</p>
                  <p className="text-xs text-atlanta-navy/40">{prime.referencePaiement ?? 'Réf. à venir'}</p>
                </div>
              )
            },
            {
              id: 'statut',
              header: 'Statut',
              accessor: (prime) => <StatusPill value={prime.statut} />
            }
          ]}
        />
      </SectionCard>

      <SectionCard
        title="Factures"
        description="Détails des factures reçues, validées ou en litige."
      >
        <DataTable
          data={factures}
          columns={[
            {
              id: 'numero',
              header: 'Facture',
              accessor: (facture) => (
                <div>
                  <p className="font-semibold text-atlanta-navy">{facture.numFacture}</p>
                  <p className="text-xs text-atlanta-navy/50">{facture.numDossier}</p>
                </div>
              )
            },
            {
              id: 'filiale',
              header: 'Filiale',
              accessor: (facture) => (
                <div className="text-sm text-atlanta-navy/70">
                  <p className="font-medium text-atlanta-navy">
                    {filiales.find((f) => f.id === facture.filialeId)?.nom}
                  </p>
                  <p className="text-xs uppercase tracking-[0.4em] text-atlanta-navy/40">
                    {filiales.find((f) => f.id === facture.filialeId)?.code}
                  </p>
                </div>
              )
            },
            {
              id: 'montants',
              header: 'Montants',
              accessor: (facture) => (
                <div className="text-xs text-atlanta-navy/70">
                  <p>Prime nette : {formatCurrency(facture.primeNette)}</p>
                  <p>Taxe : {formatCurrency(facture.taxe)}</p>
                  <p>Total : {formatCurrency(facture.primeTotale)}</p>
                </div>
              )
            },
            {
              id: 'dates',
              header: 'Dates',
              accessor: (facture) => (
                <div className="text-sm text-atlanta-navy/70">
                  <p>Réception : {formatDate(facture.dateReception)}</p>
                  <p>Facture : {formatDate(facture.dateFacture)}</p>
                </div>
              )
            },
            {
              id: 'statut',
              header: 'Statut',
              accessor: (facture) => <StatusPill value={facture.etat} />
            }
          ]}
        />
      </SectionCard>

      <SectionCard
        title="Règlements"
        description="Historique des règlements enregistrés et références bancaires."
      >
        <DataTable
          data={reglements}
          columns={[
            {
              id: 'quittance',
              header: 'Quittance',
              accessor: (reglement) => (
                <div>
                  <p className="font-semibold text-atlanta-navy">{reglement.numQuittance}</p>
                  <p className="text-xs text-atlanta-navy/50">
                    Facture {factures.find((f) => f.id === reglement.factureId)?.numFacture}
                  </p>
                </div>
              )
            },
            {
              id: 'date',
              header: 'Date',
              accessor: (reglement) => (
                <span className="text-sm text-atlanta-navy/70">{formatDate(reglement.datePaiement)}</span>
              )
            },
            {
              id: 'montant',
              header: 'Montant',
              accessor: (reglement) => (
                <span className="text-sm font-semibold text-atlanta-navy">
                  {formatCurrency(reglement.montant)}
                </span>
              )
            },
            {
              id: 'mode',
              header: 'Mode de paiement',
              accessor: (reglement) => (
                <div className="text-sm text-atlanta-navy/70">
                  <p>{reglement.mode}</p>
                  <p className="text-xs text-atlanta-navy/40">
                    {reglement.referenceBanque ?? 'Référence à venir'}
                  </p>
                </div>
              )
            }
          ]}
        />
      </SectionCard>
    </div>
  );
}

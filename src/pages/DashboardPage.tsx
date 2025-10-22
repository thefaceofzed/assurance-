import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import { dashboardKpis, primeRepartition, sinistresTrend } from '../data/dashboard';
import { StatCard } from '../components/ui/StatCard';
import { SectionCard } from '../components/ui/SectionCard';
import { filiales } from '../data/filiales';
import { DataTable } from '../components/tables/DataTable';
import { formatCurrency, formatNumber } from '../lib/format';
import { Badge } from '../components/ui/Badge';

export function DashboardPage() {
  return (
    <div className="space-y-8">
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {dashboardKpis.map((kpi) => (
          <StatCard
            key={kpi.id}
            title={kpi.label}
            value={kpi.value}
            delta={kpi.delta}
            trend={kpi.trend}
            subtitle={kpi.secondary}
          />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-5">
        <SectionCard
          title="Tendance sinistres vs. règlements"
          description="Visualisez le flux mensuel des sinistres déclarés et des dossiers réglés."
          className="xl:col-span-3"
        >
          <div className="h-80 w-full">
            <ResponsiveContainer>
              <AreaChart data={sinistresTrend}>
                <defs>
                  <linearGradient id="colorSin" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00a6b4" stopOpacity={0.7} />
                    <stop offset="95%" stopColor="#00a6b4" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorReg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0b1f3f" stopOpacity={0.6} />
                    <stop offset="95%" stopColor="#0b1f3f" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#dbeafe" />
                <XAxis dataKey="mois" stroke="#0b1f3f" />
                <YAxis stroke="#0b1f3f" />
                <Tooltip
                  contentStyle={{
                    borderRadius: '16px',
                    borderColor: '#dbeafe',
                    boxShadow: '0 8px 24px rgba(11,31,63,0.18)'
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="sinistres"
                  stroke="#00a6b4"
                  fillOpacity={1}
                  fill="url(#colorSin)"
                />
                <Area
                  type="monotone"
                  dataKey="regles"
                  stroke="#0b1f3f"
                  fillOpacity={1}
                  fill="url(#colorReg)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        <SectionCard
          title="Répartition de la prime"
          description="Ventilation du portefeuille de primes par filiale."
          className="xl:col-span-2"
        >
          <div className="flex h-80 items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Tooltip
                  formatter={(value: number) => formatCurrency(value)}
                  contentStyle={{
                    borderRadius: '16px',
                    borderColor: '#dbeafe',
                    boxShadow: '0 8px 24px rgba(11,31,63,0.18)'
                  }}
                />
                <Legend verticalAlign="bottom" height={36} />
                <Pie
                  dataKey="value"
                  data={primeRepartition}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  fill="#00a6b4"
                  label={({ name, percent }) => `${name} ${Math.round(percent * 100)}%`}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>
      </div>

      <SectionCard
        title="Filiales : synthèse portefeuille"
        description="Suivi des indicateurs clés de performance par filiale."
      >
        <DataTable
          data={filiales}
          dense
          columns={[
            {
              id: 'filiale',
              header: 'Filiale',
              accessor: (filiale) => (
                <div>
                  <div className="font-semibold text-atlanta-navy">{filiale.nom}</div>
                  <div className="mt-1 text-xs uppercase tracking-[0.3em] text-atlanta-navy/40">
                    {filiale.code}
                  </div>
                </div>
              )
            },
            {
              id: 'contact',
              header: 'Contact',
              accessor: (filiale) => (
                <div className="text-sm">
                  <div className="font-medium text-atlanta-navy/80">{filiale.contactPrincipal}</div>
                  <div className="text-xs text-atlanta-navy/50">{filiale.email}</div>
                </div>
              )
            },
            {
              id: 'stats',
              header: 'Portefeuille',
              accessor: (filiale) => (
                <div className="flex flex-wrap gap-3 text-xs">
                  <Badge label={`${filiale.stats.biensAssures} biens`} tone="primary" />
                  <Badge label={`${filiale.stats.contratsActifs} contrats`} tone="success" />
                  <Badge label={`${filiale.stats.sinistresOuverts} sinistres`} tone="warning" />
                </div>
              )
            },
            {
              id: 'prime',
              header: 'Prime totale',
              accessor: (filiale) => (
                <div className="text-sm font-semibold text-atlanta-navy">
                  {formatCurrency(filiale.stats.primeTotale)}
                </div>
              )
            },
            {
              id: 'actions',
              header: 'Actions',
              accessor: () => (
                <div className="flex gap-2">
                  <button className="rounded-lg border border-atlanta-sky/70 px-3 py-1 text-xs font-semibold text-atlanta-navy/80 hover:border-atlanta-teal hover:text-atlanta-teal">
                    Détails
                  </button>
                  <button className="rounded-lg border border-transparent bg-atlanta-teal/15 px-3 py-1 text-xs font-semibold text-atlanta-teal hover:bg-atlanta-teal/25">
                    Créer action
                  </button>
                </div>
              )
            }
          ]}
        />
      </SectionCard>

      <SectionCard
        title="Previsions prime annuelle"
        description="Projection basée sur les engagements en cours & prévisions de renouvellement."
      >
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {filiales.map((filiale) => (
            <div
              key={filiale.id}
              className="rounded-2xl border border-atlanta-sky/60 bg-gradient-to-br from-white to-atlanta-sky/30 p-5 shadow-sm"
            >
              <div className="text-xs uppercase tracking-[0.3em] text-atlanta-navy/40">
                {filiale.code}
              </div>
              <div className="mt-2 text-sm font-semibold text-atlanta-navy">{filiale.nom}</div>
              <div className="mt-3 text-xs text-atlanta-navy/50">Prime estimée 2025</div>
              <div className="mt-1 text-lg font-semibold text-atlanta-teal">
                {formatNumber(filiale.stats.primeTotale * 1.12)} MAD
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs text-atlanta-navy/60">
                <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                +12% vs. 2024
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

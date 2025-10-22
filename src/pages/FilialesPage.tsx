import { useMemo, useState, InputHTMLAttributes } from 'react';
import { PlusIcon } from '@heroicons/react/24/outline';
import { filiales as initialFiliales } from '../data/filiales';
import { mockUsers } from '../data/users';
import { SectionCard } from '../components/ui/SectionCard';
import { SearchInput } from '../components/forms/SearchInput';
import { DataTable } from '../components/tables/DataTable';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { formatCurrency } from '../lib/format';
import { useAuth } from '../providers/AuthProvider';
import { useNavigate } from 'react-router-dom';

export function FilialesPage() {
  const [search, setSearch] = useState('');
  const [filiales, setFiliales] = useState(initialFiliales);
  const [creating, setCreating] = useState(false);
  const [newName, setNewName] = useState('');
  const [newCode, setNewCode] = useState('');
  const [newContact, setNewContact] = useState('');
  const { user, selectFiliale } = useAuth();
  const navigate = useNavigate();

  const filteredFiliales = useMemo(() => {
    if (!search) return filiales;
    const term = search.toLowerCase();
    return filiales.filter(
      (filiale) =>
        filiale.nom.toLowerCase().includes(term) ||
        filiale.code.toLowerCase().includes(term) ||
        filiale.contactPrincipal.toLowerCase().includes(term)
    );
  }, [search, filiales]);

  const canManage = (() => {
    if (!user) return false;
    const uFil = filiales.find((f) => f.id === user.filialeId);
    return uFil?.code === 'MH';
  })();

  function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    const id = Math.max(0, ...filiales.map((f) => f.id)) + 1;
    const newFil = {
      id,
      code: newCode || `F${id}`,
      nom: newName || `Filiale ${id}`,
      adresse: '',
      contactPrincipal: newContact || '',
      telephone: '',
      email: '',
      siret: '',
      activite: '',
      stats: { biensAssures: 0, contratsActifs: 0, sinistresOuverts: 0, primeTotale: 0 }
    } as any;
    setFiliales((s) => [newFil, ...s]);
    setCreating(false);
    setNewName('');
    setNewCode('');
    setNewContact('');
  }

  function handleDelete(id: number) {
    if (!confirm('Supprimer cette filiale ? Cette action est irréversible.')) return;
    setFiliales((s) => s.filter((f) => f.id !== id));
  }

  function handleSelect(id: number) {
    selectFiliale(id);
    navigate('/dashboard', { replace: true });
  }

  return (
    <div className="space-y-8">
      <SectionCard
        title="Portefeuille filiales"
        description="Visualisez, filtrez et suivez l’ensemble des filiales du groupe Atlantasand."
        actions={<Button icon={<PlusIcon className="h-4 w-4" />} onClick={() => setCreating(true)}>Nouvelle filiale</Button>}
      >
        <div className="grid gap-4 lg:grid-cols-[2fr,1fr]">
          <SearchInput
            placeholder="Rechercher par nom, code ou contact..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="lg:col-span-2"
          />
      <div className="lg:col-span-2">
            <DataTable
        data={filteredFiliales}
              columns={[
                {
                  id: 'filiale',
                  header: 'Filiale',
                  accessor: (filiale) => (
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold text-atlanta-navy">{filiale.nom}</span>
                      <span className="text-xs uppercase tracking-[0.4em] text-atlanta-navy/40">
                        {filiale.code}
                      </span>
                    </div>
                  )
                },
                {
                  id: 'contact',
                  header: 'Contact principal',
                  accessor: (filiale) => (
                    <div className="text-sm">
                      <div className="font-medium text-atlanta-navy/80">{filiale.contactPrincipal}</div>
                      <div className="text-xs text-atlanta-navy/50">{filiale.email}</div>
                    </div>
                  )
                },
                {
                  id: 'activite',
                  header: 'Activité',
                  accessor: (filiale) => (
                    <div className="text-sm text-atlanta-navy/70">{filiale.activite}</div>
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
                  header: 'Prime',
                  accessor: (filiale) => (
                    <div className="text-sm font-semibold text-atlanta-navy">
                      {formatCurrency(filiale.stats.primeTotale)}
                    </div>
                  )
                },
                {
                  id: 'actions',
                  header: 'Actions',
                  accessor: (filiale) => (
                    <div className="flex gap-2">
                      <Button onClick={() => handleSelect(filiale.id)} className="text-xs">Ouvrir</Button>
                      {canManage && (
                        <Button variant="secondary" onClick={() => handleDelete(filiale.id)} className="text-xs">
                          Supprimer
                        </Button>
                      )}
                    </div>
                  )
                }
              ]}
            />
          </div>
    <aside className="space-y-4 rounded-3xl bg-atlanta-sky/70 p-5 text-sm text-atlanta-navy/70 lg:col-span-2">
            <p className="font-semibold text-atlanta-navy">Gouvernance & rattachement utilisateur</p>
            <p>
              Chaque filiale dispose d&apos;un responsable opérationnel rattaché dans la gestion
              utilisateurs. Les droits sont portés par les rôles associés (Support, Assurance,
              Direction...).
            </p>
            <div className="flex flex-wrap gap-4">
              {mockUsers.slice(0, 4).map((user) => (
                <div
                  key={user.id}
                  className="rounded-2xl border border-white/80 bg-white/70 px-4 py-3 text-xs shadow-sm"
                >
                  <p className="font-semibold text-atlanta-navy">
                    {user.prenom} {user.nom}
                  </p>
                  <p className="mt-1 text-atlanta-navy/60">
                    Filiale {filiales.find((f) => f.id === user.filialeId)?.code}
                  </p>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </SectionCard>

      {creating && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
          <div className="w-[640px] rounded-2xl bg-white p-6 shadow-xl">
            <h3 className="text-lg font-semibold text-atlanta-navy">Créer une nouvelle filiale</h3>
            <form onSubmit={handleCreate} className="mt-4 grid gap-4">
              <input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Nom" className="rounded-2xl border px-4 py-2" />
              <input value={newCode} onChange={(e) => setNewCode(e.target.value)} placeholder="Code" className="rounded-2xl border px-4 py-2" />
              <input value={newContact} onChange={(e) => setNewContact(e.target.value)} placeholder="Contact principal" className="rounded-2xl border px-4 py-2" />
              <div className="flex justify-end gap-2 mt-4">
                <Button variant="secondary" onClick={() => setCreating(false)}>Annuler</Button>
                <Button type="submit">Créer</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      <SectionCard
        title="Création / Mise à jour d'une filiale"
        description="Renseignez les informations essentielles pour rattacher les utilisateurs et gérer le portefeuille."
      >
        <form className="grid gap-6 md:grid-cols-2">
          <Field label="Nom de la filiale" placeholder="Ex. Maintenance Énergie Services" />
          <Field label="Code filiale" placeholder="MES" />
          <Field label="Adresse" placeholder="Adresse complète" />
          <Field label="Contact principal" placeholder="Nom Prénom" />
          <Field label="Téléphone" placeholder="+212" />
          <Field label="Email" placeholder="contact@atlantasand.ma" />
          <Field label="SIRET" placeholder="000 000 000 00000" />
          <Field label="Activité" placeholder="Description de l’activité" className="md:col-span-2" />
          <div className="md:col-span-2 flex items-center gap-3">
            <Button type="submit">Enregistrer</Button>
            <Button type="button" variant="secondary">
              Réinitialiser
            </Button>
            <p className="text-xs text-atlanta-navy/50">
              La création attribuera automatiquement un identifiant et permettra d&apos;y rattacher les
              utilisateurs.
            </p>
          </div>
        </form>
      </SectionCard>
    </div>
  );
}

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  className?: string;
}

function Field({ label, className, ...props }: FieldProps) {
  return (
    <label className={className}>
      <span className="text-sm font-medium text-atlanta-navy">{label}</span>
      <input
        className="mt-2 w-full rounded-2xl border border-atlanta-sky/70 bg-white px-4 py-3 text-sm text-atlanta-navy placeholder:text-atlanta-navy/40 focus:border-atlanta-teal focus:outline-none focus:ring-2 focus:ring-atlanta-teal/30"
        {...props}
      />
    </label>
  );
}

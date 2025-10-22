import { useMemo, useState, type SelectHTMLAttributes } from 'react';
import { AdjustmentsHorizontalIcon, PlusIcon } from '@heroicons/react/24/outline';
import { mockUsers } from '../data/users';
import { filiales } from '../data/filiales';
import { roles } from '../data/roles';
import { SectionCard } from '../components/ui/SectionCard';
import { SearchInput } from '../components/forms/SearchInput';
import { DataTable } from '../components/tables/DataTable';
import { Button } from '../components/ui/Button';
import { StatusPill } from '../components/ui/StatusPill';
import { formatDate } from '../lib/format';

export function UsersPage() {
  const [search, setSearch] = useState('');
  const [filialeFilter, setFilialeFilter] = useState<number | 'all'>('all');
  const [roleFilter, setRoleFilter] = useState<number | 'all'>('all');

  const filteredUsers = useMemo(() => {
    const term = search.toLowerCase();
    return mockUsers.filter((user) => {
      const matchSearch =
        user.email.toLowerCase().includes(term) ||
        user.prenom.toLowerCase().includes(term) ||
        user.nom.toLowerCase().includes(term) ||
        user.matricule.toLowerCase().includes(term);
      const matchFiliale = filialeFilter === 'all' || user.filialeId === filialeFilter;
      const matchRole = roleFilter === 'all' || user.roleId === roleFilter;
      return matchSearch && matchFiliale && matchRole;
    });
  }, [search, filialeFilter, roleFilter]);

  return (
    <div className="space-y-8">
      <SectionCard
        title="Utilisateurs & rôles"
        description="Gestion centralisée des comptes utilisateurs rattachés à chaque filiale."
        actions={<Button icon={<PlusIcon className="h-4 w-4" />}>Nouvel utilisateur</Button>}
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <SearchInput
            placeholder="Rechercher par nom, matricule ou email..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="lg:max-w-md"
          />
          <div className="flex flex-wrap gap-3">
            <Select
              value={filialeFilter}
              onChange={(event) =>
                setFilialeFilter(event.target.value === 'all' ? 'all' : Number(event.target.value))
              }
            >
              <option value="all">Toutes les filiales</option>
              {filiales.map((filiale) => (
                <option key={filiale.id} value={filiale.id}>
                  {filiale.code} — {filiale.nom}
                </option>
              ))}
            </Select>
            <Select
              value={roleFilter}
              onChange={(event) =>
                setRoleFilter(event.target.value === 'all' ? 'all' : Number(event.target.value))
              }
            >
              <option value="all">Tous les rôles</option>
              {roles.map((role) => (
                <option key={role.id} value={role.id}>
                  {role.libelle}
                </option>
              ))}
            </Select>
            <Button variant="ghost" icon={<AdjustmentsHorizontalIcon className="h-4 w-4" />}>
              Filtre avancé
            </Button>
          </div>
        </div>

        <div className="mt-6">
          <DataTable
            data={filteredUsers}
            columns={[
              {
                id: 'identite',
                header: 'Identité',
                accessor: (user) => (
                  <div>
                    <p className="font-semibold text-atlanta-navy">
                      {user.prenom} {user.nom}
                    </p>
                    <p className="text-xs text-atlanta-navy/40">{user.matricule}</p>
                  </div>
                )
              },
              {
                id: 'contact',
                header: 'Contact',
                accessor: (user) => (
                  <div className="text-sm text-atlanta-navy/70">
                    <p>{user.email}</p>
                    <p className="text-xs text-atlanta-navy/40">{user.telephone}</p>
                  </div>
                )
              },
              {
                id: 'filiale',
                header: 'Filiale',
                accessor: (user) => {
                  const filiale = filiales.find((f) => f.id === user.filialeId);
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
                id: 'role',
                header: 'Rôle',
                accessor: (user) => {
                  const role = roles.find((r) => r.id === user.roleId);
                  return (
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-atlanta-navy">{role?.libelle}</span>
                      <span className="text-xs text-atlanta-navy/50">
                        {role?.scope.join(' · ')}
                      </span>
                    </div>
                  );
                }
              },
              {
                id: 'etat',
                header: 'État',
                accessor: (user) => <StatusPill value={user.actif ? 'Actif' : 'Inactive'} />
              },
              {
                id: 'derniere',
                header: 'Dernière connexion',
                accessor: (user) => (
                  <div className="text-sm text-atlanta-navy/70">
                    <p>{formatDate(user.lastLogin)}</p>
                    <p className="text-xs text-atlanta-navy/40">{formatDate(user.dateCreation)}</p>
                  </div>
                )
              }
            ]}
          />
        </div>
      </SectionCard>
    </div>
  );
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {}

function Select({ className, children, ...props }: SelectProps) {
  return (
    <select
      className={`rounded-2xl border border-atlanta-sky/70 bg-white px-4 py-2.5 text-sm text-atlanta-navy focus:border-atlanta-teal focus:outline-none focus:ring-2 focus:ring-atlanta-teal/30 ${className ?? ''}`}
      {...props}
    >
      {children}
    </select>
  );
}

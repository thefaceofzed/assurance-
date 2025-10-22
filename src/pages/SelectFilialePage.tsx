import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { filiales } from '../data/filiales';
import { SectionCard } from '../components/ui/SectionCard';
import { Button } from '../components/ui/Button';
import { useAuth } from '../providers/AuthProvider';

export function SelectFilialePage() {
  const navigate = useNavigate();
  const { selectFiliale } = useAuth();

  const groups = useMemo(() => ({ MH: filiales.filter((f) => f.code === 'MH'), others: filiales }), []);

  function choose(filialeId: number) {
    selectFiliale(filialeId);
    navigate(`/dashboard`, { replace: true });
  }

  return (
    <div className="space-y-8">
      <SectionCard title="Choisissez votre filiale" description="Sélectionnez la filiale pour afficher son tableau de bord spécifique.">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filiales.map((f) => (
            <div key={f.id} className="rounded-2xl border border-atlanta-sky/70 p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-atlanta-navy">{f.nom}</div>
                  <div className="text-xs uppercase tracking-[0.4em] text-atlanta-navy/40">{f.code}</div>
                </div>
                <Button onClick={() => choose(f.id)}>Voir le dashboard</Button>
              </div>
              <p className="mt-3 text-sm text-atlanta-navy/70">{f.activite}</p>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

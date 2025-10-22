import { FormEvent, useState } from 'react';
import { ArrowRightIcon, LockClosedIcon, UserIcon } from '@heroicons/react/24/solid';
import { useAuth } from '../providers/AuthProvider';
import { useLocation, useNavigate } from 'react-router-dom';

export function LoginPage() {
  const { login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await login({ username, password });
  // redirect to filiale selection (user will then be taken to the filiale dashboard)
  navigate('/select-filiale', { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Impossible d'accéder au compte.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div>
        <h2 className="text-2xl font-semibold text-atlanta-navy">Connexion</h2>
        <p className="mt-2 text-sm text-atlanta-navy/70">
          Identifiez-vous avec votre email professionnel Atlantasand. Mot de passe par défaut:
          <span className="font-semibold text-atlanta-navy"> atlantasand</span>
        </p>
      </div>

      {error ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-600">
          {error}
        </div>
      ) : null}

      <div className="space-y-4">
        <label className="block">
          <span className="text-sm font-medium text-atlanta-navy">Email professionnel</span>
          <div className="mt-1 flex items-center rounded-2xl border border-atlanta-sky/60 bg-white px-4">
            <UserIcon className="h-5 w-5 text-atlanta-navy/30" />
            <input
              type="email"
              required
              autoFocus
              className="flex-1 border-none bg-transparent py-3 pl-3 text-sm text-atlanta-navy placeholder:text-atlanta-navy/40 focus:outline-none"
              placeholder="prenom.nom@atlantasand.ma"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
            />
          </div>
        </label>
        <label className="block">
          <span className="text-sm font-medium text-atlanta-navy">Mot de passe</span>
          <div className="mt-1 flex items-center rounded-2xl border border-atlanta-sky/60 bg-white px-4">
            <LockClosedIcon className="h-5 w-5 text-atlanta-navy/30" />
            <input
              type="password"
              required
              className="flex-1 border-none bg-transparent py-3 pl-3 text-sm text-atlanta-navy placeholder:text-atlanta-navy/40 focus:outline-none"
              placeholder="********"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </div>
        </label>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-atlanta-teal to-atlanta-blue py-3 text-sm font-semibold uppercase tracking-wide text-white shadow-lg shadow-atlanta-teal/25 transition hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-70"
      >
        {loading ? 'Connexion en cours...' : 'Se connecter'}
        <ArrowRightIcon className="h-4 w-4" />
      </button>

      <div className="rounded-2xl border border-atlanta-sky/50 bg-atlanta-sky/80 px-4 py-3 text-xs text-atlanta-navy/70">
        Accès démo : utilisez un email de la liste utilisateurs (ex.{' '}
        <span className="font-semibold">nadia.elidrissi@atlantasand.ma</span>) et le mot de passe{' '}
        <span className="font-semibold">atlantasand</span>.
      </div>
    </form>
  );
}

import { createContext, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { mockUsers } from '../data/users';

interface AuthCredentials {
  username: string;
  password: string;
}

export interface AuthUser {
  id: number;
  username: string;
  displayName: string;
  filialeId: number;
  roleId: number;
}

interface AuthContextValue {
  user: AuthUser | null;
  login: (credentials: AuthCredentials) => Promise<void>;
  logout: () => void;
  selectFiliale: (filialeId: number) => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  // rehydrate user from localStorage so auth survives page reloads / direct links
  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      const raw = localStorage.getItem('authUser');
      return raw ? (JSON.parse(raw) as AuthUser) : null;
    } catch (e) {
      return null;
    }
  });

  const login = async ({ username, password }: AuthCredentials) => {
    // simulate async call
    await new Promise((resolve) => setTimeout(resolve, 350));

    const matchedUser = mockUsers.find(
      (u) => u.email.toLowerCase() === username.toLowerCase() && (password === 'atlantasand' || password === u.matricule)
    );

    if (!matchedUser) {
      throw new Error("Identifiants invalides. Vérifiez l'utilisateur ou le mot de passe.");
    }

    const nextUser = {
      id: matchedUser.id,
      username,
      displayName: `${matchedUser.prenom} ${matchedUser.nom}`,
      filialeId: matchedUser.filialeId,
      roleId: matchedUser.roleId
    };

    setUser(nextUser);
    try {
      localStorage.setItem('authUser', JSON.stringify(nextUser));
    } catch (e) {
      // ignore
    }
  };

  const logout = () => {
    setUser(null);
    try {
      localStorage.removeItem('authUser');
    } catch (e) {
      // ignore
    }
  };

  const selectFiliale = (filialeId: number) => {
    if (!user) return;
    const next = { ...user, filialeId };
    setUser(next);
    try {
      localStorage.setItem('authUser', JSON.stringify(next));
    } catch (e) {
      // ignore
    }
  };

  const value = useMemo(() => ({ user, login, logout, selectFiliale }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }

  return context;
}

import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthLayout } from './layouts/AuthLayout';
import { AppLayout } from './layouts/AppLayout';
import { LoginPage } from './pages/LoginPage';
import { SelectFilialePage } from './pages/SelectFilialePage';
import { DashboardPage } from './pages/DashboardPage';
import { FilialesPage } from './pages/FilialesPage';
import { UsersPage } from './pages/UsersPage';
import { RolesPage } from './pages/RolesPage';
import { ContractsPage } from './pages/ContractsPage';
import { AssetsPage } from './pages/AssetsPage';
import { SinistresPage } from './pages/SinistresPage';
import { ConducteursPage } from './pages/ConducteursPage';
import { FinancePage } from './pages/FinancePage';
import { ProtectedRoute } from './components/routing/ProtectedRoute';
import { useAuth } from './providers/AuthProvider';

function ProtectedAppLayout() {
  return (
    <ProtectedRoute>
      <AppLayout />
    </ProtectedRoute>
  );
}

export default function App() {
  const { user } = useAuth();

  return (
    <Routes>
      <Route
        path="/login"
        element={
          user ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <AuthLayout>
              <LoginPage />
            </AuthLayout>
          )
        }
      />
      <Route element={<ProtectedAppLayout />}>
  <Route index element={<Navigate to="/select-filiale" replace />} />
  <Route path="/select-filiale" element={<SelectFilialePage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/filiales" element={<FilialesPage />} />
        <Route path="/utilisateurs" element={<UsersPage />} />
        <Route path="/roles" element={<RolesPage />} />
        <Route path="/biens" element={<AssetsPage />} />
        <Route path="/contrats" element={<ContractsPage />} />
        <Route path="/sinistres" element={<SinistresPage />} />
        <Route path="/conducteurs" element={<ConducteursPage />} />
        <Route path="/finance" element={<FinancePage />} />
      </Route>
      <Route path="*" element={<Navigate to={user ? '/dashboard' : '/login'} replace />} />
    </Routes>
  );
}

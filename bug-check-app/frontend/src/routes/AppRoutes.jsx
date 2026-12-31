import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router';
import Spinner from '../components/ui/Spinner.jsx';
import ProtectedRoute from '../features/auth/components/ProtectedRoute.jsx';
import { useAuth } from '../features/auth/hooks/useAuth.js';
import DashboardPage from '../pages/DashboardPage.jsx';
import LoginPage from '../pages/LoginPage.jsx';
import RegisterPage from '../pages/RegisterPage.jsx';

// Signed-in users are sent back to where they were heading.
function GuestRoute() {
  const { user, loading } = useAuth();
  const { state } = useLocation();

  if (loading) return <Spinner fullScreen />;
  return user ? <Navigate to={state?.from?.pathname || '/dashboard'} replace /> : <Outlet />;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<GuestRoute />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<DashboardPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

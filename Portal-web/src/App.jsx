import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardPage from './pages/DashboardPage';
import CommercialPage from './pages/CommercialPage';
import PresalesPage from './pages/PresalesPage';
import AdminPage from './pages/AdminPage';
import OpportunityDetailPage from './pages/OpportunityDetailPage';
import LoginPage from './pages/LoginPage';
import { useAuth } from './lib/supabase';

function App() {
  const { session, loading } = useAuth();

  if (loading) {
    return <div className="app-shell">Loading portal...</div>;
  }

  return (
    <Routes>
      <Route path="/login" element={session ? <Navigate to="/dashboard" replace /> : <LoginPage />} />
      <Route element={<Layout />}>
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/commercial"
          element={
            <ProtectedRoute requiredRole="commercial">
              <CommercialPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/presales"
          element={
            <ProtectedRoute requiredRole="presales">
              <PresalesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/opportunities/:id"
          element={
            <ProtectedRoute>
              <OpportunityDetailPage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to={session ? '/dashboard' : '/login'} replace />} />
      </Route>
    </Routes>
  );
}

export default App;

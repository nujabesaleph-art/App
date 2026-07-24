import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../lib/supabase';

function ProtectedRoute({ children, requiredRole }) {
  const location = useLocation();
  const { session, loading } = useAuth();

  if (loading) {
    return <div className="app-shell">Checking access...</div>;
  }

  if (!session) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  const role = session.user?.user_metadata?.role || 'commercial';
  if (requiredRole && role !== requiredRole) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

export default ProtectedRoute;

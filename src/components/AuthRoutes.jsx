import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

function AuthLoading() {
  return <main className="auth-page page-container"><div className="auth-loading" role="status">Checking your account…</div></main>;
}

export function RequireAuth({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <AuthLoading />;
  if (!user) return <Navigate to="/sign-in" state={{ from: location }} replace />;
  return children;
}

export function GuestOnly({ children }) {
  const { user, loading } = useAuth();

  if (loading) return <AuthLoading />;
  if (user) return <Navigate to="/profile" replace />;
  return children;
}

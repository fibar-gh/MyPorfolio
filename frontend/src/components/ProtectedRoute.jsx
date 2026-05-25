import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Loader from './Loader.jsx';

function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <Loader label="Checking admin access..." />;
  if (!isAuthenticated) return <Navigate to="/admin/login" replace />;
  return children;
}

export default ProtectedRoute;

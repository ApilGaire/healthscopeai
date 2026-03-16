import { Navigate, Outlet } from 'react-router-dom';
import { useHealthApp } from '../../context/HealthAppContext';

export default function ProtectedRoute() {
  const { isAuthenticated } = useHealthApp();

  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}

import { Navigate, Outlet } from 'react-router';
import useAuth from './useAuth';

export default function GuestRoute() {
  const { user, isAuthLoading } = useAuth();

  if (isAuthLoading) {
    return <p>Loading...</p>;
  }

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}

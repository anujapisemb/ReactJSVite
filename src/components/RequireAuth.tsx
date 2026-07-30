import { Navigate, Outlet } from 'react-router-dom';

import { useAppSelector } from '@/store/hooks';

function RequireAuth() {
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

  return isAuthenticated ? <Outlet /> : <Navigate to="/sign-in" replace />;
}

export default RequireAuth;

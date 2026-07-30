import { Navigate, Outlet } from 'react-router-dom';

import { useAppSelector } from '@/store/hooks';

function GuestOnly() {
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

  return isAuthenticated ? <Navigate to="/home" replace /> : <Outlet />;
}

export default GuestOnly;

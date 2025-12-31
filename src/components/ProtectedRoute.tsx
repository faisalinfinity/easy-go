import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { ReactNode, FC } from 'react';
import type { RootState } from '../store';

interface ProtectedRouteProps {
  children: ReactNode;
}

export const ProtectedRoute: FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

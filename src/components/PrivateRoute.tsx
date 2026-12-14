import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";
import { useAuth } from "../services/useAuth";

type PrivateRouteProps = {
  children: ReactNode;
};

function PrivateRoute({ children }: PrivateRouteProps) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/sign-in" replace />;
  }

  return children;
}

export default PrivateRoute;
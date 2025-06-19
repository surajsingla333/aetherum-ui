// src/components/UnprotectedRoute.tsx
import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuthStore } from "../store/auth";
import { logoutUser } from "../services/api";
import routes from "../utils/routes";

interface ProtectedRouteProps {
  children: React.ReactElement;
}

const UnprotectedRoute = ({ children }: ProtectedRouteProps) => {
  // const token = useAuthStore((state) => state.token);
  // const user = useAuthStore((state) => state.user);
  // const location = useLocation();

  // if (token && user && location.pathname !== routes.dashboard) {
  //   return <Navigate to={routes.dashboard} replace />;
  // } else if (!token || !user) logoutUser();

  return children;
};

export default UnprotectedRoute;

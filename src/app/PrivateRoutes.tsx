import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "@/shared/hooks/useAuth";
import { LoadingPage } from "@/shared/components/Loading";

/**
 * Rutas privadas - solo accesibles si está autenticado
 * Redirige a /login si no está logueado
 */
export const PrivateRoutes: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return <LoadingPage message="Verificando autenticación..." />;
  }

  // Si no está autenticado, redirigir a login preservando los search params
  if (!isAuthenticated) {
    return <Navigate to={{
      pathname: "/login",
      search: location.search
    }} replace />;
  }

  // Si está autenticado, mostrar las rutas privadas
  return <Outlet />;
};

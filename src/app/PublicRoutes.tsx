import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "@/shared/hooks/useAuth";
import { LoadingPage } from "@/shared/components/Loading";

/**
 * Rutas públicas - solo accesibles si NO está autenticado
 * Redirige a /home si ya está logueado
 */
export const PublicRoutes: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return <LoadingPage message="Verificando autenticación..." />;
  }

  // Si está autenticado, redirigir a home preservando los search params
  if (isAuthenticated) {
    return <Navigate to={{
      pathname: "/home",
      search: location.search
    }} replace />;
  }

  // Si no está autenticado, mostrar las rutas públicas
  return <Outlet />;
};

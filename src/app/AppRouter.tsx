import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/shared/contexts/auth.context";
import { PublicRoutes } from "@/app/PublicRoutes";
import { PrivateRoutes } from "@/app/PrivateRoutes";
import { LoginPage } from "@/features/auth/LoginPage";
import { HomePage } from "@/features/home/screens/HomePage";

/**
 * Configuración principal de rutas de la aplicación
 * Separa rutas públicas y privadas con protección de autenticación
 */
export const AppRouter: React.FC = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Rutas Públicas */}
          <Route element={<PublicRoutes />}>
            <Route path="/login" element={<LoginPage />} />
          </Route>

          {/* Rutas Privadas */}
          <Route element={<PrivateRoutes />}>
            <Route path="/home" element={<HomePage />} />
            {/* Aquí se pueden agregar más rutas privadas en el futuro */}
            {/* <Route path="/profile" element={<ProfilePage />} /> */}
            {/* <Route path="/settings" element={<SettingsPage />} /> */}
          </Route>

          {/* Redirección por defecto */}
          <Route path="/" element={<Navigate to="/home" replace />} />

          {/* Página 404 - redirige a home si está autenticado, sino a login */}
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
};

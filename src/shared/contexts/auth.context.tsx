import React, { createContext, useEffect } from "react";
import { useAuthStore } from "@/shared/stores/auth.store";
import type { AuthContextType } from "@/shared/types";

/**
 * Context de autenticación
 * Proporciona el estado de autenticación a toda la aplicación
 */

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export { AuthContext };

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const {
    user,
    token,
    isAuthenticated,
    isLoading,
    login,
    logout,
    initializeAuth,
  } = useAuthStore();

  // Inicializar autenticación al montar el componente
  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  const contextValue: AuthContextType = {
    user,
    token,
    isAuthenticated,
    isLoading,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};

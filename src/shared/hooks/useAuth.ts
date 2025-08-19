import { useContext } from 'react';
import { AuthContext } from "@/shared/contexts/auth.context";
import type { AuthContextType } from "@/shared/types";

/**
 * Hook para usar el contexto de autenticación
 */
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
};

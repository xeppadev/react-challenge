import { create } from 'zustand';
import type { User } from '@/shared/types';
import { authService } from '@/features/auth/auth.service';

/**
 * Store global de autenticación usando Zustand
 * Maneja el estado de autenticación de toda la aplicación
 */

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  // Actions
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  initializeAuth: () => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,

  login: async (email: string, password: string) => {
    set({ isLoading: true, error: null });

    try {
      const response = await authService.login({ email, password });

      set({
        user: response.user,
        token: response.token,
        isAuthenticated: true,
        isLoading: false,
        error: null
      });
    } catch (error) {
      set({
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Error en el login'
      });
      throw error;
    }
  },

  logout: () => {
    authService.logout();
    set({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      error: null
    });
  },

  initializeAuth: () => {
    const token = authService.getToken();
    const user = authService.getCurrentUser();
    const isAuthenticated = authService.isAuthenticated();

    set({
      user,
      token,
      isAuthenticated,
      isLoading: false,
      error: null
    });
  },

  clearError: () => {
    set({ error: null });
  }
}));

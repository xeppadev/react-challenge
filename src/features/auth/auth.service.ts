import type { LoginRequest, LoginResponse, User } from '@/shared/types';

/**
 * Servicio de autenticación
 * Simula un login real con fake API response
 */

export const authService = {
  /**
   * Simula un login con respuesta fake
   * En un proyecto real, esto haría una llamada real al backend
   */
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    // Simulamos una llamada a la API con delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Validación básica para el demo
    if (!credentials.email || !credentials.password) {
      throw new Error('Email y contraseña son requeridos');
    }

    if (credentials.password.length < 6) {
      throw new Error('La contraseña debe tener al menos 6 caracteres');
    }

    // Respuesta fake exitosa
    const fakeUser: User = {
      id: '1',
      email: credentials.email,
      name: 'Usuario Demo'
    };

    const fakeToken = `fake_token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    const response: LoginResponse = {
      user: fakeUser,
      token: fakeToken,
      message: 'Login exitoso'
    };

    // Guardar token en localStorage para persistencia
    localStorage.setItem('auth_token', fakeToken);
    localStorage.setItem('auth_user', JSON.stringify(fakeUser));

    return response;
  },

  /**
   * Logout - limpia la sesión
   */
  logout: (): void => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
  },

  /**
   * Obtiene el usuario almacenado en localStorage
   */
  getCurrentUser: (): User | null => {
    const userStr = localStorage.getItem('auth_user');
    if (!userStr) return null;

    try {
      return JSON.parse(userStr) as User;
    } catch {
      return null;
    }
  },

  /**
   * Obtiene el token almacenado
   */
  getToken: (): string | null => {
    return localStorage.getItem('auth_token');
  },

  /**
   * Verifica si hay una sesión activa
   */
  isAuthenticated: (): boolean => {
    const token = localStorage.getItem('auth_token');
    const user = localStorage.getItem('auth_user');
    return !!(token && user);
  }
};

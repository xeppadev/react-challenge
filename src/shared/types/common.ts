/**
 * Tipos comunes de la aplicación
 */

export interface ApiError {
  message: string;
  status: number;
  code?: string;
}

export interface LoadingState {
  isLoading: boolean;
  error: string | null;
}

export interface RouteConfig {
  path: string;
  element: React.ComponentType;
  requiresAuth?: boolean;
}

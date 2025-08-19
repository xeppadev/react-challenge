/**
 * Constantes de la aplicación
 */

// API Configuration
export const API_CONFIG = {
  BASE_URL: 'https://jsonplaceholder.typicode.com',
  TIMEOUT: 10000,
  RETRY_ATTEMPTS: 3,
} as const;

// Local Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  AUTH_USER: 'auth_user',
  THEME: 'app_theme',
} as const;

// Route Paths
export const ROUTES = {
  HOME: '/home',
  LOGIN: '/login',
  PROFILE: '/profile',
  SETTINGS: '/settings',
} as const;

// UI Constants
export const UI_CONFIG = {
  ITEMS_PER_PAGE: 50,
  VIRTUAL_LIST_HEIGHT: 600,
  VIRTUAL_ITEM_HEIGHT: 140,
  SEARCH_DEBOUNCE_MS: 300,
  LOADING_DELAY_MS: 1000,
} as const;

// Validation Rules
export const VALIDATION = {
  PASSWORD_MIN_LENGTH: 6,
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  MAX_SEARCH_LENGTH: 100,
} as const;

// Error Messages
export const ERROR_MESSAGES = {
  REQUIRED_FIELD: 'Este campo es requerido',
  INVALID_EMAIL: 'El email no es válido',
  PASSWORD_TOO_SHORT: `La contraseña debe tener al menos ${VALIDATION.PASSWORD_MIN_LENGTH} caracteres`,
  LOGIN_FAILED: 'Error en el login. Verifica tus credenciales.',
  NETWORK_ERROR: 'Error de conexión. Intenta nuevamente.',
  GENERIC_ERROR: 'Ha ocurrido un error inesperado',
} as const;

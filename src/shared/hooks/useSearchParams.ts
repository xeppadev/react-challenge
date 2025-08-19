import { useCallback } from 'react';
import { useSearchParams as useRouterSearchParams, useNavigate, useLocation } from 'react-router-dom';

/**
 * Hook personalizado para manejar parámetros de búsqueda en la URL
 * similar a next/navigation en NextJS
 */
export function useSearchParams() {
  const [searchParams] = useRouterSearchParams();
  const navigate = useNavigate();
  const location = useLocation();

  /**
   * Reemplaza los parámetros de búsqueda actuales con nuevos
   * @param newParams - Objeto con los nuevos parámetros
   */
  const replace = useCallback((newParams: string) => {
    navigate(`${location.pathname}${newParams}`, { replace: true });
  }, [navigate, location.pathname]);

  /**
   * Crea un nuevo objeto URLSearchParams a partir de los parámetros actuales
   * @returns URLSearchParams
   */
  const createSearchParams = useCallback(() => {
    return new URLSearchParams(searchParams.toString());
  }, [searchParams]);

  return {
    searchParams,
    replace,
    createSearchParams,
    pathname: location.pathname
  };
}

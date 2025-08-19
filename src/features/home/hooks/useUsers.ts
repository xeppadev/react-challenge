import { useQuery } from "@tanstack/react-query";
import { userService } from "@/features/home/services/user.service";

// Constantes para la configuración del hook
const STALE_TIME = 1000 * 60 * 5; // 5 minutos
const CACHE_TIME = 1000 * 60 * 30; // 30 minutos
const TOTAL_RESULTS = 2000; // Valor simulado para total de resultados como en el ejemplo original
const RESULTS_PER_PAGE = 12;

export interface UseUsersParams {
  page: number;
  query: string;
}

/**
 * Hook para obtener usuarios usando Tanstack Query
 */
export const useUsers = ({ page, query }: UseUsersParams) => {
  const queryKey = ['users', { page, query }];

  const { data, isLoading, error } = useQuery({
    queryKey,
    queryFn: () => userService.getUsers(page, query, RESULTS_PER_PAGE),
    staleTime: STALE_TIME,
    gcTime: CACHE_TIME,
  });

  // Calculamos el total de páginas
  const totalPages = Math.ceil(TOTAL_RESULTS / RESULTS_PER_PAGE);

  return {
    users: data?.results || [],
    isLoading,
    error: error ? (error instanceof Error ? error.message : "An unknown error occurred") : null,
    totalPages,
  };
};

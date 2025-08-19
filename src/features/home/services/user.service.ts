import type { ApiResponse } from "@/shared/types/user";

export const userService = {
  /**
   * Obtiene una lista de usuarios de la API de randomuser.me
   * @param page Número de página
   * @param query Término de búsqueda (usado como seed)
   * @param resultsPerPage Cantidad de resultados por página
   * @returns Promise con los datos de la API
   */
  async getUsers(page: number = 1, query: string = "", resultsPerPage: number = 12): Promise<ApiResponse> {
    try {
      const response = await fetch(
        `https://randomuser.me/api/?results=${resultsPerPage}&page=${page}&seed=${query}`
      );

      if (!response.ok) {
        throw new Error(`Error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("Error fetching users:", error);
      throw error;
    }
  }
};

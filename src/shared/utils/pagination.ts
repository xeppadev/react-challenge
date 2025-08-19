/**
 * Genera un array de números de página para la paginación
 * @param currentPage Página actual
 * @param totalPages Total de páginas
 * @returns Array con números de página y "..." para elipsis
 */
export const generatePagination = (currentPage: number, totalPages: number) => {
  // Si el número total de páginas es 7 o menos,
  // mostrar todas las páginas sin elipsis
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  // Si la página actual está entre las primeras 3 páginas,
  // mostrar las primeras 3, una elipsis y las últimas 2 páginas
  if (currentPage <= 3) {
    return [1, 2, 3, "...", totalPages - 1, totalPages];
  }

  // Si la página actual está entre las últimas 3 páginas,
  // mostrar las primeras 2, una elipsis y las últimas 3 páginas
  if (currentPage >= totalPages - 2) {
    return [1, 2, "...", totalPages - 2, totalPages - 1, totalPages];
  }

  // Si la página actual está en algún lugar del medio,
  // mostrar la primera página, una elipsis, la página actual y sus vecinos,
  // otra elipsis y la última página
  return [
    1,
    "...",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "...",
    totalPages,
  ];
};

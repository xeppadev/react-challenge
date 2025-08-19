import { AppRouter } from "@/app/AppRouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// Crear una instancia del cliente de Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

/**
 * Componente principal de la aplicación
 * Inicializa el router y los providers globales
 */
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppRouter />
    </QueryClientProvider>
  );
}

export default App;

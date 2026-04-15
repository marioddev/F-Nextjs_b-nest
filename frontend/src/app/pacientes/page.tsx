import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import { getQueryClient } from '@/lib/get-query-client';
import { apiClient } from '@/lib/api-client';
import PacientesList from './components/pacientes-list';

/**
 * Server Component: Página de Pacientes.
 * Realiza el PREFETCHING de los datos para que el cliente los reciba ya hidratados.
 */
export default async function PacientesPage() {
  const queryClient = getQueryClient();

  // Prefetching en el servidor
  await queryClient.prefetchQuery({
    queryKey: ['pacientes'],
    queryFn: () => apiClient.getPacientes(),
  });

  return (
    <div className="container mx-auto py-10 px-4">
      <h1 className="text-4xl font-bold text-slate-900 mb-8">Gestión de Pacientes</h1>
      
      {/* HydrationBoundary pasa el estado prefetched del servidor al cliente */}
      <HydrationBoundary state={dehydrate(queryClient)}>
        <PacientesList />
      </HydrationBoundary>
    </div>
  );
}

'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import { CrearPacienteDto } from '@/lib/types';

/**
 * Custom Hook para gestionar la lógica de pacientes con TanStack Query.
 */
export function usePacientes() {
  const queryClient = useQueryClient();

  // Query para obtener la lista de pacientes
  const query = useQuery({
    queryKey: ['pacientes'],
    queryFn: () => apiClient.getPacientes(),
  });

  // Mutation para crear un nuevo paciente
  const createMutation = useMutation({
    mutationFn: (data: CrearPacienteDto) => apiClient.crearPaciente(data),
    onSuccess: () => {
      // Invalida la cache para refrescar la lista
      queryClient.invalidateQueries({ queryKey: ['pacientes'] });
    },
  });

  return {
    pacientes: query.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    crearPaciente: createMutation.mutateAsync,
    isCreating: createMutation.isPending,
  };
}

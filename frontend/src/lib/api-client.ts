import { Paciente, CrearPacienteDto, ActualizarPacienteDto } from './types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

/**
 * Cliente de API para interactuar con el backend NestJS.
 */
export const apiClient = {
  async getPacientes(): Promise<Paciente[]> {
    const res = await fetch(`${API_BASE_URL}/pacientes`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Error al obtener pacientes');
    return res.json();
  },

  async getPaciente(id: string): Promise<Paciente> {
    const res = await fetch(`${API_BASE_URL}/pacientes/${id}`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Error al obtener el paciente');
    return res.json();
  },

  async crearPaciente(data: CrearPacienteDto): Promise<Paciente> {
    const res = await fetch(`${API_BASE_URL}/pacientes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.message || 'Error al crear el paciente');
    }
    return res.json();
  },
};

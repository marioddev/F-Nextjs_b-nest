/**
 * Definición de tipos compartidos para el Frontend.
 * Representan la estructura del Paciente tal como viene de la API.
 */
export interface Paciente {
  id: string;
  nombre: string;
  rut: string;
  edad: number;
  historialClinico: string;
  createdAt: string;
  updatedAt: string;
}

export type CrearPacienteDto = Omit<Paciente, 'id' | 'createdAt' | 'updatedAt'>;
export type ActualizarPacienteDto = Partial<CrearPacienteDto>;

import { Paciente } from '../entities/paciente.entity';

/**
 * Interfaz IPacienteRepository (Puerto).
 * Define el contrato que cualquier adaptador de persistencia debe implementar.
 */
export interface IPacienteRepository {
  crear(paciente: Partial<Paciente>): Promise<Paciente>;
  listar(): Promise<Paciente[]>;
  obtenerPorId(id: string): Promise<Paciente | null>;
  obtenerPorRut(rut: string): Promise<Paciente | null>;
  actualizar(id: string, paciente: Partial<Paciente>): Promise<Paciente>;
  eliminar(id: string): Promise<void>;
}

// Token para la inyección de dependencias en NestJS
export const IPacienteRepository = Symbol('IPacienteRepository');

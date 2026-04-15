import { z } from 'zod';

/**
 * Esquema de validación para la creación de un paciente usando Zod.
 */
export const crearPacienteSchema = z.object({
  nombre: z.string().min(3, 'El nombre debe tener al menos 3 caracteres'),
  rut: z.string().regex(/^[0-9]+-[0-9kK]{1}$/, 'Formato de RUT inválido (ej: 12345678-9)'),
  edad: z.number().int().min(0).max(120),
  historialClinico: z.string().min(1, 'El historial clínico es requerido'),
});

/**
 * Esquema de validación para la actualización de un paciente.
 */
export const actualizarPacienteSchema = crearPacienteSchema.partial();

export type CrearPacienteDto = z.infer<typeof crearPacienteSchema>;
export type ActualizarPacienteDto = z.infer<typeof actualizarPacienteSchema>;

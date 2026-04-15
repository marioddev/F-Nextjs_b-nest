/**
 * Excepciones personalizadas del dominio para manejar errores de negocio.
 */
export class DomainException extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DomainException';
  }
}

export class PacienteNoEncontradoException extends DomainException {
  constructor(id: string) {
    super(`Paciente con ID ${id} no encontrado.`);
  }
}

export class RutDuplicadoException extends DomainException {
  constructor(rut: string) {
    super(`Ya existe un paciente registrado con el RUT ${rut}.`);
  }
}

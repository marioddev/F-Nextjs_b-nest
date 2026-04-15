import { Inject, Injectable } from '@nestjs/common';
import { IPacienteRepository } from '../../domain/repositories/paciente.repository';
import { Paciente } from '../../domain/entities/paciente.entity';
import { RutDuplicadoException } from '../../domain/exceptions/domain.exceptions';

/**
 * Caso de Uso: Crear Paciente.
 * Encapsula la lógica de negocio para registrar un nuevo paciente.
 */
@Injectable()
export class CrearPacienteUseCase {
  constructor(
    @Inject(IPacienteRepository)
    private readonly pacienteRepository: IPacienteRepository,
  ) {}

  async execute(data: {
    nombre: string;
    rut: string;
    edad: number;
    historialClinico: string;
  }): Promise<Paciente> {
    // 1. Verificar si ya existe el RUT
    const existe = await this.pacienteRepository.obtenerPorRut(data.rut);
    if (existe) {
      throw new RutDuplicadoException(data.rut);
    }

    // 2. Crear el paciente vía repositorio
    return this.pacienteRepository.crear(data);
  }
}

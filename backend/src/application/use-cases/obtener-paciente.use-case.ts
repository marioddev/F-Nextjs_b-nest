import { Inject, Injectable } from '@nestjs/common';
import { IPacienteRepository } from '../../domain/repositories/paciente.repository';
import { Paciente } from '../../domain/entities/paciente.entity';
import { PacienteNoEncontradoException } from '../../domain/exceptions/domain.exceptions';

/**
 * Caso de Uso: Obtener Paciente por ID.
 */
@Injectable()
export class ObtenerPacienteUseCase {
  constructor(
    @Inject(IPacienteRepository)
    private readonly pacienteRepository: IPacienteRepository,
  ) {}

  async execute(id: string): Promise<Paciente> {
    const paciente = await this.pacienteRepository.obtenerPorId(id);
    if (!paciente) {
      throw new PacienteNoEncontradoException(id);
    }
    return paciente;
  }
}

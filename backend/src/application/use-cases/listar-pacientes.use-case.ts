import { Inject, Injectable } from '@nestjs/common';
import { IPacienteRepository } from '../../domain/repositories/paciente.repository';
import { Paciente } from '../../domain/entities/paciente.entity';

/**
 * Caso de Uso: Listar Pacientes.
 * Retorna todos los pacientes registrados.
 */
@Injectable()
export class ListarPacientesUseCase {
  constructor(
    @Inject(IPacienteRepository)
    private readonly pacienteRepository: IPacienteRepository,
  ) {}

  async execute(): Promise<Paciente[]> {
    return this.pacienteRepository.listar();
  }
}

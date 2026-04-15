import { Module } from '@nestjs/common';
import { PacienteController } from './infrastructure/controllers/paciente.controller';
import { CrearPacienteUseCase } from './application/use-cases/crear-paciente.use-case';
import { ListarPacientesUseCase } from './application/use-cases/listar-pacientes.use-case';
import { ObtenerPacienteUseCase } from './application/use-cases/obtener-paciente.use-case';
import { PrismaPacienteRepository } from './infrastructure/persistence/repositories/prisma-paciente.repository';
import { IPacienteRepository } from './domain/repositories/paciente.repository';
import { PrismaModule } from './infrastructure/persistence/prisma/prisma.module';
import { PrismaService } from './infrastructure/persistence/prisma/prisma.service';

/**
 * Módulo de Pacientes.
 * Configura la inyección de dependencias siguiendo la Arquitectura de Cebolla.
 */
@Module({
  imports: [PrismaModule],
  controllers: [PacienteController],
  providers: [
    PrismaService,
    CrearPacienteUseCase,
    ListarPacientesUseCase,
    ObtenerPacienteUseCase,
    {
      provide: IPacienteRepository,
      useClass: PrismaPacienteRepository,
    },
  ],
  exports: [IPacienteRepository],
})
export class PacienteModule {}

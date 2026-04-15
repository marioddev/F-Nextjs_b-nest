import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UsePipes,
} from '@nestjs/common';
import { CrearPacienteUseCase } from '../../application/use-cases/crear-paciente.use-case';
import { ListarPacientesUseCase } from '../../application/use-cases/listar-pacientes.use-case';
import { ObtenerPacienteUseCase } from '../../application/use-cases/obtener-paciente.use-case';
import type {
  CrearPacienteDto,
  ActualizarPacienteDto,
} from '../validation/schemas/paciente.schema';
import {
  crearPacienteSchema,
  actualizarPacienteSchema,
} from '../validation/schemas/paciente.schema';
import { ZodValidationPipe } from '../validation/zod-validation.pipe';

/**
 * Controlador de Pacientes (Infraestructura).
 * Maneja las rutas HTTP y delega la ejecución a los casos de uso.
 */
@Controller('pacientes')
export class PacienteController {
  constructor(
    private readonly crearPacienteUseCase: CrearPacienteUseCase,
    private readonly listarPacientesUseCase: ListarPacientesUseCase,
    private readonly obtenerPacienteUseCase: ObtenerPacienteUseCase,
    // Nota: Para actualizar y eliminar se podrían crear sus propios casos de uso siguiendo el mismo patrón
  ) {}

  @Post()
  @UsePipes(new ZodValidationPipe(crearPacienteSchema))
  create(@Body() body: CrearPacienteDto) {
    return this.crearPacienteUseCase.execute(body);
  }

  @Get()
  findAll() {
    return this.listarPacientesUseCase.execute();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.obtenerPacienteUseCase.execute(id);
  }

  // Los métodos PATCH y DELETE se implementarían llamando a sus respectivos Casos de Uso
}

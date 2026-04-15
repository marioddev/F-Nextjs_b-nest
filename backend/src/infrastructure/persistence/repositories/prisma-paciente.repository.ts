import { Injectable } from '@nestjs/common';
import { IPacienteRepository } from '../../../domain/repositories/paciente.repository';
import { Paciente } from '../../../domain/entities/paciente.entity';
import { PrismaService } from '../prisma/prisma.service';

/**
 * Adaptador de persistencia usando Prisma (Infraestructura).
 * Implementa el puerto IPacienteRepository.
 */
@Injectable()
export class PrismaPacienteRepository implements IPacienteRepository {
  constructor(private readonly prisma: PrismaService) {}

  async crear(data: Partial<Paciente>): Promise<Paciente> {
    const s = await this.prisma.paciente.create({
      data: {
        nombre: data.nombre!,
        rut: data.rut!,
        edad: data.edad!,
        historialClinico: data.historialClinico!,
      },
    });
    return this.mapToEntity(s);
  }

  async listar(): Promise<Paciente[]> {
    const result = await this.prisma.paciente.findMany();
    return result.map(this.mapToEntity);
  }

  async obtenerPorId(id: string): Promise<Paciente | null> {
    const s = await this.prisma.paciente.findUnique({ where: { id } });
    return s ? this.mapToEntity(s) : null;
  }

  async obtenerPorRut(rut: string): Promise<Paciente | null> {
    const s = await this.prisma.paciente.findUnique({ where: { rut } });
    return s ? this.mapToEntity(s) : null;
  }

  async actualizar(id: string, data: Partial<Paciente>): Promise<Paciente> {
    const s = await this.prisma.paciente.update({
      where: { id },
      data: {
        nombre: data.nombre,
        rut: data.rut,
        edad: data.edad,
        historialClinico: data.historialClinico,
      },
    });
    return this.mapToEntity(s);
  }

  async eliminar(id: string): Promise<void> {
    await this.prisma.paciente.delete({ where: { id } });
  }

  private mapToEntity(dbObj: any): Paciente {
    return new Paciente(
      dbObj.id,
      dbObj.nombre,
      dbObj.rut,
      dbObj.edad,
      dbObj.historialClinico,
      dbObj.createdAt,
      dbObj.updatedAt,
    );
  }
}

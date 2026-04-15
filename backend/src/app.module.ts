import { Module } from '@nestjs/common';
import { PacienteModule } from './paciente.module';
import { PrismaModule } from './infrastructure/persistence/prisma/prisma.module';

@Module({
  imports: [PrismaModule, PacienteModule],
  controllers: [],
  providers: [],
})
export class AppModule {}

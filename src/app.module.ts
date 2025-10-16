import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EstudianteModule } from './estudiante/estudiante.module';
import { PrismaService } from './prisma/prisma.service';
import { CarreraModule } from './carrera/carrera.module';
import { ProfesorModule } from './profesor/profesor.module';
import { MateriaModule } from './materia/materia.module';
import { InscripcionModule } from './inscripcion/inscripcion.module';
import { CursoModule } from './curso/curso.module';
import { PeriodoModule } from './periodo/periodo.module';
import { NotaModule } from './nota/nota.module';

@Module({
  imports: [EstudianteModule, CarreraModule, ProfesorModule, MateriaModule, InscripcionModule, CursoModule, PeriodoModule, NotaModule],
  controllers: [AppController],
  providers: [AppService, PrismaService],
})
export class AppModule {}

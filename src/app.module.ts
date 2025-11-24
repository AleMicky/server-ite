import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from '@modules/auth/auth.module';
import { ConductoresModule } from '@modules/conductores/conductores.module';
import { CronogramaModule } from '@modules/cronograma/cronograma.module';
import { LineasModule } from '@modules/lineas/lineas.module';
import { MapasModule } from '@modules/mapas/mapas.module';
import { ParadasModule } from '@modules/paradas/paradas.module';
import { RecorridosModule } from '@modules/recorridos/recorridos.module';
import { RetrasosModule } from '@modules/retrasos/retrasos.module';
import { TrenesModule } from '@modules/trenes/trenes.module';
import { PrismaModule } from '@modules/prisma/prisma.module';
import { UsuariosModule } from '@modules/usuarios/usuarios.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    UsuariosModule,
    AuthModule,
    ConductoresModule,
    CronogramaModule,
    LineasModule,
    MapasModule,
    ParadasModule,
    RecorridosModule,
    RetrasosModule,
    TrenesModule,
  ],
})
export class AppModule {}

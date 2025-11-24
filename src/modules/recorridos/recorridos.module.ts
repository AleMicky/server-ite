import { Module } from '@nestjs/common';
import { RecorridosService } from './recorridos.service';
import { RecorridosController } from './recorridos.controller';

@Module({
  controllers: [RecorridosController],
  providers: [RecorridosService],
})
export class RecorridosModule {}

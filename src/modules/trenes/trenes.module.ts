import { Module } from '@nestjs/common';
import { TrenesService } from './trenes.service';
import { TrenesController } from './trenes.controller';

@Module({
  controllers: [TrenesController],
  providers: [TrenesService],
})
export class TrenesModule {}

import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { ParadasService } from './paradas.service';
import { CreateParadaDto, UpdateParadaDto } from '@modules/paradas/dto';

@Controller('paradas')
export class ParadasController {
  constructor(private readonly paradasService: ParadasService) {}

  @Post()
  create(@Body() dto: CreateParadaDto) {
    return this.paradasService.create(dto);
  }

  @Get()
  findAll() {
    return this.paradasService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.paradasService.findOne(+id);
  }

  @Get('linea/:lineaId')
  findByLinea(@Param('lineaId', ParseIntPipe) lineaId: number) {
    return this.paradasService.findByLinea(lineaId);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateParadaDto) {
    return this.paradasService.update(+id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.paradasService.remove(+id);
  }
}

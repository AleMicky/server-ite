import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { RecorridosService } from './recorridos.service';
import { CreateRecorridoDto } from './dto/create-recorrido.dto';
import { UpdateRecorridoDto } from './dto/update-recorrido.dto';

@Controller('recorridos')
export class RecorridosController {
  constructor(private readonly recorridosService: RecorridosService) {}

  @Post()
  create(@Body() createRecorridoDto: CreateRecorridoDto) {
    return this.recorridosService.create(createRecorridoDto);
  }

  @Get()
  findAll() {
    return this.recorridosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.recorridosService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateRecorridoDto: UpdateRecorridoDto) {
    return this.recorridosService.update(+id, updateRecorridoDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.recorridosService.remove(+id);
  }
}

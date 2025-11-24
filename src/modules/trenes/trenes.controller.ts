import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { TrenesService } from './trenes.service';
import { CreateTreneDto } from './dto/create-trene.dto';
import { UpdateTreneDto } from './dto/update-trene.dto';

@Controller('trenes')
export class TrenesController {
  constructor(private readonly trenesService: TrenesService) {}

  @Post()
  create(@Body() createTreneDto: CreateTreneDto) {
    return this.trenesService.create(createTreneDto);
  }

  @Get()
  findAll() {
    return this.trenesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.trenesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTreneDto: UpdateTreneDto) {
    return this.trenesService.update(+id, updateTreneDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.trenesService.remove(+id);
  }
}

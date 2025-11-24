import { Injectable } from '@nestjs/common';
import { CreateTreneDto } from './dto/create-trene.dto';
import { UpdateTreneDto } from './dto/update-trene.dto';

@Injectable()
export class TrenesService {
  create(createTreneDto: CreateTreneDto) {
    return 'This action adds a new trene';
  }

  findAll() {
    return `This action returns all trenes`;
  }

  findOne(id: number) {
    return `This action returns a #${id} trene`;
  }

  update(id: number, updateTreneDto: UpdateTreneDto) {
    return `This action updates a #${id} trene`;
  }

  remove(id: number) {
    return `This action removes a #${id} trene`;
  }
}

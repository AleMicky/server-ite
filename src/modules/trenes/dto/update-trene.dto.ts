import { PartialType } from '@nestjs/mapped-types';
import { CreateTreneDto } from './create-trene.dto';

export class UpdateTreneDto extends PartialType(CreateTreneDto) {}

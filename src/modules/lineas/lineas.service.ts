import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateLineaDto, UpdateLineaDto } from '@modules/lineas/dto';

@Injectable()
export class LineasService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateLineaDto) {
    return await this.prisma.linea.create({
      data: {
        ...dto,
        activo: dto.activo ?? true,
      },
    });
  }

  async findAll() {
    return await this.prisma.linea.findMany({
      orderBy: {
        id: 'asc',
      },
    });
  }

  async findOne(id: number) {
    const linia = await this.prisma.linea.findUnique({
      where: { id },
    });

    if (!linia) {
      throw new NotFoundException(`Línea con id ${id} no encontrada`);
    }

    return linia;
  }

  async update(id: number, dto: UpdateLineaDto) {
    await this.ensureExists(id);

    return await this.prisma.linea.update({
      where: { id },
      data: {
        ...(dto.nombre !== undefined && { nombre: dto.nombre }),
        ...(dto.color !== undefined && { color: dto.color }),
        ...(dto.codigo !== undefined && { codigo: dto.codigo }),
        ...(dto.activo !== undefined && { activo: dto.activo }),
      },
    });
  }

  async remove(id: number) {
    await this.ensureExists(id);
    return await this.prisma.linea.update({
      where: { id },
      data: { activo: false },
    });
  }

  private async ensureExists(id: number) {
    const exists = await this.prisma.linea.findUnique({
      where: { id },
      select: { id: true },
    });
    if (!exists) {
      throw new NotFoundException(`Linea con id ${id} no encontrada`);
    }
  }
}

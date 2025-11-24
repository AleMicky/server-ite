import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@modules/prisma/prisma.service';

import { UpdateParadaDto, CreateParadaDto } from '@modules/paradas/dto';

@Injectable()
export class ParadasService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateParadaDto) {
    await this.ensureLineaExists(dto.lineaId);
    return this.prisma.parada.create({
      data: {
        ...dto,
        activo: dto.activo ?? true,
      },
    });
  }

  async findAll() {
    return this.prisma.parada.findMany({
      orderBy: [{ lineaId: 'asc' }, { orden: 'asc' }],
      include: {
        linea: true,
      },
    });
  }

  async findOne(id: number) {
    const parada = await this.prisma.parada.findUnique({
      where: { id },
      include: {
        linea: true,
      },
    });

    if (!parada) {
      throw new NotFoundException(`Parada con id ${id} no encontrada`);
    }
    return parada;
  }

  async findByLinea(lineaId: number) {
    await this.ensureLineaExists(lineaId);

    return this.prisma.parada.findMany({
      where: { lineaId, activo: true },
      orderBy: { orden: 'asc' },
    });
  }

  async update(id: number, dto: UpdateParadaDto) {
    await this.ensureExists(id);

    if (dto.lineaId !== undefined) {
      await this.ensureLineaExists(dto.lineaId);
    }

    return this.prisma.parada.update({
      where: { id },
      data: {
        ...(dto.nombre !== undefined && { nombre: dto.nombre }),
        ...(dto.latitud !== undefined && { latitud: dto.latitud }),
        ...(dto.longitud !== undefined && { longitud: dto.longitud }),
        ...(dto.orden !== undefined && { orden: dto.orden }),
        ...(dto.lineaId !== undefined && { lineaId: dto.lineaId }),
        ...(dto.activo !== undefined && { activo: dto.activo }),
      },
    });
  }

  async remove(id: number) {
    await this.ensureExists(id);

    return this.prisma.parada.update({
      where: { id },
      data: { activo: false },
    });
  }

  private async ensureExists(id: number) {
    const exists = await this.prisma.parada.findUnique({
      where: { id },
      select: { id: true },
    });
    if (!exists) {
      throw new NotFoundException(`Parada con id ${id} no encontrada`);
    }
  }
  private async ensureLineaExists(lineaId: number) {
    const linia = await this.prisma.linea.findUnique({
      where: { id: lineaId },
      select: { id: true },
    });

    if (!linia) {
      throw new NotFoundException(`Linea con id ${lineaId} no encontrada`);
    }
  }
}

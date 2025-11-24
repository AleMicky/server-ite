import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '@modules/prisma/prisma.service';
import * as bcrypt from 'bcrypt';

import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';

@Injectable()
export class UsuariosService {
  constructor(private readonly prisma: PrismaService) {}

  private async hashPassword(plain: string): Promise<string> {
    const saltRounds = 10;
    return bcrypt.hash(plain, saltRounds);
  }

  async create(dto: CreateUsuarioDto) {
    const exists = await this.prisma.usuario.findFirst({
      where: { usuario: dto.usuario },
      select: { id: true, usuario: true },
    });

    if (exists) {
      throw new BadRequestException(
        'Ya existe un usuario con ese nombre de usuario o email',
      );
    }

    const passwordHash = await this.hashPassword(dto.password);

    const user = await this.prisma.usuario.create({
      data: {
        nombres: dto.nombres,
        apellidos: dto.apellidos,
        email: dto.email,
        usuario: dto.usuario,
        passwordHash,
        rol: dto.rol ?? 'CONDUCTOR',
        traccarDeviceId: dto.traccarDeviceId ?? null,
        activo: dto.activo ?? true,
      },
    });

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { passwordHash: _, ...result } = user;

    return result;
  }

  async findAll() {
    const users = await this.prisma.usuario.findMany({
      orderBy: { id: 'asc' },
    });

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    return users.map(({ passwordHash, ...rest }) => rest);
  }

  async findOne(id: number) {
    const user = await this.prisma.usuario.findUnique({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException(`Usuario con id ${id} no encontrado`);
    }

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { passwordHash, ...rest } = user;

    return rest;
  }

  async update(id: number, dto: UpdateUsuarioDto) {
    const user = await this.prisma.usuario.findUnique({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException(`Usuario con id ${id} no encontrado`);
    }

    let passwordHash: string | undefined;

    if (dto.password) {
      passwordHash = await this.hashPassword(dto.password);
    }

    const updated = await this.prisma.usuario.update({
      where: { id },
      data: {
        ...(dto.nombres !== undefined && { nombres: dto.nombres }),
        ...(dto.apellidos !== undefined && { apellidos: dto.apellidos }),
        ...(dto.email !== undefined && { email: dto.email }),
        ...(dto.usuario !== undefined && { usuario: dto.usuario }),
        ...(dto.rol !== undefined && { rol: dto.rol }),
        ...(dto.traccarDeviceId !== undefined && {
          traccarDeviceId: dto.traccarDeviceId,
        }),
        ...(dto.activo !== undefined && { activo: dto.activo }),
        ...(passwordHash && { passwordHash }),
      },
    });

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { passwordHash: _, ...rest } = updated;
    return rest;
  }

  async remove(id: number) {
    const user = await this.prisma.usuario.findUnique({
      where: { id },
      select: { id: true },
    });

    if (!user) {
      throw new NotFoundException(`Usuario con id ${id} no encontrado`);
    }

    const removed = await this.prisma.usuario.update({
      where: { id },
      data: { activo: false },
    });

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { passwordHash, ...rest } = removed;
    return rest;
  }

  async asignarTraccarDevice(id: number, deviceId: number | null) {
    const user = await this.prisma.usuario.findUnique({
      where: { id },
      select: { id: true },
    });

    if (!user) {
      throw new NotFoundException(`Usuario con id ${id} no encontrado`);
    }

    const updated = await this.prisma.usuario.update({
      where: { id },
      data: {
        traccarDeviceId: deviceId,
      },
    });

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { passwordHash, ...rest } = updated;
    return rest;
  }
}

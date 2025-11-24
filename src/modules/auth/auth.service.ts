import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '@modules/prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { LoginDto } from '@modules/auth/dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  private async validateUser(usuario: string, password: string) {
    const user = await this.prisma.usuario.findUnique({
      where: { usuario },
    });

    if (!user || !user.activo) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { passwordHash, ...rest } = user;
    return rest;
  }

  async login(dto: LoginDto) {
    const user = await this.validateUser(dto.usuario, dto.password);

    const payload = {
      sub: user.id,
      usuario: user.usuario,
      rol: user.rol,
    };

    const accessToken = await this.jwtService.signAsync(payload);

    return {
      accessToken,
      usuario: user,
    };
  }
}

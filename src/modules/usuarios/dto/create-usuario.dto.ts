import {
  IsBoolean,
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateUsuarioDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  nombres: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  apellidos: string;

  @IsEmail()
  @IsNotEmpty()
  @MaxLength(150)
  email: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  usuario: string;

  // password en texto plano, se hashea en el service
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  password: string;

  @IsEnum(['ADMIN', 'CONDUCTOR'], {
    message: 'rol debe ser ADMIN o CONDUCTOR',
  })
  @IsOptional()
  rol?: 'ADMIN' | 'CONDUCTOR';

  @IsOptional()
  traccarDeviceId?: number;

  @IsBoolean()
  @IsOptional()
  activo?: boolean;
}

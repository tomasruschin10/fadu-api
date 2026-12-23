import {
  IsEmail,
  IsBoolean,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from "class-validator";

export class SubmitHistoriaDto {
  @IsString()
  @MinLength(1)
  @MaxLength(120)
  nombre: string;

  @IsString()
  @MinLength(1)
  @MaxLength(120)
  carrera: string;

  @IsOptional()
  @IsString()
  @MaxLength(160)
  facultad?: string;

  @IsEmail()
  @MaxLength(255)
  email: string;

  @IsString()
  @MinLength(10)
  @MaxLength(5000)
  historia: string;

  @IsOptional()
  @IsBoolean()
  publicar?: boolean;
}

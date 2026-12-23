import { IsEmail, IsOptional, IsString, MaxLength } from "class-validator";

export class SubscribeNewsletterDto {
  @IsEmail()
  @MaxLength(255)
  email: string;

  @IsOptional()
  @IsString()
  @MaxLength(40)
  source?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  path?: string;
}

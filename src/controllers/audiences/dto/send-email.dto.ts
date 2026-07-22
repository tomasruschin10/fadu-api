import { IsBoolean, IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { AudienceFiltersDto } from './audience-filters.dto';

export class SendEmailDto extends AudienceFiltersDto {
  @IsString()
  @IsNotEmpty()
  subject: string;

  @IsString()
  @IsNotEmpty()
  html_content: string;

  @IsEnum(['servicio', 'promocional'])
  tipo: 'servicio' | 'promocional';

  @IsOptional()
  @IsBoolean()
  dry_run?: boolean;
}

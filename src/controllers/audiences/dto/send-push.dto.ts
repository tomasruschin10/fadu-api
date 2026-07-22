import { IsBoolean, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { AudienceFiltersDto } from './audience-filters.dto';

export class SendPushDto extends AudienceFiltersDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  body: string;

  @IsOptional()
  @IsString()
  deep_link?: string;

  @IsOptional()
  @IsBoolean()
  dry_run?: boolean;
}

import { IsBoolean, IsNumber, IsObject, IsOptional, IsString } from 'class-validator';

export class CreateCampaignDto {
  @IsString()
  name: string;

  @IsString()
  channel: 'push' | 'email' | 'both';

  @IsString()
  tipo: 'servicio' | 'promocional';

  @IsString()
  trigger_type: 'delay_after_signup' | 'inactivity' | 'fixed_date' | 'manual';

  @IsOptional()
  @IsString()
  trigger_value?: string;       // hours (delay_after_signup), days (inactivity), YYYY-MM-DD (fixed_date)

  @IsOptional()
  @IsObject()
  extra_filters?: Record<string, any>; // AudienceFiltersDto shape

  @IsOptional()
  @IsString()
  push_title?: string;

  @IsOptional()
  @IsString()
  push_body?: string;

  @IsOptional()
  @IsString()
  push_deep_link?: string;

  @IsOptional()
  @IsString()
  email_subject?: string;

  @IsOptional()
  @IsString()
  email_html?: string;

  @IsOptional()
  @IsBoolean()
  active?: boolean;

  @IsOptional()
  @IsNumber()
  max_sends_per_user?: number;
}

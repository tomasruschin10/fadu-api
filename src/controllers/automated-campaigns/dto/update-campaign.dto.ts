import { IsBoolean, IsNumber, IsObject, IsOptional, IsString } from 'class-validator';
import { CreateCampaignDto } from './create-campaign.dto';

export class UpdateCampaignDto implements Partial<CreateCampaignDto> {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  channel?: 'push' | 'email' | 'both';

  @IsOptional()
  @IsString()
  tipo?: 'servicio' | 'promocional';

  @IsOptional()
  @IsString()
  trigger_type?: 'delay_after_signup' | 'inactivity' | 'fixed_date' | 'manual';

  @IsOptional()
  @IsString()
  trigger_value?: string;

  @IsOptional()
  @IsObject()
  extra_filters?: Record<string, any>;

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

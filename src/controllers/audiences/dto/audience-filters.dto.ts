import { IsArray, IsBoolean, IsDateString, IsEmail, IsInt, IsOptional } from 'class-validator';

export class AudienceFiltersDto {
  @IsOptional()
  @IsArray()
  @IsInt({ each: true })
  faculty_id?: number[];

  @IsOptional()
  @IsArray()
  @IsInt({ each: true })
  career_id?: number[];

  @IsOptional()
  @IsInt()
  days_since_last_login_min?: number;

  @IsOptional()
  @IsInt()
  days_since_last_login_max?: number;

  @IsOptional()
  @IsBoolean()
  marketing_consent?: boolean;

  @IsOptional()
  @IsBoolean()
  has_device_token?: boolean;

  @IsOptional()
  @IsBoolean()
  is_visible?: boolean;

  @IsOptional()
  @IsDateString()
  created_at_from?: string;

  @IsOptional()
  @IsDateString()
  created_at_to?: string;

  @IsOptional()
  @IsArray()
  @IsEmail({}, { each: true })
  email_in?: string[];
}

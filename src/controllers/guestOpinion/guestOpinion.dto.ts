import { Transform } from 'class-transformer';
import { IsInt, IsOptional, IsString, Length, Matches, Min } from 'class-validator';

const trim = ({ value }) => (typeof value === 'string' ? value.trim() : value);

export class GuestOpinionDto {
  @IsInt()
  @Min(1)
  subject_id: number;

  @Transform(trim)
  @IsString()
  @Length(2, 80)
  professor: string;

  @Transform(trim)
  @IsString()
  @Length(20, 3000)
  description: string;

  @IsOptional()
  @Matches(/^[a-z0-9_-]{1,40}$/)
  source?: string;

  /** Campo trampa: las personas no lo ven, los robots lo completan. */
  @IsOptional()
  @IsString()
  website?: string;
}

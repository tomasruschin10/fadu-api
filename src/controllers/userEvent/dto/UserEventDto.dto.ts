import { ApiProperty } from "@nestjs/swagger";
import {
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
} from "class-validator";

const TYPES = ["parcial", "tp", "final", "estudio", "cursada", "otro"];

export class UserEventCreateDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  title: string;

  @ApiProperty({ enum: TYPES })
  @IsNotEmpty()
  @IsIn(TYPES)
  type: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsInt()
  subject_id?: number;

  @ApiProperty({ description: "YYYY-MM-DD" })
  @IsNotEmpty()
  @Matches(/^\d{4}-\d{2}-\d{2}$/, { message: "event_date must be YYYY-MM-DD" })
  event_date: string;

  @ApiProperty({ required: false, description: "HH:mm or HH:mm:ss" })
  @IsOptional()
  @Matches(/^\d{2}:\d{2}(:\d{2})?$/, {
    message: "event_time must be HH:mm or HH:mm:ss",
  })
  event_time?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  notes?: string;
}

export class UserEventUpdateDto {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  title?: string;

  @ApiProperty({ required: false, enum: TYPES })
  @IsOptional()
  @IsIn(TYPES)
  type?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsInt()
  subject_id?: number;

  @ApiProperty({ required: false, description: "YYYY-MM-DD" })
  @IsOptional()
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  event_date?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @Matches(/^\d{2}:\d{2}(:\d{2})?$/)
  event_time?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  notes?: string;
}

import { ApiProperty } from "@nestjs/swagger";
import {
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from "class-validator";

export class CreateBlogPostDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  @MaxLength(255)
  title: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  excerpt?: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  content: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  cover_image_url?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsInt()
  faculty_id?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  author?: string;

  @ApiProperty({ required: false, enum: ["draft", "published"] })
  @IsOptional()
  @IsIn(["draft", "published"])
  status?: "draft" | "published";

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  seo_title?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  seo_description?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  slug?: string;
}

export class UpdateBlogPostDto {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  title?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  excerpt?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  content?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  cover_image_url?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsInt()
  faculty_id?: number | null;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  author?: string;

  @ApiProperty({ required: false, enum: ["draft", "published"] })
  @IsOptional()
  @IsIn(["draft", "published"])
  status?: "draft" | "published";

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  seo_title?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  seo_description?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  slug?: string;
}

export class GenerateBlogPostDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  topic: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsInt()
  faculty_id?: number;

  @ApiProperty({ required: false, enum: ["informativo", "guía", "opinión"] })
  @IsOptional()
  @IsIn(["informativo", "guía", "opinión"])
  tone?: "informativo" | "guía" | "opinión";

  @ApiProperty({ required: false, description: "Datos de contexto para enriquecer el artículo (ej: tabla de cátedras con opiniones reales)" })
  @IsOptional()
  @IsString()
  @MaxLength(5000)
  context?: string;
}

import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsOptional, IsDate, IsBoolean, IsUrl, Min, Max } from 'class-validator';
import { Expose, Transform, Type } from 'class-transformer';
import { ImageResponseDto } from 'src/controllers/image/dto/image-response.dto';
import { SimpleImage } from 'src/controllers/image/interfaces/image.interface';

export class CreatePromotionDto {
    @ApiProperty({ description: 'The title of the promotion' })
    @Expose()
    @IsString()
    title: string;

    @ApiProperty({ description: 'The description of the promotion' })
    @IsString()
    description: string;

    @ApiProperty({ description: 'The discount percentage of the promotion' })
    @Expose()
    @IsNumber()
    @Type(() => Number)
    @Min(0)
    @Max(100)
    discount_percentage: number;

    @ApiProperty({ description: 'The coupon code for the promotion', required: false })
    @Expose()
    @IsOptional()
    @IsString()
    coupon_code?: string;

    @ApiProperty({ description: 'The date until which the promotion is featured', required: false })
    @Expose()
    @IsOptional()
    @IsDate()
    @Type(() => Date)
    featured_until?: Date;

    @ApiProperty({ description: 'The start date of the promotion' })
    @Expose()
    @IsDate()
    @Type(() => Date)
    start_date: Date;

    @ApiProperty({ description: 'The end date of the promotion' })
    @IsDate()
    @Expose()
    @Type(() => Date)
    end_date: Date;

    @ApiProperty({ description: 'The URL associated with the promotion', required: false })
    @IsOptional()
    @Expose()
    @IsUrl()
    url?: string;

    @ApiProperty({ description: 'The name of the business offering the promotion' })
    @Expose()
    @IsString()
    business_name: string;

    @ApiProperty({ description: 'The ID of the associated image', required: false })
    @IsOptional()
    @Expose()
    @IsNumber()
    image_id?: number;

    @ApiProperty({ description: 'The ID of the story banner image (1080x1920)', required: false })
    @IsOptional()
    @Expose()
    @IsNumber()
    story_image_id?: number;

    @ApiProperty({ description: 'The order of the promotion', default: 0 })
    @IsOptional()
    @Expose()
    @IsNumber()
    order?: number;

    @ApiProperty({ description: 'The terms and conditions of the promotion', required: false })
    @IsOptional()
    @Expose()
    @IsString()
    terms_conditions?: string;

    @ApiProperty({ description: 'Whether the promotion is featured', default: false })
    @IsOptional()
    @Expose()
    @Transform(({ value }) => {
        const valueAsNumber = parseInt(value);
        return valueAsNumber === 1;
    })
    @IsBoolean()
    is_featured?: boolean;

    @ApiProperty({ description: 'The ID of the faculty associated with the promotion', required: false })
    @IsOptional()
    @Expose()
    @Type(() => Number)
    @IsNumber()
    faculty_id?: number;
}

export class UpdatePromotionDto {
    @ApiProperty({ description: 'The title of the promotion', required: false })
    @IsOptional()
    @IsString()
    @Expose()
    title?: string;

    @ApiProperty({ description: 'The description of the promotion', required: false })
    @IsOptional()
    @Expose()
    @IsString()
    description?: string;

    @ApiProperty({ description: 'The discount percentage of the promotion', required: false })
    @IsOptional()
    @IsNumber()
    @Expose()
    @Type(() => Number)
    @Min(0)
    @Max(100)
    discount_percentage?: number;

    @ApiProperty({ description: 'The coupon code for the promotion', required: false })
    @IsOptional()
    @Expose()
    @IsString()
    coupon_code?: string;

    @ApiProperty({ description: 'The date until which the promotion is featured', required: false })
    @IsOptional()
    @Expose()
    @IsDate()
    @Type(() => Date)
    featured_until?: Date;

    @ApiProperty({ description: 'The start date of the promotion', required: false })
    @IsOptional()
    @IsDate()
    @Expose()
    @Type(() => Date)
    start_date?: Date;

    @ApiProperty({ description: 'The end date of the promotion', required: false })
    @IsOptional()
    @Expose()
    @IsDate()
    @Type(() => Date)
    end_date?: Date;

    @ApiProperty({ description: 'The URL associated with the promotion', required: false })
    @IsOptional()
    @Expose()
    @IsUrl()
    url?: string;

    @ApiProperty({ description: 'The name of the business offering the promotion', required: false })
    @IsOptional()
    @Expose()
    @IsString()
    business_name?: string;

    @ApiProperty({ description: 'The ID of the associated image', required: false })
    @IsOptional()
    @Expose()
    @Type(() => Number)
    @IsNumber()
    image_id?: number;

    @ApiProperty({ description: 'The ID of the story banner image (1080x1920)', required: false })
    @IsOptional()
    @Expose()
    @Type(() => Number)
    @IsNumber()
    story_image_id?: number;

    @ApiProperty({ description: 'The order of the promotion', required: false })
    @IsOptional()
    @Expose()
    @IsNumber()
    order?: number;

    @ApiProperty({ description: 'The terms and conditions of the promotion', required: false })
    @Expose()
    @IsOptional()
    @IsString()
    terms_conditions?: string;

    @ApiProperty({ description: 'Whether the promotion is featured', required: false })
    @IsOptional()
    @Expose()
    @Transform(({ value }) => {
        const valueAsNumber = parseInt(value);
        return valueAsNumber === 1;
    })
    @IsBoolean()
    is_featured?: boolean;
}

export class ResponsePromotionDto {
    @ApiProperty({ description: 'The unique identifier of the promotion' })
    @Expose()
    id: number;

    @ApiProperty({ description: 'The title of the promotion' })
    @Expose()
    title: string;

    @ApiProperty({ description: 'The description of the promotion' })
    @Expose()
    description: string;

    @ApiProperty({ description: 'The discount percentage of the promotion' })
    @Expose()
    discount_percentage: number;

    @ApiProperty({ description: 'The coupon code for the promotion' })
    @Expose()
    coupon_code: string;

    @ApiProperty({ description: 'The date until which the promotion is featured' })
    @Expose()
    @Type(() => Date)
    featured_until: Date;

    @ApiProperty({ description: 'The start date of the promotion' })
    @Expose()
    @Type(() => Date)
    start_date: Date;

    @ApiProperty({ description: 'The end date of the promotion' })
    @Expose()
    @Type(() => Date)
    end_date: Date;

    @ApiProperty({ description: 'The URL associated with the promotion' })
    @Expose()
    url: string;

    @ApiProperty({ description: 'The name of the business offering the promotion' })
    @Expose()
    business_name: string;

    @ApiProperty({ description: 'The ID of the associated image' })
    @Expose()
    image_id: number;

    @ApiProperty({ description: 'The ID of the story banner image (1080x1920)', required: false })
    @Expose()
    story_image_id: number;

    @ApiProperty({ description: 'The order of the promotion' })
    @Expose()
    order: number;

    @ApiProperty({ description: 'The terms and conditions of the promotion' })
    @Expose()
    terms_conditions: string;

    @ApiProperty({ description: 'Whether the promotion is featured' })
    @Expose()
    is_featured: boolean;

    @ApiProperty({ description: 'The associated image'  })
    @Expose()
    @Type(() => ImageResponseDto)
    image?: SimpleImage;

    @ApiProperty({ description: 'The story banner image (1080x1920)', required: false })
    @Expose()
    @Type(() => ImageResponseDto)
    story_image?: SimpleImage;

    @ApiProperty({ description: 'The date when the promotion was created' })
    @Expose()
    @Type(() => Date)
    created_at: Date;

    @ApiProperty({ description: 'The date when the promotion was last updated' })
    @Expose()
    @Type(() => Date)
    updated_at: Date;
}
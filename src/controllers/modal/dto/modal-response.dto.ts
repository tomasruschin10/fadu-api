import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { ImageResponseDto } from 'src/controllers/image/dto/image-response.dto';

export class ModalDto {
    @ApiProperty()
    @Expose()
    id: number;

    @ApiProperty()
    @Expose()
    title: string;

    @ApiProperty()
    @Expose()
    description: string;

    @ApiProperty({ required: false })
    @Expose()
    link?: string;

    @ApiProperty({ required: false })
    @Expose()
    icon_type?: string;

    @ApiProperty()
    @Expose()
    is_active: boolean;

    @ApiProperty({ required: false })
    @Expose()
    career_id?: number;

    @ApiProperty({ required: false })
    date_start?: Date;

    @ApiProperty({ required: false })
    date_end?: Date;

    @ApiProperty()
    @Expose()
    display_frequency: number;

    @ApiProperty()
    created_at: Date;

    @ApiProperty()
    updated_at: Date;

    @ApiProperty({ required: false })
    @Type(() => ImageResponseDto)
    @Expose()
    image?: ImageResponseDto
}
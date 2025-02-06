import { ApiProperty } from "@nestjs/swagger";
import { Expose } from "class-transformer";
import { IsNotEmpty, IsNumber, IsString } from "class-validator";

export class responsePushNotificationDto {
    @ApiProperty()
    @IsNotEmpty()
    @IsNumber()
    @Expose()
    id: number;

    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    @Expose()
    title: string;

    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    @Expose()
    description: string;

    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    @Expose()
    date: string;

    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    @Expose()
    sent: string;
}

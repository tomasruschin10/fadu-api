import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsEmail, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
import { Type } from 'class-transformer';

export class authRegisterDto {
    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    username: string;

    @ApiProperty()
    @IsEmail()
    @IsNotEmpty()
    email: string;

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    password: string;

    @ApiProperty()
    @IsOptional()
    @IsString()
    name: string;

    @ApiProperty()
    @IsOptional()
    @IsString()
    lastname: string;

    @ApiProperty()
    @IsOptional()
    @IsString()
    phone: string;

    @ApiProperty()
    @IsOptional()
    @IsString()
    instagram: string;

    @ApiProperty()
    @IsOptional()
    @IsBoolean()
    google_user: boolean;

    @ApiProperty()
    @IsOptional()
    @IsBoolean()
    apple_user: boolean;

    @ApiProperty()
    @IsOptional()
    @IsString()
    web: string;

    @ApiProperty()
    @IsOptional()
    @IsString()
    uid: string;

    @ApiProperty()
    @IsOptional()
    @IsNumber()
    career_id: number;

    @ApiProperty()
    @IsOptional()
    @IsNumber()
    faculty_id: number;

    @ApiProperty()
    @IsOptional()
    image: Express.Multer.File;

    @ApiProperty()
    @IsOptional()
    @IsString()
    device_token: string;

    @ApiProperty()
    @IsNotEmpty()
    @IsNumber()
    role_id: number

    @ApiProperty()
    @IsOptional()
    @IsBoolean()
    isConfirm: boolean;

    @ApiProperty()
    @IsOptional()
    terms_accepted: boolean;

    @ApiProperty()
    @IsOptional()
    terms_accepted_at: string;

    @ApiProperty()
    @IsOptional()
    @IsBoolean()
    marketing_consent: boolean;

    @ApiProperty()
    @IsOptional()
    marketing_consent_at: string;
}

export class authUpdateDto {
    @ApiProperty()
    @IsOptional()
    @IsString()
    username: string;

    @ApiProperty()
    @IsOptional()
    @IsEmail()
    email: string;

    @ApiProperty()
    @IsOptional()
    @IsString()
    password: string;

    @ApiProperty()
    @IsOptional()
    @IsString()
    newpassword: string;

    @ApiProperty()
    @IsOptional()
    @IsString()
    name: string;

    @ApiProperty()
    @IsOptional()
    @IsString()
    lastname: string;

    @ApiProperty()
    @IsOptional()
    @IsString()
    phone: string;

    @ApiProperty()
    @IsOptional()
    @IsString()
    instagram: string;

    @ApiProperty()
    @IsOptional()
    @IsString()
    web: string;

    @ApiProperty()
    @IsOptional()
    @IsString()
    uid: string;

    @ApiProperty()
    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    career_id: number;

    @ApiProperty()
    @IsOptional()
    image: Express.Multer.File;

    @ApiProperty()
    @IsOptional()
    @IsString()
    device_token: string;

    @ApiProperty()
    @IsOptional()
    @IsBoolean()
    isConfirm: boolean;

    @ApiProperty()
    @IsOptional()
    active: number;

    @ApiProperty()
    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    faculty_id: number;
}

export class authUserDto {
    @ApiProperty()
    id: number;
  
    @ApiProperty()
    username: string;

    @ApiProperty()
    email: string;
    
    @ApiProperty()
    password: string;
    
    @ApiProperty()
    name: string;
    
    @ApiProperty()
    lastname: string;

    @ApiProperty()
    phone: string;

    @ApiProperty()
    instagram: string;

    @ApiProperty()
    web: string;

    @ApiProperty()
    uid: string;

    @ApiProperty()
    active: number;

    @ApiProperty()
    career_id: number;

    @ApiProperty()
    image_id: number;

    @ApiProperty()
    remember_token: string;

    @ApiProperty()
    device_token: string;  
  
    @ApiProperty()
    created_at: Date

    @ApiProperty()
    updated_at: Date

    @ApiProperty()
    isConfirm: boolean;
}

export class AuthUserDtoDto {
    userOrEmail: string;
    password: string;
}

export class TokenDto {
    @ApiProperty()
    token: string;
}
import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { UserRole } from '../../../models/userRole.entity';
import { IsNumber } from 'class-validator';

export class userDto {
    @Expose()
    @ApiProperty()
    id: number;
  
    @Expose()
    @ApiProperty()
    username: string;
  
    @ApiProperty()
    password: string;
  
    @Expose()
    @ApiProperty()
    name: string;    

    @Expose()
    @ApiProperty()
    email: string;    
  
    @Expose()
    @ApiProperty()
    created_at: Date

    @Expose()
    @ApiProperty()
    updated_at: Date

    @Expose()
    @ApiProperty({ required: false })
    opinionCount?: number;

    @Expose()
    @ApiProperty({ required: false })
    @IsNumber()
    rewardRequestsCount?: number;

    @Expose()
    @ApiProperty({ required: false })
    @IsNumber()
    referralCount?: number;

    @Expose()
    @ApiProperty({ required: false })
    @IsNumber()
    actionPoints?: number;

    @Expose()
    @ApiProperty({ required: false })
    @IsNumber()
    weeklyPoints?: number;

    @Expose()
    @ApiProperty({ required: false })
    @IsNumber()
    monthlyPoints?: number;

    @Expose()
    @ApiProperty({ required: false })
    @IsNumber()
    totalPoints?: number;

    @Expose()
    @ApiProperty()
    role: UserRole;
}
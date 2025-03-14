import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { UserRole } from '../../../models/userRole.entity';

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

    role: UserRole;
}

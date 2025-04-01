import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { Subject } from 'src/models/subject.entity';

export class EventResponseDto {
  @ApiProperty()
  @Expose()
  id: string;

  @ApiProperty()
  @Expose()
  name: string;

  @ApiProperty()
  @Expose()
  description: string;

  @ApiProperty()
  @Expose()
  date: Date;

  subject: Subject
}

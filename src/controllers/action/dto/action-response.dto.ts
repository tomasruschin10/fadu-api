import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { ActionTypeResponseDto } from '../../actionType/dto/actionType-response.dto';

export class ActionDto {
  @ApiProperty()
  @Expose()
  id: number;

  // @ApiProperty()
  // @Expose()
  // action_type_id: number;

  @ApiProperty({ type: () => ActionTypeResponseDto })
  @Expose()
  @Type(() => ActionTypeResponseDto)
  type: ActionTypeResponseDto;
}

export class ActionResponseDto extends ActionDto {
  
}
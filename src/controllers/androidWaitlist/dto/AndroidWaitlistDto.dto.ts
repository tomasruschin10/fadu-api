import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty } from "class-validator";

export class AndroidWaitlistDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsEmail()
  email: string;
}

import { ApiProperty } from "@nestjs/swagger";
import { IsIn, IsInt, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class SendManualPushDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  title: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  body: string;

  @ApiProperty({ enum: ["all", "faculty", "career"] })
  @IsIn(["all", "faculty", "career"])
  audience_type: "all" | "faculty" | "career";

  @ApiProperty({ required: false })
  @IsOptional()
  @IsInt()
  audience_id?: number;
}

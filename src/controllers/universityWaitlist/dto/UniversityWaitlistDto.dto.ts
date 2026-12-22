import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, Matches, MaxLength } from "class-validator";

export class UniversityWaitlistDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsEmail()
  email: string;

  @ApiProperty()
  @IsNotEmpty()
  @Matches(/^[a-z0-9-]+$/i, { message: "university_slug must be alphanumeric with dashes" })
  @MaxLength(64)
  university_slug: string;
}

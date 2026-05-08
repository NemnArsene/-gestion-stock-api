import { ArrayMinSize, IsArray, IsNotEmpty, IsString } from "class-validator";

export class CreateProfileDto {
  @IsNotEmpty()
  @IsString()
  label: string;

  @IsNotEmpty()
  @IsArray()
  @ArrayMinSize(1)
  authorizations: string[]
}
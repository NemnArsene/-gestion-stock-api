import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
import { i18nValidationMessage } from 'nestjs-i18n';

export class CredentialOtpDto {
  @ApiProperty()
  @IsString()
  @IsOptional()
  emailOrTel: string | number;
}

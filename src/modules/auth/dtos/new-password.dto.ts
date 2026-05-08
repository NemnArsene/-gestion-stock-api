import { IsString } from "class-validator";
import { i18nValidationMessage } from "nestjs-i18n";

export class NewPasswordDto {
  
  @IsString({ message: i18nValidationMessage('validation.INVALID_STRING') })
  newPassword: string;

  
  @IsString({ message: i18nValidationMessage('validation.INVALID_STRING') })
  newPasswordConfirm: string;
}
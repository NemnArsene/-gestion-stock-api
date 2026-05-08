import { IsJWT, IsString } from "class-validator";
import { i18nValidationMessage } from "nestjs-i18n";

export class ResetToken {
  @IsJWT({ message: i18nValidationMessage('validation.INVALID_JWT') })
  @IsString({ message: i18nValidationMessage('validation.INVALID_STRING') })
  token: string;
}
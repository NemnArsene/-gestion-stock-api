import { IsEmail, IsString, IsEnum, IsOptional, IsObject, IsNumber, IsBoolean, MinLength, IsArray, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { UserRole, ServiceCategory } from '../../../common/enums';
import { t } from 'src/common/helpers/helpers';

export class CreateUserDto {
  @ApiProperty({ description: 'Prénom de l\'utilisateur' })
  @IsString()
  firstName: string;

  @ApiProperty({ description: 'Nom de l\'utilisateur' })
  @IsString()
  lastName: string;

  @ApiProperty({ description: 'Email de l\'utilisateur' })
  @IsEmail()
  email: string;

  @ApiProperty({ description: 'Numéro de téléphone' })
  @IsString()
  phone: number;

  @ApiProperty({ description: 'Mot de passe' })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiProperty({ description: 'Rôle de l\'utilisateur', enum: UserRole })
  @IsEnum(UserRole)
  role: UserRole;

  @ApiProperty({ description: 'Adresse de l\'utilisateur', required: false })
  @IsOptional()
  @IsObject()
  address?: Address;

  @ApiProperty({ description: 'Profil technicien', required: false })
  @IsOptional()
  @IsObject()
  technicianProfile?: {
    categories: ServiceCategory[];
    experience: number;
    documents?: string[];
  };

  @IsOptional()
  profilePicture: string;

  @ApiProperty({ type: Number })
  @IsNotEmpty({ message: t('validation.NOT_EMPTY') as string })
  category: number;

  @IsOptional()
  roles: UserRole[];

  @ApiProperty({ type: [String] })
  @IsOptional()
  authorizations: string[];

  @IsOptional()
  @IsBoolean()
  enabled?: boolean;

  @IsOptional()
  created_at?: number;

  @IsOptional()
  updated_at?: number;

  @IsOptional()
  userOtp?: {
    value: number;
    expired_at: number;
  };

  @IsOptional()
  notifications?: any[];
}

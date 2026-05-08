import { IsEmail, IsString, IsEnum, IsOptional, IsObject, IsNumber, IsBoolean, MinLength, IsArray } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { UserRole, TechnicianStatus, ServiceCategory } from 'src/common/enums';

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
  phone: string;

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
  address?: {
    street: string;
    city: string;
    postalCode: string;
    coordinates?: { lat: number; lng: number };
  };

  @ApiProperty({ description: 'Profil technicien', required: false })
  @IsOptional()
  @IsObject()
  technicianProfile?: {
    categories: ServiceCategory[];
    experience: number;
    documents?: string[];
  };
}

export class UpdateUserDto {
  @ApiProperty({ description: 'Prénom de l\'utilisateur', required: false })
  @IsOptional()
  @IsString()
  firstName?: string;

  @ApiProperty({ description: 'Nom de l\'utilisateur', required: false })
  @IsOptional()
  @IsString()
  lastName?: string;

  @ApiProperty({ description: 'Email de l\'utilisateur', required: false })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiProperty({ description: 'Numéro de téléphone', required: false })
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiProperty({ description: 'Adresse de l\'utilisateur', required: false })
  @IsOptional()
  @IsObject()
  address?: {
    street: string;
    city: string;
    postalCode: string;
    coordinates?: { lat: number; lng: number };
  };

  @ApiProperty({ description: 'Statut actif', required: false })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}

export class UpdateTechnicianProfileDto {
  @ApiProperty({ description: 'Catégories de services', required: false })
  @IsOptional()
  @IsArray()
  @IsEnum(ServiceCategory, { each: true })
  categories?: ServiceCategory[];

  @ApiProperty({ description: 'Années d\'expérience', required: false })
  @IsOptional()
  @IsNumber()
  experience?: number;

  @ApiProperty({ description: 'Documents', required: false })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  documents?: string[];

  @ApiProperty({ description: 'Disponibilité', required: false })
  @IsOptional()
  @IsBoolean()
  availability?: boolean;
}

export class ResetPasswordDto {
  @ApiProperty({ description: 'Nouveau mot de passe' })
  @IsString()
  @MinLength(6)
  newPassword: string;
}

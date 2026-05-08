import { IsString, IsEnum, IsOptional, IsObject, IsNumber, IsBoolean, IsArray, IsEmail, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { ServiceCategory } from 'src/common';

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

  @ApiProperty({ description: 'Statut activé', required: false })
  @IsOptional()
  @IsBoolean()
  enabled?: boolean;

  @ApiProperty({ description: 'Rôle de l\'utilisateur', required: false })
  @IsOptional()
  @IsString()
  role?: string;

  @ApiProperty({ description: 'Catégorie de l\'utilisateur', required: false })
  @IsOptional()
  @IsNumber()
  category?: number;

  @ApiProperty({ description: 'Autorisations spécifiques', required: false })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  authorizations?: string[];

  @ApiProperty({ description: 'Boutique assignée', required: false })
  @IsOptional()
  @IsString()
  shop?: string;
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

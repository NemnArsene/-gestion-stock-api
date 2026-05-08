import { IsString, IsOptional, IsEnum, IsNumber, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';

export class CreateSupplierDto {
  @ApiProperty({ example: 'SARL Électro-Import' })
  @IsString()
  name: string;

  @ApiPropertyOptional({ example: 'Jean Dupont' })
  @IsOptional()
  @IsString()
  contactName?: string;

  @ApiProperty({ example: '620000001' })
  @IsString()
  phone: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  email?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  address?: string;

  @ApiProperty({ enum: ['TRADEX', 'SHELL'] })
  @IsEnum(['TRADEX', 'SHELL'])
  shop: ShopId;
}

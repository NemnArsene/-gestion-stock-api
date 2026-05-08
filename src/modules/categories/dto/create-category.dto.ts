import { IsString, IsOptional, IsEnum, IsBoolean } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';

export class CreateCategoryDto {
  @ApiProperty({ example: 'Électroménager' })
  @IsString()
  name: string;

  @ApiPropertyOptional({ example: 'Produits électroniques et ménagers' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ enum: ['TRADEX', 'SHELL'] })
  @IsEnum(['TRADEX', 'SHELL'])
  shop: ShopId;
}

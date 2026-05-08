import { IsString, IsNumber, IsOptional, IsEnum, IsBoolean, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';

export class CreateProductDto {
  @ApiProperty({ example: 'E001', description: 'Product code' })
  @IsString()
  code: string;

  @ApiProperty({ example: 'category_id_here' })
  @IsString()
  categoryId: string;

  @ApiProperty({ example: 'Audiovisuel' })
  @IsString()
  type: string;

  @ApiProperty({ example: 'TV Smart 32 pouces' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'Unité' })
  @IsString()
  unit: string;

  @ApiProperty({ example: 95000 })
  @IsNumber()
  @Min(0)
  referencePrice: number;

  @ApiProperty({ example: 2 })
  @IsNumber()
  @Min(0)
  minStockAlert: number;

  @ApiProperty({ example: 0.18, description: '18% margin = 0.18' })
  @IsNumber()
  @Min(0)
  defaultMargin: number;

  @ApiPropertyOptional({ example: 7 })
  @IsOptional()
  @IsNumber()
  restockLeadTime?: number;

  @ApiProperty({ enum: ['TRADEX', 'SHELL'] })
  @IsEnum(['TRADEX', 'SHELL'])
  shop: ShopId;
}

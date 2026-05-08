import { IsDate, IsEnum, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';

export class CreateStockEntryDto {
  @ApiProperty()
  @Type(() => Date)
  @IsDate()
  date: Date;

  @ApiProperty({ description: 'Product MongoDB _id' })
  @IsString()
  productId: string;

  @ApiPropertyOptional({ enum: ['TRADEX', 'SHELL'] })
  @IsOptional()
  @IsEnum(['TRADEX', 'SHELL'])
  shop?: ShopId;

  @ApiProperty({ example: 50 })
  @IsNumber()
  @Min(1)
  quantityReceived: number;

  @ApiProperty({ example: 92000, description: 'Unit purchase price (FCFA)' })
  @IsNumber()
  @Min(0)
  unitPurchasePrice: number;

  @ApiPropertyOptional({ description: 'Supplier MongoDB _id' })
  @IsOptional()
  @IsString()
  supplierId?: string;

  @ApiPropertyOptional({ example: 'BL-2026-001' })
  @IsOptional()
  @IsString()
  deliveryNoteNumber?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  remarks?: string;
}

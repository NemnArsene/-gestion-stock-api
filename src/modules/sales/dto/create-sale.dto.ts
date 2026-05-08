import { IsDate, IsEnum, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';
import { PaymentMethod } from '../entities/sale.entity';

export class CreateSaleDto {
  @ApiProperty()
  @Type(() => Date)
  @IsDate()
  date: Date;

  @ApiProperty()
  @IsString()
  productId: string;

  @ApiProperty({ enum: ['TRADEX', 'SHELL'] })
  @IsEnum(['TRADEX', 'SHELL'])
  shop: ShopId;

  @ApiProperty({ example: 1 })
  @IsNumber()
  @Min(1)
  quantitySold: number;

  @ApiProperty({ example: 0.20, description: '20% margin = 0.20' })
  @IsNumber()
  @Min(0)
  marginApplied: number;

  @ApiPropertyOptional({ example: 'Jean Dupont' })
  @IsOptional()
  @IsString()
  client?: string;

  @ApiProperty({ enum: ['cash', 'mobile_money', 'credit'] })
  @IsEnum(['cash', 'mobile_money', 'credit'])
  paymentMethod: PaymentMethod;
}

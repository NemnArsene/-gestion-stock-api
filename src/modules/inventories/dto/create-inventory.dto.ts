import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateInventoryDto {
  @ApiProperty({ example: 'product-id' })
  @IsString()
  @IsNotEmpty()
  productId: string;

  @ApiProperty({ example: 100 })
  @IsNumber()
  @IsNotEmpty()
  physicalStock: number;

  @IsString()
  @IsOptional()
  shop?: string;

  @IsString()
  @IsOptional()
  userId?: string;
}

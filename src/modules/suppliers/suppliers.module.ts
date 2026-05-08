import { Module } from '@nestjs/common';
import { SuppliersService } from './suppliers.service';
import { SuppliersController } from './suppliers.controller';
import { SupplierRepository } from './repository/supplier.repository';

@Module({
  providers: [SuppliersService, SupplierRepository],
  controllers: [SuppliersController],
  exports: [SuppliersService, SupplierRepository],
})
export class SuppliersModule {}

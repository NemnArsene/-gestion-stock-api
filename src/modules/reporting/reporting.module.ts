import { Module } from '@nestjs/common';
import { ReportingService } from './reporting.service';
import { ReportingController } from './reporting.controller';
import { SalesModule } from '../sales/sales.module';
import { StockModule } from '../stock/stock.module';
import { ProductsModule } from '../products/products.module';

@Module({
  imports: [SalesModule, StockModule, ProductsModule],
  providers: [ReportingService],
  controllers: [ReportingController],
})
export class ReportingModule {}

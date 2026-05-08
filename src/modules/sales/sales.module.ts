import { Module, forwardRef } from '@nestjs/common';
import { SalesService } from './sales.service';
import { SalesController } from './sales.controller';
import { SaleRepository } from './repository/sale.repository';
import { StockModule } from '../stock/stock.module';
import { MovementsModule } from '../movements/movements.module';

@Module({
  imports: [forwardRef(() => StockModule), MovementsModule],
  providers: [SalesService, SaleRepository],
  controllers: [SalesController],
  exports: [SalesService, SaleRepository],
})
export class SalesModule { }

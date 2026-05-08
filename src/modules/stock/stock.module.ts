import { Module, forwardRef } from '@nestjs/common';
import { StockService } from './stock.service';
import { StockController } from './stock.controller';
import { StockLevelRepository, StockEntryRepository } from './repository/stock.repository';
import { MovementsModule } from '../movements/movements.module';
import { ProductsModule } from '../products/products.module';
import { SalesModule } from '../sales/sales.module';

@Module({
  imports: [MovementsModule, forwardRef(() => ProductsModule), forwardRef(() => SalesModule)],
  providers: [StockService, StockLevelRepository, StockEntryRepository],
  controllers: [StockController],
  exports: [StockService, StockLevelRepository, StockEntryRepository],
})
export class StockModule {}

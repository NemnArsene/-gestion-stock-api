import { Module } from '@nestjs/common';
import { InventoryRepository } from './repository/inventory.repository';
import { StockModule } from '../stock/stock.module';
import { MovementsModule } from '../movements/movements.module';
import { InventoriesController } from './inventories.controller';
import { InventoriesService } from './inventories.service';

@Module({
  imports: [StockModule, MovementsModule],
  providers: [InventoriesService, InventoryRepository],
  controllers: [InventoriesController],
  exports: [InventoriesService, InventoryRepository],
})
export class InventoriesModule { }

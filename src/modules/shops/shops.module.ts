import { Module } from '@nestjs/common';
import { ShopService } from './shops.service';
import { ShopsController } from './shops.controller';
import { ShopRepository } from './repository/shop.repository';

@Module({
  controllers: [ShopsController],
  providers: [ShopService, ShopRepository],
  exports: [ShopService],
})
export class ShopsModule {}

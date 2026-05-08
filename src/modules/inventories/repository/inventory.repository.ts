import { Injectable } from '@nestjs/common';
import { BaseRepository } from '@gestion-stock/common/base';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';

@Injectable()
export class InventoryRepository extends BaseRepository {
  collectionName = 'physical_inventories';

  async findByShop(shop: ShopId) {
    return this.findAll({ filter: { shop }, sort: 'date', way: -1 });
  }

  async findLatestByProduct(productId: string, shop: ShopId) {
    return this.findOne({ filter: { productId, shop } });
  }
}

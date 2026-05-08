import { Injectable } from '@nestjs/common';
import { BaseRepository } from '@gestion-stock/common/base';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';

@Injectable()
export class SupplierRepository extends BaseRepository {
  collectionName = 'suppliers';

  async findByShop(shop: ShopId) {
    return this.findAll({ filter: { shop, active: true } });
  }
}

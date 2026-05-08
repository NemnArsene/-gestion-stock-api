import { Injectable } from '@nestjs/common';
import { BaseRepository } from '@gestion-stock/common/base';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';

@Injectable()
export class CategoryRepository extends BaseRepository {
  collectionName = 'categories';

  async findByShop(shop: ShopId) {
    return this.findAll({ filter: { shop, active: true } });
  }

  async findByName(name: string, shop: ShopId) {
    return this.findOne({ filter: { name, shop, active: true } });
  }
}

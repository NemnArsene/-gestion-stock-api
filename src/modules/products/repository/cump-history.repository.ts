import { Injectable } from '@nestjs/common';
import { BaseRepository } from '@gestion-stock/common/base';

@Injectable()
export class CumpHistoryRepository extends BaseRepository {
  collectionName = 'cump_histories';

  async findByProduct(productId: string) {
    return this.findAll({ filter: { productId }, sort: 'created_at', way: -1 });
  }
}

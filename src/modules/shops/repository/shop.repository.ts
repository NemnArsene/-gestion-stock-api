import { Injectable } from '@nestjs/common';
import { BaseRepository } from '@gestion-stock/common/base';

@Injectable()
export class ShopRepository extends BaseRepository {
  collectionName = 'shops';
}

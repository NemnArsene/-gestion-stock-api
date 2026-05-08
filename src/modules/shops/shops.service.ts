import { Injectable } from '@nestjs/common';
import { BaseService } from '@gestion-stock/common/base';
import { ShopRepository } from './repository/shop.repository';

@Injectable()
export class ShopService extends BaseService {
  constructor(private readonly shopRepository: ShopRepository) {
    super(shopRepository as any);
  }
}

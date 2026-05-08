import { Injectable } from '@nestjs/common';
import { BaseService } from '@gestion-stock/common/base';
import { MovementRepository } from './repository/movement.repository';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';

@Injectable()
export class MovementsService extends BaseService {
  constructor(private readonly movementRepository: MovementRepository) {
    super(movementRepository as any);
  }

  async findAll(query?: any): Promise<getAllResult> {
    return super.findAll(query);
  }

  async findByDateRange(shop: ShopId | null, from: Date, to: Date) {
    return this.movementRepository.findByDateRange(shop, from, to);
  }

  async findByProduct(productId: string, shop: ShopId) {
    return this.movementRepository.findByProduct(productId, shop);
  }
}

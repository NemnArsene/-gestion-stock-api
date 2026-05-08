import { ForbiddenException, Injectable } from '@nestjs/common';
import { BaseRepository } from '@gestion-stock/common/base';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';

@Injectable()
export class MovementRepository extends BaseRepository {
  collectionName = 'movements';

  async findByShop(shop?: ShopId, filter: Record<string, any> = {}) {
    const finalFilter: any = { deleted: false, ...filter };
    if (shop) finalFilter.shop = shop;
    return this.findAll({
      filter: finalFilter,
      sort: 'date',
      way: -1,
    });
  }

  async findByProduct(productId: string, shop: ShopId) {
    return this.findAll({
      filter: { productId, shop, deleted: false },
      sort: 'date',
      way: -1,
    });
  }

  async findByDateRange(shop: ShopId | null, from: Date, to: Date) {
    const filter: any = { date: { $gte: from, $lte: to }, deleted: false };
    if (shop) filter.shop = shop;
    return this.findAll({ filter, sort: 'date', way: -1 });
  }

  /** Soft-delete only — movements are never physically removed */
  async softDelete(id: string) {
    return this.update({ _id: id }, { deleted: true });
  }

  /**
   * JOURNAL IMMUABLE — §2.6 de l'audit.
   * Les mouvements de stock ne peuvent jamais être supprimés physiquement.
   * Utiliser softDelete() à la place.
   */
  async delete(_id: string): Promise<never> {
    throw new ForbiddenException(
      'Les mouvements de stock sont immuables et ne peuvent pas être supprimés.',
    );
  }

  async deleteMany(_filter: object): Promise<never> {
    throw new ForbiddenException(
      'Les mouvements de stock sont immuables et ne peuvent pas être supprimés en masse.',
    );
  }
}

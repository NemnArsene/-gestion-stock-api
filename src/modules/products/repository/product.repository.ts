import { Injectable } from '@nestjs/common';
import { BaseRepository } from '@gestion-stock/common/base';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';

@Injectable()
export class ProductRepository extends BaseRepository {
  collectionName = 'products';

  async findByShop(shop: ShopId, filter: Record<string, any> = {}) {
    return this.findAll({ filter: { shop, ...filter } });
  }

  async findByCode(code: string, shop: ShopId) {
    return this.findOne({ filter: { code, shop } });
  }

  async findAlerts(shop?: ShopId) {
    const pipeline = [
      ...(shop ? [{ $match: { shop } }] : []),
      {
        $lookup: {
          from: 'stock_levels',
          let: { pid: { $toString: '$_id' } },
          pipeline: [
            { $match: { $expr: { $eq: ['$productId', '$$pid'] } } },
          ],
          as: 'stockInfo',
        },
      },
      { $unwind: { path: '$stockInfo', preserveNullAndEmptyArrays: true } },
      {
        $match: {
          $expr: {
            $lt: [
              { $ifNull: ['$stockInfo.quantity', 0] },
              '$minStockAlert',
            ],
          },
        },
      },
      {
        $project: {
          code: 1, name: 1, category: 1, shop: 1, minStockAlert: 1,
          abcClass: 1, restockLeadTime: 1,
          currentStock: { $ifNull: ['$stockInfo.quantity', 0] },
          estimatedStockoutDate: '$stockInfo.estimatedStockoutDate',
          avgDailySales: '$stockInfo.avgDailySales',
        },
      },
    ];
    return this.findAllAggregate(pipeline);
  }

  async updateAbcClassification(productId: string, abcClass: 'A' | 'B' | 'C') {
    return this.update({ _id: productId }, { abcClass, updated_at: Date.now() });
  }
}

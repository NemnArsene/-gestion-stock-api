import { Injectable } from '@nestjs/common';
import { BaseRepository } from '@gestion-stock/common/base';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';

@Injectable()
export class SaleRepository extends BaseRepository {
  collectionName = 'sales';

  async findByShop(shop?: ShopId, filter: Record<string, any> = {}) {
    const finalFilter: any = { ...filter };
    if (shop) finalFilter.shop = shop;
    return this.findAll({ filter: finalFilter, sort: 'date', way: -1 });
  }

  async findByProduct(productId: string, shop: ShopId) {
    return this.findAll({ filter: { productId, shop }, sort: 'date', way: -1 });
  }

  async findByOperator(operator: string, shop: ShopId) {
    return this.findAll({ filter: { operator, shop }, sort: 'date', way: -1 });
  }

  async getRevenueSince(shop: ShopId | null, since: Date): Promise<any[]> {
    const match: any = { date: { $gte: since } };
    if (shop) match.shop = shop;
    return this.findAllAggregate([
      { $match: match },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: '$totalRevenue' },
          totalProfit: { $sum: '$grossProfit' },
          totalTransactions: { $sum: 1 },
          avgMargin: { $avg: '$profitMarginPct' },
        },
      },
    ]);
  }

  async getAvgDailySalesByProduct(productId: string, shop: ShopId, days = 30): Promise<number> {
    const since = new Date();
    since.setDate(since.getDate() - days);
    const result = await this.findAllAggregate([
      { $match: { productId, shop, date: { $gte: since } } },
      { $group: { _id: null, total: { $sum: '$quantitySold' } } },
    ]);
    return result[0]?.total ? result[0].total / days : 0;
  }

  async getTopProducts(shop: ShopId | null, limit = 10, since?: Date): Promise<any[]> {
    const match: any = {};
    if (shop) match.shop = shop;
    if (since) match.date = { $gte: since };
    return this.findAllAggregate([
      { $match: match },
      {
        $group: {
          _id: '$productId',
          totalRevenue: { $sum: '$totalRevenue' },
          totalProfit: { $sum: '$grossProfit' },
          totalQty: { $sum: '$quantitySold' },
        },
      },
      { $sort: { totalRevenue: -1 } },
      { $limit: limit },
    ]);
  }

  async getSalesByOperator(shop: ShopId | null, since: Date): Promise<any[]> {
    const match: any = { date: { $gte: since } };
    if (shop) match.shop = shop;
    return this.findAllAggregate([
      { $match: match },
      {
        $group: {
          _id: '$operator',
          totalRevenue: { $sum: '$totalRevenue' },
          totalTransactions: { $sum: 1 },
          totalProfit: { $sum: '$grossProfit' },
        },
      },
      { $sort: { totalRevenue: -1 } },
    ]);
  }

  async getRevenuePerProduct(since: Date): Promise<any[]> {
    return this.findAllAggregate([
      { $match: { date: { $gte: since } } },
      {
        $group: {
          _id: '$productId',
          revenue: { $sum: '$totalRevenue' },
        },
      },
    ]);
  }
}

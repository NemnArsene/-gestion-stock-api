import { Injectable } from '@nestjs/common';
import { BaseRepository } from '@gestion-stock/common/base';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';

@Injectable()
export class StockLevelRepository extends BaseRepository {
  collectionName = 'stock_levels';

  async findByProduct(productId: string, shop: ShopId) {
    return this.findOne({ filter: { productId, shop } });
  }

  async findByShop(shop?: ShopId) {
    const filter: any = {};
    if (shop) filter.shop = shop;
    return this.findAll({ filter });
  }

  async upsertStockLevel(productId: string, shop: ShopId, data: Record<string, any>) {
    const existing = await this.findByProduct(productId, shop);
    if (existing) {
      return this.update({ productId, shop }, { ...data, lastUpdated: new Date() });
    }
    return this.create({ productId, shop, ...data, lastUpdated: new Date() });
  }

  /**
   * Décrémente le stock de façon atomique — §3.2 de l'audit (anti stock négatif).
   * Retourne le document AVANT décrémentation (pour calculs de prix).
   * Retourne null si stock insuffisant — le service doit lever ConflictException.
   */
  async atomicDecrementStock(
    productId: string,
    shop: ShopId,
    quantity: number,
  ) {
    const collection = await this.getCollection();
    return collection.findOneAndUpdate(
      {
        productId,
        shop,
        quantity: { $gte: quantity }, // Garde-fou atomique
      },
      {
        $inc: { quantity: -quantity },
        $set: {
          stockValue: { $literal: 0 }, // Sera recalculé à l'issue
          lastUpdated: new Date(),
        },
      },
      { returnDocument: 'before' }, // Retourne l'état AVANT pour calculs de prix
    );
  }

  /**
   * Incrémente le stock et recalcule le CUMP de façon atomique — §3.1 de l'audit.
   * Utilise un pipeline d'agrégation $set pour le calcul inline.
   * Retourne le document APRÈS mise à jour.
   */
  async atomicIncrementWithCump(
    productId: string,
    shop: ShopId,
    incomingQty: number,
    incomingPrice: number,
  ) {
    const collection = await this.getCollection();
    return collection.findOneAndUpdate(
      { productId, shop },
      [
        {
          $set: {
            quantity: { $add: [{ $ifNull: ['$quantity', 0] }, incomingQty] },
            averageCost: {
              $cond: {
                if: { $gt: [{ $ifNull: ['$quantity', 0] }, 0] },
                then: {
                  $divide: [
                    {
                      $add: [
                        {
                          $multiply: [
                            { $ifNull: ['$quantity', 0] },
                            { $ifNull: ['$averageCost', incomingPrice] },
                          ],
                        },
                        { $multiply: [incomingQty, incomingPrice] },
                      ],
                    },
                    { $add: [{ $ifNull: ['$quantity', 0] }, incomingQty] },
                  ],
                },
                else: incomingPrice,
              },
            },
            lastUpdated: '$$NOW',
          },
        },
      ],
      { returnDocument: 'after', upsert: true },
    );
  }
}

@Injectable()
export class StockEntryRepository extends BaseRepository {
  collectionName = 'stock_entries';

  async findByShop(shop?: ShopId, filter: Record<string, any> = {}) {
    const finalFilter: any = { ...filter };
    if (shop) finalFilter.shop = shop;
    return this.findAll({ filter: finalFilter, sort: 'date', way: -1 });
  }

  async findByProduct(productId: string, shop: ShopId) {
    return this.findAll({ filter: { productId, shop }, sort: 'date', way: -1 });
  }
}

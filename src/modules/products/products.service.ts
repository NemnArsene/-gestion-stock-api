import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Document, WithId } from 'mongodb';
import { BaseService } from '@gestion-stock/common/base';
import { ProductRepository } from './repository/product.repository';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';
import { SaleRepository } from '@gestion-stock-module/sales/repository/sale.repository';
import { CategoryRepository } from '../categories/repository/category.repository';

@Injectable()
export class ProductsService extends BaseService {
  constructor(
    private readonly productRepository: ProductRepository,
    private readonly saleRepository: SaleRepository,
    private readonly categoryRepository: CategoryRepository,
  ) {
    super(productRepository as any);
  }

  async create(data: any): Promise<any> {
    const productData = data as any;
    const existing = await this.productRepository.findByCode(productData.code, productData.shop);
    if (existing) throw new ConflictException(`Product code "${productData.code}" already exists in shop ${productData.shop}`);
    return super.create({
      ...productData,
      abcClass: 'C',
      active: true,
      restockLeadTime: productData.restockLeadTime ?? 7,
      updated_at: Date.now(),
    });
  }

  async findAll(query?: any): Promise<any> {
    return super.findAll(query);
  }

  async findOne(query: any): Promise<WithId<Document>> {
    return super.findOne(query);
  }

  async update(filter: any, data: any): Promise<any> {
    await this.findOne({ filter });
    return super.update(filter, { ...data, updated_at: Date.now() });
  }

  async remove(filter: any): Promise<any> {
    await this.findOne({ filter });
    return super.update(filter, { active: false, updated_at: Date.now() });
  }

  async getStockAlerts(shop?: ShopId) {
    return this.productRepository.findAlerts(shop);
  }

  /**
   * ABC Classification — recalculates and persists for all products of a shop.
   * A = top 80% of revenue, B = 80-95%, C = rest
   */
  async recalculateAbcClassification(shop: ShopId) {
    const since = new Date();
    since.setDate(since.getDate() - 30);

    const topProducts = await this.saleRepository.getTopProducts(shop, 1000, since);
    if (!topProducts.length) return;

    const totalRevenue = topProducts.reduce((s, p) => s + p.totalRevenue, 0);
    let cumulative = 0;

    for (const p of topProducts) {
      cumulative += p.totalRevenue;
      const pct = totalRevenue > 0 ? cumulative / totalRevenue : 0;
      const abcClass = pct <= 0.8 ? 'A' : pct <= 0.95 ? 'B' : 'C';
      await this.productRepository.updateAbcClassification(p._id, abcClass);
    }
  }

  /**
   * Bulk import products from an array (Excel parsing)
   * Handles duplicate checking and returns stats
   */
  async importProducts(products: any[]): Promise<{ imported: number; skipped: number; errors: string[] }> {
    const stats = { imported: 0, skipped: 0, errors: [] as string[] };
    
    for (const data of products) {
      try {
        const payload = { ...data };

        // Resolve Category ID if name is provided instead
        if (data.categoryName && !data.categoryId) {
          const category = await this.categoryRepository.findByName(data.categoryName, data.shop);
          if (category) {
            payload.categoryId = category._id.toString();
          }
        }

        const existing = await this.productRepository.findByCode(payload.code, payload.shop);
        if (existing) {
          stats.skipped++;
          continue;
        }

        await this.create(payload);
        stats.imported++;
      } catch (error) {
        stats.errors.push(`Erreur sur produit ${data.code || 'INCONNU'}: ${error.message}`);
      }
    }

    return stats;
  }
}

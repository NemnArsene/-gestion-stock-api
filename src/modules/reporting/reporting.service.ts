import { Injectable } from '@nestjs/common';
import { BaseService } from '@gestion-stock/common/base';
import { SaleRepository } from '@gestion-stock-module/sales/repository/sale.repository';
import { StockLevelRepository } from '@gestion-stock-module/stock/repository/stock.repository';
import { ProductRepository } from '@gestion-stock-module/products/repository/product.repository';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';
import { CacheService } from '../../database/cache.service';

@Injectable()
export class ReportingService extends BaseService {
  constructor(
    private readonly saleRepository: SaleRepository,
    private readonly stockLevelRepository: StockLevelRepository,
    private readonly productRepository: ProductRepository,
    private readonly cache: CacheService,
  ) {
    super(saleRepository as any);
  }

  /** Main dashboard KPIs for a shop or consolidated (admin) */
  async getDashboard(shop: ShopId | null) {
    const cacheKey = `dashboard:${shop || 'global'}`;
    
    // Tentative de lecture du cache — §6.1 de l'audit
    const cachedData = await this.cache.get<any>(cacheKey);
    if (cachedData) return cachedData;

    const today = new Date(); today.setHours(0, 0, 0, 0);
    const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);

    const [todayStats, monthStats, stockAlerts] = await Promise.all([
      this.saleRepository.getRevenueSince(shop, today),
      this.saleRepository.getRevenueSince(shop, monthStart),
      this.productRepository.findAlerts(shop),
    ]);

    // Stock value & stockout forecast
    const stockLevels = shop
      ? await this.stockLevelRepository.findByShop(shop)
      : await this.stockLevelRepository.findAll({ filter: {} });

    const totalStockValue = (stockLevels as any[]).reduce(
      (s: number, l: any) => s + (l.stockValue ?? 0), 0,
    );

    const criticalAlerts = (stockAlerts as any[]).filter(
      (p: any) => p.currentStock <= 0,
    );
    const warningAlerts = (stockAlerts as any[]).filter(
      (p: any) => p.currentStock > 0 && p.currentStock < p.minStockAlert,
    );

    const result = {
      today: todayStats[0] ?? { totalRevenue: 0, totalProfit: 0, totalTransactions: 0 },
      month: monthStats[0] ?? { totalRevenue: 0, totalProfit: 0, avgMargin: 0 },
      stock: {
        totalValue: totalStockValue,
        outOfStock: criticalAlerts.length,
        lowStock: warningAlerts.length,
        alerts: [...criticalAlerts, ...warningAlerts],
      },
    };

    // Mise en cache pour 5 minutes
    await this.cache.set(cacheKey, result, 300);

    return result;
  }

  /** Side-by-side comparison of TRADEX vs SHELL (admin only) */
  async getComparison(from: Date, to: Date) {
    const [tradex, shell] = await Promise.all([
      this.getShopSummary('TRADEX', from, to),
      this.getShopSummary('SHELL', from, to),
    ]);
    return {
      period: { from, to },
      tradex,
      shell,
      combined: {
        totalRevenue: (tradex.totalRevenue ?? 0) + (shell.totalRevenue ?? 0),
        totalProfit: (tradex.totalProfit ?? 0) + (shell.totalProfit ?? 0),
        totalTransactions: (tradex.totalTransactions ?? 0) + (shell.totalTransactions ?? 0),
      },
    };
  }

  private async getShopSummary(shop: ShopId, from: Date, to: Date) {
    const [stats, topProducts, salesByAgent, stockValue] = await Promise.all([
      this.saleRepository.getRevenueSince(shop, from),
      this.saleRepository.getTopProducts(shop, 5, from),
      this.saleRepository.getSalesByOperator(shop, from),
      this.getTotalStockValue(shop),
    ]);
    return {
      shop,
      ...(stats[0] ?? { totalRevenue: 0, totalProfit: 0, totalTransactions: 0 }),
      totalStockValue: stockValue,
      topProducts,
      salesByAgent,
    };
  }

  async getTopProducts(shop: ShopId | null, limit = 10, days = 30) {
    const since = new Date();
    since.setDate(since.getDate() - days);
    return this.saleRepository.getTopProducts(shop, limit, since);
  }

  async getSalesByOperator(shop: ShopId | null) {
    const since = new Date();
    since.setDate(since.getDate() - 30);
    return this.saleRepository.getSalesByOperator(shop, since);
  }

  /** Stockout forecast: products with estimated stockout within lead time */
  async getStockoutForecast(shop: ShopId | null) {
    const now = new Date();
    const levels = shop
      ? await this.stockLevelRepository.findByShop(shop)
      : await this.stockLevelRepository.findAll({ filter: {} });

    return (levels as any[])
      .filter((l: any) => l.estimatedStockoutDate && new Date(l.estimatedStockoutDate) > now)
      .map((l: any) => ({
        productId: l.productId,
        shop: l.shop,
        currentStock: l.quantity,
        avgDailySales: l.avgDailySales,
        estimatedStockoutDate: l.estimatedStockoutDate,
        daysRemaining: Math.ceil(
          (new Date(l.estimatedStockoutDate).getTime() - now.getTime()) / 86400000,
        ),
      }))
      .sort((a: any, b: any) => a.daysRemaining - b.daysRemaining);
  }

  async getRevenueTrend(shop: ShopId | null, days = 30) {
    const result = [];
    for (let i = days - 1; i >= 0; i--) {
      const dayStart = new Date();
      dayStart.setDate(dayStart.getDate() - i);
      dayStart.setHours(0, 0, 0, 0);
      const dayEnd = new Date(dayStart);
      dayEnd.setHours(23, 59, 59, 999);

      const stats = await this.saleRepository.getRevenueSince(shop, dayStart);
      result.push({
        date: dayStart.toISOString().split('T')[0],
        revenue: stats[0]?.totalRevenue ?? 0,
        profit: stats[0]?.totalProfit ?? 0,
        transactions: stats[0]?.totalTransactions ?? 0,
      });
    }
    return result;
  }

  private async getTotalStockValue(shop: ShopId): Promise<number> {
    const levels = await this.stockLevelRepository.findByShop(shop);
    return (levels as any[]).reduce((s: number, l: any) => s + (l.stockValue ?? 0), 0);
  }
}

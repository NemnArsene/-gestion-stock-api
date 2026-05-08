import { BaseService } from '@gestion-stock/common/base';
import { SaleRepository } from '@gestion-stock-module/sales/repository/sale.repository';
import { StockLevelRepository } from '@gestion-stock-module/stock/repository/stock.repository';
import { ProductRepository } from '@gestion-stock-module/products/repository/product.repository';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';
import { CacheService } from '../../database/cache.service';
export declare class ReportingService extends BaseService {
    private readonly saleRepository;
    private readonly stockLevelRepository;
    private readonly productRepository;
    private readonly cache;
    constructor(saleRepository: SaleRepository, stockLevelRepository: StockLevelRepository, productRepository: ProductRepository, cache: CacheService);
    getDashboard(shop: ShopId | null): Promise<any>;
    getComparison(from: Date, to: Date): Promise<{
        period: {
            from: Date;
            to: Date;
        };
        tradex: any;
        shell: any;
        combined: {
            totalRevenue: any;
            totalProfit: any;
            totalTransactions: any;
        };
    }>;
    private getShopSummary;
    getTopProducts(shop: ShopId | null, limit?: number, days?: number): Promise<any[]>;
    getSalesByOperator(shop: ShopId | null): Promise<any[]>;
    getStockoutForecast(shop: ShopId | null): Promise<{
        productId: any;
        shop: any;
        currentStock: any;
        avgDailySales: any;
        estimatedStockoutDate: any;
        daysRemaining: number;
    }[]>;
    getRevenueTrend(shop: ShopId | null, days?: number): Promise<any[]>;
    private getTotalStockValue;
}

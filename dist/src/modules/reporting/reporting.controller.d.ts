import { ReportingService } from './reporting.service';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';
export declare class ReportingController {
    private readonly reportingService;
    constructor(reportingService: ReportingService);
    getDashboard(req: any): Promise<any>;
    getComparison(from: string, to: string): Promise<{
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
    getTopProducts(req: any, shop?: ShopId, limit?: number, days?: number): Promise<any[]>;
    getStockoutForecast(req: any, shop?: ShopId): Promise<{
        productId: any;
        shop: any;
        currentStock: any;
        avgDailySales: any;
        estimatedStockoutDate: any;
        daysRemaining: number;
    }[]>;
    getRevenueTrend(req: any, shop?: ShopId, days?: number): Promise<any[]>;
    getSalesByAgent(req: any, shop?: ShopId): Promise<any[]>;
}

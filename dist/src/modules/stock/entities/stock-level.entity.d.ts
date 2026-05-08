import { ShopId } from '@gestion-stock-module/users/entities/user.entity';
export declare class StockLevel {
    _id?: string;
    productId: string;
    shop: ShopId;
    quantity: number;
    averageCost: number;
    stockValue: number;
    avgDailySales: number;
    estimatedStockoutDate?: Date;
    lastUpdated: Date;
}

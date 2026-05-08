import { ShopId } from '@gestion-stock-module/users/entities/user.entity';
export type PaymentMethod = 'cash' | 'mobile_money' | 'credit';
export declare class Sale {
    _id?: string;
    date: Date;
    productId: string;
    shop: ShopId;
    quantitySold: number;
    averageCostUnit: number;
    marginApplied: number;
    unitSalePrice: number;
    totalRevenue: number;
    totalCost: number;
    grossProfit: number;
    profitMarginPct: number;
    remainingStock: number;
    client?: string;
    paymentMethod: PaymentMethod;
    validated: boolean;
    operator: string;
    created_at?: number;
}

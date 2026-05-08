import { ShopId } from '@gestion-stock-module/users/entities/user.entity';
export type MovementType = 'IN' | 'OUT' | 'INVENTORY' | 'RETURN';
export declare class Movement {
    _id?: string;
    date: Date;
    shop: ShopId;
    productId: string;
    type: MovementType;
    quantity: number;
    averageCost: number;
    totalValue: number;
    unitSalePrice?: number;
    totalRevenue?: number;
    profit?: number;
    profitMarginPct?: number;
    stockBefore: number;
    stockAfter: number;
    operator: string;
    remarks?: string;
    sourceId: string;
    sourceType: 'stock_entry' | 'sale' | 'inventory';
    deleted: boolean;
    created_at?: number;
}

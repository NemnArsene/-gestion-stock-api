import { ShopId } from '@gestion-stock-module/users/entities/user.entity';
export declare class StockEntry {
    _id?: string;
    date: Date;
    productId: string;
    shop: ShopId;
    quantityReceived: number;
    unitPurchasePrice: number;
    supplierId?: string;
    deliveryNoteNumber?: string;
    stockBefore: number;
    averageCostBefore: number;
    newStock: number;
    newAverageCost: number;
    stockValue: number;
    operator: string;
    remarks?: string;
    created_at?: number;
}

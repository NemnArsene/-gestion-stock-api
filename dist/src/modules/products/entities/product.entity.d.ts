import { ShopId } from '@gestion-stock-module/users/entities/user.entity';
export type AbcClassification = 'A' | 'B' | 'C';
export declare class Product {
    _id?: string;
    code: string;
    categoryId: string;
    type: string;
    name: string;
    unit: string;
    referencePrice: number;
    minStockAlert: number;
    defaultMargin: number;
    restockLeadTime: number;
    abcClass: AbcClassification;
    shop: ShopId;
    image?: string;
    active: boolean;
    created_at?: number;
    updated_at?: number;
}

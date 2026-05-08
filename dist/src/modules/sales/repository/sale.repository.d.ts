import { BaseRepository } from '@gestion-stock/common/base';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';
export declare class SaleRepository extends BaseRepository {
    collectionName: string;
    findByShop(shop?: ShopId, filter?: Record<string, any>): Promise<import("bson").Document[]>;
    findByProduct(productId: string, shop: ShopId): Promise<import("bson").Document[]>;
    findByOperator(operator: string, shop: ShopId): Promise<import("bson").Document[]>;
    getRevenueSince(shop: ShopId | null, since: Date): Promise<any[]>;
    getAvgDailySalesByProduct(productId: string, shop: ShopId, days?: number): Promise<number>;
    getTopProducts(shop: ShopId | null, limit?: number, since?: Date): Promise<any[]>;
    getSalesByOperator(shop: ShopId | null, since: Date): Promise<any[]>;
    getRevenuePerProduct(since: Date): Promise<any[]>;
}

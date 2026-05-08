import { BaseRepository } from '@gestion-stock/common/base';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';
export declare class StockLevelRepository extends BaseRepository {
    collectionName: string;
    findByProduct(productId: string, shop: ShopId): Promise<import("mongodb").WithId<import("bson").Document>>;
    findByShop(shop?: ShopId): Promise<import("bson").Document[]>;
    upsertStockLevel(productId: string, shop: ShopId, data: Record<string, any>): Promise<import("mongodb").InsertOneResult<import("bson").Document> | import("mongodb").UpdateResult<import("bson").Document>>;
    atomicDecrementStock(productId: string, shop: ShopId, quantity: number): Promise<import("mongodb").WithId<import("bson").Document>>;
    atomicIncrementWithCump(productId: string, shop: ShopId, incomingQty: number, incomingPrice: number): Promise<import("mongodb").WithId<import("bson").Document>>;
}
export declare class StockEntryRepository extends BaseRepository {
    collectionName: string;
    findByShop(shop?: ShopId, filter?: Record<string, any>): Promise<import("bson").Document[]>;
    findByProduct(productId: string, shop: ShopId): Promise<import("bson").Document[]>;
}

import { BaseRepository } from '@gestion-stock/common/base';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';
export declare class ProductRepository extends BaseRepository {
    collectionName: string;
    findByShop(shop: ShopId, filter?: Record<string, any>): Promise<import("bson").Document[]>;
    findByCode(code: string, shop: ShopId): Promise<import("mongodb").WithId<import("bson").Document>>;
    findAlerts(shop?: ShopId): Promise<import("bson").Document[]>;
    updateAbcClassification(productId: string, abcClass: 'A' | 'B' | 'C'): Promise<import("mongodb").UpdateResult<import("bson").Document>>;
}

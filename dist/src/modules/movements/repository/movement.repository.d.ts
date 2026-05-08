import { BaseRepository } from '@gestion-stock/common/base';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';
export declare class MovementRepository extends BaseRepository {
    collectionName: string;
    findByShop(shop?: ShopId, filter?: Record<string, any>): Promise<import("bson").Document[]>;
    findByProduct(productId: string, shop: ShopId): Promise<import("bson").Document[]>;
    findByDateRange(shop: ShopId | null, from: Date, to: Date): Promise<import("bson").Document[]>;
    softDelete(id: string): Promise<import("mongodb").UpdateResult<import("bson").Document>>;
    delete(_id: string): Promise<never>;
    deleteMany(_filter: object): Promise<never>;
}

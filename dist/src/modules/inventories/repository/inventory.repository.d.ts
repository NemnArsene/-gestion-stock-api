import { BaseRepository } from '@gestion-stock/common/base';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';
export declare class InventoryRepository extends BaseRepository {
    collectionName: string;
    findByShop(shop: ShopId): Promise<import("bson").Document[]>;
    findLatestByProduct(productId: string, shop: ShopId): Promise<import("mongodb").WithId<import("bson").Document>>;
}

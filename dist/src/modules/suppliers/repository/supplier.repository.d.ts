import { BaseRepository } from '@gestion-stock/common/base';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';
export declare class SupplierRepository extends BaseRepository {
    collectionName: string;
    findByShop(shop: ShopId): Promise<import("bson").Document[]>;
}

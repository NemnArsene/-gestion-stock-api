import { BaseRepository } from '@gestion-stock/common/base';
export declare class CumpHistoryRepository extends BaseRepository {
    collectionName: string;
    findByProduct(productId: string): Promise<import("bson").Document[]>;
}

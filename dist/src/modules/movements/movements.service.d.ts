import { BaseService } from '@gestion-stock/common/base';
import { MovementRepository } from './repository/movement.repository';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';
export declare class MovementsService extends BaseService {
    private readonly movementRepository;
    constructor(movementRepository: MovementRepository);
    findAll(query?: any): Promise<getAllResult>;
    findByDateRange(shop: ShopId | null, from: Date, to: Date): Promise<import("bson").Document[]>;
    findByProduct(productId: string, shop: ShopId): Promise<import("bson").Document[]>;
}

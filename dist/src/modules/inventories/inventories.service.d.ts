import { BaseService } from '@gestion-stock/common/base';
import { InventoryRepository } from './repository/inventory.repository';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';
import { StockLevelRepository } from '@gestion-stock-module/stock/repository/stock.repository';
import { MovementRepository } from '@gestion-stock-module/movements/repository/movement.repository';
export declare class InventoriesService extends BaseService {
    private readonly inventoryRepository;
    private readonly stockLevelRepository;
    private readonly movementRepository;
    constructor(inventoryRepository: InventoryRepository, stockLevelRepository: StockLevelRepository, movementRepository: MovementRepository);
    create(dto: any, shop?: ShopId, userId?: string): Promise<QueryResult>;
    findAll(query?: any): Promise<getAllResult>;
}

import { InventoriesService } from './inventories.service';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';
import { CreateInventoryDto } from './dto/create-inventory.dto';
export declare class InventoriesController {
    private readonly inventoriesService;
    constructor(inventoriesService: InventoriesService);
    create(dto: CreateInventoryDto, req: any, queryShop?: ShopId): Promise<any>;
    findAll(req: any, shop?: ShopId): Promise<getAllResult>;
}

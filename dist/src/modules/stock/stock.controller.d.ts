import { StockService } from './stock.service';
import { CreateStockEntryDto } from './dto/create-stock-entry.dto';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';
export declare class StockController {
    private readonly stockService;
    constructor(stockService: StockService);
    create(dto: CreateStockEntryDto, req: any, queryShop?: ShopId): Promise<any>;
    findAllLevels(req: any, shop?: ShopId): Promise<import("bson").Document[]>;
    getLevelByProduct(productId: string, shop?: ShopId, req?: any): Promise<import("mongodb").WithId<import("bson").Document>>;
    findAllEntries(req: any, shop?: ShopId): Promise<import("bson").Document[]>;
    getStockValue(shop?: ShopId, req?: any): Promise<any>;
}

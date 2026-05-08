import { WithId, Document } from 'mongodb';
import { BaseService } from '@gestion-stock/common/base';
import { SaleRepository } from './repository/sale.repository';
import { StockLevelRepository } from '@gestion-stock-module/stock/repository/stock.repository';
import { MovementRepository } from '@gestion-stock-module/movements/repository/movement.repository';
import { CacheService } from 'src/database/cache.service';
export declare class SalesService extends BaseService {
    private readonly saleRepository;
    private readonly stockLevelRepository;
    private readonly movementRepository;
    private readonly cache;
    constructor(saleRepository: SaleRepository, stockLevelRepository: StockLevelRepository, movementRepository: MovementRepository, cache: CacheService);
    create(dto: any, operatorId?: string): Promise<any>;
    validate(id: string): Promise<import("mongodb").UpdateResult<Document>>;
    findAll(query?: any): Promise<getAllResult>;
    findOne(query: any): Promise<WithId<Document>>;
    update(filter: any, data: any): Promise<QueryResult>;
}

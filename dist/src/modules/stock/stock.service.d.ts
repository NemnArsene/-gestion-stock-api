import { Document, WithId } from 'mongodb';
import { BaseService } from '@gestion-stock/common/base';
import { StockLevelRepository, StockEntryRepository } from './repository/stock.repository';
import { MovementRepository } from '@gestion-stock-module/movements/repository/movement.repository';
import { ProductRepository } from '@gestion-stock-module/products/repository/product.repository';
import { SaleRepository } from '@gestion-stock-module/sales/repository/sale.repository';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';
import { CumpHistoryRepository } from '@gestion-stock-module/products/repository/cump-history.repository';
export declare class StockService extends BaseService {
    private readonly stockEntryRepository;
    private readonly stockLevelRepository;
    private readonly productRepository;
    private readonly movementRepository;
    private readonly saleRepository;
    private readonly cumpHistoryRepository;
    constructor(stockEntryRepository: StockEntryRepository, stockLevelRepository: StockLevelRepository, productRepository: ProductRepository, movementRepository: MovementRepository, saleRepository: SaleRepository, cumpHistoryRepository: CumpHistoryRepository);
    create(dto: any, operatorId?: string): Promise<any>;
    findAllStockLevels(shop: ShopId): Promise<Document[]>;
    getStockByProduct(productId: string, shop: ShopId): Promise<WithId<Document>>;
    findAllStockEntries(shop: ShopId): Promise<Document[]>;
    getTotalStockValue(shop: ShopId): Promise<any>;
}

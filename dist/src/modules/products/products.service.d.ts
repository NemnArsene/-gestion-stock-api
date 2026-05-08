import { Document, WithId } from 'mongodb';
import { BaseService } from '@gestion-stock/common/base';
import { ProductRepository } from './repository/product.repository';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';
import { SaleRepository } from '@gestion-stock-module/sales/repository/sale.repository';
import { CategoryRepository } from '../categories/repository/category.repository';
export declare class ProductsService extends BaseService {
    private readonly productRepository;
    private readonly saleRepository;
    private readonly categoryRepository;
    constructor(productRepository: ProductRepository, saleRepository: SaleRepository, categoryRepository: CategoryRepository);
    create(data: any): Promise<any>;
    findAll(query?: any): Promise<any>;
    findOne(query: any): Promise<WithId<Document>>;
    update(filter: any, data: any): Promise<any>;
    remove(filter: any): Promise<any>;
    getStockAlerts(shop?: ShopId): Promise<Document[]>;
    recalculateAbcClassification(shop: ShopId): Promise<void>;
    importProducts(products: any[]): Promise<{
        imported: number;
        skipped: number;
        errors: string[];
    }>;
}

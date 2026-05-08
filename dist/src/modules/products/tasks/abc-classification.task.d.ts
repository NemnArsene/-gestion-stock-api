import { ProductRepository } from '../repository/product.repository';
import { SaleRepository } from '../../sales/repository/sale.repository';
export declare class ABCClassificationTask {
    private readonly productRepository;
    private readonly saleRepository;
    private readonly logger;
    constructor(productRepository: ProductRepository, saleRepository: SaleRepository);
    handleABCClassification(): Promise<void>;
}

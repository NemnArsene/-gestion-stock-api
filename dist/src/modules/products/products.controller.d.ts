import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';
export declare class ProductsController {
    private readonly productsService;
    constructor(productsService: ProductsService);
    create(dto: CreateProductDto): Promise<any>;
    findAll(req: any, shop?: ShopId): Promise<any>;
    getAlerts(req: any, shop?: ShopId): Promise<import("bson").Document[]>;
    findOne(id: string): Promise<import("mongodb").WithId<import("bson").Document>>;
    update(id: string, dto: Partial<CreateProductDto>): Promise<any>;
    remove(id: string): Promise<any>;
    recalculateAbc(shop: ShopId): Promise<void>;
    importProducts(products: any[]): Promise<{
        imported: number;
        skipped: number;
        errors: string[];
    }>;
}

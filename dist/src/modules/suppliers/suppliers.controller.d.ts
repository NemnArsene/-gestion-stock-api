import { SuppliersService } from './suppliers.service';
import { CreateSupplierDto } from './dto/create-supplier.dto';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';
export declare class SuppliersController {
    private readonly suppliersService;
    constructor(suppliersService: SuppliersService);
    create(dto: CreateSupplierDto, req: any, queryShop?: ShopId): Promise<any>;
    findAll(req: any, shop?: ShopId): Promise<getAllResult>;
    findOne(id: string): Promise<import("mongodb").WithId<import("bson").Document>>;
    update(id: string, dto: Partial<CreateSupplierDto>): Promise<QueryResult>;
    remove(id: string): Promise<QueryResult>;
}

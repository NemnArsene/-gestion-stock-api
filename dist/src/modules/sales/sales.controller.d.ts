import { SalesService } from './sales.service';
import { CreateSaleDto } from './dto/create-sale.dto';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';
export declare class SalesController {
    private readonly salesService;
    constructor(salesService: SalesService);
    create(dto: CreateSaleDto, req: any): Promise<any>;
    findAll(req: any, shop?: ShopId): Promise<getAllResult>;
    findOne(id: string): Promise<import("mongodb").WithId<import("bson").Document>>;
    validate(id: string): Promise<import("mongodb").UpdateResult<import("bson").Document>>;
    update(id: string, dto: Partial<CreateSaleDto>): Promise<QueryResult>;
}

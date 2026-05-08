import { ShopService } from './shops.service';
export declare class ShopsController {
    private readonly shopService;
    constructor(shopService: ShopService);
    create(req: any, createShopDto: any): Promise<QueryResult>;
    findAll(req: any, query: any): Promise<getAllResult>;
    findOne(req: any, id: string): Promise<import("mongodb").WithId<import("bson").Document>>;
    update(req: any, id: string, updateShopDto: any): Promise<QueryResult>;
    remove(req: any, id: string): Promise<QueryResult>;
}

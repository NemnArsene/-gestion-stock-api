import { MovementsService } from './movements.service';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';
export declare class MovementsController {
    private readonly movementsService;
    constructor(movementsService: MovementsService);
    findAll(req: any, shop?: ShopId, from?: string, to?: string): Promise<import("bson").Document[]> | Promise<getAllResult>;
}

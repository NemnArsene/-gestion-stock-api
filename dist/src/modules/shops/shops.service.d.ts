import { BaseService } from '@gestion-stock/common/base';
import { ShopRepository } from './repository/shop.repository';
export declare class ShopService extends BaseService {
    private readonly shopRepository;
    constructor(shopRepository: ShopRepository);
}

import { ShopId } from '@gestion-stock-module/users/entities/user.entity';
export declare const SHOP_KEY = "shop";
export declare const ShopAccess: (...shops: ShopId[]) => import("@nestjs/common").CustomDecorator<string>;

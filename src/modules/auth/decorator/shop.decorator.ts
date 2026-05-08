import { SetMetadata } from '@nestjs/common';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';

export const SHOP_KEY = 'shop';

/** Restricts the route to users belonging to the given shops.
 *  Leave empty to allow any authenticated shop manager / admin.
 */
export const ShopAccess = (...shops: ShopId[]) => SetMetadata(SHOP_KEY, shops);

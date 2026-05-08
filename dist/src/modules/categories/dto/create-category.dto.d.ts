import { ShopId } from '@gestion-stock-module/users/entities/user.entity';
export declare class CreateCategoryDto {
    name: string;
    description?: string;
    shop: ShopId;
}

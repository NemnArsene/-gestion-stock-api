import { ShopId } from '@gestion-stock-module/users/entities/user.entity';
export declare class Category {
    _id?: string;
    name: string;
    description?: string;
    shop: ShopId;
    active: boolean;
    created_at?: number;
    updated_at?: number;
}

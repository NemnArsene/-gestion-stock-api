import { ShopId } from '@gestion-stock-module/users/entities/user.entity';
export declare class Supplier {
    _id?: string;
    name: string;
    contactName?: string;
    phone: string;
    email?: string;
    address?: string;
    shop: ShopId;
    active: boolean;
    created_at?: number;
    updated_at?: number;
}

import { ShopId } from '@gestion-stock-module/users/entities/user.entity';
export declare class CreateSupplierDto {
    name: string;
    contactName?: string;
    phone: string;
    email?: string;
    address?: string;
    shop: ShopId;
}

import { ShopId } from '@gestion-stock-module/users/entities/user.entity';
export declare class CreateProductDto {
    code: string;
    categoryId: string;
    type: string;
    name: string;
    unit: string;
    referencePrice: number;
    minStockAlert: number;
    defaultMargin: number;
    restockLeadTime?: number;
    shop: ShopId;
}

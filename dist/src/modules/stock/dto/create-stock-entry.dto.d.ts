import { ShopId } from '@gestion-stock-module/users/entities/user.entity';
export declare class CreateStockEntryDto {
    date: Date;
    productId: string;
    shop?: ShopId;
    quantityReceived: number;
    unitPurchasePrice: number;
    supplierId?: string;
    deliveryNoteNumber?: string;
    remarks?: string;
}

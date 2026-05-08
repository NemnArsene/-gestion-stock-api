import { ShopId } from '@gestion-stock-module/users/entities/user.entity';
import { PaymentMethod } from '../entities/sale.entity';
export declare class CreateSaleDto {
    date: Date;
    productId: string;
    shop: ShopId;
    quantitySold: number;
    marginApplied: number;
    client?: string;
    paymentMethod: PaymentMethod;
}

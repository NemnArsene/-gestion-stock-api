import { ShopId } from '@gestion-stock-module/users/entities/user.entity';
export type InventoryStatus = 'in_progress' | 'validated';
export declare class PhysicalInventory {
    _id?: string;
    productId: string;
    shop: ShopId;
    theoreticalStock: number;
    physicalStock: number;
    discrepancy: number;
    date: Date;
    userId: string;
    status: InventoryStatus;
    remarks?: string;
    created_at?: number;
}

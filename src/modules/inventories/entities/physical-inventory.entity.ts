import { ShopId } from '@gestion-stock-module/users/entities/user.entity';

export type InventoryStatus = 'in_progress' | 'validated';

export class PhysicalInventory {
  _id?: string;
  productId: string;
  shop: ShopId;
  theoreticalStock: number;            // calculated from movements
  physicalStock: number;               // manually counted
  discrepancy: number;                 // physicalStock - theoreticalStock
  date: Date;
  userId: string;
  status: InventoryStatus;
  remarks?: string;
  created_at?: number;
}

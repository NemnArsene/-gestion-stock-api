import { ShopId } from '@gestion-stock-module/users/entities/user.entity';

export type MovementType = 'IN' | 'OUT' | 'INVENTORY' | 'RETURN';

export class Movement {
  _id?: string;
  date: Date;
  shop: ShopId;
  productId: string;
  type: MovementType;
  quantity: number;
  averageCost: number;
  totalValue: number;                  // quantity × averageCost
  unitSalePrice?: number;
  totalRevenue?: number;               // for OUT movements
  profit?: number;
  profitMarginPct?: number;
  stockBefore: number;
  stockAfter: number;
  operator: string;                    // userId
  remarks?: string;
  sourceId: string;                    // ID of the originating entry or sale
  sourceType: 'stock_entry' | 'sale' | 'inventory';
  deleted: boolean;                    // soft-delete only — never physically removed
  created_at?: number;
}

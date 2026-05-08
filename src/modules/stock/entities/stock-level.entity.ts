import { ShopId } from '@gestion-stock-module/users/entities/user.entity';

export class StockLevel {
  _id?: string;
  productId: string;
  shop: ShopId;
  quantity: number;                   // current stock quantity
  averageCost: number;                // CUMP — Weighted Average Cost
  stockValue: number;                 // quantity × averageCost
  avgDailySales: number;              // auto-computed from last 30d
  estimatedStockoutDate?: Date;       // today + (quantity / avgDailySales)
  lastUpdated: Date;
}

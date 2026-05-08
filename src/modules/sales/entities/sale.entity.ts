import { ShopId } from '@gestion-stock-module/users/entities/user.entity';

export type PaymentMethod = 'cash' | 'mobile_money' | 'credit';

export class Sale {
  _id?: string;
  date: Date;
  productId: string;
  shop: ShopId;
  quantitySold: number;
  averageCostUnit: number;             // CUMP au moment de la vente
  marginApplied: number;               // e.g. 0.20 = 20%
  unitSalePrice: number;               // averageCostUnit × (1 + marginApplied)
  totalRevenue: number;                // unitSalePrice × quantitySold
  totalCost: number;                   // averageCostUnit × quantitySold
  grossProfit: number;                 // totalRevenue - totalCost
  profitMarginPct: number;             // grossProfit / totalRevenue
  remainingStock: number;              // stock after sale
  client?: string;
  paymentMethod: PaymentMethod;
  validated: boolean;                  // true = locked, cannot be modified
  operator: string;                    // userId
  created_at?: number;
}

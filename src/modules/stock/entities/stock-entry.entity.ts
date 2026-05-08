import { ShopId } from '@gestion-stock-module/users/entities/user.entity';

export class StockEntry {
  _id?: string;
  date: Date;
  productId: string;
  shop: ShopId;
  quantityReceived: number;
  unitPurchasePrice: number;           // prix achat unitaire
  supplierId?: string;
  deliveryNoteNumber?: string;         // N° bon de livraison
  stockBefore: number;
  averageCostBefore: number;           // CUMP avant
  newStock: number;                    // stockBefore + quantityReceived
  newAverageCost: number;              // CUMP calculé
  stockValue: number;                  // newStock × newAverageCost
  operator: string;                    // userId
  remarks?: string;
  created_at?: number;
}

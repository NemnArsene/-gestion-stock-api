import { ShopId } from '@gestion-stock-module/users/entities/user.entity';

export type AbcClassification = 'A' | 'B' | 'C';

export class Product {
  _id?: string;
  code: string;                       // e.g. E001
  categoryId: string;                 // ID from categories collection
  type: string;                       // e.g. Audiovisuel
  name: string;                       // e.g. TV Smart 32 pouces
  unit: string;                       // e.g. Unité, Carton
  referencePrice: number;             // reference purchase price (FCFA)
  minStockAlert: number;              // low stock threshold
  defaultMargin: number;              // e.g. 0.18 = 18%
  restockLeadTime: number;            // days needed to restock (default 7)
  abcClass: AbcClassification;        // auto-computed from last 30d sales
  shop: ShopId;
  image?: string; // Base64 or Cloudinary URL
  active: boolean;
  created_at?: number;
  updated_at?: number;
}

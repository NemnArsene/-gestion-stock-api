import { ObjectId } from 'mongodb';

/**
 * Entité pour l'historique du CUMP — §1.2 de l'audit.
 * Permet de tracer l'évolution du coût moyen pondéré pour chaque produit.
 */
export interface CumpHistory {
  _id?: ObjectId;
  productId: ObjectId | string;
  previousCump: number;
  newCump: number;
  quantityAdded: number;
  purchasePrice: number;
  totalQuantityAfter: number;
  reason: 'PURCHASE' | 'CORRECTION' | 'INITIALIZATION';
  operatorId: ObjectId | string;
  created_at: number;
}

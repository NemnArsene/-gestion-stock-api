import { ObjectId } from 'mongodb';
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

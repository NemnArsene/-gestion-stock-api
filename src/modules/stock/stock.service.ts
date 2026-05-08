import { Injectable, NotFoundException } from '@nestjs/common';
import { Document, WithId } from 'mongodb';
import { BaseService } from '@gestion-stock/common/base';
import {
  StockLevelRepository,
  StockEntryRepository,
} from './repository/stock.repository';
import { MovementRepository } from '@gestion-stock-module/movements/repository/movement.repository';
import { ProductRepository } from '@gestion-stock-module/products/repository/product.repository';
import { SaleRepository } from '@gestion-stock-module/sales/repository/sale.repository';
import { CreateStockEntryDto } from './dto/create-stock-entry.dto';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';
import { CumpHistoryRepository } from '@gestion-stock-module/products/repository/cump-history.repository';
import config from 'convict-config';

@Injectable()
export class StockService extends BaseService {
  constructor(
    private readonly stockEntryRepository: StockEntryRepository,
    private readonly stockLevelRepository: StockLevelRepository,
    private readonly productRepository: ProductRepository,
    private readonly movementRepository: MovementRepository,
    private readonly saleRepository: SaleRepository,
    private readonly cumpHistoryRepository: CumpHistoryRepository,
  ) {
    super(stockEntryRepository as any);
  }

  async create(dto: any, operatorId?: string): Promise<any> {
    this.logger.log(`Création d'une entrée de stock pour le produit [${dto.productId}] dans la boutique [${dto.shop}]`);

    try {
      // ─── ÉTAPE 1 : Lecture du stock actuel (pour le journal) ──────────────
      const current = await this.stockLevelRepository.findByProduct(dto.productId, dto.shop);
      const stockBefore = current?.quantity ?? 0;

      // ─── ÉTAPE 2 : Incrément atomique + recalcul CUMP ─────────────────────
      const isCumpActive = config.get('features.activeCump');
      let updatedLevel;
      
      if (isCumpActive) {
        // Recalcul CUMP atomique §3.1
        updatedLevel = await this.stockLevelRepository.atomicIncrementWithCump(
          dto.productId,
          dto.shop,
          dto.quantityReceived,
          dto.unitPurchasePrice,
        );
      } else {
        // Simple incrément si CUMP désactivé
        const collection = await this.stockLevelRepository.getCollection();
        updatedLevel = await collection.findOneAndUpdate(
          { productId: dto.productId, shop: dto.shop },
          { $inc: { quantity: dto.quantityReceived }, $set: { lastUpdated: new Date() } },
          { returnDocument: 'after', upsert: true }
        );
      }

      const newStock = (updatedLevel as any)?.quantity ?? (stockBefore + dto.quantityReceived);
      const newAverageCost = isCumpActive 
        ? ((updatedLevel as any)?.averageCost ?? dto.unitPurchasePrice)
        : (current?.averageCost ?? dto.unitPurchasePrice);
      
      const stockValue = Math.round(newStock * newAverageCost);

      // Historisation du CUMP — §1.2 de l'audit
      if (isCumpActive && (updatedLevel as any)?.averageCost !== current?.averageCost) {
        await this.cumpHistoryRepository.create({
          productId: dto.productId,
          previousCump: current?.averageCost ?? 0,
          newCump: (updatedLevel as any)?.averageCost,
          quantityAdded: dto.quantityReceived,
          purchasePrice: dto.unitPurchasePrice,
          totalQuantityAfter: newStock,
          reason: 'PURCHASE',
          operatorId: operatorId,
          created_at: Date.now(),
        });
      }

      // Mettre à jour la valeur du stock maintenant qu'on a les nouvelles valeurs
      await this.stockLevelRepository.update(
        { productId: dto.productId, shop: dto.shop },
        { stockValue },
      );

      // ─── ÉTAPE 3 : Enregistrement de l'entrée ─────────────────────────────
      const response = await super.create({
        ...dto,
        stockBefore,
        averageCostBefore: current?.averageCost ?? dto.unitPurchasePrice,
        newStock,
        newAverageCost: Math.round(newAverageCost),
        stockValue,
        operator: operatorId,
        created_at: Date.now(),
      });

      const entryId = response.data;
      if (!entryId) {
        throw new Error("Erreur lors de la récupération de l'ID de l'entrée créée");
      }

      // ─── ÉTAPE 4 : Calcul de la date de rupture estimée ───────────────────
      const avgDailySales = await this.saleRepository.getAvgDailySalesByProduct(
        dto.productId, dto.shop,
      );
      const estimatedStockoutDate = avgDailySales > 0
        ? new Date(Date.now() + (newStock / avgDailySales) * 86400000)
        : null;

      await this.stockLevelRepository.update(
        { productId: dto.productId, shop: dto.shop },
        { avgDailySales, estimatedStockoutDate },
      );

      // ─── ÉTAPE 5 : Journal de mouvement immuable ──────────────────────────
      await this.movementRepository.create({
        date: dto.date || new Date(),
        shop: dto.shop,
        productId: dto.productId,
        type: 'IN',
        quantity: dto.quantityReceived,
        averageCost: Math.round(newAverageCost),
        totalValue: Math.round(dto.quantityReceived * dto.unitPurchasePrice),
        stockBefore,
        stockAfter: newStock,
        operator: operatorId,
        remarks: dto.remarks,
        sourceId: entryId.toString(),
        sourceType: 'stock_entry',
        deleted: false,
        created_at: Date.now(),
      });

      this.logger.log(`✅ Entrée de stock enregistrée avec succès: ID ${entryId}`);
      return response;
    } catch (error) {
      this.logger.error(`❌ Erreur lors de l'enregistrement de l'entrée: ${error.message}`, error.stack);
      throw error;
    }
  }

  async findAllStockLevels(shop: ShopId) {
    return this.stockLevelRepository.findByShop(shop);
  }

  async getStockByProduct(productId: string, shop: ShopId) {
    return this.stockLevelRepository.findByProduct(productId, shop);
  }

  async findAllStockEntries(shop: ShopId) {
    return this.stockEntryRepository.findByShop(shop);
  }

  async getTotalStockValue(shop: ShopId) {
    const levels = await this.stockLevelRepository.findByShop(shop);
    return levels.reduce((sum: number, l: any) => sum + (l.stockValue ?? 0), 0);
  }
}

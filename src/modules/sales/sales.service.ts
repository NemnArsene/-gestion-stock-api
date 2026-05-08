import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { WithId, Document } from 'mongodb';
import { BaseService } from '@gestion-stock/common/base';
import { SaleRepository } from './repository/sale.repository';
import { StockLevelRepository } from '@gestion-stock-module/stock/repository/stock.repository';
import { MovementRepository } from '@gestion-stock-module/movements/repository/movement.repository';
import { CacheService } from 'src/database/cache.service';

@Injectable()
export class SalesService extends BaseService {
  constructor(
    private readonly saleRepository: SaleRepository,
    private readonly stockLevelRepository: StockLevelRepository,
    private readonly movementRepository: MovementRepository,
    private readonly cache: CacheService,
  ) {
    super(saleRepository as any);
  }

  async create(dto: any, operatorId?: string): Promise<any> {
    // ─── ÉTAPE 1 : Décrémentation atomique du stock ───────────────────────────
    // §3.2 — Prévient le stock négatif sans race condition.
    // Si le stock est insuffisant, findOneAndUpdate retourne null.
    const stockBefore = await this.stockLevelRepository.atomicDecrementStock(
      dto.productId,
      dto.shop,
      dto.quantitySold,
    );

    if (!stockBefore) {
      throw new ConflictException(
        `Stock insuffisant. Impossible de vendre ${dto.quantitySold} unité(s) du produit ${dto.productId}.`,
      );
    }

    // ─── ÉTAPE 2 : Calculs financiers sur base du stock AVANT décrémentation ──
    const averageCostUnit = (stockBefore as any).averageCost ?? 0;
    const quantityBefore = (stockBefore as any).quantity ?? 0;
    const remainingStock = quantityBefore - dto.quantitySold;

    const unitSalePrice = Math.round(averageCostUnit * (1 + Number(dto.marginApplied)));
    const totalRevenue = unitSalePrice * dto.quantitySold;
    const totalCost = averageCostUnit * dto.quantitySold;
    const grossProfit = totalRevenue - totalCost;

    // ─── ÉTAPE 3 : Enregistrement de la vente ─────────────────────────────────
    const response = await super.create({
      ...dto,
      operator: operatorId || dto.operator,
      averageCostUnit,
      unitSalePrice,
      totalRevenue,
      totalCost,
      grossProfit,
      profitMarginPct: totalRevenue > 0 ? grossProfit / totalRevenue : 0,
      remainingStock,
      validated: false,
      created_at: Date.now(),
    });

    const saleId = response.data;

    // ─── ÉTAPE 4 : Mise à jour de la valeur du stock ──────────────────────────
    await this.stockLevelRepository.update(
      { productId: dto.productId, shop: dto.shop },
      {
        stockValue: remainingStock * averageCostUnit,
        lastUpdated: new Date(),
      },
    );

    // ─── ÉTAPE 5 : Journal de mouvement immuable ──────────────────────────────
    await this.movementRepository.create({
      date: dto.date || new Date(),
      shop: dto.shop,
      productId: dto.productId,
      type: 'OUT',
      quantity: dto.quantitySold,
      averageCost: averageCostUnit,
      totalValue: dto.quantitySold * unitSalePrice,
      stockBefore: quantityBefore,
      stockAfter: remainingStock,
      operator: operatorId || dto.operator,
      sourceId: saleId?.toString(),
      sourceType: 'sale',
      deleted: false,
      created_at: Date.now(),
    });

    // Invalidation du cache dashboard — §6.1 de l'audit
    // On invalide tout le dashboard car une vente impacte les KPIs globaux et boutiques
    await this.cache.delPattern('dashboard:*');

    return response;
  }

  async validate(id: string) {
    const sale = await this.saleRepository.findOne({ filter: { _id: id } });
    if (!sale) throw new NotFoundException('Sale not found');
    if (sale.validated) throw new ForbiddenException('Sale is already validated and locked');
    return this.saleRepository.update({ _id: id }, { validated: true });
  }

  async findAll(query?: any): Promise<getAllResult> {
    return super.findAll(query);
  }

  async findOne(query: any): Promise<WithId<Document>> {
    return super.findOne(query);
  }

  async update(filter: any, data: any): Promise<QueryResult> {
    const sale = await this.findOne({ filter });
    if ((sale as any).validated) {
      throw new ForbiddenException('Cannot modify a validated sale');
    }
    return super.update(filter, data);
  }
}

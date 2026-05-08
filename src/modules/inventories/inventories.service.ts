import { Injectable, NotFoundException } from '@nestjs/common';
import { Document, WithId } from 'mongodb';
import { BaseService } from '@gestion-stock/common/base';
import { InventoryRepository } from './repository/inventory.repository';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';
import { StockLevelRepository } from '@gestion-stock-module/stock/repository/stock.repository';
import { MovementRepository } from '@gestion-stock-module/movements/repository/movement.repository';
import { CreateInventoryDto } from './dto/create-inventory.dto';

@Injectable()
export class InventoriesService extends BaseService {
  constructor(
    private readonly inventoryRepository: InventoryRepository,
    private readonly stockLevelRepository: StockLevelRepository,
    private readonly movementRepository: MovementRepository,
  ) {
    super(inventoryRepository as any);
  }

  async create(dto: any, shop?: ShopId, userId?: string): Promise<QueryResult> {
    const productId = dto.productId;
    const physicalStock = dto.physicalStock;
    const resolvedShop = shop || dto.shop;
    const resolvedUserId = userId || dto.userId;
    
    const stockLevel = await this.stockLevelRepository.findByProduct(productId, resolvedShop);
    const theoreticalStock = stockLevel?.quantity ?? 0;
    const discrepancy = physicalStock - theoreticalStock;

    const response = await super.create({
      productId,
      shop: resolvedShop,
      theoreticalStock,
      physicalStock,
      discrepancy,
      date: new Date(),
      userId: resolvedUserId,
      status: 'validated',
      created_at: Date.now(),
    });

    const inventoryId = response.data;

    // If there's an inventory adjustment, we should update the stock level and record a movement
    if (discrepancy !== 0) {
      await this.stockLevelRepository.update(
        { productId, shop: resolvedShop },
        { 
          quantity: physicalStock, 
          stockValue: physicalStock * (stockLevel?.averageCost ?? 0),
          lastUpdated: new Date() 
        }
      );

      await this.movementRepository.create({
        date: new Date(),
        shop: resolvedShop,
        productId,
        type: 'INVENTORY',
        quantity: Math.abs(discrepancy),
        averageCost: stockLevel?.averageCost ?? 0,
        totalValue: Math.abs(discrepancy) * (stockLevel?.averageCost ?? 0),
        stockBefore: theoreticalStock,
        stockAfter: physicalStock,
        operator: resolvedUserId,
        remarks: `Inventory adjustment. Discrepancy: ${discrepancy}`,
        sourceId: inventoryId.toString(),
        sourceType: 'inventory',
        deleted: false,
        created_at: Date.now(),
      });
    }

    return response;
  }

  async findAll(query?: any): Promise<getAllResult> {
    return super.findAll(query);
  }
}

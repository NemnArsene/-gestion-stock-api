"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InventoriesService = void 0;
const common_1 = require("@nestjs/common");
const base_1 = require("../../common/base");
const inventory_repository_1 = require("./repository/inventory.repository");
const stock_repository_1 = require("../stock/repository/stock.repository");
const movement_repository_1 = require("../movements/repository/movement.repository");
let InventoriesService = class InventoriesService extends base_1.BaseService {
    constructor(inventoryRepository, stockLevelRepository, movementRepository) {
        super(inventoryRepository);
        this.inventoryRepository = inventoryRepository;
        this.stockLevelRepository = stockLevelRepository;
        this.movementRepository = movementRepository;
    }
    async create(dto, shop, userId) {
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
        if (discrepancy !== 0) {
            await this.stockLevelRepository.update({ productId, shop: resolvedShop }, {
                quantity: physicalStock,
                stockValue: physicalStock * (stockLevel?.averageCost ?? 0),
                lastUpdated: new Date()
            });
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
    async findAll(query) {
        return super.findAll(query);
    }
};
exports.InventoriesService = InventoriesService;
exports.InventoriesService = InventoriesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [inventory_repository_1.InventoryRepository,
        stock_repository_1.StockLevelRepository,
        movement_repository_1.MovementRepository])
], InventoriesService);
//# sourceMappingURL=inventories.service.js.map
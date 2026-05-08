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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StockService = void 0;
const common_1 = require("@nestjs/common");
const base_1 = require("../../common/base");
const stock_repository_1 = require("./repository/stock.repository");
const movement_repository_1 = require("../movements/repository/movement.repository");
const product_repository_1 = require("../products/repository/product.repository");
const sale_repository_1 = require("../sales/repository/sale.repository");
const cump_history_repository_1 = require("../products/repository/cump-history.repository");
const convict_config_1 = __importDefault(require("../../../convict-config"));
let StockService = class StockService extends base_1.BaseService {
    constructor(stockEntryRepository, stockLevelRepository, productRepository, movementRepository, saleRepository, cumpHistoryRepository) {
        super(stockEntryRepository);
        this.stockEntryRepository = stockEntryRepository;
        this.stockLevelRepository = stockLevelRepository;
        this.productRepository = productRepository;
        this.movementRepository = movementRepository;
        this.saleRepository = saleRepository;
        this.cumpHistoryRepository = cumpHistoryRepository;
    }
    async create(dto, operatorId) {
        this.logger.log(`Création d'une entrée de stock pour le produit [${dto.productId}] dans la boutique [${dto.shop}]`);
        try {
            const current = await this.stockLevelRepository.findByProduct(dto.productId, dto.shop);
            const stockBefore = current?.quantity ?? 0;
            const isCumpActive = convict_config_1.default.get('features.activeCump');
            let updatedLevel;
            if (isCumpActive) {
                updatedLevel = await this.stockLevelRepository.atomicIncrementWithCump(dto.productId, dto.shop, dto.quantityReceived, dto.unitPurchasePrice);
            }
            else {
                const collection = await this.stockLevelRepository.getCollection();
                updatedLevel = await collection.findOneAndUpdate({ productId: dto.productId, shop: dto.shop }, { $inc: { quantity: dto.quantityReceived }, $set: { lastUpdated: new Date() } }, { returnDocument: 'after', upsert: true });
            }
            const newStock = updatedLevel?.quantity ?? (stockBefore + dto.quantityReceived);
            const newAverageCost = isCumpActive
                ? (updatedLevel?.averageCost ?? dto.unitPurchasePrice)
                : (current?.averageCost ?? dto.unitPurchasePrice);
            const stockValue = Math.round(newStock * newAverageCost);
            if (isCumpActive && updatedLevel?.averageCost !== current?.averageCost) {
                await this.cumpHistoryRepository.create({
                    productId: dto.productId,
                    previousCump: current?.averageCost ?? 0,
                    newCump: updatedLevel?.averageCost,
                    quantityAdded: dto.quantityReceived,
                    purchasePrice: dto.unitPurchasePrice,
                    totalQuantityAfter: newStock,
                    reason: 'PURCHASE',
                    operatorId: operatorId,
                    created_at: Date.now(),
                });
            }
            await this.stockLevelRepository.update({ productId: dto.productId, shop: dto.shop }, { stockValue });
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
            const avgDailySales = await this.saleRepository.getAvgDailySalesByProduct(dto.productId, dto.shop);
            const estimatedStockoutDate = avgDailySales > 0
                ? new Date(Date.now() + (newStock / avgDailySales) * 86400000)
                : null;
            await this.stockLevelRepository.update({ productId: dto.productId, shop: dto.shop }, { avgDailySales, estimatedStockoutDate });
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
        }
        catch (error) {
            this.logger.error(`❌ Erreur lors de l'enregistrement de l'entrée: ${error.message}`, error.stack);
            throw error;
        }
    }
    async findAllStockLevels(shop) {
        return this.stockLevelRepository.findByShop(shop);
    }
    async getStockByProduct(productId, shop) {
        return this.stockLevelRepository.findByProduct(productId, shop);
    }
    async findAllStockEntries(shop) {
        return this.stockEntryRepository.findByShop(shop);
    }
    async getTotalStockValue(shop) {
        const levels = await this.stockLevelRepository.findByShop(shop);
        return levels.reduce((sum, l) => sum + (l.stockValue ?? 0), 0);
    }
};
exports.StockService = StockService;
exports.StockService = StockService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [stock_repository_1.StockEntryRepository,
        stock_repository_1.StockLevelRepository,
        product_repository_1.ProductRepository,
        movement_repository_1.MovementRepository,
        sale_repository_1.SaleRepository,
        cump_history_repository_1.CumpHistoryRepository])
], StockService);
//# sourceMappingURL=stock.service.js.map
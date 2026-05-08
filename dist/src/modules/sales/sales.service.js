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
exports.SalesService = void 0;
const common_1 = require("@nestjs/common");
const base_1 = require("../../common/base");
const sale_repository_1 = require("./repository/sale.repository");
const stock_repository_1 = require("../stock/repository/stock.repository");
const movement_repository_1 = require("../movements/repository/movement.repository");
const cache_service_1 = require("../../database/cache.service");
let SalesService = class SalesService extends base_1.BaseService {
    constructor(saleRepository, stockLevelRepository, movementRepository, cache) {
        super(saleRepository);
        this.saleRepository = saleRepository;
        this.stockLevelRepository = stockLevelRepository;
        this.movementRepository = movementRepository;
        this.cache = cache;
    }
    async create(dto, operatorId) {
        const stockBefore = await this.stockLevelRepository.atomicDecrementStock(dto.productId, dto.shop, dto.quantitySold);
        if (!stockBefore) {
            throw new common_1.ConflictException(`Stock insuffisant. Impossible de vendre ${dto.quantitySold} unité(s) du produit ${dto.productId}.`);
        }
        const averageCostUnit = stockBefore.averageCost ?? 0;
        const quantityBefore = stockBefore.quantity ?? 0;
        const remainingStock = quantityBefore - dto.quantitySold;
        const unitSalePrice = Math.round(averageCostUnit * (1 + Number(dto.marginApplied)));
        const totalRevenue = unitSalePrice * dto.quantitySold;
        const totalCost = averageCostUnit * dto.quantitySold;
        const grossProfit = totalRevenue - totalCost;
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
        await this.stockLevelRepository.update({ productId: dto.productId, shop: dto.shop }, {
            stockValue: remainingStock * averageCostUnit,
            lastUpdated: new Date(),
        });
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
        await this.cache.delPattern('dashboard:*');
        return response;
    }
    async validate(id) {
        const sale = await this.saleRepository.findOne({ filter: { _id: id } });
        if (!sale)
            throw new common_1.NotFoundException('Sale not found');
        if (sale.validated)
            throw new common_1.ForbiddenException('Sale is already validated and locked');
        return this.saleRepository.update({ _id: id }, { validated: true });
    }
    async findAll(query) {
        return super.findAll(query);
    }
    async findOne(query) {
        return super.findOne(query);
    }
    async update(filter, data) {
        const sale = await this.findOne({ filter });
        if (sale.validated) {
            throw new common_1.ForbiddenException('Cannot modify a validated sale');
        }
        return super.update(filter, data);
    }
};
exports.SalesService = SalesService;
exports.SalesService = SalesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [sale_repository_1.SaleRepository,
        stock_repository_1.StockLevelRepository,
        movement_repository_1.MovementRepository,
        cache_service_1.CacheService])
], SalesService);
//# sourceMappingURL=sales.service.js.map
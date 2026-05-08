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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StockController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const guard_1 = require("../auth/guard");
const shop_guard_1 = require("../auth/guard/shop.guard");
const stock_service_1 = require("./stock.service");
const create_stock_entry_dto_1 = require("./dto/create-stock-entry.dto");
let StockController = class StockController {
    constructor(stockService) {
        this.stockService = stockService;
    }
    async create(dto, req, queryShop) {
        const user = req.user;
        const shop = dto.shop || queryShop || user.shop;
        if (user.category === 300 && !shop) {
            const results = [];
            const shops = ['TRADEX', 'SHELL'];
            for (const s of shops) {
                results.push(await this.stockService.create({ ...dto, shop: s }, user._id));
            }
            return results[0];
        }
        return this.stockService.create({ ...dto, shop }, user._id);
    }
    findAllLevels(req, shop) {
        const resolvedShop = req.user.category === 300 ? shop : req.user.shop;
        return this.stockService.findAllStockLevels(resolvedShop);
    }
    getLevelByProduct(productId, shop, req) {
        const resolvedShop = req.user?.category === 300 ? shop : req.user?.shop;
        return this.stockService.getStockByProduct(productId, resolvedShop ?? null);
    }
    findAllEntries(req, shop) {
        const resolvedShop = req.user.category === 300 ? shop : req.user.shop;
        return this.stockService.findAllStockEntries(resolvedShop);
    }
    getStockValue(shop, req) {
        const resolvedShop = req.user.category === 300 ? shop : req.user.shop;
        return this.stockService.getTotalStockValue(resolvedShop ?? null);
    }
};
exports.StockController = StockController;
__decorate([
    (0, common_1.Post)('entries'),
    (0, swagger_1.ApiOperation)({ summary: 'Enregistrer une entrée de stock (réception marchandise)' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __param(2, (0, common_1.Query)('shop')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_stock_entry_dto_1.CreateStockEntryDto, Object, String]),
    __metadata("design:returntype", Promise)
], StockController.prototype, "create", null);
__decorate([
    (0, common_1.Get)('levels'),
    (0, swagger_1.ApiOperation)({ summary: 'Lister les niveaux de stock par boutique' }),
    (0, swagger_1.ApiQuery)({ name: 'shop', enum: ['TRADEX', 'SHELL'], required: false }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)('shop')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], StockController.prototype, "findAllLevels", null);
__decorate([
    (0, common_1.Get)('levels/:productId'),
    (0, swagger_1.ApiOperation)({ summary: 'Stock actuel d\'un produit' }),
    (0, swagger_1.ApiQuery)({ name: 'shop', enum: ['TRADEX', 'SHELL'] }),
    __param(0, (0, common_1.Param)('productId')),
    __param(1, (0, common_1.Query)('shop')),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", void 0)
], StockController.prototype, "getLevelByProduct", null);
__decorate([
    (0, common_1.Get)('entries'),
    (0, swagger_1.ApiOperation)({ summary: 'Historique des entrées de stock' }),
    (0, swagger_1.ApiQuery)({ name: 'shop', enum: ['TRADEX', 'SHELL'], required: false }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)('shop')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], StockController.prototype, "findAllEntries", null);
__decorate([
    (0, common_1.Get)('value'),
    (0, swagger_1.ApiOperation)({ summary: 'Valeur totale du stock (CUMP)' }),
    (0, swagger_1.ApiQuery)({ name: 'shop', enum: ['TRADEX', 'SHELL'], required: false }),
    __param(0, (0, common_1.Query)('shop')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], StockController.prototype, "getStockValue", null);
exports.StockController = StockController = __decorate([
    (0, swagger_1.ApiTags)('Stock'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(guard_1.JwtGuard, shop_guard_1.ShopGuard),
    (0, common_1.Controller)('stock'),
    __metadata("design:paramtypes", [stock_service_1.StockService])
], StockController);
//# sourceMappingURL=stock.controller.js.map
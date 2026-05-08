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
exports.ReportingController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const guard_1 = require("../auth/guard");
const shop_guard_1 = require("../auth/guard/shop.guard");
const reporting_service_1 = require("./reporting.service");
let ReportingController = class ReportingController {
    constructor(reportingService) {
        this.reportingService = reportingService;
    }
    getDashboard(req) {
        const shop = req.user.category === 300 ? null : req.user.shop;
        return this.reportingService.getDashboard(shop);
    }
    getComparison(from, to) {
        return this.reportingService.getComparison(new Date(from), new Date(to));
    }
    getTopProducts(req, shop, limit = 10, days = 30) {
        const resolvedShop = req.user.category === 300 ? shop : req.user.shop;
        return this.reportingService.getTopProducts(resolvedShop ?? null, +limit, +days);
    }
    getStockoutForecast(req, shop) {
        const resolvedShop = req.user.category === 300 ? shop : req.user.shop;
        return this.reportingService.getStockoutForecast(resolvedShop ?? null);
    }
    getRevenueTrend(req, shop, days = 30) {
        const resolvedShop = req.user.category === 300 ? shop : req.user.shop;
        return this.reportingService.getRevenueTrend(resolvedShop ?? null, +days);
    }
    getSalesByAgent(req, shop) {
        const resolvedShop = req.user.category === 300 ? shop : req.user.shop;
        return this.reportingService.getSalesByOperator(resolvedShop ?? null);
    }
};
exports.ReportingController = ReportingController;
__decorate([
    (0, common_1.Get)('dashboard'),
    (0, swagger_1.ApiOperation)({ summary: 'KPIs dashboard (admin = consolidé, gérant = sa boutique)' }),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ReportingController.prototype, "getDashboard", null);
__decorate([
    (0, common_1.Get)('comparison'),
    (0, swagger_1.ApiOperation)({ summary: 'Comparatif TRADEX vs SHELL (admin uniquement)' }),
    (0, swagger_1.ApiQuery)({ name: 'from', type: String, example: '2026-01-01' }),
    (0, swagger_1.ApiQuery)({ name: 'to', type: String, example: '2026-05-31' }),
    __param(0, (0, common_1.Query)('from')),
    __param(1, (0, common_1.Query)('to')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], ReportingController.prototype, "getComparison", null);
__decorate([
    (0, common_1.Get)('top-products'),
    (0, swagger_1.ApiOperation)({ summary: 'Top produits par CA (Pareto 80/20)' }),
    (0, swagger_1.ApiQuery)({ name: 'shop', enum: ['TRADEX', 'SHELL'], required: false }),
    (0, swagger_1.ApiQuery)({ name: 'limit', type: Number, required: false }),
    (0, swagger_1.ApiQuery)({ name: 'days', type: Number, required: false }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)('shop')),
    __param(2, (0, common_1.Query)('limit')),
    __param(3, (0, common_1.Query)('days')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object, Object]),
    __metadata("design:returntype", void 0)
], ReportingController.prototype, "getTopProducts", null);
__decorate([
    (0, common_1.Get)('stockout-forecast'),
    (0, swagger_1.ApiOperation)({ summary: 'Prévisions de rupture de stock' }),
    (0, swagger_1.ApiQuery)({ name: 'shop', enum: ['TRADEX', 'SHELL'], required: false }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)('shop')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ReportingController.prototype, "getStockoutForecast", null);
__decorate([
    (0, common_1.Get)('revenue-trend'),
    (0, swagger_1.ApiOperation)({ summary: 'Tendance CA sur les N derniers jours' }),
    (0, swagger_1.ApiQuery)({ name: 'shop', enum: ['TRADEX', 'SHELL'], required: false }),
    (0, swagger_1.ApiQuery)({ name: 'days', type: Number, required: false }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)('shop')),
    __param(2, (0, common_1.Query)('days')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], ReportingController.prototype, "getRevenueTrend", null);
__decorate([
    (0, common_1.Get)('sales-by-agent'),
    (0, swagger_1.ApiOperation)({ summary: 'Ventes par agent (30 derniers jours)' }),
    (0, swagger_1.ApiQuery)({ name: 'shop', enum: ['TRADEX', 'SHELL'], required: false }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)('shop')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ReportingController.prototype, "getSalesByAgent", null);
exports.ReportingController = ReportingController = __decorate([
    (0, swagger_1.ApiTags)('Reporting & Dashboard'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(guard_1.JwtGuard, shop_guard_1.ShopGuard),
    (0, common_1.Controller)('reporting'),
    __metadata("design:paramtypes", [reporting_service_1.ReportingService])
], ReportingController);
//# sourceMappingURL=reporting.controller.js.map
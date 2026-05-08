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
exports.ReportingService = void 0;
const common_1 = require("@nestjs/common");
const base_1 = require("../../common/base");
const sale_repository_1 = require("../sales/repository/sale.repository");
const stock_repository_1 = require("../stock/repository/stock.repository");
const product_repository_1 = require("../products/repository/product.repository");
const cache_service_1 = require("../../database/cache.service");
let ReportingService = class ReportingService extends base_1.BaseService {
    constructor(saleRepository, stockLevelRepository, productRepository, cache) {
        super(saleRepository);
        this.saleRepository = saleRepository;
        this.stockLevelRepository = stockLevelRepository;
        this.productRepository = productRepository;
        this.cache = cache;
    }
    async getDashboard(shop) {
        const cacheKey = `dashboard:${shop || 'global'}`;
        const cachedData = await this.cache.get(cacheKey);
        if (cachedData)
            return cachedData;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
        const [todayStats, monthStats, stockAlerts] = await Promise.all([
            this.saleRepository.getRevenueSince(shop, today),
            this.saleRepository.getRevenueSince(shop, monthStart),
            this.productRepository.findAlerts(shop),
        ]);
        const stockLevels = shop
            ? await this.stockLevelRepository.findByShop(shop)
            : await this.stockLevelRepository.findAll({ filter: {} });
        const totalStockValue = stockLevels.reduce((s, l) => s + (l.stockValue ?? 0), 0);
        const criticalAlerts = stockAlerts.filter((p) => p.currentStock <= 0);
        const warningAlerts = stockAlerts.filter((p) => p.currentStock > 0 && p.currentStock < p.minStockAlert);
        const result = {
            today: todayStats[0] ?? { totalRevenue: 0, totalProfit: 0, totalTransactions: 0 },
            month: monthStats[0] ?? { totalRevenue: 0, totalProfit: 0, avgMargin: 0 },
            stock: {
                totalValue: totalStockValue,
                outOfStock: criticalAlerts.length,
                lowStock: warningAlerts.length,
                alerts: [...criticalAlerts, ...warningAlerts],
            },
        };
        await this.cache.set(cacheKey, result, 300);
        return result;
    }
    async getComparison(from, to) {
        const [tradex, shell] = await Promise.all([
            this.getShopSummary('TRADEX', from, to),
            this.getShopSummary('SHELL', from, to),
        ]);
        return {
            period: { from, to },
            tradex,
            shell,
            combined: {
                totalRevenue: (tradex.totalRevenue ?? 0) + (shell.totalRevenue ?? 0),
                totalProfit: (tradex.totalProfit ?? 0) + (shell.totalProfit ?? 0),
                totalTransactions: (tradex.totalTransactions ?? 0) + (shell.totalTransactions ?? 0),
            },
        };
    }
    async getShopSummary(shop, from, to) {
        const [stats, topProducts, salesByAgent, stockValue] = await Promise.all([
            this.saleRepository.getRevenueSince(shop, from),
            this.saleRepository.getTopProducts(shop, 5, from),
            this.saleRepository.getSalesByOperator(shop, from),
            this.getTotalStockValue(shop),
        ]);
        return {
            shop,
            ...(stats[0] ?? { totalRevenue: 0, totalProfit: 0, totalTransactions: 0 }),
            totalStockValue: stockValue,
            topProducts,
            salesByAgent,
        };
    }
    async getTopProducts(shop, limit = 10, days = 30) {
        const since = new Date();
        since.setDate(since.getDate() - days);
        return this.saleRepository.getTopProducts(shop, limit, since);
    }
    async getSalesByOperator(shop) {
        const since = new Date();
        since.setDate(since.getDate() - 30);
        return this.saleRepository.getSalesByOperator(shop, since);
    }
    async getStockoutForecast(shop) {
        const now = new Date();
        const levels = shop
            ? await this.stockLevelRepository.findByShop(shop)
            : await this.stockLevelRepository.findAll({ filter: {} });
        return levels
            .filter((l) => l.estimatedStockoutDate && new Date(l.estimatedStockoutDate) > now)
            .map((l) => ({
            productId: l.productId,
            shop: l.shop,
            currentStock: l.quantity,
            avgDailySales: l.avgDailySales,
            estimatedStockoutDate: l.estimatedStockoutDate,
            daysRemaining: Math.ceil((new Date(l.estimatedStockoutDate).getTime() - now.getTime()) / 86400000),
        }))
            .sort((a, b) => a.daysRemaining - b.daysRemaining);
    }
    async getRevenueTrend(shop, days = 30) {
        const result = [];
        for (let i = days - 1; i >= 0; i--) {
            const dayStart = new Date();
            dayStart.setDate(dayStart.getDate() - i);
            dayStart.setHours(0, 0, 0, 0);
            const dayEnd = new Date(dayStart);
            dayEnd.setHours(23, 59, 59, 999);
            const stats = await this.saleRepository.getRevenueSince(shop, dayStart);
            result.push({
                date: dayStart.toISOString().split('T')[0],
                revenue: stats[0]?.totalRevenue ?? 0,
                profit: stats[0]?.totalProfit ?? 0,
                transactions: stats[0]?.totalTransactions ?? 0,
            });
        }
        return result;
    }
    async getTotalStockValue(shop) {
        const levels = await this.stockLevelRepository.findByShop(shop);
        return levels.reduce((s, l) => s + (l.stockValue ?? 0), 0);
    }
};
exports.ReportingService = ReportingService;
exports.ReportingService = ReportingService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [sale_repository_1.SaleRepository,
        stock_repository_1.StockLevelRepository,
        product_repository_1.ProductRepository,
        cache_service_1.CacheService])
], ReportingService);
//# sourceMappingURL=reporting.service.js.map
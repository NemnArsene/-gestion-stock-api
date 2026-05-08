"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SaleRepository = void 0;
const common_1 = require("@nestjs/common");
const base_1 = require("../../../common/base");
let SaleRepository = class SaleRepository extends base_1.BaseRepository {
    constructor() {
        super(...arguments);
        this.collectionName = 'sales';
    }
    async findByShop(shop, filter = {}) {
        const finalFilter = { ...filter };
        if (shop)
            finalFilter.shop = shop;
        return this.findAll({ filter: finalFilter, sort: 'date', way: -1 });
    }
    async findByProduct(productId, shop) {
        return this.findAll({ filter: { productId, shop }, sort: 'date', way: -1 });
    }
    async findByOperator(operator, shop) {
        return this.findAll({ filter: { operator, shop }, sort: 'date', way: -1 });
    }
    async getRevenueSince(shop, since) {
        const match = { date: { $gte: since } };
        if (shop)
            match.shop = shop;
        return this.findAllAggregate([
            { $match: match },
            {
                $group: {
                    _id: null,
                    totalRevenue: { $sum: '$totalRevenue' },
                    totalProfit: { $sum: '$grossProfit' },
                    totalTransactions: { $sum: 1 },
                    avgMargin: { $avg: '$profitMarginPct' },
                },
            },
        ]);
    }
    async getAvgDailySalesByProduct(productId, shop, days = 30) {
        const since = new Date();
        since.setDate(since.getDate() - days);
        const result = await this.findAllAggregate([
            { $match: { productId, shop, date: { $gte: since } } },
            { $group: { _id: null, total: { $sum: '$quantitySold' } } },
        ]);
        return result[0]?.total ? result[0].total / days : 0;
    }
    async getTopProducts(shop, limit = 10, since) {
        const match = {};
        if (shop)
            match.shop = shop;
        if (since)
            match.date = { $gte: since };
        return this.findAllAggregate([
            { $match: match },
            {
                $group: {
                    _id: '$productId',
                    totalRevenue: { $sum: '$totalRevenue' },
                    totalProfit: { $sum: '$grossProfit' },
                    totalQty: { $sum: '$quantitySold' },
                },
            },
            { $sort: { totalRevenue: -1 } },
            { $limit: limit },
        ]);
    }
    async getSalesByOperator(shop, since) {
        const match = { date: { $gte: since } };
        if (shop)
            match.shop = shop;
        return this.findAllAggregate([
            { $match: match },
            {
                $group: {
                    _id: '$operator',
                    totalRevenue: { $sum: '$totalRevenue' },
                    totalTransactions: { $sum: 1 },
                    totalProfit: { $sum: '$grossProfit' },
                },
            },
            { $sort: { totalRevenue: -1 } },
        ]);
    }
    async getRevenuePerProduct(since) {
        return this.findAllAggregate([
            { $match: { date: { $gte: since } } },
            {
                $group: {
                    _id: '$productId',
                    revenue: { $sum: '$totalRevenue' },
                },
            },
        ]);
    }
};
exports.SaleRepository = SaleRepository;
exports.SaleRepository = SaleRepository = __decorate([
    (0, common_1.Injectable)()
], SaleRepository);
//# sourceMappingURL=sale.repository.js.map
"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StockEntryRepository = exports.StockLevelRepository = void 0;
const common_1 = require("@nestjs/common");
const base_1 = require("../../../common/base");
let StockLevelRepository = class StockLevelRepository extends base_1.BaseRepository {
    constructor() {
        super(...arguments);
        this.collectionName = 'stock_levels';
    }
    async findByProduct(productId, shop) {
        return this.findOne({ filter: { productId, shop } });
    }
    async findByShop(shop) {
        const filter = {};
        if (shop)
            filter.shop = shop;
        return this.findAll({ filter });
    }
    async upsertStockLevel(productId, shop, data) {
        const existing = await this.findByProduct(productId, shop);
        if (existing) {
            return this.update({ productId, shop }, { ...data, lastUpdated: new Date() });
        }
        return this.create({ productId, shop, ...data, lastUpdated: new Date() });
    }
    async atomicDecrementStock(productId, shop, quantity) {
        const collection = await this.getCollection();
        return collection.findOneAndUpdate({
            productId,
            shop,
            quantity: { $gte: quantity },
        }, {
            $inc: { quantity: -quantity },
            $set: {
                stockValue: { $literal: 0 },
                lastUpdated: new Date(),
            },
        }, { returnDocument: 'before' });
    }
    async atomicIncrementWithCump(productId, shop, incomingQty, incomingPrice) {
        const collection = await this.getCollection();
        return collection.findOneAndUpdate({ productId, shop }, [
            {
                $set: {
                    quantity: { $add: [{ $ifNull: ['$quantity', 0] }, incomingQty] },
                    averageCost: {
                        $cond: {
                            if: { $gt: [{ $ifNull: ['$quantity', 0] }, 0] },
                            then: {
                                $divide: [
                                    {
                                        $add: [
                                            {
                                                $multiply: [
                                                    { $ifNull: ['$quantity', 0] },
                                                    { $ifNull: ['$averageCost', incomingPrice] },
                                                ],
                                            },
                                            { $multiply: [incomingQty, incomingPrice] },
                                        ],
                                    },
                                    { $add: [{ $ifNull: ['$quantity', 0] }, incomingQty] },
                                ],
                            },
                            else: incomingPrice,
                        },
                    },
                    lastUpdated: '$$NOW',
                },
            },
        ], { returnDocument: 'after', upsert: true });
    }
};
exports.StockLevelRepository = StockLevelRepository;
exports.StockLevelRepository = StockLevelRepository = __decorate([
    (0, common_1.Injectable)()
], StockLevelRepository);
let StockEntryRepository = class StockEntryRepository extends base_1.BaseRepository {
    constructor() {
        super(...arguments);
        this.collectionName = 'stock_entries';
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
};
exports.StockEntryRepository = StockEntryRepository;
exports.StockEntryRepository = StockEntryRepository = __decorate([
    (0, common_1.Injectable)()
], StockEntryRepository);
//# sourceMappingURL=stock.repository.js.map
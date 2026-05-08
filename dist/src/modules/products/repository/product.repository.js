"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductRepository = void 0;
const common_1 = require("@nestjs/common");
const base_1 = require("../../../common/base");
let ProductRepository = class ProductRepository extends base_1.BaseRepository {
    constructor() {
        super(...arguments);
        this.collectionName = 'products';
    }
    async findByShop(shop, filter = {}) {
        return this.findAll({ filter: { shop, ...filter } });
    }
    async findByCode(code, shop) {
        return this.findOne({ filter: { code, shop } });
    }
    async findAlerts(shop) {
        const pipeline = [
            ...(shop ? [{ $match: { shop } }] : []),
            {
                $lookup: {
                    from: 'stock_levels',
                    let: { pid: { $toString: '$_id' } },
                    pipeline: [
                        { $match: { $expr: { $eq: ['$productId', '$$pid'] } } },
                    ],
                    as: 'stockInfo',
                },
            },
            { $unwind: { path: '$stockInfo', preserveNullAndEmptyArrays: true } },
            {
                $match: {
                    $expr: {
                        $lt: [
                            { $ifNull: ['$stockInfo.quantity', 0] },
                            '$minStockAlert',
                        ],
                    },
                },
            },
            {
                $project: {
                    code: 1, name: 1, category: 1, shop: 1, minStockAlert: 1,
                    abcClass: 1, restockLeadTime: 1,
                    currentStock: { $ifNull: ['$stockInfo.quantity', 0] },
                    estimatedStockoutDate: '$stockInfo.estimatedStockoutDate',
                    avgDailySales: '$stockInfo.avgDailySales',
                },
            },
        ];
        return this.findAllAggregate(pipeline);
    }
    async updateAbcClassification(productId, abcClass) {
        return this.update({ _id: productId }, { abcClass, updated_at: Date.now() });
    }
};
exports.ProductRepository = ProductRepository;
exports.ProductRepository = ProductRepository = __decorate([
    (0, common_1.Injectable)()
], ProductRepository);
//# sourceMappingURL=product.repository.js.map
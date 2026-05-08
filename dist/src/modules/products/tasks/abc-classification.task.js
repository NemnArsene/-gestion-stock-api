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
var ABCClassificationTask_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ABCClassificationTask = void 0;
const common_1 = require("@nestjs/common");
const schedule_1 = require("@nestjs/schedule");
const product_repository_1 = require("../repository/product.repository");
const sale_repository_1 = require("../../sales/repository/sale.repository");
let ABCClassificationTask = ABCClassificationTask_1 = class ABCClassificationTask {
    constructor(productRepository, saleRepository) {
        this.productRepository = productRepository;
        this.saleRepository = saleRepository;
        this.logger = new common_1.Logger(ABCClassificationTask_1.name);
    }
    async handleABCClassification() {
        this.logger.log('Starting ABC Classification analysis...');
        try {
            const since = new Date();
            since.setDate(since.getDate() - 30);
            const salesStats = await this.saleRepository.getRevenuePerProduct(since);
            if (salesStats.length === 0) {
                this.logger.warn('No sales data found for ABC analysis');
                return;
            }
            const sortedSales = salesStats.sort((a, b) => b.revenue - a.revenue);
            const totalRevenue = sortedSales.reduce((sum, item) => sum + item.revenue, 0);
            let accumulatedRevenue = 0;
            const updates = sortedSales.map((item, index) => {
                accumulatedRevenue += item.revenue;
                const percentage = (accumulatedRevenue / totalRevenue) * 100;
                let classification = 'C';
                if (percentage <= 80)
                    classification = 'A';
                else if (percentage <= 95)
                    classification = 'B';
                return {
                    productId: item._id,
                    abcClass: classification,
                    revenueRank: index + 1
                };
            });
            for (const update of updates) {
                await this.productRepository.update({ _id: update.productId }, { abcClassification: update.abcClass });
            }
            this.logger.log(`ABC Analysis complete. Processed ${updates.length} products.`);
        }
        catch (error) {
            this.logger.error('ABC Classification failed', error);
        }
    }
};
exports.ABCClassificationTask = ABCClassificationTask;
__decorate([
    (0, schedule_1.Cron)(schedule_1.CronExpression.EVERY_DAY_AT_3AM),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ABCClassificationTask.prototype, "handleABCClassification", null);
exports.ABCClassificationTask = ABCClassificationTask = ABCClassificationTask_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [product_repository_1.ProductRepository,
        sale_repository_1.SaleRepository])
], ABCClassificationTask);
//# sourceMappingURL=abc-classification.task.js.map
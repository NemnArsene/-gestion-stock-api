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
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
const base_1 = require("../../common/base");
const product_repository_1 = require("./repository/product.repository");
const sale_repository_1 = require("../sales/repository/sale.repository");
const category_repository_1 = require("../categories/repository/category.repository");
let ProductsService = class ProductsService extends base_1.BaseService {
    constructor(productRepository, saleRepository, categoryRepository) {
        super(productRepository);
        this.productRepository = productRepository;
        this.saleRepository = saleRepository;
        this.categoryRepository = categoryRepository;
    }
    async create(data) {
        const productData = data;
        const existing = await this.productRepository.findByCode(productData.code, productData.shop);
        if (existing)
            throw new common_1.ConflictException(`Product code "${productData.code}" already exists in shop ${productData.shop}`);
        return super.create({
            ...productData,
            abcClass: 'C',
            active: true,
            restockLeadTime: productData.restockLeadTime ?? 7,
            updated_at: Date.now(),
        });
    }
    async findAll(query) {
        return super.findAll(query);
    }
    async findOne(query) {
        return super.findOne(query);
    }
    async update(filter, data) {
        await this.findOne({ filter });
        return super.update(filter, { ...data, updated_at: Date.now() });
    }
    async remove(filter) {
        await this.findOne({ filter });
        return super.update(filter, { active: false, updated_at: Date.now() });
    }
    async getStockAlerts(shop) {
        return this.productRepository.findAlerts(shop);
    }
    async recalculateAbcClassification(shop) {
        const since = new Date();
        since.setDate(since.getDate() - 30);
        const topProducts = await this.saleRepository.getTopProducts(shop, 1000, since);
        if (!topProducts.length)
            return;
        const totalRevenue = topProducts.reduce((s, p) => s + p.totalRevenue, 0);
        let cumulative = 0;
        for (const p of topProducts) {
            cumulative += p.totalRevenue;
            const pct = totalRevenue > 0 ? cumulative / totalRevenue : 0;
            const abcClass = pct <= 0.8 ? 'A' : pct <= 0.95 ? 'B' : 'C';
            await this.productRepository.updateAbcClassification(p._id, abcClass);
        }
    }
    async importProducts(products) {
        const stats = { imported: 0, skipped: 0, errors: [] };
        for (const data of products) {
            try {
                const payload = { ...data };
                if (data.categoryName && !data.categoryId) {
                    const category = await this.categoryRepository.findByName(data.categoryName, data.shop);
                    if (category) {
                        payload.categoryId = category._id.toString();
                    }
                }
                const existing = await this.productRepository.findByCode(payload.code, payload.shop);
                if (existing) {
                    stats.skipped++;
                    continue;
                }
                await this.create(payload);
                stats.imported++;
            }
            catch (error) {
                stats.errors.push(`Erreur sur produit ${data.code || 'INCONNU'}: ${error.message}`);
            }
        }
        return stats;
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [product_repository_1.ProductRepository,
        sale_repository_1.SaleRepository,
        category_repository_1.CategoryRepository])
], ProductsService);
//# sourceMappingURL=products.service.js.map
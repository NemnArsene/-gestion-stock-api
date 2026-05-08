"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductsModule = void 0;
const common_1 = require("@nestjs/common");
const products_service_1 = require("./products.service");
const products_controller_1 = require("./products.controller");
const product_repository_1 = require("./repository/product.repository");
const cump_history_repository_1 = require("./repository/cump-history.repository");
const abc_classification_task_1 = require("./tasks/abc-classification.task");
const sales_module_1 = require("../sales/sales.module");
const categories_module_1 = require("../categories/categories.module");
let ProductsModule = class ProductsModule {
};
exports.ProductsModule = ProductsModule;
exports.ProductsModule = ProductsModule = __decorate([
    (0, common_1.Module)({
        imports: [(0, common_1.forwardRef)(() => sales_module_1.SalesModule), categories_module_1.CategoriesModule],
        providers: [products_service_1.ProductsService, product_repository_1.ProductRepository, cump_history_repository_1.CumpHistoryRepository, abc_classification_task_1.ABCClassificationTask],
        controllers: [products_controller_1.ProductsController],
        exports: [products_service_1.ProductsService, product_repository_1.ProductRepository, cump_history_repository_1.CumpHistoryRepository],
    })
], ProductsModule);
//# sourceMappingURL=products.module.js.map
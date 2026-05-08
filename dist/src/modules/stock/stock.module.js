"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StockModule = void 0;
const common_1 = require("@nestjs/common");
const stock_service_1 = require("./stock.service");
const stock_controller_1 = require("./stock.controller");
const stock_repository_1 = require("./repository/stock.repository");
const movements_module_1 = require("../movements/movements.module");
const products_module_1 = require("../products/products.module");
const sales_module_1 = require("../sales/sales.module");
let StockModule = class StockModule {
};
exports.StockModule = StockModule;
exports.StockModule = StockModule = __decorate([
    (0, common_1.Module)({
        imports: [movements_module_1.MovementsModule, (0, common_1.forwardRef)(() => products_module_1.ProductsModule), (0, common_1.forwardRef)(() => sales_module_1.SalesModule)],
        providers: [stock_service_1.StockService, stock_repository_1.StockLevelRepository, stock_repository_1.StockEntryRepository],
        controllers: [stock_controller_1.StockController],
        exports: [stock_service_1.StockService, stock_repository_1.StockLevelRepository, stock_repository_1.StockEntryRepository],
    })
], StockModule);
//# sourceMappingURL=stock.module.js.map
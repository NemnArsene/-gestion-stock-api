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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const common_module_1 = require("./common/common.module");
const database_module_1 = require("./database/database.module");
const auth_module_1 = require("./modules/auth/auth.module");
const users_module_1 = require("./modules/users/users.module");
const authorizations_module_1 = require("./modules/authorizations/authorizations.module");
const snitchs_module_1 = require("./modules/snitchs/snitchs.module");
const categories_module_1 = require("./modules/categories/categories.module");
const products_module_1 = require("./modules/products/products.module");
const stock_module_1 = require("./modules/stock/stock.module");
const sales_module_1 = require("./modules/sales/sales.module");
const movements_module_1 = require("./modules/movements/movements.module");
const inventories_module_1 = require("./modules/inventories/inventories.module");
const suppliers_module_1 = require("./modules/suppliers/suppliers.module");
const reporting_module_1 = require("./modules/reporting/reporting.module");
const shops_module_1 = require("./modules/shops/shops.module");
const initialization_module_1 = require("./modules/initialization/initialization.module");
const redis_module_1 = require("./database/redis.module");
const nestjs_request_context_1 = require("nestjs-request-context");
const throttler_1 = require("@nestjs/throttler");
const core_1 = require("@nestjs/core");
const convict_config_1 = __importDefault(require("../convict-config"));
const event_emitter_1 = require("@nestjs/event-emitter");
const schedule_1 = require("@nestjs/schedule");
const monitoring_module_1 = require("./modules/monitoring/monitoring.module");
const maintenance_middleware_1 = require("./infrastructures/middlewares/maintenance.middleware");
const base_service_1 = require("./common/base/base.service");
let AppModule = class AppModule {
    constructor(eventEmitter) {
        this.eventEmitter = eventEmitter;
    }
    onApplicationBootstrap() {
        base_service_1.BaseService.eventEmitter = this.eventEmitter;
    }
    configure(consumer) {
        consumer
            .apply(maintenance_middleware_1.MaintenanceMiddleware)
            .forRoutes({ path: '*', method: common_1.RequestMethod.ALL });
    }
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            throttler_1.ThrottlerModule.forRoot({
                throttlers: [
                    { name: 'short', ttl: 60000, limit: 10 },
                ],
            }),
            nestjs_request_context_1.RequestContextModule,
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                load: [() => convict_config_1.default],
            }),
            database_module_1.DatabaseModule,
            redis_module_1.RedisModule,
            event_emitter_1.EventEmitterModule.forRoot(),
            schedule_1.ScheduleModule.forRoot(),
            common_module_1.CommonModule,
            auth_module_1.AuthModule,
            users_module_1.UsersModule,
            authorizations_module_1.AuthorizationsModule,
            snitchs_module_1.SnitchsModule,
            categories_module_1.CategoriesModule,
            products_module_1.ProductsModule,
            stock_module_1.StockModule,
            sales_module_1.SalesModule,
            movements_module_1.MovementsModule,
            inventories_module_1.InventoriesModule,
            suppliers_module_1.SuppliersModule,
            reporting_module_1.ReportingModule,
            shops_module_1.ShopsModule,
            initialization_module_1.InitializationModule,
            monitoring_module_1.MonitoringModule,
        ],
        providers: [
            { provide: core_1.APP_GUARD, useClass: throttler_1.ThrottlerGuard },
        ],
    }),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2])
], AppModule);
//# sourceMappingURL=app.module.js.map
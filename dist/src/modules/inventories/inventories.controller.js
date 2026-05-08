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
exports.InventoriesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const guard_1 = require("../auth/guard");
const shop_guard_1 = require("../auth/guard/shop.guard");
const inventories_service_1 = require("./inventories.service");
const create_inventory_dto_1 = require("./dto/create-inventory.dto");
let InventoriesController = class InventoriesController {
    constructor(inventoriesService) {
        this.inventoriesService = inventoriesService;
    }
    async create(dto, req, queryShop) {
        const user = req.user;
        const shop = dto.shop || queryShop || user.shop;
        if (user.category === 300 && !shop) {
            const shops = ['TRADEX', 'SHELL'];
            const results = [];
            for (const s of shops) {
                results.push(await this.inventoriesService.create(dto, s, user._id));
            }
            return results[0];
        }
        return this.inventoriesService.create(dto, shop, user._id);
    }
    findAll(req, shop) {
        const resolvedShop = req.user.category === 300 ? shop : req.user.shop;
        const filter = {};
        if (resolvedShop)
            filter.shop = resolvedShop;
        return this.inventoriesService.findAll({ filter });
    }
};
exports.InventoriesController = InventoriesController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Enregistrer un inventaire physique' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __param(2, (0, common_1.Query)('shop')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_inventory_dto_1.CreateInventoryDto, Object, String]),
    __metadata("design:returntype", Promise)
], InventoriesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Lister les inventaires par boutique' }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)('shop')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], InventoriesController.prototype, "findAll", null);
exports.InventoriesController = InventoriesController = __decorate([
    (0, swagger_1.ApiTags)('Inventories'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(guard_1.JwtGuard, shop_guard_1.ShopGuard),
    (0, common_1.Controller)('inventories'),
    __metadata("design:paramtypes", [inventories_service_1.InventoriesService])
], InventoriesController);
//# sourceMappingURL=inventories.controller.js.map
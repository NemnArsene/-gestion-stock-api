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
exports.MovementsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const guard_1 = require("../auth/guard");
const shop_guard_1 = require("../auth/guard/shop.guard");
const movements_service_1 = require("./movements.service");
let MovementsController = class MovementsController {
    constructor(movementsService) {
        this.movementsService = movementsService;
    }
    findAll(req, shop, from, to) {
        const resolvedShop = req.user.category === 300 ? shop : req.user.shop;
        if (from && to) {
            return this.movementsService.findByDateRange(resolvedShop ?? null, new Date(from), new Date(to));
        }
        const filter = {};
        if (resolvedShop)
            filter.shop = resolvedShop;
        return this.movementsService.findAll({ filter });
    }
};
exports.MovementsController = MovementsController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Lister le journal des mouvements' }),
    (0, swagger_1.ApiQuery)({ name: 'shop', enum: ['TRADEX', 'SHELL'], required: false }),
    (0, swagger_1.ApiQuery)({ name: 'from', type: String, required: false }),
    (0, swagger_1.ApiQuery)({ name: 'to', type: String, required: false }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)('shop')),
    __param(2, (0, common_1.Query)('from')),
    __param(3, (0, common_1.Query)('to')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, String]),
    __metadata("design:returntype", void 0)
], MovementsController.prototype, "findAll", null);
exports.MovementsController = MovementsController = __decorate([
    (0, swagger_1.ApiTags)('Movements'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(guard_1.JwtGuard, shop_guard_1.ShopGuard),
    (0, common_1.Controller)('movements'),
    __metadata("design:paramtypes", [movements_service_1.MovementsService])
], MovementsController);
//# sourceMappingURL=movements.controller.js.map
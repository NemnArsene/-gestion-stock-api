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
exports.MovementsService = void 0;
const common_1 = require("@nestjs/common");
const base_1 = require("../../common/base");
const movement_repository_1 = require("./repository/movement.repository");
let MovementsService = class MovementsService extends base_1.BaseService {
    constructor(movementRepository) {
        super(movementRepository);
        this.movementRepository = movementRepository;
    }
    async findAll(query) {
        return super.findAll(query);
    }
    async findByDateRange(shop, from, to) {
        return this.movementRepository.findByDateRange(shop, from, to);
    }
    async findByProduct(productId, shop) {
        return this.movementRepository.findByProduct(productId, shop);
    }
};
exports.MovementsService = MovementsService;
exports.MovementsService = MovementsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [movement_repository_1.MovementRepository])
], MovementsService);
//# sourceMappingURL=movements.service.js.map
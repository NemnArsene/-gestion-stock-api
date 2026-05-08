"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MovementRepository = void 0;
const common_1 = require("@nestjs/common");
const base_1 = require("../../../common/base");
let MovementRepository = class MovementRepository extends base_1.BaseRepository {
    constructor() {
        super(...arguments);
        this.collectionName = 'movements';
    }
    async findByShop(shop, filter = {}) {
        const finalFilter = { deleted: false, ...filter };
        if (shop)
            finalFilter.shop = shop;
        return this.findAll({
            filter: finalFilter,
            sort: 'date',
            way: -1,
        });
    }
    async findByProduct(productId, shop) {
        return this.findAll({
            filter: { productId, shop, deleted: false },
            sort: 'date',
            way: -1,
        });
    }
    async findByDateRange(shop, from, to) {
        const filter = { date: { $gte: from, $lte: to }, deleted: false };
        if (shop)
            filter.shop = shop;
        return this.findAll({ filter, sort: 'date', way: -1 });
    }
    async softDelete(id) {
        return this.update({ _id: id }, { deleted: true });
    }
    async delete(_id) {
        throw new common_1.ForbiddenException('Les mouvements de stock sont immuables et ne peuvent pas être supprimés.');
    }
    async deleteMany(_filter) {
        throw new common_1.ForbiddenException('Les mouvements de stock sont immuables et ne peuvent pas être supprimés en masse.');
    }
};
exports.MovementRepository = MovementRepository;
exports.MovementRepository = MovementRepository = __decorate([
    (0, common_1.Injectable)()
], MovementRepository);
//# sourceMappingURL=movement.repository.js.map
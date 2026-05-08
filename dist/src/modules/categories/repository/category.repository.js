"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoryRepository = void 0;
const common_1 = require("@nestjs/common");
const base_1 = require("../../../common/base");
let CategoryRepository = class CategoryRepository extends base_1.BaseRepository {
    constructor() {
        super(...arguments);
        this.collectionName = 'categories';
    }
    async findByShop(shop) {
        return this.findAll({ filter: { shop, active: true } });
    }
    async findByName(name, shop) {
        return this.findOne({ filter: { name, shop, active: true } });
    }
};
exports.CategoryRepository = CategoryRepository;
exports.CategoryRepository = CategoryRepository = __decorate([
    (0, common_1.Injectable)()
], CategoryRepository);
//# sourceMappingURL=category.repository.js.map
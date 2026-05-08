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
exports.SuppliersService = void 0;
const common_1 = require("@nestjs/common");
const base_1 = require("../../common/base");
const supplier_repository_1 = require("./repository/supplier.repository");
let SuppliersService = class SuppliersService extends base_1.BaseService {
    constructor(supplierRepository) {
        super(supplierRepository);
        this.supplierRepository = supplierRepository;
    }
    async create(data) {
        return super.create({
            ...data,
            active: true,
            created_at: Date.now(),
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
};
exports.SuppliersService = SuppliersService;
exports.SuppliersService = SuppliersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [supplier_repository_1.SupplierRepository])
], SuppliersService);
//# sourceMappingURL=suppliers.service.js.map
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
exports.SnitchsController = void 0;
const common_1 = require("@nestjs/common");
const snitchs_service_1 = require("./snitchs.service");
const jwt_guard_1 = require("../auth/guard/jwt.guard");
const swagger_1 = require("@nestjs/swagger");
const security_1 = require("../../infrastructures/security");
const snitch_actions_1 = require("./actions/snitch.actions");
let SnitchsController = class SnitchsController {
    constructor(snitchsService) {
        this.snitchsService = snitchsService;
    }
    findAll(req, query) {
        security_1.Permission.snitchAuthorization(req.user, snitch_actions_1.SnitchAction.VIEW);
        return this.snitchsService.findAll(query);
    }
};
exports.SnitchsController = SnitchsController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], SnitchsController.prototype, "findAll", null);
exports.SnitchsController = SnitchsController = __decorate([
    (0, swagger_1.ApiTags)('Audit Logs'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_guard_1.JwtGuard),
    (0, common_1.Controller)('snitchs'),
    __metadata("design:paramtypes", [snitchs_service_1.SnitchsService])
], SnitchsController);
//# sourceMappingURL=snitchs.controller.js.map
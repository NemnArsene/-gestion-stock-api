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
exports.AuthorizationsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const authorizations_service_1 = require("./authorizations.service");
const profile_1 = require("./profile");
let AuthorizationsController = class AuthorizationsController {
    constructor(authorizationsService, profileSerivice) {
        this.authorizationsService = authorizationsService;
        this.profileSerivice = profileSerivice;
    }
    findAll() {
        return this.authorizationsService.findAutorizations({ projection: { _id: 0 } });
    }
    findProfiles() {
        return this.profileSerivice.findProfiles({ projection: { enable: 0, created_at: 0 } });
    }
    createProfile(newProfile) {
        return this.profileSerivice.create(newProfile);
    }
    updateProfile(id, profile) {
        return this.profileSerivice.update({ _id: id }, profile);
    }
};
exports.AuthorizationsController = AuthorizationsController;
__decorate([
    (0, swagger_1.ApiOkResponse)({ description: 'Application authorizations' }),
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AuthorizationsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('profiles'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AuthorizationsController.prototype, "findProfiles", null);
__decorate([
    (0, common_1.Post)('profiles'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [profile_1.CreateProfileDto]),
    __metadata("design:returntype", void 0)
], AuthorizationsController.prototype, "createProfile", null);
__decorate([
    (0, common_1.Patch)('profiles/:id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, profile_1.UpdateProfileDto]),
    __metadata("design:returntype", void 0)
], AuthorizationsController.prototype, "updateProfile", null);
exports.AuthorizationsController = AuthorizationsController = __decorate([
    (0, swagger_1.ApiTags)('Authorizations'),
    (0, common_1.Controller)('authorizations'),
    __metadata("design:paramtypes", [authorizations_service_1.AuthorizationsService, profile_1.ProfileService])
], AuthorizationsController);
//# sourceMappingURL=authorizations.controller.js.map
"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShopAuthorization = void 0;
const common_1 = require("@nestjs/common");
const actions_1 = require("../../../modules/shops/actions");
const roles_1 = require("../roles");
let ShopAuthorization = class ShopAuthorization {
    support(user, permission) {
        return Object.values(actions_1.ShopAction).includes(permission) && user.enabled;
    }
    authorise(user, permission, subject) {
        const isAdmin = user.role === roles_1.UserRole.ADMIN || user.category === 300;
        if ([actions_1.ShopAction.CREATE, actions_1.ShopAction.UPDATE, actions_1.ShopAction.DELETE, actions_1.ShopAction.TOGGLE_STATUS].includes(permission)) {
            return isAdmin;
        }
        if (permission === actions_1.ShopAction.VIEW) {
            return true;
        }
        return isAdmin;
    }
};
exports.ShopAuthorization = ShopAuthorization;
exports.ShopAuthorization = ShopAuthorization = __decorate([
    (0, common_1.Injectable)()
], ShopAuthorization);
//# sourceMappingURL=shop-authorization.js.map
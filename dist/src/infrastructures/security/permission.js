"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Permission = void 0;
const common_1 = require("@nestjs/common");
const user_authorization_1 = require("./authorizations/user-authorization");
const shop_authorization_1 = require("./authorizations/shop-authorization");
const snitch_authorization_1 = require("./authorizations/snitch-authorization");
let Permission = class Permission {
    static userAuthorization(user, action, subject) {
        this.defineAuthorization(user_authorization_1.UserAuthorization);
        this.can(user, action, subject);
    }
    static shopAuthorization(user, action, subject) {
        this.defineAuthorization(shop_authorization_1.ShopAuthorization);
        this.can(user, action, subject);
    }
    static snitchAuthorization(user, action, subject) {
        this.defineAuthorization(snitch_authorization_1.SnitchAuthorization);
        this.can(user, action, subject);
    }
    static can(user, action, subject) {
        const support = this.authorization.support(user, action);
        const authorise = this.authorization.authorise(user, action, subject);
        if (!support || !authorise) {
            throw new common_1.ForbiddenException('Vous n\'êtes pas autorisé à effectuer cette action');
        }
    }
    static defineAuthorization(authorization) {
        this.authorization = new authorization();
    }
};
exports.Permission = Permission;
exports.Permission = Permission = __decorate([
    (0, common_1.Injectable)()
], Permission);
//# sourceMappingURL=permission.js.map
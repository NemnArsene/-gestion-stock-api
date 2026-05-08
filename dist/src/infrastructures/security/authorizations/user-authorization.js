"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserAuthorization = void 0;
const common_1 = require("@nestjs/common");
const actions_1 = require("../actions");
const roles_1 = require("../roles");
let UserAuthorization = class UserAuthorization {
    support(user, permission) {
        return [
            actions_1.UserAction.CREATE,
            actions_1.UserAction.UPDATE,
            actions_1.UserAction.VIEW,
            actions_1.UserAction.DELETE,
            actions_1.UserAction.ENABLE,
            actions_1.UserAction.DISABLE,
            actions_1.UserAction.CHANGE_PASSWORD,
            actions_1.UserAction.VALIDATE_USER
        ].includes(permission) && user.enabled;
    }
    authorise(user, permission, subject) {
        const isAdminOrManager = user.role === roles_1.UserRole.ADMIN || user.role === roles_1.UserRole.MANAGER || user.category === 300 || user.category === 250;
        const isAdmin = user.role === roles_1.UserRole.ADMIN || user.category === 300;
        if (permission === actions_1.UserAction.UPDATE || permission === actions_1.UserAction.VIEW) {
            if (subject && '_id' in subject) {
                return user._id?.toString() === subject._id?.toString() || isAdminOrManager;
            }
            return isAdminOrManager;
        }
        if (permission === actions_1.UserAction.VALIDATE_USER) {
            return isAdminOrManager;
        }
        if (permission === actions_1.UserAction.CHANGE_PASSWORD) {
            if (subject && '_id' in subject) {
                return user._id?.toString() === subject._id?.toString();
            }
            return false;
        }
        if (permission === actions_1.UserAction.DELETE) {
            return isAdmin;
        }
        if (permission === actions_1.UserAction.ENABLE || permission === actions_1.UserAction.DISABLE) {
            return isAdminOrManager;
        }
        return isAdminOrManager;
    }
};
exports.UserAuthorization = UserAuthorization;
exports.UserAuthorization = UserAuthorization = __decorate([
    (0, common_1.Injectable)()
], UserAuthorization);
//# sourceMappingURL=user-authorization.js.map
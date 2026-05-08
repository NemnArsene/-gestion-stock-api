"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SnitchAuthorization = void 0;
const common_1 = require("@nestjs/common");
const snitch_actions_1 = require("../../../modules/snitchs/actions/snitch.actions");
const roles_1 = require("../roles");
let SnitchAuthorization = class SnitchAuthorization {
    support(user, permission) {
        return Object.values(snitch_actions_1.SnitchAction).includes(permission) && user.enabled;
    }
    authorise(user, permission, subject) {
        const isAdmin = user.role === roles_1.UserRole.ADMIN || user.category === 300;
        return isAdmin;
    }
};
exports.SnitchAuthorization = SnitchAuthorization;
exports.SnitchAuthorization = SnitchAuthorization = __decorate([
    (0, common_1.Injectable)()
], SnitchAuthorization);
//# sourceMappingURL=snitch-authorization.js.map
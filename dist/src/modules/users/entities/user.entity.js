"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthUser = exports.BaseUser = exports.TechnicianProfile = exports.UserCategory = void 0;
var UserCategory;
(function (UserCategory) {
    UserCategory[UserCategory["CLIENT_PARTICULAR"] = 0] = "CLIENT_PARTICULAR";
    UserCategory[UserCategory["CLIENT_COMPANY"] = 1] = "CLIENT_COMPANY";
    UserCategory[UserCategory["TECHNICIAN"] = 200] = "TECHNICIAN";
    UserCategory[UserCategory["MANAGER"] = 250] = "MANAGER";
    UserCategory[UserCategory["SHOP_MANAGER_SHELL"] = 255] = "SHOP_MANAGER_SHELL";
    UserCategory[UserCategory["SHOP_MANAGER_TRADEX"] = 260] = "SHOP_MANAGER_TRADEX";
    UserCategory[UserCategory["ADMIN"] = 300] = "ADMIN";
})(UserCategory || (exports.UserCategory = UserCategory = {}));
class TechnicianProfile {
}
exports.TechnicianProfile = TechnicianProfile;
class BaseUser {
    constructor() {
        this.userOtp = {
            value: 0,
            expiredAt: 0,
        };
    }
}
exports.BaseUser = BaseUser;
class AuthUser extends BaseUser {
}
exports.AuthUser = AuthUser;
//# sourceMappingURL=user.entity.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShopProtected = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const jwt_guard_1 = require("../../modules/auth/guard/jwt.guard");
const shop_guard_1 = require("../../modules/auth/guard/shop.guard");
const ShopProtected = () => (0, common_1.applyDecorators)((0, common_1.UseGuards)(jwt_guard_1.JwtGuard, shop_guard_1.ShopGuard), (0, swagger_1.ApiBearerAuth)());
exports.ShopProtected = ShopProtected;
//# sourceMappingURL=shop-protected.decorator.js.map
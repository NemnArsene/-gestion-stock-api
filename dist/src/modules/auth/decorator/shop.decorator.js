"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShopAccess = exports.SHOP_KEY = void 0;
const common_1 = require("@nestjs/common");
exports.SHOP_KEY = 'shop';
const ShopAccess = (...shops) => (0, common_1.SetMetadata)(exports.SHOP_KEY, shops);
exports.ShopAccess = ShopAccess;
//# sourceMappingURL=shop.decorator.js.map
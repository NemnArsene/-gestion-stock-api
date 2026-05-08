"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MaintenanceMiddleware = void 0;
const common_1 = require("@nestjs/common");
const convict_config_1 = __importDefault(require("../../../convict-config"));
let MaintenanceMiddleware = class MaintenanceMiddleware {
    use(req, res, next) {
        const appDisabled = convict_config_1.default.get('features.appDisabled');
        if (!appDisabled) {
            return next();
        }
        const maintenanceType = convict_config_1.default.get('features.maintenanceType');
        const maintenanceMessage = convict_config_1.default.get('features.maintenanceMessage');
        res.status(503).json({
            statusCode: 503,
            error: 'Service Unavailable',
            maintenanceType,
            message: maintenanceMessage,
        });
    }
};
exports.MaintenanceMiddleware = MaintenanceMiddleware;
exports.MaintenanceMiddleware = MaintenanceMiddleware = __decorate([
    (0, common_1.Injectable)()
], MaintenanceMiddleware);
//# sourceMappingURL=maintenance.middleware.js.map
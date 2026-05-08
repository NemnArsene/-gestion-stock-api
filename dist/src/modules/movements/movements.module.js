"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MovementsModule = void 0;
const common_1 = require("@nestjs/common");
const movements_service_1 = require("./movements.service");
const movements_controller_1 = require("./movements.controller");
const movement_repository_1 = require("./repository/movement.repository");
let MovementsModule = class MovementsModule {
};
exports.MovementsModule = MovementsModule;
exports.MovementsModule = MovementsModule = __decorate([
    (0, common_1.Module)({
        providers: [movements_service_1.MovementsService, movement_repository_1.MovementRepository],
        controllers: [movements_controller_1.MovementsController],
        exports: [movements_service_1.MovementsService, movement_repository_1.MovementRepository],
    })
], MovementsModule);
//# sourceMappingURL=movements.module.js.map
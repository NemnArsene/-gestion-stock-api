"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SnitchsModule = void 0;
const common_1 = require("@nestjs/common");
const snitchs_service_1 = require("./snitchs.service");
const snitchs_controller_1 = require("./snitchs.controller");
const repository_1 = require("./repository");
const snitchs_listener_1 = require("./snitchs.listener");
let SnitchsModule = class SnitchsModule {
};
exports.SnitchsModule = SnitchsModule;
exports.SnitchsModule = SnitchsModule = __decorate([
    (0, common_1.Module)({
        controllers: [snitchs_controller_1.SnitchsController],
        providers: [snitchs_service_1.SnitchsService, repository_1.SnitchRepository, snitchs_listener_1.SnitchsListener],
        exports: [snitchs_service_1.SnitchsService, repository_1.SnitchRepository]
    })
], SnitchsModule);
//# sourceMappingURL=snitchs.module.js.map
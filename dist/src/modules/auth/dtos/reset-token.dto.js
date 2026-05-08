"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResetToken = void 0;
const class_validator_1 = require("class-validator");
const nestjs_i18n_1 = require("nestjs-i18n");
class ResetToken {
}
exports.ResetToken = ResetToken;
__decorate([
    (0, class_validator_1.IsJWT)({ message: (0, nestjs_i18n_1.i18nValidationMessage)('validation.INVALID_JWT') }),
    (0, class_validator_1.IsString)({ message: (0, nestjs_i18n_1.i18nValidationMessage)('validation.INVALID_STRING') }),
    __metadata("design:type", String)
], ResetToken.prototype, "token", void 0);
//# sourceMappingURL=reset-token.dto.js.map
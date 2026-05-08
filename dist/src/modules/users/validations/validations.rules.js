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
exports.UserExistsRule = void 0;
const common_1 = require("@nestjs/common");
const class_validator_1 = require("class-validator");
const helpers_1 = require("../../../common/helpers/helpers");
const user_repository_1 = require("../repository/user.repository");
let UserExistsRule = class UserExistsRule {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async validate(value, validationArguments) {
        try {
            const existVerify = await this.userRepository.findOne({ filter: { [validationArguments.property]: value } });
            if (existVerify)
                throw new common_1.ForbiddenException((0, helpers_1.t)('error.ACCOUNT_EXISTE'));
        }
        catch (error) {
            return false;
        }
        return true;
    }
    defaultMessage(validationArguments) {
        return (0, helpers_1.t)('error.ACCOUNT_EXISTE');
    }
};
exports.UserExistsRule = UserExistsRule;
exports.UserExistsRule = UserExistsRule = __decorate([
    (0, class_validator_1.ValidatorConstraint)({ name: 'UserExists', async: true }),
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [user_repository_1.UserRepository])
], UserExistsRule);
//# sourceMappingURL=validations.rules.js.map
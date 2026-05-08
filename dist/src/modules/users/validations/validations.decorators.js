"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserExists = UserExists;
const class_validator_1 = require("class-validator");
const validations_rules_1 = require("./validations.rules");
function UserExists(validationOptions) {
    return function (object, propertyName) {
        (0, class_validator_1.registerDecorator)({
            name: 'UserExists',
            target: object.constructor,
            propertyName: propertyName,
            options: validationOptions,
            validator: validations_rules_1.UserExistsRule,
        });
    };
}
//# sourceMappingURL=validations.decorators.js.map
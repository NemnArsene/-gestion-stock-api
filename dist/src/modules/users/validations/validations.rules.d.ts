import { ValidationArguments, ValidatorConstraintInterface } from "class-validator";
import { UserRepository } from "../repository/user.repository";
export declare class UserExistsRule implements ValidatorConstraintInterface {
    private userRepository;
    constructor(userRepository: UserRepository);
    validate(value: any, validationArguments: ValidationArguments): Promise<boolean>;
    defaultMessage(validationArguments?: ValidationArguments): string;
}

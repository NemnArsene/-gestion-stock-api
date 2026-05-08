import { User } from '../../../modules/users/entities';
import { AuthorizationInterface } from '../authorization.interface';
export declare class ShopAuthorization implements AuthorizationInterface {
    support(user: User, permission: string): boolean;
    authorise(user: User, permission: string, subject?: any): boolean;
}

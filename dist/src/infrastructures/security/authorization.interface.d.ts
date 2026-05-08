import { User } from '../../modules/users/entities';
export interface AuthorizationInterface {
    support(user: User, permission: string): boolean;
    authorise(user: User, permission: string, subject?: any): boolean;
}

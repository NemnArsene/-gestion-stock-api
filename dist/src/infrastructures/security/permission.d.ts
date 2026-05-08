import { User } from '../../modules/users/entities';
export declare class Permission {
    private static authorization;
    static userAuthorization(user: User, action: string, subject?: any): void;
    static shopAuthorization(user: User, action: string, subject?: any): void;
    static snitchAuthorization(user: User, action: string, subject?: any): void;
    private static can;
    private static defineAuthorization;
}

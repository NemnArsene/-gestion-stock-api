import { UserCategory } from '@gestion-stock-module/users';
export declare function insertProfiles(): Promise<void>;
export declare function getProfileAuthorization(category: UserCategory): Promise<string[]>;

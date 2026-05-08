import { UserRole, TechnicianStatus, ServiceCategory } from '../../../common/enums';
export declare enum UserCategory {
    CLIENT_PARTICULAR = 0,
    CLIENT_COMPANY = 1,
    TECHNICIAN = 200,
    MANAGER = 250,
    SHOP_MANAGER_SHELL = 255,
    SHOP_MANAGER_TRADEX = 260,
    ADMIN = 300
}
export type ShopId = 'TRADEX' | 'SHELL';
export declare class TechnicianProfile {
    status: TechnicianStatus;
    categories: ServiceCategory[];
    experience: number;
    rating: number;
    totalJobs: number;
    documents?: string[];
    availability?: boolean;
}
export declare class BaseUser {
    _id?: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: number;
    password: string;
    role: UserRole;
    category: UserCategory;
    shop?: ShopId;
    address?: Address;
    technicianProfile?: TechnicianProfile;
    enabled: boolean;
    profilePicture?: string;
    created_at?: number;
    updated_at?: number;
    userOtp?: {
        value: number;
        expiredAt: number;
    };
    notifications?: any[];
    roles?: string[];
    authorizations?: string[];
    constructor();
}
export declare class AuthUser extends BaseUser {
    accessToken: string;
}
export type User = BaseUser | AuthUser;

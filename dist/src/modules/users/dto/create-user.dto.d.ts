import { UserRole, ServiceCategory } from '../../../common/enums';
export declare class CreateUserDto {
    firstName: string;
    lastName: string;
    email: string;
    phone: number;
    password: string;
    role: UserRole;
    address?: Address;
    technicianProfile?: {
        categories: ServiceCategory[];
        experience: number;
        documents?: string[];
    };
    profilePicture: string;
    category: number;
    roles: UserRole[];
    authorizations: string[];
    enabled?: boolean;
    created_at?: number;
    updated_at?: number;
    userOtp?: {
        value: number;
        expired_at: number;
    };
    notifications?: any[];
}

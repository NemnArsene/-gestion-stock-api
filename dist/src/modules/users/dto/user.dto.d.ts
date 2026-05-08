import { UserRole, ServiceCategory } from 'src/common/enums';
export declare class CreateUserDto {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    password: string;
    role: UserRole;
    address?: {
        street: string;
        city: string;
        postalCode: string;
        coordinates?: {
            lat: number;
            lng: number;
        };
    };
    technicianProfile?: {
        categories: ServiceCategory[];
        experience: number;
        documents?: string[];
    };
}
export declare class UpdateUserDto {
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
    address?: {
        street: string;
        city: string;
        postalCode: string;
        coordinates?: {
            lat: number;
            lng: number;
        };
    };
    isActive?: boolean;
}
export declare class UpdateTechnicianProfileDto {
    categories?: ServiceCategory[];
    experience?: number;
    documents?: string[];
    availability?: boolean;
}
export declare class ResetPasswordDto {
    newPassword: string;
}

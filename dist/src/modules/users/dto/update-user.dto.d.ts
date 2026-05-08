import { ServiceCategory } from 'src/common';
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
    enabled?: boolean;
    role?: string;
    category?: number;
    authorizations?: string[];
    shop?: string;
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

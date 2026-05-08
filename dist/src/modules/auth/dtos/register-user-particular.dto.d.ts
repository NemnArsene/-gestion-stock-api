import { UserRole } from "@gestion-stock-module/users";
export declare class RegisterUserParticularDto {
    email: string;
    tel: number;
    password: string;
    firstName: string;
    lastName: string;
    categoryType: string;
    localisation: string;
    profilePicture: string;
    address: Address;
    category: number;
    employeeType: number;
    roles: UserRole[];
    authorizations: string[];
    createAt?: number;
    updateAt?: number;
    afrilandKey?: string;
    cni?: string;
    nui?: string;
    isRetired?: boolean;
    direction?: string;
    service?: string;
    position: string;
    matricule: string;
    isCordoRH?: boolean;
    isDRH?: boolean;
    capacityTonnage: number;
    capacityTonnageYear: number;
    socialReason: string;
    profession: string;
    points: Point;
    store: {
        _id: string;
        label: string;
    };
}

import { UserRole } from "../../../common/enums";
export declare class RegisterUserDto {
    email: string;
    tel: number;
    phone: number;
    password: string;
    firstName: string;
    lastName: string;
    profilePicture: string;
    address: Address;
    category: number;
    employeeType: number;
    roles: UserRole[];
    role: UserRole;
    authorizations: string[];
    create_at?: number;
    update_at?: number;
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

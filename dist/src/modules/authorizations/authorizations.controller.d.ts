import { AuthorizationsService } from './authorizations.service';
import { CreateProfileDto, ProfileService, UpdateProfileDto } from './profile';
export declare class AuthorizationsController {
    private readonly authorizationsService;
    private readonly profileSerivice;
    constructor(authorizationsService: AuthorizationsService, profileSerivice: ProfileService);
    findAll(): Promise<import("bson").Document[]>;
    findProfiles(): Promise<ObjectType<any>[]>;
    createProfile(newProfile: CreateProfileDto): Promise<QueryResult>;
    updateProfile(id: string, profile: UpdateProfileDto): Promise<QueryResult>;
}

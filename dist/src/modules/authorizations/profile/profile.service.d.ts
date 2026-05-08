import { ProfileRepository } from "./profile.repository";
import { BaseService } from "@gestion-stock/common";
export declare class ProfileService extends BaseService {
    private readonly profileRepository;
    constructor(profileRepository: ProfileRepository);
    findProfiles(query: QueryOptions): Promise<ObjectType<any>[]>;
}

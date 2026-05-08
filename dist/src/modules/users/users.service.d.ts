import { UserRepository } from './repository/user.repository';
import { BaseUser } from './entities/user.entity';
import { CreateUserDto } from './dto';
import { QueryFilter } from '../../common/interfaces/query-filter.interface';
import { FirebaseCloud } from 'src/infrastructures/image/firebase';
import { BaseService } from '@gestion-stock/common';
import { ProfileService } from '../authorizations';
export declare class UsersService extends BaseService {
    private readonly userRepository;
    private firebaseCloud;
    private profileService;
    constructor(userRepository: UserRepository, firebaseCloud: FirebaseCloud, profileService: ProfileService);
    createUser(user: CreateUserDto | BaseUser): Promise<QueryResult>;
    private verifyIfUserExist;
    private setRole;
    private getProfileAuthorizations;
    private setUserSpecifications;
    technicianEntitySpecifications(user: any): void;
    update(filter: QueryFilter, data: any): Promise<any>;
    getFilterElementsByKeys(query: QueryFilter, keyForFilters: string[]): Promise<{}>;
}

import { BaseService } from '@gestion-stock/common';
import { AuthorizationRepository } from './repository';
export declare class AuthorizationsService extends BaseService {
    private readonly authorizationRepository;
    constructor(authorizationRepository: AuthorizationRepository);
    findAutorizations(query: QueryOptions): Promise<import("bson").Document[]>;
}

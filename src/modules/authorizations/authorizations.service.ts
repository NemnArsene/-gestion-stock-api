import { Injectable } from '@nestjs/common';
import { BaseService } from '@gestion-stock/common';
import { AuthorizationRepository } from './repository';

@Injectable()
export class AuthorizationsService extends BaseService {

  constructor(
    private readonly authorizationRepository: AuthorizationRepository
  ) {
    super(authorizationRepository as any);
  }

  findAutorizations(query: QueryOptions) {
    return this.authorizationRepository.findAll(query as any);
  }

}

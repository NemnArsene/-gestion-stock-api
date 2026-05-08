import { Injectable } from '@nestjs/common';
import { BaseService } from 'src/common';
import { SnitchRepository } from './repository';

@Injectable()
export class SnitchsService extends BaseService {

  constructor(private readonly snitchRepository: SnitchRepository) {
    super(snitchRepository as any);
  }
}

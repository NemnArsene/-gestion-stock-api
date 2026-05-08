import { BaseService } from 'src/common';
import { SnitchRepository } from './repository';
export declare class SnitchsService extends BaseService {
    private readonly snitchRepository;
    constructor(snitchRepository: SnitchRepository);
}

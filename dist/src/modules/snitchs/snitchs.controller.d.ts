import { SnitchsService } from './snitchs.service';
export declare class SnitchsController {
    private readonly snitchsService;
    constructor(snitchsService: SnitchsService);
    findAll(req: any, query: any): Promise<getAllResult>;
}

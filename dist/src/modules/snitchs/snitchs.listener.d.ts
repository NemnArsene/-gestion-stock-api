import { SnitchRepository } from './repository/snitchs.repository';
export declare class SnitchsListener {
    private readonly snitchRepository;
    private readonly logger;
    constructor(snitchRepository: SnitchRepository);
    handleSnitchLogEvent(payload: any): Promise<void>;
}

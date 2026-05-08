import { OnModuleInit } from '@nestjs/common';
export declare class InitializationService implements OnModuleInit {
    private readonly logger;
    onModuleInit(): Promise<void>;
    private initializeShops;
    private refreshAdminAuthorizations;
}

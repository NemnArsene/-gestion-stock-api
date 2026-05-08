import { BaseService } from '@gestion-stock/common';
import Redis from 'ioredis';
export declare class MonitoringService extends BaseService {
    private readonly redis;
    private readonly logsDir;
    constructor(redis: Redis);
    getHealthStatus(): Promise<{
        status: string;
        timestamp: string;
        uptime: number;
        memoryUsage: NodeJS.MemoryUsage;
        services: {
            mongodb: string;
            redis: string;
        };
    }>;
    getAppConfig(): any;
    getLogs(type?: 'combined' | 'error', limit?: number): Promise<any[]>;
    getLogFilePath(type?: 'combined' | 'error'): string;
}

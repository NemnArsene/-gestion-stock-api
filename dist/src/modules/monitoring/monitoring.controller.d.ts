import { Response } from 'express';
import { MonitoringService } from './monitoring.service';
export declare class MonitoringController {
    private readonly monitoringService;
    constructor(monitoringService: MonitoringService);
    getLogs(type: 'combined' | 'error', limit: string): Promise<any[]>;
    downloadLogs(type: 'combined' | 'error', res: Response): Promise<void>;
    getHealth(): Promise<{
        status: string;
        timestamp: string;
        uptime: number;
        memoryUsage: NodeJS.MemoryUsage;
        services: {
            mongodb: string;
            redis: string;
        };
    }>;
    getConfig(): Promise<any>;
}

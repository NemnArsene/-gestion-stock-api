import { Db } from 'mongodb';
export declare class MongoDatabase {
    private static instance;
    private options;
    private db;
    static getInstance: () => MongoDatabase;
    getDatabase: () => Promise<Db>;
    private setDatabase;
    private get connectionUrl();
    closeConnection(): Promise<void>;
    healthCheck(): Promise<boolean>;
}

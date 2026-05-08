"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MongoDatabase = void 0;
const mongodb_1 = require("mongodb");
const convict_config_1 = __importDefault(require("../../convict-config"));
const indexes_1 = require("./indexes");
class MongoDatabase {
    constructor() {
        this.getDatabase = async () => this.db ??= await this.setDatabase();
    }
    async setDatabase() {
        if (convict_config_1.default.get('db.auth.user') && convict_config_1.default.get('db.auth.password')) {
            this.options = {
                auth: {
                    username: convict_config_1.default.get('db.auth.user'),
                    password: convict_config_1.default.get('db.auth.password')
                },
                maxPoolSize: 10,
                serverSelectionTimeoutMS: 5000,
                socketTimeoutMS: 45000,
                retryWrites: true,
                w: 'majority'
            };
        }
        else {
            this.options = {
                maxPoolSize: 10,
                serverSelectionTimeoutMS: 5000,
                socketTimeoutMS: 45000,
                retryWrites: true,
                w: 'majority'
            };
        }
        const connection = await mongodb_1.MongoClient.connect(this.connectionUrl, this.options);
        const db = connection.db(convict_config_1.default.get('db.name'));
        await (0, indexes_1.ensureIndexes)(db);
        return db;
    }
    get connectionUrl() {
        return (convict_config_1.default.get('db.auth.user') && convict_config_1.default.get('db.auth.password'))
            ? `mongodb://${convict_config_1.default.get('db.auth.user')}:${convict_config_1.default.get('db.auth.password')}@${convict_config_1.default.get('db.host')}/${convict_config_1.default.get('db.name')}?retryWrites=true&w=majority`
            : `mongodb://${convict_config_1.default.get('db.host')}/${convict_config_1.default.get('db.name')}?retryWrites=true&w=majority`;
    }
    async closeConnection() {
        if (this.db) {
            await this.db.client.close();
            this.db = null;
        }
    }
    async healthCheck() {
        try {
            if (!this.db) {
                await this.getDatabase();
            }
            await this.db.admin().ping();
            return true;
        }
        catch (error) {
            console.error('Database health check failed:', error);
            return false;
        }
    }
}
exports.MongoDatabase = MongoDatabase;
MongoDatabase.getInstance = () => MongoDatabase.instance ??= new MongoDatabase();
//# sourceMappingURL=database-mongodb.js.map
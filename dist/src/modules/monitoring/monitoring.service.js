"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MonitoringService = void 0;
const common_1 = require("@nestjs/common");
const common_2 = require("../../common");
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const convict_config_1 = __importDefault(require("../../../convict-config"));
const database_mongodb_1 = require("../../database/database-mongodb");
const common_3 = require("@nestjs/common");
const ioredis_1 = __importDefault(require("ioredis"));
let MonitoringService = class MonitoringService extends common_2.BaseService {
    constructor(redis) {
        super(null);
        this.redis = redis;
        this.logsDir = path.join(process.cwd(), 'logs');
    }
    async getHealthStatus() {
        const db = database_mongodb_1.MongoDatabase.getInstance();
        let dbStatus = 'down';
        try {
            const client = await db.getDatabase();
            await client.command({ ping: 1 });
            dbStatus = 'up';
        }
        catch (e) { }
        let redisStatus = 'down';
        try {
            await this.redis.ping();
            redisStatus = 'up';
        }
        catch (e) { }
        return {
            status: dbStatus === 'up' && redisStatus === 'up' ? 'healthy' : 'degraded',
            timestamp: new Date().toISOString(),
            uptime: process.uptime(),
            memoryUsage: process.memoryUsage(),
            services: {
                mongodb: dbStatus,
                redis: redisStatus,
            }
        };
    }
    getAppConfig() {
        const rawConfig = convict_config_1.default.get();
        const sanitized = JSON.parse(JSON.stringify(rawConfig));
        if (sanitized.db?.auth)
            sanitized.db.auth.password = '********';
        if (sanitized.jwt)
            sanitized.jwt.secret = '********';
        return sanitized;
    }
    async getLogs(type = 'combined', limit = 100) {
        const filePath = path.join(this.logsDir, `${type}.json`);
        if (!fs.existsSync(filePath)) {
            return [];
        }
        const content = fs.readFileSync(filePath, 'utf8');
        const lines = content.trim().split('\n');
        return lines
            .slice(-limit)
            .map(line => {
            try {
                return JSON.parse(line);
            }
            catch {
                return { message: line, level: 'unknown' };
            }
        })
            .reverse();
    }
    getLogFilePath(type = 'combined') {
        return path.join(this.logsDir, `${type}.json`);
    }
};
exports.MonitoringService = MonitoringService;
exports.MonitoringService = MonitoringService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_3.Inject)('REDIS_CLIENT')),
    __metadata("design:paramtypes", [ioredis_1.default])
], MonitoringService);
//# sourceMappingURL=monitoring.service.js.map
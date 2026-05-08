import { Injectable } from '@nestjs/common';
import { BaseService } from '@gestion-stock/common';
import * as fs from 'fs';
import * as path from 'path';
import config from '../../../convict-config';
import { MongoDatabase } from '../../database/database-mongodb';
import { Inject } from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class MonitoringService extends BaseService {
  private readonly logsDir = path.join(process.cwd(), 'logs');

  constructor(
    @Inject('REDIS_CLIENT') private readonly redis: Redis
  ) {
    super(null);
  }

  async getHealthStatus() {
    const db = MongoDatabase.getInstance();
    let dbStatus = 'down';
    try {
      const client = await db.getDatabase();
      await client.command({ ping: 1 });
      dbStatus = 'up';
    } catch (e) {}

    let redisStatus = 'down';
    try {
      await this.redis.ping();
      redisStatus = 'up';
    } catch (e) {}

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
    const rawConfig = config.get();
    const sanitized = JSON.parse(JSON.stringify(rawConfig));
    
    // Mask sensitive data
    if (sanitized.db?.auth) sanitized.db.auth.password = '********';
    if (sanitized.jwt) sanitized.jwt.secret = '********';
    
    return sanitized;
  }

  async getLogs(type: 'combined' | 'error' = 'combined', limit: number = 100) {
    const filePath = path.join(this.logsDir, `${type}.json`);
    if (!fs.existsSync(filePath)) {
      return [];
    }

    const content = fs.readFileSync(filePath, 'utf8');
    const lines = content.trim().split('\n');
    
    // Parse last N lines
    return lines
      .slice(-limit)
      .map(line => {
        try {
          return JSON.parse(line);
        } catch {
          return { message: line, level: 'unknown' };
        }
      })
      .reverse();
  }

  getLogFilePath(type: 'combined' | 'error' = 'combined') {
    return path.join(this.logsDir, `${type}.json`);
  }
}

import { Module, Global } from '@nestjs/common';
import Redis from 'ioredis';
import config from '../../convict-config';
import { CacheService } from './cache.service';

@Global()
@Module({
  providers: [
    {
      provide: 'REDIS_CLIENT',
      useFactory: () => {
        const redisConfig = {
          host: config.get('redis.host') || 'localhost',
          port: config.get('redis.port') || 6379,
          // Fallback silencieux si Redis n'est pas dispo (ex: dev local sans Docker)
          retryStrategy: (times: number) => {
            if (times > 3) return null; // Stop retrying after 3 attempts
            return Math.min(times * 50, 2000);
          },
        };
        
        return new Redis(redisConfig);
      },
    },
    CacheService,
  ],
  exports: ['REDIS_CLIENT', CacheService],
})
export class RedisModule {}

import { Injectable, Inject, Logger } from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class CacheService {
  private readonly logger = new Logger(CacheService.name);

  constructor(@Inject('REDIS_CLIENT') private readonly redis: Redis) {}

  /**
   * Récupère une valeur du cache
   */
  async get<T>(key: string): Promise<T | null> {
    try {
      const data = await this.redis.get(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      this.logger.warn(`Redis GET error for key ${key}: ${error.message}`);
      return null;
    }
  }

  /**
   * Enregistre une valeur dans le cache
   * @param ttl - Time to live en secondes
   */
  async set(key: string, value: any, ttl: number = 300): Promise<void> {
    try {
      await this.redis.set(key, JSON.stringify(value), 'EX', ttl);
    } catch (error) {
      this.logger.warn(`Redis SET error for key ${key}: ${error.message}`);
    }
  }

  /**
   * Supprime une clé (invalidation)
   */
  async del(key: string): Promise<void> {
    try {
      await this.redis.del(key);
    } catch (error) {
      this.logger.warn(`Redis DEL error for key ${key}: ${error.message}`);
    }
  }

  /**
   * Supprime les clés matchant un pattern (ex: sales:*)
   */
  async delPattern(pattern: string): Promise<void> {
    try {
      const keys = await this.redis.keys(pattern);
      if (keys.length > 0) {
        await this.redis.del(...keys);
      }
    } catch (error) {
      this.logger.warn(`Redis DEL pattern error for ${pattern}: ${error.message}`);
    }
  }
}

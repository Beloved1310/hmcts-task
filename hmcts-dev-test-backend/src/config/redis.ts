import { createClient, RedisClientType } from 'redis';
import * as dotenv from 'dotenv';
import logger from './logger';

dotenv.config();

let redisClient: RedisClientType | null = null;
let isRedisAvailable = false;
let connectionAttempted = false;

export const getRedisClient = async (): Promise<RedisClientType | null> => {
  // If Redis is already available, return it
  if (redisClient && isRedisAvailable) {
    return redisClient;
  }

  // If we've already attempted connection and it failed, don't retry
  if (connectionAttempted && !isRedisAvailable) {
    return null;
  }

  // Attempt to connect
  if (!redisClient) {
    connectionAttempted = true;
    try {
    redisClient = createClient({
      socket: {
        host: process.env.REDIS_HOST || 'localhost',
        port: parseInt(process.env.REDIS_PORT || '6379', 10),
          reconnectStrategy: false, // Don't auto-reconnect, we'll handle it
      },
      password: process.env.REDIS_PASSWORD || undefined,
    });

      redisClient.on('error', (err: Error) => {
        logger.warn('Redis Client Error (non-critical - falling back to database)', {
          error: err.message,
          stack: err.stack,
        });
        isRedisAvailable = false;
    });

    redisClient.on('connect', () => {
        logger.info('Connected to Redis', {
          host: process.env.REDIS_HOST || 'localhost',
          port: process.env.REDIS_PORT || '6379',
        });
        isRedisAvailable = true;
      });

      redisClient.on('ready', () => {
        logger.info('Redis client ready');
        isRedisAvailable = true;
      });

      redisClient.on('end', () => {
        logger.warn('Redis connection ended');
        isRedisAvailable = false;
    });

    await redisClient.connect();
      isRedisAvailable = true;
      logger.info('Redis client initialized successfully');
      return redisClient;
    } catch (error) {
      logger.warn('Failed to initialize Redis client (non-critical - falling back to database)', {
        error: error instanceof Error ? error.message : String(error),
        stack: error instanceof Error ? error.stack : undefined,
      });
      isRedisAvailable = false;
      redisClient = null;
      return null;
    }
  }

  return redisClient;
};

export const closeRedisConnection = async (): Promise<void> => {
  if (redisClient) {
    try {
    await redisClient.quit();
    redisClient = null;
      isRedisAvailable = false;
      logger.info('Redis connection closed successfully');
    } catch (error) {
      logger.warn('Error closing Redis connection (non-critical)', {
        error: error instanceof Error ? error.message : String(error),
        stack: error instanceof Error ? error.stack : undefined,
      });
      // Don't throw - this is non-critical
      redisClient = null;
      isRedisAvailable = false;
    }
  }
};

// Export function to check if Redis is available
export const isRedisConnected = (): boolean => {
  return isRedisAvailable;
};


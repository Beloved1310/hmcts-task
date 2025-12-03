import { Task } from '../models/Task';
import { getRedisClient } from '../config/redis';
import { TaskRepository } from '../repositories/taskRepository';
import logger from '../config/logger';

export class TaskService {
  private taskRepository: TaskRepository;

  constructor(taskRepository?: TaskRepository) {
    this.taskRepository = taskRepository || new TaskRepository();
  }

  async createTask(task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Promise<Task> {
    logger.info('Creating task in service', { title: task.title, status: task.status });
    
    // Create task using repository
    const createdTask = await this.taskRepository.create(task);

    // Cache the task in Redis (non-critical, continue if it fails)
      try {
        const redis = await getRedisClient();
      if (redis) {
        await redis.setEx(
          `task:${createdTask.id}`,
          3600, // Cache for 1 hour
          JSON.stringify(createdTask)
        );
        logger.debug('Task cached in Redis', { taskId: createdTask.id });
      }
      } catch (redisError) {
      logger.warn('Redis cache error (non-critical) - task creation succeeded', {
        error: redisError instanceof Error ? redisError.message : String(redisError),
        taskId: createdTask.id,
      });
        // Continue even if Redis fails
      }

    logger.info('Task created successfully in service', { taskId: createdTask.id });
      return createdTask;
  }

  async getTaskById(id: number): Promise<Task | null> {
    logger.debug('Getting task by ID in service', { taskId: id });
    
    // Try Redis cache first (non-critical, fallback to database if it fails)
    try {
      const redis = await getRedisClient();
      if (redis) {
      const cached = await redis.get(`task:${id}`);
      if (cached) {
          logger.debug('Task retrieved from Redis cache', { taskId: id });
        return JSON.parse(cached);
        }
      }
    } catch (redisError) {
      logger.warn('Redis cache error (non-critical) - falling back to database', {
        error: redisError instanceof Error ? redisError.message : String(redisError),
        taskId: id,
      });
    }

    // Fallback to repository (database)
    const task = await this.taskRepository.findById(id);

    // Cache the result if found (non-critical)
    if (task) {
    try {
        const redis = await getRedisClient();
        if (redis) {
          await redis.setEx(
            `task:${task.id}`,
            3600, // Cache for 1 hour
            JSON.stringify(task)
          );
          logger.debug('Task cached in Redis', { taskId: task.id });
        }
      } catch (redisError) {
        logger.warn('Redis cache error (non-critical) - task retrieved from database', {
          error: redisError instanceof Error ? redisError.message : String(redisError),
          taskId: task.id,
        });
      }
    } else {
      logger.debug('Task not found', { taskId: id });
    }

    return task;
  }
}


import { pool } from '../config/database';
import { Task, TaskRow, mapRowToTask } from '../models/Task';
import logger from '../config/logger';
import { DatabaseError } from '../errors/AppError';

export class TaskRepository {
  async create(task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Promise<Task> {
    const client = await pool.connect();
    try {
      logger.debug('Creating task in repository', { title: task.title, status: task.status });
      const result = await client.query<TaskRow>(
        `INSERT INTO tasks (title, description, status, due_date)
         VALUES ($1, $2, $3, $4)
         RETURNING *`,
        [task.title, task.description || null, task.status, task.dueDate]
      );

      const createdTask = mapRowToTask(result.rows[0]);
      logger.info('Task created successfully in repository', { taskId: createdTask.id });
      return createdTask;
    } catch (error) {
      logger.error('Error creating task in repository', {
        error: error instanceof Error ? error.message : String(error),
        stack: error instanceof Error ? error.stack : undefined,
        taskTitle: task.title,
      });
      throw new DatabaseError(
        'Failed to create task in database',
        { originalError: error instanceof Error ? error.message : String(error) }
      );
    } finally {
      client.release();
    }
  }

  async findById(id: number): Promise<Task | null> {
    const client = await pool.connect();
    try {
      logger.debug('Finding task by ID in repository', { taskId: id });
      const result = await client.query<TaskRow>(
        'SELECT * FROM tasks WHERE id = $1',
        [id]
      );

      if (result.rows.length === 0) {
        logger.debug('Task not found in repository', { taskId: id });
        return null;
      }

      const task = mapRowToTask(result.rows[0]);
      logger.debug('Task found in repository', { taskId: id });
      return task;
    } catch (error) {
      logger.error('Error finding task by ID in repository', {
        error: error instanceof Error ? error.message : String(error),
        stack: error instanceof Error ? error.stack : undefined,
        taskId: id,
      });
      throw new DatabaseError(
        'Failed to retrieve task from database',
        { originalError: error instanceof Error ? error.message : String(error), taskId: id }
      );
    } finally {
      client.release();
    }
  }

  async findAll(): Promise<Task[]> {
    const client = await pool.connect();
    try {
      logger.debug('Finding all tasks in repository');
      const result = await client.query<TaskRow>(
        'SELECT * FROM tasks ORDER BY created_at DESC'
      );

      const tasks = result.rows.map(mapRowToTask);
      logger.debug('Found tasks in repository', { count: tasks.length });
      return tasks;
    } catch (error) {
      logger.error('Error finding all tasks in repository', {
        error: error instanceof Error ? error.message : String(error),
        stack: error instanceof Error ? error.stack : undefined,
      });
      throw new DatabaseError(
        'Failed to retrieve tasks from database',
        { originalError: error instanceof Error ? error.message : String(error) }
      );
    } finally {
      client.release();
    }
  }

  async update(id: number, task: Partial<Omit<Task, 'id' | 'createdAt' | 'updatedAt'>>): Promise<Task | null> {
    const client = await pool.connect();
    try {
      logger.debug('Updating task in repository', { taskId: id, updates: Object.keys(task) });
      const updates: string[] = [];
      const values: any[] = [];
      let paramIndex = 1;

      if (task.title !== undefined) {
        updates.push(`title = $${paramIndex++}`);
        values.push(task.title);
      }
      if (task.description !== undefined) {
        updates.push(`description = $${paramIndex++}`);
        values.push(task.description || null);
      }
      if (task.status !== undefined) {
        updates.push(`status = $${paramIndex++}`);
        values.push(task.status);
      }
      if (task.dueDate !== undefined) {
        updates.push(`due_date = $${paramIndex++}`);
        values.push(task.dueDate);
      }

      if (updates.length === 0) {
        logger.debug('No updates provided, fetching existing task', { taskId: id });
        return await this.findById(id);
      }

      updates.push(`updated_at = CURRENT_TIMESTAMP`);
      values.push(id);

      const result = await client.query<TaskRow>(
        `UPDATE tasks 
         SET ${updates.join(', ')} 
         WHERE id = $${paramIndex}
         RETURNING *`,
        values
      );

      if (result.rows.length === 0) {
        logger.warn('Task not found for update', { taskId: id });
        return null;
      }

      const updatedTask = mapRowToTask(result.rows[0]);
      logger.info('Task updated successfully in repository', { taskId: id });
      return updatedTask;
    } catch (error) {
      logger.error('Error updating task in repository', {
        error: error instanceof Error ? error.message : String(error),
        stack: error instanceof Error ? error.stack : undefined,
        taskId: id,
      });
      throw new DatabaseError(
        'Failed to update task in database',
        { originalError: error instanceof Error ? error.message : String(error), taskId: id }
      );
    } finally {
      client.release();
    }
  }

  async delete(id: number): Promise<boolean> {
    const client = await pool.connect();
    try {
      logger.debug('Deleting task in repository', { taskId: id });
      const result = await client.query(
        'DELETE FROM tasks WHERE id = $1',
        [id]
      );

      const deleted = result.rowCount !== null && result.rowCount > 0;
      if (deleted) {
        logger.info('Task deleted successfully in repository', { taskId: id });
      } else {
        logger.warn('Task not found for deletion', { taskId: id });
      }
      return deleted;
    } catch (error) {
      logger.error('Error deleting task in repository', {
        error: error instanceof Error ? error.message : String(error),
        stack: error instanceof Error ? error.stack : undefined,
        taskId: id,
      });
      throw new DatabaseError(
        'Failed to delete task from database',
        { originalError: error instanceof Error ? error.message : String(error), taskId: id }
      );
    } finally {
      client.release();
    }
  }
}


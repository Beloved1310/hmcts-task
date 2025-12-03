import { Request, Response } from 'express';
import { TaskService } from '../services/taskService';
import { validationResult } from 'express-validator';
import logger from '../config/logger';
import { ValidationError } from '../errors/AppError';

const taskService = new TaskService();

export const createTask = async (req: Request, res: Response): Promise<void> => {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
    throw new ValidationError('Validation failed', errors.array());
    }

    const { title, description, status, dueDate } = req.body;

  logger.info('Creating task via controller', {
    title,
    status,
    hasDescription: !!description,
  });

    const task = await taskService.createTask({
      title,
      description,
      status,
      dueDate: new Date(dueDate),
    });

  logger.info('Task created successfully via controller', { taskId: task.id });
    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: task,
    });
};


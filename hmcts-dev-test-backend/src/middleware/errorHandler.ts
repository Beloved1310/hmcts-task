import { Request, Response, NextFunction } from 'express';
import { AppError, ValidationError } from '../errors/AppError';
import logger from '../config/logger';

export const errorHandler = (
  err: Error | AppError,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  // Log the error
  const errorDetails = {
    message: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method,
    ip: req.ip,
    body: req.body,
    query: req.query,
    params: req.params,
  };

  // Handle AppError (our custom errors)
  if (err instanceof AppError) {
    logger.error(`AppError: ${err.name}`, {
      ...errorDetails,
      statusCode: err.statusCode,
      details: err.details,
    });

    // For ValidationError, return errors array instead of details
    if (err instanceof ValidationError && Array.isArray(err.details)) {
      res.status(err.statusCode).json({
        success: false,
        message: err.message,
        errors: err.details,
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
      });
      return;
    }

    res.status(err.statusCode).json({
      success: false,
      message: err.message,
      ...(err.details && { details: err.details }),
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
    });
    return;
  }

  // Handle express-validator errors (they come through as regular errors but we check for array)
  // This is a fallback - validation errors should be caught in controllers and thrown as ValidationError
  if (Array.isArray((err as any).errors)) {
    logger.warn('Validation error', errorDetails);
    res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: (err as any).errors,
    });
    return;
  }

  // Handle database errors
  if (err.name === 'DatabaseError' || err.message.includes('database') || err.message.includes('SQL')) {
    logger.error('Database error', errorDetails);
    res.status(500).json({
      success: false,
      message: 'Database error occurred',
      error: process.env.NODE_ENV === 'development' ? err.message : undefined,
    });
    return;
  }

  // Handle unknown errors
  logger.error('Unhandled error', errorDetails);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined,
  });
};

// Async handler wrapper to catch async errors
export const asyncHandler = (
  fn: (req: Request, res: Response, next: NextFunction) => Promise<any>
) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};


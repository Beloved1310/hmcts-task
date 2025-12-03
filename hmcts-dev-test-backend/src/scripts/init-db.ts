import { pool } from '../config/database';
import { initializeDatabase } from '../config/database';
import logger from '../config/logger';

const init = async () => {
  try {
    await initializeDatabase();
    logger.info('Database initialized successfully');
    process.exit(0);
  } catch (error) {
    logger.error('Failed to initialize database', {
      error: error instanceof Error ? error.message : String(error),
      stack: error instanceof Error ? error.stack : undefined,
    });
    process.exit(1);
  } finally {
    await pool.end();
  }
};

init();


import { TaskService } from '../services/taskService';
import { pool } from '../config/database';

describe('TaskService', () => {
  let taskService: TaskService;

  beforeAll(async () => {
    taskService = new TaskService();
    await pool.query(`
      CREATE TABLE IF NOT EXISTS tasks (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        status VARCHAR(50) NOT NULL,
        due_date TIMESTAMP NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
  });

  afterEach(async () => {
    await pool.query('DELETE FROM tasks');
  });

  afterAll(async () => {
    await pool.end();
  });

  describe('createTask', () => {
    it('should create a task successfully', async () => {
      const taskData = {
        title: 'Test Task',
        description: 'Test Description',
        status: 'pending',
        dueDate: new Date(Date.now() + 86400000),
      };

      const task = await taskService.createTask(taskData);

      expect(task).toBeDefined();
      expect(task.id).toBeDefined();
      expect(task.title).toBe(taskData.title);
      expect(task.description).toBe(taskData.description);
      expect(task.status).toBe(taskData.status);
      expect(task.dueDate).toBeInstanceOf(Date);
    });

    it('should create a task without description', async () => {
      const taskData = {
        title: 'Test Task',
        status: 'pending',
        dueDate: new Date(Date.now() + 86400000),
      };

      const task = await taskService.createTask(taskData);

      expect(task).toBeDefined();
      expect(task.id).toBeDefined();
      expect(task.title).toBe(taskData.title);
      expect(task.description).toBeUndefined();
    });
  });

  describe('getTaskById', () => {
    it('should retrieve a task by id', async () => {
      const taskData = {
        title: 'Test Task',
        status: 'pending',
        dueDate: new Date(Date.now() + 86400000),
      };

      const createdTask = await taskService.createTask(taskData);
      const retrievedTask = await taskService.getTaskById(createdTask.id!);

      expect(retrievedTask).toBeDefined();
      expect(retrievedTask?.id).toBe(createdTask.id);
      expect(retrievedTask?.title).toBe(taskData.title);
    });

    it('should return null for non-existent task', async () => {
      const task = await taskService.getTaskById(99999);
      expect(task).toBeNull();
    });
  });
});


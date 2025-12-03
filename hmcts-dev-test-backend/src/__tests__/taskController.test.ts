/// <reference types="jest" />
import request from 'supertest';
import app from '../app';
import { pool } from '../config/database';

describe('Task Controller', () => {
  beforeAll(async () => {
    // Initialize test database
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
    // Clean up after each test
    await pool.query('DELETE FROM tasks');
  }) ;

  afterAll(async () => {
    await pool.end();
  });

  describe('POST /api/tasks', () => {
    it('should create a task successfully', async () => {
      const taskData = {
        title: 'Test Task',
        description: 'Test Description',
        status: 'pending',
        dueDate: new Date(Date.now() + 86400000).toISOString(), // Tomorrow
      };

      const response = await request(app)
        .post('/api/tasks')
        .send(taskData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('Task created successfully');
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data.title).toBe(taskData.title);
      expect(response.body.data.description).toBe(taskData.description);
      expect(response.body.data.status).toBe(taskData.status);
    });

    it('should create a task without description', async () => {
      const taskData = {
        title: 'Test Task Without Description',
        status: 'in-progress',
        dueDate: new Date(Date.now() + 86400000).toISOString(),
      };

      const response = await request(app)
        .post('/api/tasks')
        .send(taskData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.title).toBe(taskData.title);
      expect(response.body.data.description).toBeUndefined();
    });

    it('should return 400 if title is missing', async () => {
      const taskData = {
        status: 'pending',
        dueDate: new Date(Date.now() + 86400000).toISOString(),
      };

      const response = await request(app)
        .post('/api/tasks')
        .send(taskData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.errors).toBeDefined();
    });

    it('should return 400 if status is missing', async () => {
      const taskData = {
        title: 'Test Task',
        dueDate: new Date(Date.now() + 86400000).toISOString(),
      };

      const response = await request(app)
        .post('/api/tasks')
        .send(taskData)
        .expect(400);

      expect(response.body.success).toBe(false);
    });

    it('should return 400 if dueDate is missing', async () => {
      const taskData = {
        title: 'Test Task',
        status: 'pending',
      };

      const response = await request(app)
        .post('/api/tasks')
        .send(taskData)
        .expect(400);

      expect(response.body.success).toBe(false);
    });

    it('should return 400 if status is invalid', async () => {
      const taskData = {
        title: 'Test Task',
        status: 'invalid-status',
        dueDate: new Date(Date.now() + 86400000).toISOString(),
      };

      const response = await request(app)
        .post('/api/tasks')
        .send(taskData)
        .expect(400);

      expect(response.body.success).toBe(false);
    });

    it('should return 400 if dueDate is in the past', async () => {
      const taskData = {
        title: 'Test Task',
        status: 'pending',
        dueDate: new Date(Date.now() - 86400000).toISOString(), // Yesterday
      };

      const response = await request(app)
        .post('/api/tasks')
        .send(taskData)
        .expect(400);

      expect(response.body.success).toBe(false);
    });

    it('should return 400 if title is too long', async () => {
      const taskData = {
        title: 'a'.repeat(256), // Exceeds 255 character limit
        status: 'pending',
        dueDate: new Date(Date.now() + 86400000).toISOString(),
      };

      const response = await request(app)
        .post('/api/tasks')
        .send(taskData)
        .expect(400);

      expect(response.body.success).toBe(false);
    });
  });
});


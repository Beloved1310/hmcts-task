import { CreateTaskRequest } from '../../types/task';

// Use manual mock for axios
jest.mock('axios');
import axios from 'axios';
import { mockPost, mockCreate } from '../../__mocks__/axios';

const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('taskService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (mockCreate as jest.Mock).mockReturnValue({
      post: mockPost,
      interceptors: {
        request: { use: jest.fn() },
        response: { use: jest.fn() },
      },
    });
  });

  describe('createTask', () => {
    it('should create a task successfully', async () => {
      const taskData: CreateTaskRequest = {
        title: 'Test Task',
        description: 'Test Description',
        status: 'pending',
        dueDate: '2024-12-31T23:59:59Z',
      };

      const mockResponse = {
        data: {
          success: true,
          message: 'Task created successfully',
          data: {
            id: 1,
            title: 'Test Task',
            description: 'Test Description',
            status: 'pending',
            dueDate: '2024-12-31T23:59:59Z',
            createdAt: '2024-01-01T00:00:00Z',
            updatedAt: '2024-01-01T00:00:00Z',
          },
        },
      };

      mockPost.mockResolvedValue(mockResponse);

      // Import after mock is set up
      const { taskService } = require('../api');
      const result = await taskService.createTask(taskData);

      expect(result.success).toBe(true);
      expect(result.data.title).toBe(taskData.title);
      expect(mockPost).toHaveBeenCalledWith('/api/tasks', taskData);
    });

    it('should handle API errors', async () => {
      const taskData: CreateTaskRequest = {
        title: 'Test Task',
        status: 'pending',
        dueDate: '2024-12-31T23:59:59Z',
      };

      const mockError = {
        response: {
          data: {
            success: false,
            message: 'Validation failed',
            errors: [
              { param: 'title', msg: 'Title is required' },
            ],
          },
        },
      };

      mockPost.mockRejectedValue(mockError);

      const { taskService } = require('../api');
      
      await expect(taskService.createTask(taskData)).rejects.toEqual(mockError);
    });
  });
});


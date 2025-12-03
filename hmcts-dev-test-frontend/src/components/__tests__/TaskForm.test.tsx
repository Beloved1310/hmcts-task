import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import TaskForm from '../TaskForm';
import axios from 'axios';

// Mock axios
jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('TaskForm', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render form fields', () => {
    render(<TaskForm />);

    expect(screen.getByLabelText(/Task Title/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Description/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Status/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Due Date/i)).toBeInTheDocument();
  });

  it('should display form data when user types', () => {
    render(<TaskForm />);

    const titleInput = screen.getByLabelText(/Task Title/i) as HTMLInputElement;
    const descriptionInput = screen.getByLabelText(/Description/i) as HTMLTextAreaElement;

    fireEvent.change(titleInput, { target: { value: 'Test Task' } });
    fireEvent.change(descriptionInput, { target: { value: 'Test Description' } });

    expect(titleInput.value).toBe('Test Task');
    expect(descriptionInput.value).toBe('Test Description');
  });

  it('should display validation errors', async () => {
    render(<TaskForm />);

    const submitButton = screen.getByRole('button', { name: /Create Task/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Title is required')).toBeInTheDocument();
      expect(screen.getByText('Due date is required')).toBeInTheDocument();
    });
  });

  it('should submit form successfully', async () => {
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
        },
      },
    };

    mockedAxios.post.mockResolvedValueOnce(mockResponse);

    render(<TaskForm />);

    // Fill in form
    fireEvent.change(screen.getByLabelText(/Task Title/i), { target: { value: 'Test Task' } });
    fireEvent.change(screen.getByLabelText(/Status/i), { target: { value: 'pending' } });
    
    const futureDate = new Date(Date.now() + 86400000).toISOString().slice(0, 16);
    fireEvent.change(screen.getByLabelText(/Due Date/i), { target: { value: futureDate } });

    // Submit form
    const submitButton = screen.getByRole('button', { name: /Create Task/i });
    fireEvent.click(submitButton);

    // Wait for success modal
    await waitFor(() => {
      const texts = screen.getAllByText('Task created successfully');
      expect(texts.length).toBeGreaterThan(0);
      expect(screen.getByText('Close')).toBeInTheDocument();
    });
  });

  it('should show error modal when task creation fails', async () => {
    const mockError = {
      response: {
        data: {
          success: false,
          message: 'Task failed',
          errors: [{ param: 'title', msg: 'Title is required' }],
        },
      },
    };

    mockedAxios.post.mockRejectedValueOnce(mockError);

    render(<TaskForm />);

    // Fill in form with valid data
    fireEvent.change(screen.getByLabelText(/Task Title/i), { target: { value: 'Test Task' } });
    fireEvent.change(screen.getByLabelText(/Status/i), { target: { value: 'pending' } });
    
    const futureDate = new Date(Date.now() + 86400000).toISOString().slice(0, 16);
    fireEvent.change(screen.getByLabelText(/Due Date/i), { target: { value: futureDate } });

    // Submit form
    const submitButton = screen.getByRole('button', { name: /Create Task/i });
    fireEvent.click(submitButton);

    // Wait for error modal (API error)
    await waitFor(() => {
      const texts = screen.getAllByText('Task failed');
      expect(texts.length).toBeGreaterThan(0);
      expect(screen.getByText('Close')).toBeInTheDocument();
    }, { timeout: 3000 });
  });

  it('should show loading state when submitting', async () => {
    mockedAxios.post.mockImplementation(() => new Promise(() => {})); // Never resolves

    render(<TaskForm />);

    // Fill in form
    fireEvent.change(screen.getByLabelText(/Task Title/i), { target: { value: 'Test Task' } });
    fireEvent.change(screen.getByLabelText(/Status/i), { target: { value: 'pending' } });
    
    const futureDate = new Date(Date.now() + 86400000).toISOString().slice(0, 16);
    fireEvent.change(screen.getByLabelText(/Due Date/i), { target: { value: futureDate } });

    // Submit form
    const submitButton = screen.getByRole('button', { name: /Create Task/i });
    fireEvent.click(submitButton);

    // Check for loading state
    await waitFor(() => {
      expect(screen.getByText(/Creating Task/i)).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /Creating Task/i })).toBeDisabled();
    });
  });
});

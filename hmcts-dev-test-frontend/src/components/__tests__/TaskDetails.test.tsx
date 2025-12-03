import React from 'react';
import { render, screen } from '@testing-library/react';
import TaskDetails from '../TaskDetails';
import { Task } from '../../types/task';

describe('TaskDetails', () => {
  const mockTask: Task = {
    id: 1,
    title: 'Test Task',
    description: 'Test Description',
    status: 'pending',
    dueDate: '2024-12-31T23:59:59Z',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  };

  it('should render task details correctly', () => {
    render(<TaskDetails task={mockTask} />);

    expect(screen.getByText('Task Details')).toBeInTheDocument();
    expect(screen.getByText('#1')).toBeInTheDocument();
    expect(screen.getByText('Test Task')).toBeInTheDocument();
    expect(screen.getByText('Test Description')).toBeInTheDocument();
    expect(screen.getByText('Pending')).toBeInTheDocument();
  });

  it('should render task without description', () => {
    const taskWithoutDescription: Task = {
      ...mockTask,
      description: undefined,
    };

    render(<TaskDetails task={taskWithoutDescription} />);

    expect(screen.getByText('Test Task')).toBeInTheDocument();
    expect(screen.queryByText('Test Description')).not.toBeInTheDocument();
  });

  it('should render task without createdAt', () => {
    const taskWithoutCreatedAt: Task = {
      ...mockTask,
      createdAt: undefined,
    };

    render(<TaskDetails task={taskWithoutCreatedAt} />);

    expect(screen.getByText('Test Task')).toBeInTheDocument();
  });

  it('should display correct status label', () => {
    const completedTask: Task = {
      ...mockTask,
      status: 'completed',
    };

    render(<TaskDetails task={completedTask} />);

    expect(screen.getByText('Completed')).toBeInTheDocument();
  });
});


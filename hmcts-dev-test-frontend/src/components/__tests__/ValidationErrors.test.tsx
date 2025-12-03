import React from 'react';
import { render, screen } from '@testing-library/react';
import ValidationErrors from '../ValidationErrors';
import { FormErrors } from '../../types/task';

describe('ValidationErrors', () => {
  it('should render nothing when there are no errors', () => {
    const errors: FormErrors = {};
    const { container } = render(<ValidationErrors errors={errors} />);
    expect(container.firstChild).toBeNull();
  });

  it('should render title error', () => {
    const errors: FormErrors = {
      title: 'Title is required',
    };

    render(<ValidationErrors errors={errors} />);

    expect(screen.getByText('Validation Errors')).toBeInTheDocument();
    expect(screen.getByText(/Title:/)).toBeInTheDocument();
    expect(screen.getByText('Title is required')).toBeInTheDocument();
  });

  it('should render description error', () => {
    const errors: FormErrors = {
      description: 'Description is too long',
    };

    render(<ValidationErrors errors={errors} />);

    expect(screen.getByText(/Description:/)).toBeInTheDocument();
    expect(screen.getByText('Description is too long')).toBeInTheDocument();
  });

  it('should render status error', () => {
    const errors: FormErrors = {
      status: 'Status is required',
    };

    render(<ValidationErrors errors={errors} />);

    expect(screen.getByText(/Status:/)).toBeInTheDocument();
    expect(screen.getByText('Status is required')).toBeInTheDocument();
  });

  it('should render dueDate error', () => {
    const errors: FormErrors = {
      dueDate: 'Due date must be in the future',
    };

    render(<ValidationErrors errors={errors} />);

    expect(screen.getByText(/Due Date:/)).toBeInTheDocument();
    expect(screen.getByText('Due date must be in the future')).toBeInTheDocument();
  });

  it('should render general error', () => {
    const errors: FormErrors = {
      general: 'An error occurred',
    };

    render(<ValidationErrors errors={errors} />);

    expect(screen.getByText(/Error:/)).toBeInTheDocument();
    expect(screen.getByText('An error occurred')).toBeInTheDocument();
  });

  it('should render multiple errors', () => {
    const errors: FormErrors = {
      title: 'Title is required',
      status: 'Status is required',
      dueDate: 'Due date is required',
    };

    render(<ValidationErrors errors={errors} />);

    expect(screen.getByText('Title is required')).toBeInTheDocument();
    expect(screen.getByText('Status is required')).toBeInTheDocument();
    expect(screen.getByText('Due date is required')).toBeInTheDocument();
  });
});


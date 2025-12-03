import { validateTaskForm, hasFormErrors } from '../validation';
import { TaskFormData, FormErrors } from '../../types/task';

describe('validation', () => {
  describe('validateTaskForm', () => {
    it('should return no errors for valid form data', () => {
      const validFormData: TaskFormData = {
        title: 'Test Task',
        description: 'Test Description',
        status: 'pending',
        dueDate: new Date(Date.now() + 86400000).toISOString().slice(0, 16), // Tomorrow
      };

      const errors = validateTaskForm(validFormData);
      expect(Object.keys(errors).length).toBe(0);
    });

    it('should return error if title is empty', () => {
      const formData: TaskFormData = {
        title: '',
        description: '',
        status: 'pending',
        dueDate: new Date(Date.now() + 86400000).toISOString().slice(0, 16),
      };

      const errors = validateTaskForm(formData);
      expect(errors.title).toBe('Title is required');
    });

    it('should return error if title is too long', () => {
      const formData: TaskFormData = {
        title: 'a'.repeat(256),
        description: '',
        status: 'pending',
        dueDate: new Date(Date.now() + 86400000).toISOString().slice(0, 16),
      };

      const errors = validateTaskForm(formData);
      expect(errors.title).toBe('Title must not exceed 255 characters');
    });

    it('should return error if description is too long', () => {
      const formData: TaskFormData = {
        title: 'Test Task',
        description: 'a'.repeat(1001),
        status: 'pending',
        dueDate: new Date(Date.now() + 86400000).toISOString().slice(0, 16),
      };

      const errors = validateTaskForm(formData);
      expect(errors.description).toBe('Description must not exceed 1000 characters');
    });

    it('should return error if status is empty', () => {
      const formData: TaskFormData = {
        title: 'Test Task',
        description: '',
        status: '',
        dueDate: new Date(Date.now() + 86400000).toISOString().slice(0, 16),
      };

      const errors = validateTaskForm(formData);
      expect(errors.status).toBe('Status is required');
    });

    it('should return error if due date is empty', () => {
      const formData: TaskFormData = {
        title: 'Test Task',
        description: '',
        status: 'pending',
        dueDate: '',
      };

      const errors = validateTaskForm(formData);
      expect(errors.dueDate).toBe('Due date is required');
    });

    it('should return error if due date is in the past', () => {
      const formData: TaskFormData = {
        title: 'Test Task',
        description: '',
        status: 'pending',
        dueDate: new Date(Date.now() - 86400000).toISOString().slice(0, 16), // Yesterday
      };

      const errors = validateTaskForm(formData);
      expect(errors.dueDate).toBe('Due date must be in the future');
    });

    it('should allow description to be empty', () => {
      const formData: TaskFormData = {
        title: 'Test Task',
        description: '',
        status: 'pending',
        dueDate: new Date(Date.now() + 86400000).toISOString().slice(0, 16),
      };

      const errors = validateTaskForm(formData);
      expect(errors.description).toBeUndefined();
    });
  });

  describe('hasFormErrors', () => {
    it('should return true if errors object has error messages', () => {
      const errors: FormErrors = {
        title: 'Title is required',
      };
      expect(hasFormErrors(errors)).toBe(true);
    });

    it('should return false if errors object is empty', () => {
      const errors: FormErrors = {};
      expect(hasFormErrors(errors)).toBe(false);
    });

    it('should return false if all error values are undefined', () => {
      const errors: FormErrors = {
        title: undefined,
        description: undefined,
      };
      expect(hasFormErrors(errors)).toBe(false);
    });

    it('should return false if all error values are empty strings', () => {
      const errors: FormErrors = {
        title: '',
        description: '',
      };
      expect(hasFormErrors(errors)).toBe(false);
    });
  });
});


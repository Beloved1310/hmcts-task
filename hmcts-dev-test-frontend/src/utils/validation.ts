import { TaskFormData, FormErrors } from '../types/task';

/**
 * Validate task form data
 */
export const validateTaskForm = (formData: TaskFormData): FormErrors => {
  const errors: FormErrors = {};

  if (!formData.title.trim()) {
    errors.title = 'Title is required';
  } else if (formData.title.length > 255) {
    errors.title = 'Title must not exceed 255 characters';
  }

  if (formData.description.length > 1000) {
    errors.description = 'Description must not exceed 1000 characters';
  }

  if (!formData.status) {
    errors.status = 'Status is required';
  }

  if (!formData.dueDate) {
    errors.dueDate = 'Due date is required';
  } else {
    const dueDate = new Date(formData.dueDate);
    const now = new Date();
    if (dueDate < now) {
      errors.dueDate = 'Due date must be in the future';
    }
  }

  return errors;
};

/**
 * Check if form has any errors
 */
export const hasFormErrors = (errors: FormErrors): boolean => {
  return Object.values(errors).some((error) => error !== undefined && error !== null && error !== '');
};


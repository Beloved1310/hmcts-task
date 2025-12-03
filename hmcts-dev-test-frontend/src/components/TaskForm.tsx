import React, { useState } from 'react';
import axios from 'axios';
import Modal from './Modal';

interface FormErrors {
  title?: string;
  description?: string;
  status?: string;
  dueDate?: string;
  general?: string;
}

const TaskForm: React.FC = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'pending',
    dueDate: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<'success' | 'error'>('success');
  const [modalMessage, setModalMessage] = useState('');

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.length > 255) {
      newErrors.title = 'Title must not exceed 255 characters';
    }

    if (formData.description.length > 1000) {
      newErrors.description = 'Description must not exceed 1000 characters';
    }

    if (!formData.status) {
      newErrors.status = 'Status is required';
    }

    if (!formData.dueDate) {
      newErrors.dueDate = 'Due date is required';
    } else {
      const dueDate = new Date(formData.dueDate);
      const now = new Date();
      if (dueDate < now) {
        newErrors.dueDate = 'Due date must be in the future';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setErrors({});
    setShowModal(false);

    try {
      const response = await axios.post('/api/tasks', {
        title: formData.title.trim(),
        description: formData.description.trim() || undefined,
        status: formData.status,
        dueDate: new Date(formData.dueDate).toISOString(),
      });

      if (response.data.success) {
        setModalType('success');
        setModalMessage('Task created successfully');
        setShowModal(true);
        // Reset form
        setFormData({
          title: '',
          description: '',
          status: 'pending',
          dueDate: '',
        });
      }
    } catch (error: any) {
      if (error.response?.data?.errors) {
        // Validation errors from backend
        const backendErrors: FormErrors = {};
        error.response.data.errors.forEach((err: any) => {
          const field = err.param || err.path;
          backendErrors[field as keyof FormErrors] = err.msg;
        });
        setErrors(backendErrors);
        
        // Show modal for validation errors
        setModalType('error');
        setModalMessage('Task failed');
        setShowModal(true);
      } else {
        const errorMessage = error.response?.data?.message || 'An error occurred while creating the task';
        setErrors({
          general: errorMessage,
        });
        
        // Show modal for general errors
        setModalType('error');
        setModalMessage('Task failed');
        setShowModal(true);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Success Modal */}
      <Modal
        isOpen={showModal && modalType === 'success'}
        onClose={() => setShowModal(false)}
        type="success"
        title="Task created successfully"
        message={modalMessage}
      />

      {/* Error Modal */}
      <Modal
        isOpen={showModal && modalType === 'error'}
        onClose={() => setShowModal(false)}
        type="error"
        title="Task failed"
        message={modalMessage}
      />

      {/* Task Creation Form */}
      <div className="card shadow-2xl animate-slide-up">
        <div className="mb-6 pb-4 border-b border-cyan-200">
          <h2 className="text-3xl font-bold text-cyan-700 mb-2">Create New Task</h2>
          <p className="text-cyan-600">Fill in the details below to create a new task for caseworkers</p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          {/* Title Field */}
          <div>
            <label htmlFor="title" className="form-label">
              Task Title <span className="text-cyan-500">*</span>
            </label>
            <input
              id="title"
              name="title"
              type="text"
              value={formData.title}
              onChange={handleChange}
              maxLength={255}
              required
              className={`form-input ${errors.title ? 'form-input-error' : ''}`}
              placeholder="Enter task title..."
              aria-describedby={errors.title ? 'title-error' : undefined}
            />
            {errors.title && (
                <p id="title-error" className="mt-2 text-sm text-cyan-600 flex items-center">
                <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                {errors.title}
              </p>
            )}
          </div>

          {/* Description Field */}
          <div>
            <label htmlFor="description" className="form-label">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows={5}
              value={formData.description}
              onChange={handleChange}
              maxLength={1000}
              className={`form-input ${errors.description ? 'form-input-error' : ''}`}
              placeholder="Enter task description (optional)..."
              aria-describedby={errors.description ? 'description-error' : undefined}
            />
            <div className="mt-2 flex justify-between items-center">
              <div>
                {errors.description && (
                  <p id="description-error" className="text-sm text-cyan-600 flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {errors.description}
                  </p>
                )}
              </div>
              <p className="text-sm text-cyan-500">
                {formData.description.length}/1000 characters
              </p>
            </div>
          </div>

          {/* Status and Due Date Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Status Field */}
            <div>
              <label htmlFor="status" className="form-label">
                Status <span className="text-cyan-500">*</span>
              </label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                required
                className={`form-input ${errors.status ? 'form-input-error' : ''}`}
                aria-describedby={errors.status ? 'status-error' : undefined}
              >
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
              {errors.status && (
                <p id="status-error" className="mt-2 text-sm text-cyan-600 flex items-center">
                  <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  {errors.status}
                </p>
              )}
            </div>

            {/* Due Date Field */}
            <div>
              <label htmlFor="dueDate" className="form-label">
                Due Date & Time <span className="text-cyan-500">*</span>
              </label>
              <input
                id="dueDate"
                name="dueDate"
                type="datetime-local"
                value={formData.dueDate}
                onChange={handleChange}
                required
                className={`form-input ${errors.dueDate ? 'form-input-error' : ''}`}
                aria-describedby={errors.dueDate ? 'dueDate-error' : undefined}
              />
              {errors.dueDate && (
                <p id="dueDate-error" className="mt-2 text-sm text-cyan-600 flex items-center">
                  <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  {errors.dueDate}
                </p>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <button
              type="submit"
              className="btn-primary w-full md:w-auto min-w-[200px]"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Creating Task...
                </span>
              ) : (
                <span className="flex items-center justify-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Create Task
                </span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;

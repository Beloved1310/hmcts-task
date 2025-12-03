import { useState, useCallback } from 'react';
import { TaskFormData, FormErrors, Task } from '../types/task';
import { validateTaskForm, hasFormErrors } from '../utils/validation';
import { taskService } from '../services/api';
import { INITIAL_FORM_DATA } from '../constants/taskConstants';
import { AxiosError } from 'axios';
import { ApiError } from '../types/task';

interface UseTaskFormReturn {
  formData: TaskFormData;
  errors: FormErrors;
  isSubmitting: boolean;
  createdTask: Task | null;
  showModal: boolean;
  modalType: 'success' | 'error';
  modalMessage: string;
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  handleSubmit: (e: React.FormEvent) => Promise<void>;
  resetForm: () => void;
  closeModal: () => void;
}

export const useTaskForm = (): UseTaskFormReturn => {
  const [formData, setFormData] = useState<TaskFormData>(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdTask, setCreatedTask] = useState<Task | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<'success' | 'error'>('success');
  const [modalMessage, setModalMessage] = useState('');

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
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
    },
    [errors]
  );

  const resetForm = useCallback(() => {
    setFormData(INITIAL_FORM_DATA);
    setErrors({});
    // Don't reset createdTask here - it's needed for the modal
  }, []);

  const closeModal = useCallback(() => {
    setShowModal(false);
    // Reset createdTask when modal is closed
    setCreatedTask(null);
  }, []);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();

      // Validate form
      const validationErrors = validateTaskForm(formData);
      if (hasFormErrors(validationErrors)) {
        setErrors(validationErrors);
        return;
      }

      setIsSubmitting(true);
      setErrors({});
      setShowModal(false);
      setCreatedTask(null);

      try {
        const response = await taskService.createTask({
          title: formData.title.trim(),
          description: formData.description.trim() || undefined,
          status: formData.status,
          dueDate: new Date(formData.dueDate).toISOString(),
        });

        if (response.success) {
          setCreatedTask(response.data);
          setModalType('success');
          setModalMessage('Your task has been created and saved successfully!');
          setShowModal(true);
          // Reset form data but keep createdTask for modal display
          setFormData(INITIAL_FORM_DATA);
          setErrors({});
        }
      } catch (error) {
        const axiosError = error as AxiosError<ApiError>;
        const errorData = axiosError.response?.data;

        if (errorData?.errors) {
          // Validation errors from backend
          const backendErrors: FormErrors = {};
          errorData.errors.forEach((err) => {
            const field = err.param || err.path;
            if (field) {
              backendErrors[field as keyof FormErrors] = err.msg;
            }
          });
          setErrors(backendErrors);

          // Show modal for validation errors
          setModalType('error');
          setModalMessage('Please fix the validation errors below and try again.');
          setShowModal(true);
        } else {
          const errorMessage = errorData?.message || 'An error occurred while creating the task';
          setErrors({
            general: errorMessage,
          });

          // Show modal for general errors
          setModalType('error');
          setModalMessage(errorMessage);
          setShowModal(true);
        }
      } finally {
        setIsSubmitting(false);
      }
    },
    [formData, resetForm]
  );

  return {
    formData,
    errors,
    isSubmitting,
    createdTask,
    showModal,
    modalType,
    modalMessage,
    handleChange,
    handleSubmit,
    resetForm,
    closeModal,
  };
};


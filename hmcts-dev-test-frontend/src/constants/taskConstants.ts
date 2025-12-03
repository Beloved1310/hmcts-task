export const TASK_STATUSES = {
  PENDING: 'pending',
  IN_PROGRESS: 'in-progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
} as const;

export const TASK_STATUS_OPTIONS = [
  { value: TASK_STATUSES.PENDING, label: 'Pending' },
  { value: TASK_STATUSES.IN_PROGRESS, label: 'In Progress' },
  { value: TASK_STATUSES.COMPLETED, label: 'Completed' },
  { value: TASK_STATUSES.CANCELLED, label: 'Cancelled' },
] as const;

export const FORM_LIMITS = {
  TITLE_MAX_LENGTH: 255,
  DESCRIPTION_MAX_LENGTH: 1000,
} as const;

export const INITIAL_FORM_DATA = {
  title: '',
  description: '',
  status: TASK_STATUSES.PENDING,
  dueDate: '',
} as const;


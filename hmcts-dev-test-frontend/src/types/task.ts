export interface Task {
  id: number;
  title: string;
  description?: string;
  status: string;
  dueDate: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface TaskFormData {
  title: string;
  description: string;
  status: string;
  dueDate: string;
}

export interface FormErrors {
  title?: string;
  description?: string;
  status?: string;
  dueDate?: string;
  general?: string;
}

export interface CreateTaskRequest {
  title: string;
  description?: string;
  status: string;
  dueDate: string;
}

export interface CreateTaskResponse {
  success: boolean;
  message: string;
  data: Task;
}

export interface ApiError {
  success: boolean;
  message: string;
  errors?: Array<{
    param?: string;
    path?: string;
    msg: string;
  }>;
}


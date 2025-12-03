export interface Task {
  id?: number;
  title: string;
  description?: string;
  status: string;
  dueDate: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface TaskRow {
  id: number;
  title: string;
  description: string | null;
  status: string;
  due_date: Date;
  created_at: Date;
  updated_at: Date;
}

export const mapRowToTask = (row: TaskRow): Task => {
  return {
    id: row.id,
    title: row.title,
    description: row.description || undefined,
    status: row.status,
    dueDate: row.due_date,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
};


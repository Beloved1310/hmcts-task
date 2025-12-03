import React from 'react';
import { Task } from '../types/task';
import { getStatusColor, getStatusLabel, formatDate, formatDateTime } from '../utils/taskUtils';

interface TaskDetailsProps {
  task: Task;
}

const TaskDetails: React.FC<TaskDetailsProps> = ({ task }) => {
  return (
    <>
      <h4 className="text-lg font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200">
        Task Details
      </h4>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <p className="text-sm font-medium text-gray-500 mb-1">Task ID</p>
          <p className="text-lg font-semibold text-gray-900">#{task.id}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500 mb-1">Status</p>
          <span className={`status-badge ${getStatusColor(task.status)} border`}>
            {getStatusLabel(task.status)}
          </span>
        </div>
        <div className="md:col-span-2">
          <p className="text-sm font-medium text-gray-500 mb-1">Title</p>
          <p className="text-lg font-semibold text-gray-900">{task.title}</p>
        </div>
        {task.description && (
          <div className="md:col-span-2">
            <p className="text-sm font-medium text-gray-500 mb-1">Description</p>
            <p className="text-gray-700 whitespace-pre-wrap">{task.description}</p>
          </div>
        )}
        <div>
          <p className="text-sm font-medium text-gray-500 mb-1">Due Date</p>
          <p className="text-gray-900 font-medium">{formatDate(task.dueDate)}</p>
        </div>
        {task.createdAt && (
          <div>
            <p className="text-sm font-medium text-gray-500 mb-1">Created</p>
            <p className="text-gray-600 text-sm">{formatDateTime(task.createdAt)}</p>
          </div>
        )}
      </div>
    </>
  );
};

export default TaskDetails;


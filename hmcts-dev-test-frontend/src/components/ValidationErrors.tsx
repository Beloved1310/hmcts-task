import React from 'react';
import { FormErrors } from '../types/task';

interface ValidationErrorsProps {
  errors: FormErrors;
}

const ValidationErrors: React.FC<ValidationErrorsProps> = ({ errors }) => {
  if (Object.keys(errors).length === 0) {
    return null;
  }

  return (
    <div className="space-y-2">
      <h4 className="text-lg font-semibold text-gray-800 mb-3 pb-2 border-b border-gray-200">
        Validation Errors
      </h4>
      <ul className="list-disc list-inside space-y-1">
        {errors.title && (
          <li className="text-red-700">
            <span className="font-medium">Title:</span> {errors.title}
          </li>
        )}
        {errors.description && (
          <li className="text-red-700">
            <span className="font-medium">Description:</span> {errors.description}
          </li>
        )}
        {errors.status && (
          <li className="text-red-700">
            <span className="font-medium">Status:</span> {errors.status}
          </li>
        )}
        {errors.dueDate && (
          <li className="text-red-700">
            <span className="font-medium">Due Date:</span> {errors.dueDate}
          </li>
        )}
        {errors.general && (
          <li className="text-red-700">
            <span className="font-medium">Error:</span> {errors.general}
          </li>
        )}
      </ul>
    </div>
  );
};

export default ValidationErrors;


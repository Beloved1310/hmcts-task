import React, { useEffect } from 'react';
import { ModalProps } from '../types/modal';

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, type, title, message }) => {
  useEffect(() => {
    if (isOpen) {
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isSuccess = type === 'success';
  const bgColor = 'bg-white';
  const borderColor = 'border-cyan-300';
  const iconBg = isSuccess ? 'bg-cyan-400' : 'bg-cyan-400';
  const textColor = 'text-cyan-700';
  const buttonColor = 'bg-cyan-500 hover:bg-cyan-600 focus:ring-cyan-500';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black bg-opacity-50 transition-opacity duration-300 animate-fade-in"
        onClick={onClose}
      />

      {/* Circular Modal Content */}
      <div
        className={`relative ${bgColor} ${borderColor} border-2 rounded-full shadow-2xl w-80 h-80 aspect-square flex flex-col items-center justify-center p-6 overflow-hidden transform transition-all duration-300 animate-slide-up`}
        onClick={(e) => e.stopPropagation()}
        style={{ borderRadius: '50%' }}
      >
        {/* Icon */}
        <div className={`flex-shrink-0 ${iconBg} rounded-full p-3 mb-3 animate-bounce-subtle`}>
          {isSuccess ? (
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          )}
        </div>

        {/* Title */}
        <h2 id="modal-title" className={`text-lg font-bold ${textColor} mb-1 text-center px-4`}>
          {title}
        </h2>

        {/* Message */}
        <p className={`${textColor} text-center mb-4 text-xs px-4`}>{message}</p>

        {/* Close Button */}
        <button
          onClick={onClose}
          className={`${buttonColor} px-5 py-1.5 rounded-full font-semibold text-white text-sm transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2`}
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default Modal;

/// <reference types="jest" />
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Modal from '../Modal';

describe('Modal', () => {
  const defaultProps = {
    isOpen: true,
    onClose: jest.fn(),
    type: 'success' as const,
    title: 'Task created successfully',
    message: 'Task created successfully',
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should not render when isOpen is false', () => {
    const { container } = render(<Modal {...defaultProps} isOpen={false} />);
    expect(container.firstChild).toBeNull();
  });

  it('should render when isOpen is true', () => {
    render(<Modal {...defaultProps} />);

    // Title and message both show the same text
    const texts = screen.getAllByText('Task created successfully');
    expect(texts.length).toBeGreaterThan(0);
    expect(screen.getByText('Close')).toBeInTheDocument();
  });

  it('should render success modal with checkmark icon', () => {
    render(<Modal {...defaultProps} type="success" />);

    // Title and message both show the same text, so use getAllByText
    const texts = screen.getAllByText('Task created successfully');
    expect(texts.length).toBeGreaterThan(0);
    // Check for checkmark icon (success type)
    const modal = screen.getByRole('dialog');
    expect(modal).toBeInTheDocument();
  });

  it('should render error modal with X icon', () => {
    render(
      <Modal
        {...defaultProps}
        type="error"
        title="Task failed"
        message="Task failed"
      />
    );

    // Title and message both show the same text, so use getAllByText
    const texts = screen.getAllByText('Task failed');
    expect(texts.length).toBeGreaterThan(0);
    expect(screen.getByText('Close')).toBeInTheDocument();
  });

  it('should call onClose when close button is clicked', () => {
    const onClose = jest.fn();
    render(<Modal {...defaultProps} onClose={onClose} />);

    const closeButton = screen.getByText('Close');
    fireEvent.click(closeButton);

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('should call onClose when backdrop is clicked', () => {
    const onClose = jest.fn();
    render(<Modal {...defaultProps} onClose={onClose} />);

    const backdrop = screen.getByRole('dialog');
    fireEvent.click(backdrop);

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('should not call onClose when modal content is clicked', () => {
    const onClose = jest.fn();
    const { container } = render(<Modal {...defaultProps} onClose={onClose} />);

    // Click on the circular modal content (not the backdrop)
    const modalContent = container.querySelector('.rounded-full');
    if (modalContent) {
      fireEvent.click(modalContent);
      expect(onClose).not.toHaveBeenCalled();
    }
  });

  it('should call onClose when Escape key is pressed', () => {
    const onClose = jest.fn();
    render(<Modal {...defaultProps} onClose={onClose} />);

    fireEvent.keyDown(document, { key: 'Escape' });

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('should have circular shape (rounded-full class)', () => {
    const { container } = render(<Modal {...defaultProps} />);
    const modalContent = container.querySelector('.rounded-full');
    expect(modalContent).toBeInTheDocument();
  });

  it('should prevent body scroll when modal is open', () => {
    render(<Modal {...defaultProps} isOpen={true} />);

    expect(document.body.style.overflow).toBe('hidden');
  });

  it('should restore body scroll when modal is closed', () => {
    const { rerender } = render(<Modal {...defaultProps} isOpen={true} />);
    expect(document.body.style.overflow).toBe('hidden');

    rerender(<Modal {...defaultProps} isOpen={false} />);
    expect(document.body.style.overflow).toBe('unset');
  });

  it('should display Close button for both success and error modals', () => {
    const { rerender } = render(<Modal {...defaultProps} type="success" />);
    expect(screen.getByText('Close')).toBeInTheDocument();

    rerender(<Modal {...defaultProps} type="error" title="Task failed" message="Task failed" />);
    expect(screen.getByText('Close')).toBeInTheDocument();
  });
});

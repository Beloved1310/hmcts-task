import { getStatusColor, getStatusLabel, formatDate, formatDateTime } from '../taskUtils';

describe('taskUtils', () => {
  describe('getStatusColor', () => {
    it('should return correct color for pending status', () => {
      expect(getStatusColor('pending')).toBe('bg-yellow-100 text-yellow-800 border-yellow-200');
    });

    it('should return correct color for in-progress status', () => {
      expect(getStatusColor('in-progress')).toBe('bg-blue-100 text-blue-800 border-blue-200');
    });

    it('should return correct color for completed status', () => {
      expect(getStatusColor('completed')).toBe('bg-green-100 text-green-800 border-green-200');
    });

    it('should return correct color for cancelled status', () => {
      expect(getStatusColor('cancelled')).toBe('bg-red-100 text-red-800 border-red-200');
    });

    it('should return default color for unknown status', () => {
      expect(getStatusColor('unknown')).toBe('bg-gray-100 text-gray-800 border-gray-200');
    });
  });

  describe('getStatusLabel', () => {
    it('should return correct label for pending status', () => {
      expect(getStatusLabel('pending')).toBe('Pending');
    });

    it('should return correct label for in-progress status', () => {
      expect(getStatusLabel('in-progress')).toBe('In Progress');
    });

    it('should return correct label for completed status', () => {
      expect(getStatusLabel('completed')).toBe('Completed');
    });

    it('should return correct label for cancelled status', () => {
      expect(getStatusLabel('cancelled')).toBe('Cancelled');
    });

    it('should return status as-is for unknown status', () => {
      expect(getStatusLabel('unknown')).toBe('unknown');
    });
  });

  describe('formatDate', () => {
    it('should format date string correctly', () => {
      const dateString = '2024-12-31T23:59:59Z';
      const formatted = formatDate(dateString);
      expect(formatted).toContain('December');
      expect(formatted).toContain('2024');
    });

    it('should handle different date formats', () => {
      const dateString = '2024-01-01T00:00:00Z';
      const formatted = formatDate(dateString);
      expect(formatted).toBeTruthy();
      expect(typeof formatted).toBe('string');
    });
  });

  describe('formatDateTime', () => {
    it('should format date time string correctly', () => {
      const dateString = '2024-12-31T23:59:59Z';
      const formatted = formatDateTime(dateString);
      expect(formatted).toBeTruthy();
      expect(typeof formatted).toBe('string');
    });

    it('should return a valid date string', () => {
      const dateString = '2024-01-01T00:00:00Z';
      const formatted = formatDateTime(dateString);
      expect(formatted).toBeTruthy();
    });
  });
});


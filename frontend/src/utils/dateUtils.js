import { format, isPast, isToday, addDays, formatDistanceToNow } from 'date-fns';

/**
 * Format a date string to a readable display format.
 * @param {string|Date} date
 * @returns {string} e.g. "Jul 25, 2026"
 */
export const formatDate = (date) => format(new Date(date), 'MMM d, yyyy');

/**
 * Returns relative time from now, e.g. "3 days ago"
 */
export const fromNow = (date) =>
  formatDistanceToNow(new Date(date), { addSuffix: true });

/**
 * Check if a task's due date is overdue (past and not completed).
 * @param {string|Date} dueDate
 * @param {string} status
 */
export const isOverdue = (dueDate, status) =>
  isPast(new Date(dueDate)) && !isToday(new Date(dueDate)) && status !== 'Completed';

/**
 * Check if a task is due within the next 2 days.
 */
export const isDueSoon = (dueDate, status) => {
  const d = new Date(dueDate);
  return !isOverdue(dueDate, status) && d <= addDays(new Date(), 2) && status !== 'Completed';
};

/**
 * Returns a CSS class suffix based on due date urgency.
 */
export const dueDateClass = (dueDate, status) => {
  if (isOverdue(dueDate, status)) return 'overdue';
  if (isDueSoon(dueDate, status)) return 'soon';
  return '';
};

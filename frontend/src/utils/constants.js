/**
 * Priority config — color, background, and label for each priority level.
 */
export const PRIORITY_CONFIG = {
  Low: {
    color: 'var(--low)',
    bg: 'var(--low-bg)',
    emoji: '🟢',
  },
  Medium: {
    color: 'var(--medium)',
    bg: 'var(--medium-bg)',
    emoji: '🟡',
  },
  High: {
    color: 'var(--high)',
    bg: 'var(--high-bg)',
    emoji: '🔴',
  },
};

/**
 * Status config — color, background, icon, and next status in the cycle.
 */
export const STATUS_CONFIG = {
  Pending: {
    color: 'var(--pending)',
    bg: 'var(--pending-bg)',
    emoji: '⏳',
    next: 'In Progress',
  },
  'In Progress': {
    color: 'var(--inprogress)',
    bg: 'var(--inprogress-bg)',
    emoji: '🔄',
    next: 'Completed',
  },
  Completed: {
    color: 'var(--completed)',
    bg: 'var(--completed-bg)',
    emoji: '✅',
    next: 'Pending',
  },
};

export const PRIORITY_OPTIONS = ['Low', 'Medium', 'High'];
export const STATUS_OPTIONS = ['Pending', 'In Progress', 'Completed'];
export const FILTER_PRIORITIES = ['All', ...PRIORITY_OPTIONS];
export const FILTER_STATUSES = ['All', ...STATUS_OPTIONS];

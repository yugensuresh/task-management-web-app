import { useState } from 'react';
import { format, isPast, isToday, addDays } from 'date-fns';
import { FiEdit2, FiTrash2, FiCalendar, FiX, FiCheck } from 'react-icons/fi';
import { useTaskContext } from '../context/TaskContext';

const STATUS_CYCLE = {
  Pending: 'In Progress',
  'In Progress': 'Completed',
  Completed: 'Pending',
};

const STATUS_ICONS = {
  Pending: '⏳',
  'In Progress': '🔄',
  Completed: '✅',
};

const TaskCard = ({ task, onEdit }) => {
  const { removeTask, editTask } = useTaskContext();
  const [showConfirm, setShowConfirm] = useState(false);
  const [cycling, setCycling] = useState(false);

  const handleStatusCycle = async () => {
    if (cycling) return;
    setCycling(true);
    await editTask(task._id, { status: STATUS_CYCLE[task.status] });
    setCycling(false);
  };

  const handleDelete = async () => {
    await removeTask(task._id);
    setShowConfirm(false);
  };

  const dueDate = new Date(task.dueDate);
  const isOverdue = isPast(dueDate) && !isToday(dueDate) && task.status !== 'Completed';
  const isSoon = !isOverdue && dueDate <= addDays(new Date(), 2) && task.status !== 'Completed';

  const statusClassName = task.status.replace(' ', '');

  return (
    <>
      <div className={`task-card priority-${task.priority}`}>
        {/* Header */}
        <div className="task-card-header">
          <div className="task-card-meta">
            <span className={`badge badge-priority-${task.priority}`}>
              {task.priority === 'High' ? '🔴' : task.priority === 'Medium' ? '🟡' : '🟢'}{' '}
              {task.priority}
            </span>
            <span className={`badge badge-status-${statusClassName}`}>
              {STATUS_ICONS[task.status]} {task.status}
            </span>
          </div>
          <div className="task-card-actions">
            <button
              id={`edit-task-${task._id}`}
              className="action-btn action-btn-edit"
              onClick={() => onEdit(task)}
              title="Edit task"
              aria-label="Edit task"
            >
              <FiEdit2 />
            </button>
            <button
              id={`delete-task-${task._id}`}
              className="action-btn action-btn-delete"
              onClick={() => setShowConfirm(true)}
              title="Delete task"
              aria-label="Delete task"
            >
              <FiTrash2 />
            </button>
          </div>
        </div>

        {/* Title */}
        <h3 className="task-card-title">{task.title}</h3>

        {/* Description */}
        {task.description && (
          <p className="task-card-desc">{task.description}</p>
        )}

        {/* Footer */}
        <div className="task-card-footer">
          <div className={`task-due-date ${isOverdue ? 'overdue' : isSoon ? 'soon' : ''}`}>
            <FiCalendar size={12} />
            {isOverdue ? '⚠ Overdue · ' : isSoon ? '⏰ Due soon · ' : ''}
            {format(dueDate, 'MMM d, yyyy')}
          </div>

          <button
            id={`cycle-status-${task._id}`}
            className="status-cycle-btn"
            onClick={handleStatusCycle}
            disabled={cycling}
            title={`Move to ${STATUS_CYCLE[task.status]}`}
            style={{
              color:
                task.status === 'Completed'
                  ? 'var(--completed)'
                  : task.status === 'In Progress'
                  ? 'var(--inprogress)'
                  : 'var(--pending)',
            }}
          >
            {cycling ? '...' : `→ ${STATUS_CYCLE[task.status]}`}
          </button>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showConfirm && (
        <div
          className="modal-overlay"
          onClick={(e) => e.target === e.currentTarget && setShowConfirm(false)}
        >
          <div className="modal confirm-modal">
            <span className="confirm-icon">🗑️</span>
            <h3 className="confirm-title">Delete Task?</h3>
            <p className="confirm-text">
              Are you sure you want to delete <strong>"{task.title}"</strong>? This action cannot be
              undone.
            </p>
            <div className="form-actions">
              <button
                id={`cancel-delete-${task._id}`}
                className="btn btn-secondary"
                onClick={() => setShowConfirm(false)}
              >
                <FiX /> Cancel
              </button>
              <button
                id={`confirm-delete-${task._id}`}
                className="btn btn-danger"
                onClick={handleDelete}
              >
                <FiCheck /> Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TaskCard;

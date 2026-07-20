import { useState, useEffect } from 'react';
import { FiX, FiAlertCircle } from 'react-icons/fi';
import { useTaskContext } from '../context/TaskContext';

const STATUS_OPTIONS = ['Pending', 'In Progress', 'Completed'];
const PRIORITY_OPTIONS = ['Low', 'Medium', 'High'];

const defaultForm = {
  title: '',
  description: '',
  priority: '',
  dueDate: '',
  status: 'Pending',
};

const TaskForm = ({ onClose, editTask = null }) => {
  const { addTask, editTask: updateTask } = useTaskContext();
  const [form, setForm] = useState(defaultForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  // Populate form if editing
  useEffect(() => {
    if (editTask) {
      setForm({
        title: editTask.title || '',
        description: editTask.description || '',
        priority: editTask.priority || '',
        dueDate: editTask.dueDate ? editTask.dueDate.split('T')[0] : '',
        status: editTask.status || 'Pending',
      });
    }
  }, [editTask]);

  const validate = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = 'Title is required';
    else if (form.title.trim().length > 100) newErrors.title = 'Max 100 characters';
    if (!form.priority) newErrors.priority = 'Priority is required';
    if (!form.dueDate) newErrors.dueDate = 'Due date is required';
    if (form.description.length > 500) newErrors.description = 'Max 500 characters';
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitting(true);
    let success;
    if (editTask) {
      success = await updateTask(editTask._id, form);
    } else {
      success = await addTask(form);
    }
    setSubmitting(false);
    if (success) onClose();
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-header">
          <h2 className="modal-title" id="modal-title">
            {editTask ? '✏️ Edit Task' : '✨ Create Task'}
          </h2>
          <button
            id="modal-close-btn"
            className="modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            <FiX />
          </button>
        </div>

        <form className="form" onSubmit={handleSubmit} noValidate>
          {/* Title */}
          <div className="form-group">
            <label className="form-label" htmlFor="task-title">
              Title <span className="required">*</span>
            </label>
            <input
              id="task-title"
              name="title"
              type="text"
              className={`form-input ${errors.title ? 'error' : ''}`}
              placeholder="Enter task title..."
              value={form.title}
              onChange={handleChange}
              maxLength={100}
            />
            {errors.title && (
              <span className="form-error">
                <FiAlertCircle size={12} /> {errors.title}
              </span>
            )}
          </div>

          {/* Description */}
          <div className="form-group">
            <label className="form-label" htmlFor="task-description">
              Description
            </label>
            <textarea
              id="task-description"
              name="description"
              className={`form-textarea ${errors.description ? 'error' : ''}`}
              placeholder="Add a description (optional)..."
              value={form.description}
              onChange={handleChange}
              maxLength={500}
            />
            {errors.description && (
              <span className="form-error">
                <FiAlertCircle size={12} /> {errors.description}
              </span>
            )}
          </div>

          {/* Priority + Due Date row */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="task-priority">
                Priority <span className="required">*</span>
              </label>
              <select
                id="task-priority"
                name="priority"
                className={`form-select ${errors.priority ? 'error' : ''}`}
                value={form.priority}
                onChange={handleChange}
              >
                <option value="">Select priority...</option>
                {PRIORITY_OPTIONS.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
              {errors.priority && (
                <span className="form-error">
                  <FiAlertCircle size={12} /> {errors.priority}
                </span>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="task-dueDate">
                Due Date <span className="required">*</span>
              </label>
              <input
                id="task-dueDate"
                name="dueDate"
                type="date"
                className={`form-input ${errors.dueDate ? 'error' : ''}`}
                value={form.dueDate}
                onChange={handleChange}
              />
              {errors.dueDate && (
                <span className="form-error">
                  <FiAlertCircle size={12} /> {errors.dueDate}
                </span>
              )}
            </div>
          </div>

          {/* Status (only for editing) */}
          {editTask && (
            <div className="form-group">
              <label className="form-label" htmlFor="task-status">
                Status
              </label>
              <select
                id="task-status"
                name="status"
                className="form-select"
                value={form.status}
                onChange={handleChange}
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          )}

          {/* Actions */}
          <div className="form-actions">
            <button
              id="form-cancel-btn"
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              id="form-submit-btn"
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
            >
              {submitting ? 'Saving...' : editTask ? 'Save Changes' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;

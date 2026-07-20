import { useTaskContext } from '../context/TaskContext';
import TaskCard from './TaskCard';

const TaskList = ({ onEditTask }) => {
  const { tasks, loading } = useTaskContext();

  if (loading) {
    return (
      <div className="task-grid">
        <div className="loading-spinner">
          <div className="spinner" />
          <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Loading tasks...</p>
        </div>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="task-grid">
        <div className="empty-state">
          <div className="empty-state-icon">📋</div>
          <h3>No tasks found</h3>
          <p>Create your first task or adjust your filters to see tasks here.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="task-grid">
      {tasks.map((task) => (
        <TaskCard key={task._id} task={task} onEdit={onEditTask} />
      ))}
    </div>
  );
};

export default TaskList;

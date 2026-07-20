import { FiPlus, FiCheckSquare, FiSun, FiMoon } from 'react-icons/fi';
import { useTaskContext } from '../context/TaskContext';
import { useTheme } from '../context/ThemeContext';

const Navbar = ({ onAddTask }) => {
  const { tasks } = useTaskContext();
  const { theme, toggleTheme } = useTheme();

  const pending = tasks.filter((t) => t.status === 'Pending').length;
  const inProgress = tasks.filter((t) => t.status === 'In Progress').length;
  const completed = tasks.filter((t) => t.status === 'Completed').length;

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Logo */}
        <a className="navbar-logo" href="/">
          <div className="navbar-logo-icon">
            <FiCheckSquare color="white" size={18} />
          </div>
          <span className="navbar-logo-text">TaskForge</span>
        </a>

        {/* Stats chips */}
        <div className="navbar-stats">
          <div className="navbar-stat-chip">
            <span className="dot" style={{ background: '#64748b' }} />
            {pending} Pending
          </div>
          <div className="navbar-stat-chip">
            <span className="dot" style={{ background: '#3b82f6' }} />
            {inProgress} In Progress
          </div>
          <div className="navbar-stat-chip">
            <span className="dot" style={{ background: '#10b981' }} />
            {completed} Done
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <button 
            className="action-btn" 
            onClick={toggleTheme} 
            style={{ width: '36px', height: '36px', background: 'var(--bg-card)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <FiSun size={16} /> : <FiMoon size={16} />}
          </button>

          {/* Add task button */}
          <button id="add-task-btn" className="navbar-add-btn" onClick={onAddTask}>
            <FiPlus size={16} />
            Add Task
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

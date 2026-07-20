import { useTaskContext } from '../context/TaskContext';
import { FiList, FiClock, FiLoader, FiCheckCircle } from 'react-icons/fi';

const StatsBar = () => {
  const { tasks } = useTaskContext();

  const total = tasks.length;
  const pending = tasks.filter((t) => t.status === 'Pending').length;
  const inProgress = tasks.filter((t) => t.status === 'In Progress').length;
  const completed = tasks.filter((t) => t.status === 'Completed').length;

  const stats = [
    {
      icon: <FiList />,
      value: total,
      label: 'Total Tasks',
      color: '#a855f7',
      bg: 'rgba(168, 85, 247, 0.12)',
    },
    {
      icon: <FiClock />,
      value: pending,
      label: 'Pending',
      color: '#64748b',
      bg: 'rgba(100, 116, 139, 0.12)',
    },
    {
      icon: <FiLoader />,
      value: inProgress,
      label: 'In Progress',
      color: '#3b82f6',
      bg: 'rgba(59, 130, 246, 0.12)',
    },
    {
      icon: <FiCheckCircle />,
      value: completed,
      label: 'Completed',
      color: '#10b981',
      bg: 'rgba(16, 185, 129, 0.12)',
    },
  ];

  return (
    <div className="stats-bar">
      {stats.map((stat) => (
        <div className="stat-card" key={stat.label}>
          <div className="stat-icon" style={{ background: stat.bg, color: stat.color }}>
            {stat.icon}
          </div>
          <div className="stat-info">
            <span className="stat-value" style={{ color: stat.color }}>
              {stat.value}
            </span>
            <span className="stat-label">{stat.label}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsBar;

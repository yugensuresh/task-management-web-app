import { FiSearch } from 'react-icons/fi';
import { useTaskContext } from '../context/TaskContext';

const PRIORITIES = ['All', 'Low', 'Medium', 'High'];
const STATUSES = ['All', 'Pending', 'In Progress', 'Completed'];

const FilterBar = () => {
  const { filters, setFilter, fetchTasks } = useTaskContext();

  const handleSearch = (e) => {
    const search = e.target.value;
    setFilter({ search });
    fetchTasks({ ...filters, search });
  };

  const handlePriority = (priority) => {
    setFilter({ priority });
    fetchTasks({ ...filters, priority });
  };

  const handleStatus = (status) => {
    setFilter({ status });
    fetchTasks({ ...filters, status });
  };

  return (
    <div className="filter-bar">
      {/* Search */}
      <div className="filter-search">
        <FiSearch className="filter-search-icon" />
        <input
          id="search-input"
          type="text"
          placeholder="Search tasks..."
          value={filters.search}
          onChange={handleSearch}
        />
      </div>

      <div className="filter-divider" />

      {/* Priority Filter */}
      <div className="filter-group">
        <span className="filter-label">Priority:</span>
        {PRIORITIES.map((p) => (
          <button
            key={p}
            id={`priority-filter-${p.toLowerCase()}`}
            className={`filter-btn ${filters.priority === p ? 'active' : ''}`}
            onClick={() => handlePriority(p)}
          >
            {p}
          </button>
        ))}
      </div>

      <div className="filter-divider" />

      {/* Status Filter */}
      <div className="filter-group">
        <span className="filter-label">Status:</span>
        {STATUSES.map((s) => (
          <button
            key={s}
            id={`status-filter-${s.toLowerCase().replace(' ', '-')}`}
            className={`filter-btn ${filters.status === s ? 'active' : ''}`}
            onClick={() => handleStatus(s)}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
};

export default FilterBar;

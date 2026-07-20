import { useState, useEffect } from 'react';
import { useTaskContext } from '../context/TaskContext';
import StatsBar from '../components/StatsBar';
import FilterBar from '../components/FilterBar';
import HeroSection from '../components/HeroSection';
import TaskList from '../components/TaskList';
import TaskForm from '../components/TaskForm';

const Dashboard = ({ onAddTask: onAddTaskProp, formVisible, onFormClose }) => {
  const { fetchTasks, tasks, filters } = useTaskContext();
  const [editingTask, setEditingTask] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchTasks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync external trigger from Navbar button
  useEffect(() => {
    if (formVisible) {
      setShowForm(true);
      setEditingTask(null);
    }
  }, [formVisible]);

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingTask(null);
    onFormClose?.();
  };

  return (
    <main className="dashboard">
      <div className="dashboard-inner">
        <HeroSection />
        <StatsBar />

        <FilterBar />

        {/* Task count header */}
        <div className="task-list-header">
          <p className="task-list-title">
            Showing <span>{tasks.length}</span> task{tasks.length !== 1 ? 's' : ''}
          </p>
        </div>

        <TaskList onEditTask={handleEditTask} />
      </div>

      {showForm && (
        <TaskForm
          onClose={handleCloseForm}
          editTask={editingTask}
        />
      )}
    </main>
  );
};

export default Dashboard;

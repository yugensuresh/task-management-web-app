import { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { TaskProvider } from './context/TaskContext';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';

function App() {
  const [formVisible, setFormVisible] = useState(false);

  return (
    <TaskProvider>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: 'var(--bg-modal)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border-color)',
            borderRadius: '10px',
            fontFamily: 'Inter, sans-serif',
            fontSize: '14px',
          },
          success: {
            iconTheme: { primary: '#10b981', secondary: '#fff' },
          },
          error: {
            iconTheme: { primary: '#ef4444', secondary: '#fff' },
          },
        }}
      />
      <Navbar onAddTask={() => setFormVisible(true)} />
      <Dashboard
        formVisible={formVisible}
        onFormClose={() => setFormVisible(false)}
      />
    </TaskProvider>
  );
}

export default App;

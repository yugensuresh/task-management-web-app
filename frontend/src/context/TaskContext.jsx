import { createContext, useContext, useReducer, useCallback } from 'react';
import { getTasks, createTask, updateTask, deleteTask } from '../api/taskApi';
import toast from 'react-hot-toast';

const TaskContext = createContext();

const initialState = {
  tasks: [],
  loading: false,
  error: null,
  filters: {
    status: 'All',
    priority: 'All',
    search: '',
  },
};

const taskReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_TASKS':
      return { ...state, tasks: action.payload, loading: false, error: null };
    case 'ADD_TASK':
      return { ...state, tasks: [action.payload, ...state.tasks] };
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map((t) => (t._id === action.payload._id ? action.payload : t)),
      };
    case 'DELETE_TASK':
      return { ...state, tasks: state.tasks.filter((t) => t._id !== action.payload) };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'SET_FILTER':
      return { ...state, filters: { ...state.filters, ...action.payload } };
    default:
      return state;
  }
};

export const TaskProvider = ({ children }) => {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  const fetchTasks = useCallback(async (filters = {}) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const params = {};
      if (filters.status && filters.status !== 'All') params.status = filters.status;
      if (filters.priority && filters.priority !== 'All') params.priority = filters.priority;
      if (filters.search) params.search = filters.search;

      const res = await getTasks(params);
      dispatch({ type: 'SET_TASKS', payload: res.data.data });
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to fetch tasks';
      dispatch({ type: 'SET_ERROR', payload: msg });
      toast.error(msg);
    }
  }, []);

  const addTask = async (taskData) => {
    try {
      const res = await createTask(taskData);
      dispatch({ type: 'ADD_TASK', payload: res.data.data });
      toast.success('Task created successfully! 🎉');
      return true;
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to create task';
      toast.error(msg);
      return false;
    }
  };

  const editTask = async (id, taskData) => {
    try {
      const res = await updateTask(id, taskData);
      dispatch({ type: 'UPDATE_TASK', payload: res.data.data });
      toast.success('Task updated successfully! ✅');
      return true;
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to update task';
      toast.error(msg);
      return false;
    }
  };

  const removeTask = async (id) => {
    try {
      await deleteTask(id);
      dispatch({ type: 'DELETE_TASK', payload: id });
      toast.success('Task deleted! 🗑️');
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to delete task';
      toast.error(msg);
    }
  };

  const setFilter = (filterObj) => {
    dispatch({ type: 'SET_FILTER', payload: filterObj });
  };

  return (
    <TaskContext.Provider
      value={{ ...state, fetchTasks, addTask, editTask, removeTask, setFilter }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTaskContext = () => {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTaskContext must be used within TaskProvider');
  return ctx;
};

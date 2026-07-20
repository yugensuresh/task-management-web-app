import { useState, useEffect, useCallback } from 'react';
import { getTasks } from '../api/taskApi';

/**
 * useTasks — fetches tasks from the API with optional filter params.
 * Returns { tasks, loading, error, refetch }
 */
const useTasks = (filters = {}) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = {};
      if (filters.status && filters.status !== 'All') params.status = filters.status;
      if (filters.priority && filters.priority !== 'All') params.priority = filters.priority;
      if (filters.search) params.search = filters.search;

      const res = await getTasks(params);
      setTasks(res.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  }, [filters.status, filters.priority, filters.search]);

  useEffect(() => {
    fetch();
  }, [fetch]);

  return { tasks, loading, error, refetch: fetch };
};

export default useTasks;

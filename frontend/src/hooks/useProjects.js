import { useCallback, useEffect, useState } from 'react';
import { projectApi } from '../services/api';

export const useProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchProjects = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await projectApi.getAll();
      setProjects(Array.isArray(response.data?.data) ? response.data.data : []);
    } catch (err) {
      const message =
        err.response?.data?.message ||
        'Unable to load projects right now. Please make sure the backend server is running.';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  return { projects, loading, error, refetch: fetchProjects };
};

import { useCallback, useEffect, useState } from 'react';
import { projectApi } from '../services/api';
import { FALLBACK_PROJECTS } from '../data/resumeData';

export const useProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchProjects = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await projectApi.getAll();
      const data = Array.isArray(response.data?.data) ? response.data.data : [];
      setProjects(data);
    } catch {
      setProjects(FALLBACK_PROJECTS);
      setError('');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  return { projects, loading, error, refetch: fetchProjects };
};

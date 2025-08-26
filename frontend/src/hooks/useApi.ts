import { useState, useEffect, useCallback } from 'react';
import { endpoints } from '@/lib/api';
import { Team, Run, Score, CropStatus, Gantry, Barrier } from '@/types/api';

interface UseApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

interface UseApiReturn<T> extends UseApiState<T> {
  refetch: () => Promise<void>;
  setData: (data: T) => void;
}

// Generic hook for API calls
export function useApi<T>(
  apiCall: () => Promise<{ data: T }>,
  dependencies: any[] = []
): UseApiReturn<T> {
  const [state, setState] = useState<UseApiState<T>>({
    data: null,
    loading: true,
    error: null,
  });

  const fetchData = useCallback(async () => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      const response = await apiCall();
      setState({
        data: response.data,
        loading: false,
        error: null,
      });
    } catch (error: any) {
      setState({
        data: null,
        loading: false,
        error: error.response?.data?.detail || error.message || 'An error occurred',
      });
    }
  }, [apiCall]);

  const setData = useCallback((data: T) => {
    setState(prev => ({ ...prev, data }));
  }, []);

  useEffect(() => {
    fetchData();
  }, dependencies);

  return {
    ...state,
    refetch: fetchData,
    setData,
  };
}

// Specific hooks for each endpoint
export function useTeams() {
  return useApi(() => endpoints.teams.getAll());
}

export function useTeam(id: number) {
  return useApi(() => endpoints.teams.getById(id), [id]);
}

export function useRuns() {
  return useApi(() => endpoints.runs.getAll());
}

export function useRun(id: number) {
  return useApi(() => endpoints.runs.getById(id), [id]);
}

export function useScores() {
  return useApi(() => endpoints.scores.getAll());
}

export function useScore(id: number) {
  return useApi(() => endpoints.scores.getById(id), [id]);
}

export function useCropStatus() {
  return useApi(() => endpoints.cropStatus.getAll());
}

export function useGantry() {
  return useApi(() => endpoints.gantry.getAll());
}

export function useBarrier() {
  return useApi(() => endpoints.barrier.getAll());
}

// Hook for ping endpoint to check API connectivity
export function useApiHealth() {
  return useApi(() => endpoints.ping());
}

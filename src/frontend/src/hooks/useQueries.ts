import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { MeasurementProfile, SizeChart, Size, SizeRecommendation } from '../backend';

// Measurement Profile Queries
export function useGetCallerMeasurementProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<MeasurementProfile | null>({
    queryKey: ['measurementProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerMeasurementProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerMeasurementProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: MeasurementProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerMeasurementProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['measurementProfile'] });
    },
  });
}

// Size Chart Queries
export function useGetAllSizeCharts() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<SizeChart[]>({
    queryKey: ['sizeCharts'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllSizeCharts();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useGetSizeChart(id: string) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<SizeChart | null>({
    queryKey: ['sizeChart', id],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getSizeChart(id);
    },
    enabled: !!actor && !actorFetching && !!id,
  });
}

export function useCreateSizeChart() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, garmentType, sizes }: { id: string; garmentType: string; sizes: Size[] }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createSizeChart(id, garmentType, sizes);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sizeCharts'] });
    },
  });
}

export function useUpdateSizeChart() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, garmentType, sizes }: { id: string; garmentType: string; sizes: Size[] }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateSizeChart(id, garmentType, sizes);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sizeCharts'] });
    },
  });
}

export function useDeleteSizeChart() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deleteSizeChart(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sizeCharts'] });
    },
  });
}

// Size Recommendation Query
export function useRecommendSize() {
  const { actor } = useActor();

  return useMutation<SizeRecommendation, Error, string>({
    mutationFn: async (sizeChartId: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.recommendSize(sizeChartId);
    },
  });
}

// Admin Queries
export function useIsAdmin() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<boolean>({
    queryKey: ['isAdmin'],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !actorFetching,
  });
}

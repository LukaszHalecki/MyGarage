import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import * as data from '@/lib/data';
import type { Vehicle, VehicleInsert } from '@/types';
import { getNetworkErrorMessage } from '@/lib/utils';

const VEHICLES_KEY = ['vehicles'] as const;

export function useVehicles() {
  return useQuery({
    queryKey: VEHICLES_KEY,
    queryFn: data.getVehicles,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 60 * 24,
    networkMode: 'offlineFirst',
  });
}

export function useVehicle(id: string | undefined) {
  return useQuery({
    queryKey: [...VEHICLES_KEY, id],
    queryFn: () => data.getVehicle(id!),
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
    networkMode: 'offlineFirst',
  });
}

export function useCreateVehicle() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: VehicleInsert & { user_id: string }) => data.createVehicle(input),
    onSuccess: () => qc.invalidateQueries({ queryKey: VEHICLES_KEY }),
  });
}

export function useUpdateVehicle() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...input }: Partial<Vehicle> & { id: string }) =>
      data.updateVehicle(id, input),
    onSuccess: (vehicle) => {
      qc.invalidateQueries({ queryKey: VEHICLES_KEY });
      qc.invalidateQueries({ queryKey: [...VEHICLES_KEY, vehicle.id] });
    },
  });
}

export function useDeleteVehicle() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => data.deleteVehicle(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: VEHICLES_KEY }),
  });
}

export function useMutationError(error: unknown): string {
  return getNetworkErrorMessage(error);
}

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import * as data from '@/lib/data';
import type { Repair, RepairInsert } from '@/types';

export function useRepairs(vehicleId: string | undefined) {
  return useQuery({
    queryKey: ['repairs', vehicleId],
    queryFn: () => data.getRepairs(vehicleId!),
    enabled: !!vehicleId,
    staleTime: 1000 * 60 * 5,
    networkMode: 'offlineFirst',
  });
}

export function useRepairTotal(repairs: Repair[]): number {
  return repairs.reduce((sum, r) => sum + (r.cost ?? 0), 0);
}

export function useCreateRepair(vehicleId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: Omit<RepairInsert, 'vehicle_id'>) =>
      data.createRepair({ ...input, vehicle_id: vehicleId }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['repairs', vehicleId] });
      qc.invalidateQueries({ queryKey: ['vehicle-summaries'] });
    },
  });
}

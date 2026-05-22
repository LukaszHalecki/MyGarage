import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import * as data from '@/lib/data';
import type { Insurance, InsuranceInsert } from '@/types';
import { scheduleInsuranceReminder } from '@/lib/notifications';
import { useVehicle } from './useVehicles';
import { vehicleLabel } from '@/lib/utils';

export function useInsurance(vehicleId: string | undefined) {
  return useQuery({
    queryKey: ['insurance', vehicleId],
    queryFn: () => data.getInsurance(vehicleId!),
    enabled: !!vehicleId,
    staleTime: 1000 * 60 * 5,
    networkMode: 'offlineFirst',
  });
}

export function useCreateInsurance(vehicleId: string) {
  const qc = useQueryClient();
  const { data: vehicle } = useVehicle(vehicleId);

  return useMutation({
    mutationFn: (input: Omit<InsuranceInsert, 'vehicle_id'>) =>
      data.createInsurance({ ...input, vehicle_id: vehicleId }),
    onSuccess: async (insurance) => {
      qc.invalidateQueries({ queryKey: ['insurance', vehicleId] });
      if (vehicle) {
        const label = vehicleLabel(vehicle.make, vehicle.model, vehicle.year);
        await scheduleInsuranceReminder(insurance, label);
      }
    },
  });
}

export function useUpdateInsurance(vehicleId: string) {
  const qc = useQueryClient();
  const { data: vehicle } = useVehicle(vehicleId);

  return useMutation({
    mutationFn: ({ id, ...input }: Partial<Insurance> & { id: string }) =>
      data.updateInsurance(id, input),
    onSuccess: async (insurance) => {
      qc.invalidateQueries({ queryKey: ['insurance', vehicleId] });
      if (vehicle) {
        const label = vehicleLabel(vehicle.make, vehicle.model, vehicle.year);
        await scheduleInsuranceReminder(insurance, label);
      }
    },
  });
}

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import * as data from '@/lib/data';
import type { Inspection, InspectionInsert } from '@/types';
import { scheduleInspectionReminder } from '@/lib/notifications';
import { useVehicle } from './useVehicles';
import { vehicleLabel } from '@/lib/utils';

export function useInspections(vehicleId: string | undefined) {
  return useQuery({
    queryKey: ['inspections', vehicleId],
    queryFn: () => data.getInspections(vehicleId!),
    enabled: !!vehicleId,
    staleTime: 1000 * 60 * 5,
    networkMode: 'offlineFirst',
  });
}

export function useCreateInspection(vehicleId: string) {
  const qc = useQueryClient();
  const { data: vehicle } = useVehicle(vehicleId);

  return useMutation({
    mutationFn: (input: Omit<InspectionInsert, 'vehicle_id'>) =>
      data.createInspection({ ...input, vehicle_id: vehicleId }),
    onSuccess: async (inspection) => {
      qc.invalidateQueries({ queryKey: ['inspections', vehicleId] });
      if (vehicle) {
        const label = vehicleLabel(vehicle.make, vehicle.model, vehicle.year);
        await scheduleInspectionReminder(inspection, label);
      }
    },
  });
}

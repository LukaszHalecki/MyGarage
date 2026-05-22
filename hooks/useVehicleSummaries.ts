import { useQuery } from '@tanstack/react-query';
import * as data from '@/lib/data';
import { getExpiryStatus } from '@/lib/notifications';
import { serviceMileageProgress } from '@/lib/vehicle-service';
import type { ExpiryStatus } from '@/types';

export interface VehicleSummary {
  vehicleId: string;
  lastServiceDate: string | null;
  mileageAtLastService: number | null;
  serviceProgress: number;
  ocExpiry: string | null;
  ocDays: number | null;
  ocStatus: ExpiryStatus;
  ocLabel: string;
  ocBadgeLabel: string;
  insuranceExpiry: string | null;
  inspectionExpiry: string | null;
  status: ExpiryStatus;
  statusLabel: string;
}

function worstStatus(...statuses: ExpiryStatus[]): ExpiryStatus {
  if (statuses.includes('expired')) return 'expired';
  if (statuses.includes('expiring')) return 'expiring';
  return 'active';
}

function statusLabel(status: ExpiryStatus): string {
  if (status === 'expired') return 'Wymaga uwagi';
  if (status === 'expiring') return 'Wkrótce termin';
  return 'OK';
}

function daysUntil(dateStr: string): number {
  const target = new Date(dateStr);
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  target.setHours(0, 0, 0, 0);
  return Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

function ocDaysLabel(days: number | null, status: ExpiryStatus): string {
  if (days == null) return '—';
  if (status === 'expired') return `${Math.abs(days)}d po`;
  if (days === 0) return 'dziś';
  if (days === 1) return '1 dzień';
  return `${days} dni`;
}

/** Etykieta pill zgodna z .cursorrules */
function ocBadgeLabel(days: number | null, status: ExpiryStatus): string {
  if (days == null) return 'Brak OC';
  if (status === 'expired') return 'Wygasło';
  if (status === 'expiring') return `Wygasa · ${days} dni`;
  if (days === 0) return 'Ważne · dziś';
  if (days === 1) return 'Ważne · 1 dzień';
  return `Ważne · ${days} dni`;
}

async function fetchSummaries(vehicleIds: string[]): Promise<Record<string, VehicleSummary>> {
  const result: Record<string, VehicleSummary> = {};

  await Promise.all(
    vehicleIds.map(async (vehicleId) => {
      const [repairs, insurances, inspections, vehicle] = await Promise.all([
        data.getRepairs(vehicleId),
        data.getInsurance(vehicleId),
        data.getInspections(vehicleId),
        data.getVehicle(vehicleId),
      ]);

      const lastRepair = repairs[0];
      const lastServiceDate = lastRepair?.repair_date ?? null;
      const mileageAtLastService = lastRepair?.mileage_at_repair ?? null;
      const serviceProgress = serviceMileageProgress(vehicle.mileage, mileageAtLastService);

      const oc = insurances.find((i) => i.insurance_type === 'OC') ?? insurances[0];
      const ocExpiry = oc?.end_date ?? null;
      const ocDays = ocExpiry ? daysUntil(ocExpiry) : null;
      const ocStatus = ocExpiry ? getExpiryStatus(ocExpiry) : 'active';
      const ocLabel = ocDaysLabel(ocDays, ocStatus);
      const ocBadge = ocBadgeLabel(ocDays, ocStatus);

      const insuranceExpiry = insurances[0]?.end_date ?? null;
      const inspectionExpiry = inspections[0]?.expiry_date ?? null;

      const statuses: ExpiryStatus[] = ['active'];
      if (insuranceExpiry) statuses.push(getExpiryStatus(insuranceExpiry));
      if (inspectionExpiry) statuses.push(getExpiryStatus(inspectionExpiry));

      result[vehicleId] = {
        vehicleId,
        lastServiceDate,
        mileageAtLastService,
        serviceProgress,
        ocExpiry,
        ocDays,
        ocStatus,
        ocLabel,
        ocBadgeLabel: ocBadge,
        insuranceExpiry,
        inspectionExpiry,
        status: worstStatus(...statuses),
        statusLabel: statusLabel(worstStatus(...statuses)),
      };
    })
  );

  return result;
}

export function useVehicleSummaries(vehicleIds: string[]) {
  return useQuery({
    queryKey: ['vehicle-summaries', vehicleIds.join(',')],
    queryFn: () => fetchSummaries(vehicleIds),
    enabled: vehicleIds.length > 0,
    staleTime: 60_000,
  });
}

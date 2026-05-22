import { SERVICE_INTERVAL_KM } from '@/constants/theme';

/** Postęp przebiegu do następnego serwisu (0–1) */
export function serviceMileageProgress(
  currentMileage: number,
  mileageAtLastService: number | null | undefined
): number {
  if (mileageAtLastService != null && mileageAtLastService >= 0) {
    const driven = Math.max(0, currentMileage - mileageAtLastService);
    return Math.min(1, driven / SERVICE_INTERVAL_KM);
  }
  const remainder = currentMileage % SERVICE_INTERVAL_KM;
  return Math.min(1, remainder / SERVICE_INTERVAL_KM);
}

export function kmUntilNextService(
  currentMileage: number,
  mileageAtLastService: number | null | undefined
): number {
  const progress = serviceMileageProgress(currentMileage, mileageAtLastService);
  return Math.max(0, Math.round(SERVICE_INTERVAL_KM * (1 - progress)));
}

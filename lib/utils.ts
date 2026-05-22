import type { ExpiryStatus } from '@/types';
import { getExpiryStatus } from './notifications';

export function formatCurrency(amount: number | null | undefined, currency = 'PLN'): string {
  if (amount == null) return '—';
  return new Intl.NumberFormat('pl-PL', { style: 'currency', currency }).format(amount);
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('pl-PL');
}

export function formatMileage(km: number): string {
  return `${km.toLocaleString('pl-PL')} km`;
}

export function vehicleLabel(make: string, model: string, year: number): string {
  return `${make} ${model} (${year})`;
}

export function statusColor(status: ExpiryStatus): string {
  switch (status) {
    case 'active':
      return 'text-garage-success';
    case 'expiring':
      return 'text-garage-warning';
    case 'expired':
      return 'text-garage-danger';
  }
}

export function statusBgColor(status: ExpiryStatus): string {
  switch (status) {
    case 'active':
      return 'bg-green-500/20 border-green-500';
    case 'expiring':
      return 'bg-yellow-500/20 border-yellow-500';
    case 'expired':
      return 'bg-red-500/20 border-red-500';
  }
}

export function getNetworkErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    if (error.message.includes('Failed to fetch') || error.message.includes('Network')) {
      return 'Brak połączenia z internetem. Wyświetlam dane z pamięci podręcznej.';
    }
    return error.message;
  }
  return 'Wystąpił nieoczekiwany błąd';
}

export { getExpiryStatus };

import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import type { Insurance, Inspection } from '@/types';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export async function registerForPushNotifications(): Promise<string | null> {
  if (Platform.OS === 'web') return null;

  const { status: existing } = await Notifications.getPermissionsAsync();
  let finalStatus = existing;

  if (existing !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== 'granted') return null;

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('reminders', {
      name: 'Przypomnienia',
      importance: Notifications.AndroidImportance.HIGH,
    });
  }

  const token = await Notifications.getExpoPushTokenAsync();
  return token.data;
}

function daysUntil(dateStr: string): number {
  const target = new Date(dateStr);
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  target.setHours(0, 0, 0, 0);
  return Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

async function scheduleNotification(
  id: string,
  title: string,
  body: string,
  triggerDate: Date
): Promise<void> {
  if (triggerDate <= new Date()) return;

  await Notifications.scheduleNotificationAsync({
    identifier: id,
    content: { title, body, sound: true },
    trigger: { date: triggerDate },
  });
}

export async function scheduleInsuranceReminder(
  insurance: Insurance,
  vehicleLabel: string
): Promise<void> {
  const days = daysUntil(insurance.end_date);
  if (days > 30 || days < 0) return;

  const triggerDate = new Date(insurance.end_date);
  triggerDate.setDate(triggerDate.getDate() - 30);
  triggerDate.setHours(9, 0, 0, 0);

  await scheduleNotification(
    `insurance-${insurance.id}`,
    'Ubezpieczenie wygasa',
    `${insurance.insurance_type} dla ${vehicleLabel} wygasa za 30 dni (${insurance.company})`,
    triggerDate
  );
}

export async function scheduleInspectionReminder(
  inspection: Inspection,
  vehicleLabel: string
): Promise<void> {
  const days = daysUntil(inspection.expiry_date);
  if (days > 30 || days < 0) return;

  const triggerDate = new Date(inspection.expiry_date);
  triggerDate.setDate(triggerDate.getDate() - 30);
  triggerDate.setHours(9, 0, 0, 0);

  await scheduleNotification(
    `inspection-${inspection.id}`,
    'Przegląd techniczny',
    `Przegląd dla ${vehicleLabel} wygasa za 30 dni`,
    triggerDate
  );
}

export async function scheduleReminders(
  insurances: Insurance[],
  inspections: Inspection[],
  vehicleLabel: string
): Promise<void> {
  await Promise.all([
    ...insurances.map((i) => scheduleInsuranceReminder(i, vehicleLabel)),
    ...inspections.map((i) => scheduleInspectionReminder(i, vehicleLabel)),
  ]);
}

export function getExpiryStatus(endDate: string): 'active' | 'expiring' | 'expired' {
  const days = daysUntil(endDate);
  if (days < 0) return 'expired';
  if (days <= 30) return 'expiring';
  return 'active';
}

export function getExpiryLabel(endDate: string): string {
  const days = daysUntil(endDate);
  if (days < 0) return `Wygasło ${Math.abs(days)} dni temu`;
  if (days === 0) return 'Wygasa dziś';
  if (days === 1) return 'Wygasa jutro';
  return `Za ${days} dni`;
}

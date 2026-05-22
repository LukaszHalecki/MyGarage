/**
 * Warstwa danych — automatycznie wybiera MMKV (lokalnie) lub Supabase.
 */
import { isLocalMode } from './config';
import { supabase, uploadFile as supabaseUpload } from './supabase';
import * as local from './local-db';
import type {
  Vehicle,
  VehicleInsert,
  Repair,
  RepairInsert,
  Insurance,
  InsuranceInsert,
  Inspection,
  InspectionInsert,
} from '@/types';

export async function getVehicles(): Promise<Vehicle[]> {
  if (isLocalMode()) return local.localGetVehicles();
  const { data, error } = await supabase
    .from('vehicles')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function getVehicle(id: string): Promise<Vehicle> {
  if (isLocalMode()) return local.localGetVehicle(id);
  const { data, error } = await supabase.from('vehicles').select('*').eq('id', id).single();
  if (error) throw new Error(error.message);
  return data;
}

export async function createVehicle(input: VehicleInsert & { user_id: string }): Promise<Vehicle> {
  if (isLocalMode()) return local.localCreateVehicle(input);
  const { data, error } = await supabase.from('vehicles').insert(input).select().single();
  if (error) throw new Error(error.message);
  return data;
}

export async function updateVehicle(id: string, input: Partial<Vehicle>): Promise<Vehicle> {
  if (isLocalMode()) return local.localUpdateVehicle(id, input);
  const { data, error } = await supabase.from('vehicles').update(input).eq('id', id).select().single();
  if (error) throw new Error(error.message);
  return data;
}

export async function deleteVehicle(id: string): Promise<void> {
  if (isLocalMode()) return local.localDeleteVehicle(id);
  const { error } = await supabase.from('vehicles').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

export async function getRepairs(vehicleId: string): Promise<Repair[]> {
  if (isLocalMode()) return local.localGetRepairs(vehicleId);
  const { data, error } = await supabase
    .from('repairs')
    .select('*')
    .eq('vehicle_id', vehicleId)
    .order('repair_date', { ascending: false });
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function createRepair(input: RepairInsert): Promise<Repair> {
  if (isLocalMode()) return local.localCreateRepair(input);
  const { data, error } = await supabase.from('repairs').insert(input).select().single();
  if (error) throw new Error(error.message);
  return data;
}

export async function getInsurance(vehicleId: string): Promise<Insurance[]> {
  if (isLocalMode()) return local.localGetInsurance(vehicleId);
  const { data, error } = await supabase
    .from('insurance')
    .select('*')
    .eq('vehicle_id', vehicleId)
    .order('end_date', { ascending: false });
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function createInsurance(input: InsuranceInsert): Promise<Insurance> {
  if (isLocalMode()) return local.localCreateInsurance(input);
  const { data, error } = await supabase.from('insurance').insert(input).select().single();
  if (error) throw new Error(error.message);
  return data;
}

export async function updateInsurance(id: string, input: Partial<Insurance>): Promise<Insurance> {
  if (isLocalMode()) return local.localUpdateInsurance(id, input);
  const { data, error } = await supabase.from('insurance').update(input).eq('id', id).select().single();
  if (error) throw new Error(error.message);
  return data;
}

export async function getInspections(vehicleId: string): Promise<Inspection[]> {
  if (isLocalMode()) return local.localGetInspections(vehicleId);
  const { data, error } = await supabase
    .from('inspections')
    .select('*')
    .eq('vehicle_id', vehicleId)
    .order('expiry_date', { ascending: false });
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function createInspection(input: InspectionInsert): Promise<Inspection> {
  if (isLocalMode()) return local.localCreateInspection(input);
  const { data, error } = await supabase.from('inspections').insert(input).select().single();
  if (error) throw new Error(error.message);
  return data;
}

export async function uploadImage(
  bucket: string,
  path: string,
  uri: string
): Promise<string | null> {
  if (isLocalMode()) return local.localSaveImageUri(uri);
  return supabaseUpload(bucket, path, uri);
}

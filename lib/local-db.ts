import { getJson, setJson, storage } from './storage';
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
import { LOCAL_USER_ID } from './config';

const DB_KEY = 'local_db';

interface LocalDatabase {
  vehicles: Vehicle[];
  repairs: Repair[];
  insurance: Insurance[];
  inspections: Inspection[];
}

function now(): string {
  return new Date().toISOString();
}

function id(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
}

function load(): LocalDatabase {
  return (
    getJson<LocalDatabase>(DB_KEY) ?? {
      vehicles: [],
      repairs: [],
      insurance: [],
      inspections: [],
    }
  );
}

function save(db: LocalDatabase): void {
  setJson(DB_KEY, db);
}

export function clearLocalDatabase(): void {
  storage.delete(DB_KEY);
}

// --- Vehicles ---

export async function localGetVehicles(): Promise<Vehicle[]> {
  const db = load();
  return db.vehicles
    .filter((v) => v.user_id === LOCAL_USER_ID)
    .sort((a, b) => b.created_at.localeCompare(a.created_at));
}

export async function localGetVehicle(vehicleId: string): Promise<Vehicle> {
  const vehicle = load().vehicles.find((v) => v.id === vehicleId);
  if (!vehicle) throw new Error('Nie znaleziono pojazdu');
  return vehicle;
}

export async function localCreateVehicle(
  input: VehicleInsert & { user_id?: string }
): Promise<Vehicle> {
  const db = load();
  const vehicle: Vehicle = {
    id: id(),
    user_id: input.user_id ?? LOCAL_USER_ID,
    make: input.make,
    model: input.model,
    year: input.year,
    vin: input.vin ?? null,
    license_plate: input.license_plate ?? null,
    mileage: input.mileage ?? 0,
    fuel_type: input.fuel_type ?? null,
    engine_capacity: input.engine_capacity ?? null,
    color: input.color ?? null,
    photo_url: input.photo_url ?? null,
    notes: input.notes ?? null,
    created_at: now(),
    updated_at: now(),
  };
  db.vehicles.push(vehicle);
  save(db);
  return vehicle;
}

export async function localUpdateVehicle(
  vehicleId: string,
  input: Partial<Vehicle>
): Promise<Vehicle> {
  const db = load();
  const idx = db.vehicles.findIndex((v) => v.id === vehicleId);
  if (idx === -1) throw new Error('Nie znaleziono pojazdu');
  db.vehicles[idx] = { ...db.vehicles[idx], ...input, updated_at: now() };
  save(db);
  return db.vehicles[idx];
}

export async function localDeleteVehicle(vehicleId: string): Promise<void> {
  const db = load();
  db.vehicles = db.vehicles.filter((v) => v.id !== vehicleId);
  db.repairs = db.repairs.filter((r) => r.vehicle_id !== vehicleId);
  db.insurance = db.insurance.filter((i) => i.vehicle_id !== vehicleId);
  db.inspections = db.inspections.filter((i) => i.vehicle_id !== vehicleId);
  save(db);
}

// --- Repairs ---

export async function localGetRepairs(vehicleId: string): Promise<Repair[]> {
  return load()
    .repairs.filter((r) => r.vehicle_id === vehicleId)
    .sort((a, b) => b.repair_date.localeCompare(a.repair_date));
}

export async function localCreateRepair(input: RepairInsert): Promise<Repair> {
  const db = load();
  const repair: Repair = {
    id: id(),
    vehicle_id: input.vehicle_id,
    title: input.title,
    description: input.description ?? null,
    mileage_at_repair: input.mileage_at_repair ?? null,
    cost: input.cost ?? null,
    currency: input.currency ?? 'PLN',
    repair_date: input.repair_date,
    workshop_name: input.workshop_name ?? null,
    receipt_url: input.receipt_url ?? null,
    created_at: now(),
  };
  db.repairs.push(repair);
  save(db);
  return repair;
}

export async function localDeleteRepair(repairId: string): Promise<void> {
  const db = load();
  db.repairs = db.repairs.filter((r) => r.id !== repairId);
  save(db);
}

// --- Insurance ---

export async function localGetInsurance(vehicleId: string): Promise<Insurance[]> {
  return load()
    .insurance.filter((i) => i.vehicle_id === vehicleId)
    .sort((a, b) => b.end_date.localeCompare(a.end_date));
}

export async function localCreateInsurance(input: InsuranceInsert): Promise<Insurance> {
  const db = load();
  const item: Insurance = {
    id: id(),
    vehicle_id: input.vehicle_id,
    insurance_type: input.insurance_type,
    company: input.company,
    policy_number: input.policy_number ?? null,
    start_date: input.start_date,
    end_date: input.end_date,
    cost: input.cost ?? null,
    document_url: input.document_url ?? null,
    reminder_sent: false,
    created_at: now(),
  };
  db.insurance.push(item);
  save(db);
  return item;
}

export async function localUpdateInsurance(
  insuranceId: string,
  input: Partial<Insurance>
): Promise<Insurance> {
  const db = load();
  const idx = db.insurance.findIndex((i) => i.id === insuranceId);
  if (idx === -1) throw new Error('Nie znaleziono ubezpieczenia');
  db.insurance[idx] = { ...db.insurance[idx], ...input };
  save(db);
  return db.insurance[idx];
}

// --- Inspections ---

export async function localGetInspections(vehicleId: string): Promise<Inspection[]> {
  return load()
    .inspections.filter((i) => i.vehicle_id === vehicleId)
    .sort((a, b) => b.expiry_date.localeCompare(a.expiry_date));
}

export async function localCreateInspection(input: InspectionInsert): Promise<Inspection> {
  const db = load();
  const item: Inspection = {
    id: id(),
    vehicle_id: input.vehicle_id,
    inspection_date: input.inspection_date,
    expiry_date: input.expiry_date,
    mileage_at_inspection: input.mileage_at_inspection ?? null,
    result: input.result ?? null,
    station_name: input.station_name ?? null,
    cost: input.cost ?? null,
    document_url: input.document_url ?? null,
    notes: input.notes ?? null,
    created_at: now(),
  };
  db.inspections.push(item);
  save(db);
  return item;
}

/** W trybie lokalnym zwraca URI bez uploadu do chmury */
export async function localSaveImageUri(uri: string): Promise<string> {
  return uri;
}

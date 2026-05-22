export type FuelType = 'benzyna' | 'diesel' | 'lpg' | 'hybryda' | 'elektryczny' | 'inny';

export type InsuranceType = 'OC' | 'AC' | 'NNW';

export type ExpiryStatus = 'active' | 'expiring' | 'expired';

export interface Vehicle {
  id: string;
  user_id: string;
  make: string;
  model: string;
  year: number;
  vin: string | null;
  license_plate: string | null;
  mileage: number;
  fuel_type: string | null;
  engine_capacity: number | null;
  color: string | null;
  photo_url: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface Repair {
  id: string;
  vehicle_id: string;
  title: string;
  description: string | null;
  mileage_at_repair: number | null;
  cost: number | null;
  currency: string;
  repair_date: string;
  workshop_name: string | null;
  receipt_url: string | null;
  created_at: string;
}

export interface Insurance {
  id: string;
  vehicle_id: string;
  insurance_type: InsuranceType;
  company: string;
  policy_number: string | null;
  start_date: string;
  end_date: string;
  cost: number | null;
  document_url: string | null;
  reminder_sent: boolean;
  created_at: string;
}

export interface Inspection {
  id: string;
  vehicle_id: string;
  inspection_date: string;
  expiry_date: string;
  mileage_at_inspection: number | null;
  result: string | null;
  station_name: string | null;
  cost: number | null;
  document_url: string | null;
  notes: string | null;
  created_at: string;
}

export interface VehicleInsert {
  make: string;
  model: string;
  year: number;
  vin?: string | null;
  license_plate?: string | null;
  mileage?: number;
  fuel_type?: string | null;
  engine_capacity?: number | null;
  color?: string | null;
  photo_url?: string | null;
  notes?: string | null;
}

export interface RepairInsert {
  vehicle_id: string;
  title: string;
  description?: string | null;
  mileage_at_repair?: number | null;
  cost?: number | null;
  currency?: string;
  repair_date: string;
  workshop_name?: string | null;
  receipt_url?: string | null;
}

export interface InsuranceInsert {
  vehicle_id: string;
  insurance_type: InsuranceType;
  company: string;
  policy_number?: string | null;
  start_date: string;
  end_date: string;
  cost?: number | null;
  document_url?: string | null;
}

export interface InspectionInsert {
  vehicle_id: string;
  inspection_date: string;
  expiry_date: string;
  mileage_at_inspection?: number | null;
  result?: string | null;
  station_name?: string | null;
  cost?: number | null;
  document_url?: string | null;
  notes?: string | null;
}

export interface VehicleWithStats extends Vehicle {
  totalRepairCost?: number;
  activeInsurance?: Insurance | null;
  latestInspection?: Inspection | null;
}

-- MyGarage — schemat bazy danych Supabase / PostgreSQL

-- Pojazdy
CREATE TABLE vehicles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  make VARCHAR(100) NOT NULL,
  model VARCHAR(100) NOT NULL,
  year INTEGER NOT NULL,
  vin VARCHAR(17) UNIQUE,
  license_plate VARCHAR(20),
  mileage INTEGER DEFAULT 0,
  fuel_type VARCHAR(50),
  engine_capacity DECIMAL(3,1),
  color VARCHAR(50),
  photo_url TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Naprawy / Serwis
CREATE TABLE repairs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vehicle_id UUID REFERENCES vehicles(id) ON DELETE CASCADE NOT NULL,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  mileage_at_repair INTEGER,
  cost DECIMAL(10,2),
  currency VARCHAR(3) DEFAULT 'PLN',
  repair_date DATE NOT NULL,
  workshop_name VARCHAR(200),
  receipt_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Ubezpieczenia
CREATE TABLE insurance (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vehicle_id UUID REFERENCES vehicles(id) ON DELETE CASCADE NOT NULL,
  insurance_type VARCHAR(50) NOT NULL,
  company VARCHAR(200) NOT NULL,
  policy_number VARCHAR(100),
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  cost DECIMAL(10,2),
  document_url TEXT,
  reminder_sent BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Przeglądy techniczne
CREATE TABLE inspections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vehicle_id UUID REFERENCES vehicles(id) ON DELETE CASCADE NOT NULL,
  inspection_date DATE NOT NULL,
  expiry_date DATE NOT NULL,
  mileage_at_inspection INTEGER,
  result VARCHAR(50),
  station_name VARCHAR(200),
  cost DECIMAL(10,2),
  document_url TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indeksy
CREATE INDEX idx_vehicles_user_id ON vehicles(user_id);
CREATE INDEX idx_repairs_vehicle_id ON repairs(vehicle_id);
CREATE INDEX idx_insurance_vehicle_id ON insurance(vehicle_id);
CREATE INDEX idx_inspections_vehicle_id ON inspections(vehicle_id);

-- Trigger updated_at dla vehicles
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER vehicles_updated_at
  BEFORE UPDATE ON vehicles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Storage buckets (uruchom w panelu Supabase lub przez API)
-- INSERT INTO storage.buckets (id, name, public) VALUES ('vehicles', 'vehicles', true);
-- INSERT INTO storage.buckets (id, name, public) VALUES ('receipts', 'receipts', true);
-- INSERT INTO storage.buckets (id, name, public) VALUES ('documents', 'documents', true);

-- RLS
ALTER TABLE vehicles ENABLE ROW LEVEL SECURITY;
ALTER TABLE repairs ENABLE ROW LEVEL SECURITY;
ALTER TABLE insurance ENABLE ROW LEVEL SECURITY;
ALTER TABLE inspections ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users see own vehicles" ON vehicles
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users see own repairs" ON repairs
  FOR ALL USING (
    vehicle_id IN (SELECT id FROM vehicles WHERE user_id = auth.uid())
  );

CREATE POLICY "Users see own insurance" ON insurance
  FOR ALL USING (
    vehicle_id IN (SELECT id FROM vehicles WHERE user_id = auth.uid())
  );

CREATE POLICY "Users see own inspections" ON inspections
  FOR ALL USING (
    vehicle_id IN (SELECT id FROM vehicles WHERE user_id = auth.uid())
  );

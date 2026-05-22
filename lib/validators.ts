import { z } from 'zod';

const vinRegex = /^[A-HJ-NPR-Z0-9]{17}$/i;

/** Puste pole tekstowe → undefined (ważne dla pól liczbowych na web) */
function emptyToUndefined(val: unknown): unknown {
  if (val === '' || val === null || val === undefined) return undefined;
  return val;
}

const optionalNumber = z.preprocess(
  emptyToUndefined,
  z.coerce.number().min(0).optional().nullable()
);

export const loginSchema = z.object({
  email: z.string().email('Podaj poprawny adres e-mail'),
  password: z.string().min(6, 'Hasło musi mieć min. 6 znaków'),
});

export const registerSchema = loginSchema.extend({
  confirmPassword: z.string(),
}).refine((d) => d.password === d.confirmPassword, {
  message: 'Hasła muszą być identyczne',
  path: ['confirmPassword'],
});

export const vehicleSchema = z.object({
  make: z.string().min(1, 'Podaj markę'),
  model: z.string().min(1, 'Podaj model'),
  year: z.coerce.number().min(1900).max(new Date().getFullYear() + 1),
  vin: z.preprocess(
    (v) => (typeof v === 'string' && v.trim() === '' ? undefined : typeof v === 'string' ? v.trim().toUpperCase() : v),
    z
      .string()
      .optional()
      .nullable()
      .refine((v) => !v || vinRegex.test(v), {
        message: 'VIN musi mieć 17 znaków alfanumerycznych (bez I, O, Q)',
      })
  ),
  license_plate: z.preprocess(emptyToUndefined, z.string().optional().nullable()),
  mileage: z.preprocess(emptyToUndefined, z.coerce.number().min(0).default(0)),
  fuel_type: z.preprocess(emptyToUndefined, z.string().optional().nullable()),
  engine_capacity: optionalNumber,
  color: z.preprocess(emptyToUndefined, z.string().optional().nullable()),
  notes: z.preprocess(emptyToUndefined, z.string().optional().nullable()),
});

export const repairSchema = z.object({
  title: z.string().min(1, 'Podaj tytuł naprawy'),
  description: z.string().optional().nullable(),
  mileage_at_repair: z.coerce.number().optional().nullable(),
  cost: z.coerce.number().optional().nullable(),
  currency: z.string().default('PLN'),
  repair_date: z.string().min(1, 'Podaj datę'),
  workshop_name: z.string().optional().nullable(),
});

export const insuranceSchema = z.object({
  insurance_type: z.enum(['OC', 'AC', 'NNW']),
  company: z.string().min(1, 'Podaj towarzystwo ubezpieczeniowe'),
  policy_number: z.string().optional().nullable(),
  start_date: z.string().min(1),
  end_date: z.string().min(1),
  cost: z.coerce.number().optional().nullable(),
});

export const inspectionSchema = z.object({
  inspection_date: z.string().min(1),
  expiry_date: z.string().min(1),
  mileage_at_inspection: z.coerce.number().optional().nullable(),
  result: z.string().optional().nullable(),
  station_name: z.string().optional().nullable(),
  cost: z.coerce.number().optional().nullable(),
  notes: z.string().optional().nullable(),
});

export type LoginForm = z.infer<typeof loginSchema>;
export type RegisterForm = z.infer<typeof registerSchema>;
export type VehicleForm = z.infer<typeof vehicleSchema>;
export type RepairForm = z.infer<typeof repairSchema>;
export type InsuranceForm = z.infer<typeof insuranceSchema>;
export type InspectionForm = z.infer<typeof inspectionSchema>;

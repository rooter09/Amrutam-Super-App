import type {RNG} from './faker';
import {
  addDays,
  ALLERGY_NAMES,
  AYURVEDIC_SPECIALIZATIONS,
  chance,
  createRng,
  IMAGING_SUMMARIES,
  IMAGING_TITLES,
  LAB_REPORT_SUMMARIES,
  LAB_REPORT_TITLES,
  padId,
  pick,
  pickMultiple,
  placeholderImageUrl,
  PRESCRIPTION_DOSAGE_INSTRUCTIONS,
  PRESCRIPTION_MEDICINE_NAMES,
  randomFloat,
  randomInt,
  VACCINE_NAMES,
} from './faker';

export type MockHealthRecordType = 'prescription' | 'lab_report' | 'imaging' | 'vaccination';

export interface MockPrescriptionMedicine {
  name: string;
  dosage: string;
}

interface MockHealthRecordBase {
  id: string;
  userId: string;
  title: string;
  recordDate: string;
  doctorId: string | null;
  documentUrl: string;
  updatedAt: string;
}

export interface MockPrescriptionRecord extends MockHealthRecordBase {
  type: 'prescription';
  medicines: MockPrescriptionMedicine[];
  allergiesNoted: string[];
}

export interface MockLabReportRecord extends MockHealthRecordBase {
  type: 'lab_report';
  description: string;
}

export interface MockImagingRecord extends MockHealthRecordBase {
  type: 'imaging';
  description: string;
}

export interface MockVaccinationRecord extends MockHealthRecordBase {
  type: 'vaccination';
  vaccineName: string;
  doseNumber: number;
}

export type MockHealthRecord =
  MockPrescriptionRecord | MockLabReportRecord | MockImagingRecord | MockVaccinationRecord;

export type MockVitalType = 'blood_pressure' | 'weight' | 'glucose' | 'spo2';

export type MockVitalValue = {systolic: number; diastolic: number} | {value: number};

export interface MockVital {
  id: string;
  userId: string;
  type: MockVitalType;
  value: MockVitalValue;
  unit: string | null;
  recordedAt: string;
}

export interface GenerateHealthRecordsOptions {
  seed?: number;
  referenceDate?: Date;
}

const DEFAULT_SEED = 100_501;
const DEFAULT_VITALS_SEED = 100_502;
const DEFAULT_REFERENCE_DATE = new Date('2026-07-05T00:00:00.000Z');
const MOCK_PATIENT_COUNT = 200;
const MOCK_DOCTOR_REF_COUNT = 5000;

const RECORD_LOOKBACK_DAYS = 730;
const DOCUMENT_IMAGE_SIZE = 600;

const TYPE_WEIGHTS: ReadonlyArray<{type: MockHealthRecordType; weight: number}> = [
  {type: 'prescription', weight: 0.4},
  {type: 'lab_report', weight: 0.25},
  {type: 'imaging', weight: 0.15},
  {type: 'vaccination', weight: 0.2},
];

const MIN_PRESCRIPTION_MEDICINES = 1;
const MAX_PRESCRIPTION_MEDICINES = 4;
const ALLERGY_NOTE_PROBABILITY = 0.3;
const MIN_ALLERGY_COUNT = 1;
const MAX_ALLERGY_COUNT = 2;
const NO_DOCTOR_PROBABILITY = 0.15;
const MIN_VACCINE_DOSE = 1;
const MAX_VACCINE_DOSE = 3;

const MIN_SYSTOLIC = 100;
const MAX_SYSTOLIC = 140;
const MIN_DIASTOLIC = 60;
const MAX_DIASTOLIC = 90;
const MIN_WEIGHT_KG = 45;
const MAX_WEIGHT_KG = 95;
const MIN_GLUCOSE = 70;
const MAX_GLUCOSE = 140;
const MIN_SPO2 = 94;
const MAX_SPO2 = 100;
const VITAL_LOOKBACK_DAYS = 365;

function pickWeightedType(rng: RNG): MockHealthRecordType {
  const roll = rng();
  let cumulative = 0;
  for (const entry of TYPE_WEIGHTS) {
    cumulative += entry.weight;
    if (roll < cumulative) return entry.type;
  }
  const last = TYPE_WEIGHTS[TYPE_WEIGHTS.length - 1];
  return last ? last.type : 'prescription';
}

function pickPatientId(rng: RNG): string {
  return padId('user', randomInt(rng, 1, MOCK_PATIENT_COUNT));
}

function pickDoctorId(rng: RNG): string | null {
  if (chance(rng, NO_DOCTOR_PROBABILITY)) return null;
  return padId('doctor', randomInt(rng, 1, MOCK_DOCTOR_REF_COUNT));
}

function buildPrescription(
  rng: RNG,
  id: string,
  userId: string,
  doctorId: string | null,
  recordDate: string,
): MockPrescriptionRecord {
  const medicineCount = randomInt(rng, MIN_PRESCRIPTION_MEDICINES, MAX_PRESCRIPTION_MEDICINES);
  const medicines = pickMultiple(rng, PRESCRIPTION_MEDICINE_NAMES, medicineCount).map(name => ({
    name,
    dosage: pick(rng, PRESCRIPTION_DOSAGE_INSTRUCTIONS),
  }));
  const allergiesNoted = chance(rng, ALLERGY_NOTE_PROBABILITY)
    ? pickMultiple(rng, ALLERGY_NAMES, randomInt(rng, MIN_ALLERGY_COUNT, MAX_ALLERGY_COUNT))
    : [];

  return {
    id,
    userId,
    type: 'prescription',
    title: `Prescription — ${pick(rng, AYURVEDIC_SPECIALIZATIONS)}`,
    recordDate,
    doctorId,
    documentUrl: placeholderImageUrl(id, DOCUMENT_IMAGE_SIZE, DOCUMENT_IMAGE_SIZE),
    medicines,
    allergiesNoted,
    updatedAt: recordDate,
  };
}

function buildLabReport(
  rng: RNG,
  id: string,
  userId: string,
  doctorId: string | null,
  recordDate: string,
): MockLabReportRecord {
  return {
    id,
    userId,
    type: 'lab_report',
    title: pick(rng, LAB_REPORT_TITLES),
    recordDate,
    doctorId,
    documentUrl: placeholderImageUrl(id, DOCUMENT_IMAGE_SIZE, DOCUMENT_IMAGE_SIZE),
    description: pick(rng, LAB_REPORT_SUMMARIES),
    updatedAt: recordDate,
  };
}

function buildImaging(
  rng: RNG,
  id: string,
  userId: string,
  doctorId: string | null,
  recordDate: string,
): MockImagingRecord {
  return {
    id,
    userId,
    type: 'imaging',
    title: pick(rng, IMAGING_TITLES),
    recordDate,
    doctorId,
    documentUrl: placeholderImageUrl(id, DOCUMENT_IMAGE_SIZE, DOCUMENT_IMAGE_SIZE),
    description: pick(rng, IMAGING_SUMMARIES),
    updatedAt: recordDate,
  };
}

function buildVaccination(
  rng: RNG,
  id: string,
  userId: string,
  doctorId: string | null,
  recordDate: string,
): MockVaccinationRecord {
  const vaccineName = pick(rng, VACCINE_NAMES);
  return {
    id,
    userId,
    type: 'vaccination',
    title: `${vaccineName} Vaccination`,
    recordDate,
    doctorId,
    documentUrl: placeholderImageUrl(id, DOCUMENT_IMAGE_SIZE, DOCUMENT_IMAGE_SIZE),
    vaccineName,
    doseNumber: randomInt(rng, MIN_VACCINE_DOSE, MAX_VACCINE_DOSE),
    updatedAt: recordDate,
  };
}

export function generateHealthRecords(
  count: number,
  options: GenerateHealthRecordsOptions = {},
): MockHealthRecord[] {
  const rng = createRng(options.seed ?? DEFAULT_SEED);
  const referenceDate = options.referenceDate ?? DEFAULT_REFERENCE_DATE;
  const records: MockHealthRecord[] = [];

  for (let index = 1; index <= count; index += 1) {
    const id = padId('record', index);
    const userId = pickPatientId(rng);
    const doctorId = pickDoctorId(rng);
    const recordDate = addDays(
      referenceDate,
      -randomInt(rng, 0, RECORD_LOOKBACK_DAYS),
    ).toISOString();
    const type = pickWeightedType(rng);

    switch (type) {
      case 'prescription':
        records.push(buildPrescription(rng, id, userId, doctorId, recordDate));
        break;
      case 'lab_report':
        records.push(buildLabReport(rng, id, userId, doctorId, recordDate));
        break;
      case 'imaging':
        records.push(buildImaging(rng, id, userId, doctorId, recordDate));
        break;
      case 'vaccination':
        records.push(buildVaccination(rng, id, userId, doctorId, recordDate));
        break;
    }
  }

  return records;
}

export interface GenerateVitalsOptions {
  seed?: number;
  referenceDate?: Date;
}

function buildVitalValue(
  rng: RNG,
  type: MockVitalType,
): {value: MockVitalValue; unit: string | null} {
  switch (type) {
    case 'blood_pressure':
      return {
        value: {
          systolic: randomInt(rng, MIN_SYSTOLIC, MAX_SYSTOLIC),
          diastolic: randomInt(rng, MIN_DIASTOLIC, MAX_DIASTOLIC),
        },
        unit: 'mmHg',
      };
    case 'weight':
      return {value: {value: randomFloat(rng, MIN_WEIGHT_KG, MAX_WEIGHT_KG, 1)}, unit: 'kg'};
    case 'glucose':
      return {value: {value: randomInt(rng, MIN_GLUCOSE, MAX_GLUCOSE)}, unit: 'mg/dL'};
    case 'spo2':
      return {value: {value: randomInt(rng, MIN_SPO2, MAX_SPO2)}, unit: '%'};
  }
}

const VITAL_TYPES: readonly MockVitalType[] = ['blood_pressure', 'weight', 'glucose', 'spo2'];

export function generateVitals(count: number, options: GenerateVitalsOptions = {}): MockVital[] {
  const rng = createRng(options.seed ?? DEFAULT_VITALS_SEED);
  const referenceDate = options.referenceDate ?? DEFAULT_REFERENCE_DATE;
  const vitals: MockVital[] = [];

  for (let index = 1; index <= count; index += 1) {
    const id = padId('vital', index);
    const type = pick(rng, VITAL_TYPES);
    const {value, unit} = buildVitalValue(rng, type);

    vitals.push({
      id,
      userId: pickPatientId(rng),
      type,
      value,
      unit,
      recordedAt: addDays(referenceDate, -randomInt(rng, 0, VITAL_LOOKBACK_DAYS)).toISOString(),
    });
  }

  return vitals;
}

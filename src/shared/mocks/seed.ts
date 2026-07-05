import type {MockDoctor} from './doctor.generator';
import {generateDoctors} from './doctor.generator';
import {assertUniqueIds, deriveSeed} from './faker';
import type {MockCategory, MockProduct} from './product.generator';
import {generateCategories, generateProducts} from './product.generator';
import type {MockHealthRecord, MockVital} from './record.generator';
import {generateHealthRecords, generateVitals} from './record.generator';

/** Master seed for the entire mock dataset — change this to regenerate a different (still deterministic) dataset. */
export const SEED = 20_260_705;

export const DOCTOR_COUNT = 5000;
export const PRODUCT_COUNT = 20_000;
export const HEALTH_RECORD_COUNT = 10_000;
export const VITAL_COUNT = 4000;

const REFERENCE_DATE = new Date('2026-07-05T00:00:00.000Z');

interface MockDataset {
  doctors: MockDoctor[];
  categories: MockCategory[];
  products: MockProduct[];
  healthRecords: MockHealthRecord[];
  vitals: MockVital[];
}

let cachedDataset: MockDataset | null = null;

function buildDataset(): MockDataset {
  const doctors = generateDoctors(DOCTOR_COUNT, {
    seed: deriveSeed(SEED, 'doctors'),
    referenceDate: REFERENCE_DATE,
  });
  const categories = generateCategories();
  const products = generateProducts(PRODUCT_COUNT, {
    seed: deriveSeed(SEED, 'products'),
    referenceDate: REFERENCE_DATE,
  });
  const healthRecords = generateHealthRecords(HEALTH_RECORD_COUNT, {
    seed: deriveSeed(SEED, 'health-records'),
    referenceDate: REFERENCE_DATE,
  });
  const vitals = generateVitals(VITAL_COUNT, {
    seed: deriveSeed(SEED, 'vitals'),
    referenceDate: REFERENCE_DATE,
  });

  assertUniqueIds(doctors, 'doctor');
  assertUniqueIds(categories, 'category');
  assertUniqueIds(products, 'product');
  assertUniqueIds(healthRecords, 'health record');
  assertUniqueIds(vitals, 'vital');

  return {doctors, categories, products, healthRecords, vitals};
}

/** Generates (and memoizes) the full deterministic mock dataset on first access. */
export function getMockDataset(): MockDataset {
  if (!cachedDataset) cachedDataset = buildDataset();
  return cachedDataset;
}

export function getMockDoctors(): MockDoctor[] {
  return getMockDataset().doctors;
}

export function getMockCategories(): MockCategory[] {
  return getMockDataset().categories;
}

export function getMockProducts(): MockProduct[] {
  return getMockDataset().products;
}

export function getMockHealthRecords(): MockHealthRecord[] {
  return getMockDataset().healthRecords;
}

export function getMockVitals(): MockVital[] {
  return getMockDataset().vitals;
}

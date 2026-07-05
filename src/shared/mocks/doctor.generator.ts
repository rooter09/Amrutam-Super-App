import type {RNG} from './faker';
import {
  addDays,
  AYURVEDIC_SPECIALIZATIONS,
  chance,
  createRng,
  DOCTOR_QUALIFICATIONS,
  DOCTOR_REVIEW_COMMENTS,
  INDIAN_FEMALE_FIRST_NAMES,
  INDIAN_FIRST_NAMES,
  INDIAN_LAST_NAMES,
  INDIAN_MALE_FIRST_NAMES,
  padId,
  pick,
  pickMultiple,
  placeholderImageUrl,
  randomFloat,
  randomInt,
  sampleSubset,
  SPOKEN_LANGUAGES,
} from './faker';

export type MockDoctorGender = 'male' | 'female';
export type MockConsultationType = 'video' | 'audio' | 'in_person';

export interface MockDoctorSlot {
  id: string;
  slotTime: string;
  isBooked: boolean;
}

export interface MockDoctorReview {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface MockDoctor {
  id: string;
  name: string;
  gender: MockDoctorGender;
  specialty: string;
  qualification: string;
  experienceYears: number;
  rating: number;
  reviewCount: number;
  consultationFee: number;
  avatarUrl: string;
  isAvailable: boolean;
  languages: string[];
  consultationTypes: MockConsultationType[];
  slots: MockDoctorSlot[];
  reviews: MockDoctorReview[];
  updatedAt: string;
}

export interface GenerateDoctorsOptions {
  seed?: number;
  referenceDate?: Date;
}

const DEFAULT_SEED = 700_501;
const DEFAULT_REFERENCE_DATE = new Date('2026-07-05T00:00:00.000Z');

const MIN_EXPERIENCE_YEARS = 1;
const MAX_EXPERIENCE_YEARS = 35;
const MIN_CONSULTATION_FEE = 200;
const MAX_CONSULTATION_FEE = 2000;
const MIN_RATING = 3.2;
const MAX_RATING = 5;
const MIN_REVIEW_COUNT = 0;
const MAX_REVIEW_COUNT = 480;
const RATING_DECIMALS = 1;
const LANGUAGE_MIN_COUNT = 1;
const LANGUAGE_MAX_COUNT = 3;
const UNAVAILABLE_PROBABILITY = 0.08;
const AVATAR_SIZE = 300;
const CONSULTATION_TYPE_MIN_COUNT = 1;
const CONSULTATION_TYPE_MAX_COUNT = 3;
const ALL_CONSULTATION_TYPES: readonly MockConsultationType[] = ['video', 'audio', 'in_person'];
const GENDER_PROBABILITY = 0.5;

const MAX_DISPLAYED_REVIEWS = 5;
const REVIEW_LOOKBACK_DAYS = 180;
const REVIEW_MIN_RATING = 3;
const REVIEW_MAX_RATING = 5;

const SLOT_DAYS_AHEAD = 5;
const MORNING_START_MIN = 9 * 60;
const MORNING_END_MIN = 13 * 60;
const EVENING_START_MIN = 16 * 60;
const EVENING_END_MIN = 20 * 60;
const SLOT_STEP_MIN = 30;
const SLOTS_PER_DAY_MIN_COUNT = 4;
const SLOTS_PER_DAY_MAX_COUNT = 10;
const SLOT_BOOKED_PROBABILITY = 0.2;

function buildDaySlotMinutes(): number[] {
  const minutes: number[] = [];
  for (let m = MORNING_START_MIN; m < MORNING_END_MIN; m += SLOT_STEP_MIN) minutes.push(m);
  for (let m = EVENING_START_MIN; m < EVENING_END_MIN; m += SLOT_STEP_MIN) minutes.push(m);
  return minutes;
}

const DAY_SLOT_MINUTES = buildDaySlotMinutes();

function generateSlotsForDoctor(
  rng: RNG,
  doctorIndex: number,
  referenceDate: Date,
): MockDoctorSlot[] {
  const slots: MockDoctorSlot[] = [];
  let slotCounter = 0;

  for (let dayOffset = 1; dayOffset <= SLOT_DAYS_AHEAD; dayOffset += 1) {
    const day = addDays(referenceDate, dayOffset);
    const count = randomInt(rng, SLOTS_PER_DAY_MIN_COUNT, SLOTS_PER_DAY_MAX_COUNT);
    const dayMinutes = pickMultiple(rng, DAY_SLOT_MINUTES, count);

    for (const minutesFromMidnight of dayMinutes) {
      const slotDate = new Date(day);
      slotDate.setUTCHours(0, minutesFromMidnight, 0, 0);
      slotCounter += 1;
      slots.push({
        id: `${padId('doctor', doctorIndex)}-slot-${slotCounter}`,
        slotTime: slotDate.toISOString(),
        isBooked: chance(rng, SLOT_BOOKED_PROBABILITY),
      });
    }
  }

  return slots.sort((a, b) => a.slotTime.localeCompare(b.slotTime));
}

function generateReviewsForDoctor(
  rng: RNG,
  doctorIndex: number,
  reviewCount: number,
  referenceDate: Date,
): MockDoctorReview[] {
  const displayCount = Math.min(reviewCount, MAX_DISPLAYED_REVIEWS);
  const reviews: MockDoctorReview[] = [];

  for (let i = 1; i <= displayCount; i += 1) {
    const daysAgo = randomInt(rng, 1, REVIEW_LOOKBACK_DAYS);
    reviews.push({
      id: `${padId('doctor', doctorIndex)}-review-${i}`,
      userName: `${pick(rng, INDIAN_FIRST_NAMES)} ${pick(rng, INDIAN_LAST_NAMES).charAt(0)}.`,
      rating: randomInt(rng, REVIEW_MIN_RATING, REVIEW_MAX_RATING),
      comment: pick(rng, DOCTOR_REVIEW_COMMENTS),
      createdAt: addDays(referenceDate, -daysAgo).toISOString(),
    });
  }

  return reviews;
}

export function generateDoctors(count: number, options: GenerateDoctorsOptions = {}): MockDoctor[] {
  const rng = createRng(options.seed ?? DEFAULT_SEED);
  const referenceDate = options.referenceDate ?? DEFAULT_REFERENCE_DATE;
  const doctors: MockDoctor[] = [];

  for (let index = 1; index <= count; index += 1) {
    const id = padId('doctor', index);
    const gender: MockDoctorGender = chance(rng, GENDER_PROBABILITY) ? 'male' : 'female';
    const firstNamePool = gender === 'male' ? INDIAN_MALE_FIRST_NAMES : INDIAN_FEMALE_FIRST_NAMES;
    const name = `Dr. ${pick(rng, firstNamePool)} ${pick(rng, INDIAN_LAST_NAMES)}`;
    const reviewCount = randomInt(rng, MIN_REVIEW_COUNT, MAX_REVIEW_COUNT);
    const rating =
      reviewCount === 0 ? 0 : randomFloat(rng, MIN_RATING, MAX_RATING, RATING_DECIMALS);

    doctors.push({
      id,
      name,
      gender,
      specialty: pick(rng, AYURVEDIC_SPECIALIZATIONS),
      qualification: pick(rng, DOCTOR_QUALIFICATIONS),
      experienceYears: randomInt(rng, MIN_EXPERIENCE_YEARS, MAX_EXPERIENCE_YEARS),
      rating,
      reviewCount,
      consultationFee: randomInt(rng, MIN_CONSULTATION_FEE, MAX_CONSULTATION_FEE),
      avatarUrl: placeholderImageUrl(id, AVATAR_SIZE, AVATAR_SIZE),
      isAvailable: !chance(rng, UNAVAILABLE_PROBABILITY),
      languages: pickMultiple(
        rng,
        SPOKEN_LANGUAGES,
        randomInt(rng, LANGUAGE_MIN_COUNT, LANGUAGE_MAX_COUNT),
      ),
      consultationTypes: sampleSubset(
        rng,
        ALL_CONSULTATION_TYPES,
        CONSULTATION_TYPE_MIN_COUNT,
        CONSULTATION_TYPE_MAX_COUNT,
      ),
      slots: generateSlotsForDoctor(rng, index, referenceDate),
      reviews: generateReviewsForDoctor(rng, index, reviewCount, referenceDate),
      updatedAt: referenceDate.toISOString(),
    });
  }

  return doctors;
}

import type {PagedApiResponse} from '@/infra/api/apiClient';
import {ApiError} from '@/infra/errors';

import {PAGE_SIZE} from '@/core/utils';

import type {MockDoctor} from '@/shared/mocks/doctor.generator';
import {getMockDoctors} from '@/shared/mocks/seed';

import type {
  Doctor,
  DoctorFilters,
  DoctorSlot,
  DoctorSortOption,
  Review,
} from '../types/consultation.types';

export interface GetDoctorsParams {
  filters?: DoctorFilters;
  sort?: DoctorSortOption;
  page?: number;
  perPage?: number;
}

const SIMULATED_LATENCY_MS = 250;

function delay<T>(value: T, ms: number = SIMULATED_LATENCY_MS): Promise<T> {
  return new Promise(resolve => {
    setTimeout(() => resolve(value), ms);
  });
}

function toDoctorDTO(doctor: MockDoctor): Doctor {
  return {
    id: doctor.id,
    name: doctor.name,
    gender: doctor.gender,
    specialty: doctor.specialty,
    qualification: doctor.qualification,
    experienceYears: doctor.experienceYears,
    rating: doctor.rating,
    reviewCount: doctor.reviewCount,
    consultationFee: doctor.consultationFee,
    avatarUrl: doctor.avatarUrl,
    isAvailable: doctor.isAvailable,
    languages: doctor.languages,
    consultationTypes: doctor.consultationTypes,
    updatedAt: doctor.updatedAt,
  };
}

function matchesFilters(doctor: MockDoctor, filters: DoctorFilters | undefined): boolean {
  if (!filters) return true;
  if (
    filters.specialties &&
    filters.specialties.length > 0 &&
    !filters.specialties.includes(doctor.specialty)
  ) {
    return false;
  }
  if (filters.minExperience !== undefined && doctor.experienceYears < filters.minExperience)
    return false;
  if (filters.minRating !== undefined && doctor.rating < filters.minRating) return false;
  if (filters.maxFee !== undefined && doctor.consultationFee > filters.maxFee) return false;
  if (filters.isAvailable !== undefined && doctor.isAvailable !== filters.isAvailable) return false;
  if (filters.gender !== undefined && doctor.gender !== filters.gender) return false;
  if (filters.consultationType && !doctor.consultationTypes.includes(filters.consultationType))
    return false;
  if (
    filters.languages &&
    filters.languages.length > 0 &&
    !filters.languages.some(language => doctor.languages.includes(language))
  ) {
    return false;
  }

  const searchQuery = filters.searchQuery?.trim().toLowerCase();
  if (searchQuery) {
    const haystack = `${doctor.name} ${doctor.specialty}`.toLowerCase();
    if (!haystack.includes(searchQuery)) return false;
  }

  return true;
}

const DOCTOR_SORTERS: Record<DoctorSortOption, (a: MockDoctor, b: MockDoctor) => number> = {
  rating_desc: (a, b) => b.rating - a.rating,
  fee_asc: (a, b) => a.consultationFee - b.consultationFee,
  fee_desc: (a, b) => b.consultationFee - a.consultationFee,
  experience_desc: (a, b) => b.experienceYears - a.experienceYears,
};

function searchAndFilterDoctors(filters: DoctorFilters | undefined): MockDoctor[] {
  return getMockDoctors().filter(doctor => matchesFilters(doctor, filters));
}

function sortDoctors(doctors: MockDoctor[], sort: DoctorSortOption | undefined): MockDoctor[] {
  if (!sort) return doctors;
  return [...doctors].sort(DOCTOR_SORTERS[sort]);
}

function paginate<T>(
  items: T[],
  page: number,
  perPage: number,
): {data: T[]; total: number; hasNextPage: boolean} {
  const start = (page - 1) * perPage;
  return {
    data: items.slice(start, start + perPage),
    total: items.length,
    hasNextPage: start + perPage < items.length,
  };
}

function findMockDoctorOrThrow(id: string): MockDoctor {
  const doctor = getMockDoctors().find(candidate => candidate.id === id);
  if (!doctor) throw new ApiError('DOCTOR_NOT_FOUND', `Doctor ${id} not found`, 404);
  return doctor;
}

async function getDoctors(params: GetDoctorsParams = {}): Promise<PagedApiResponse<Doctor>> {
  const page = params.page ?? 1;
  const perPage = params.perPage ?? PAGE_SIZE;

  const filtered = searchAndFilterDoctors(params.filters);
  const sorted = sortDoctors(filtered, params.sort);
  const {data, total, hasNextPage} = paginate(sorted, page, perPage);

  return delay({
    data: data.map(toDoctorDTO),
    meta: {
      total,
      page,
      perPage,
      ...(hasNextPage ? {cursor: String(page + 1)} : {}),
    },
  });
}

async function getDoctorById(id: string): Promise<Doctor> {
  return delay(toDoctorDTO(findMockDoctorOrThrow(id)));
}

async function getDoctorSlots(doctorId: string, date?: string): Promise<DoctorSlot[]> {
  const doctor = findMockDoctorOrThrow(doctorId);
  const now = Date.now();

  const available = doctor.slots.filter(slot => {
    if (new Date(slot.slotTime).getTime() <= now) return false;
    if (date && !slot.slotTime.startsWith(date)) return false;
    return true;
  });

  return delay(
    available.map(slot => ({
      id: slot.id,
      doctorId,
      slotTime: slot.slotTime,
      isBooked: slot.isBooked,
    })),
  );
}

async function getReviews(doctorId: string): Promise<Review[]> {
  const doctor = findMockDoctorOrThrow(doctorId);

  return delay(
    doctor.reviews.map(review => ({
      id: review.id,
      doctorId,
      userId: null,
      userName: review.userName,
      rating: review.rating,
      comment: review.comment,
      createdAt: review.createdAt,
    })),
  );
}

export const consultationApi = {
  getDoctors,
  getDoctorById,
  getDoctorSlots,
  getReviews,
};

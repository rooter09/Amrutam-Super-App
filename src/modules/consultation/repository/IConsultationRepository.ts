import type {PagedResult} from '@/core/utils';

import type {
  Doctor,
  DoctorFilters,
  DoctorSlot,
  DoctorSortOption,
  Review,
} from '../types/consultation.types';

export interface GetDoctorsQuery {
  filters?: DoctorFilters;
  sort?: DoctorSortOption;
  page?: number;
  perPage?: number;
}

export interface IConsultationRepository {
  getDoctors(query?: GetDoctorsQuery): Promise<PagedResult<Doctor>>;
  getDoctorById(id: string): Promise<Doctor | null>;
  getDoctorSlots(doctorId: string, date?: string): Promise<DoctorSlot[]>;
  getReviews(doctorId: string): Promise<Review[]>;
  getSearchSuggestions(query: string): Promise<string[]>;
}

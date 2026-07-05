import {AppError, NetworkError} from '@/infra/errors';

import type {PagedResult} from '@/core/utils';

import type {GetDoctorsParams} from '../api/consultationApi';
import {consultationApi} from '../api/consultationApi';
import type {Doctor, DoctorSlot, Review} from '../types/consultation.types';

function rethrowAsAppError(error: unknown, message: string): never {
  if (error instanceof AppError) throw error;
  throw new NetworkError(`${message}: ${String(error)}`);
}

export class ConsultationRemoteDataSource {
  async getDoctors(params: GetDoctorsParams): Promise<PagedResult<Doctor>> {
    try {
      const response = await consultationApi.getDoctors(params);
      return {
        data: response.data,
        total: response.meta.total,
        page: response.meta.page,
        perPage: response.meta.perPage,
        hasNextPage: Boolean(response.meta.cursor),
        ...(response.meta.cursor ? {cursor: response.meta.cursor} : {}),
      };
    } catch (error) {
      rethrowAsAppError(error, 'Failed to fetch doctors');
    }
  }

  async getDoctorById(id: string): Promise<Doctor> {
    try {
      return await consultationApi.getDoctorById(id);
    } catch (error) {
      rethrowAsAppError(error, `Failed to fetch doctor ${id}`);
    }
  }

  async getDoctorSlots(doctorId: string, date?: string): Promise<DoctorSlot[]> {
    try {
      return await consultationApi.getDoctorSlots(doctorId, date);
    } catch (error) {
      rethrowAsAppError(error, `Failed to fetch slots for doctor ${doctorId}`);
    }
  }

  async getReviews(doctorId: string): Promise<Review[]> {
    try {
      return await consultationApi.getReviews(doctorId);
    } catch (error) {
      rethrowAsAppError(error, `Failed to fetch reviews for doctor ${doctorId}`);
    }
  }
}

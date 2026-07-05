import {networkStatus} from '@/infra/api/NetworkStatus';
import {OfflineError} from '@/infra/errors';

import type {PagedResult} from '@/core/utils';

import type {Doctor, DoctorSlot, Review} from '../types/consultation.types';

import {ConsultationLocalDataSource} from './ConsultationLocalDataSource';
import {ConsultationRemoteDataSource} from './ConsultationRemoteDataSource';
import type {GetDoctorsQuery, IConsultationRepository} from './IConsultationRepository';

export class ConsultationRepository implements IConsultationRepository {
  constructor(
    private readonly local: ConsultationLocalDataSource,
    private readonly remote: ConsultationRemoteDataSource,
  ) {}

  async getDoctors(query: GetDoctorsQuery = {}): Promise<PagedResult<Doctor>> {
    const cached = await this.local.getDoctors(query);
    if (cached.data.length > 0) return cached;

    if (!networkStatus.isConnected) throw new OfflineError();

    const remoteResult = await this.remote.getDoctors(query);
    await this.local.upsertDoctors(remoteResult.data);
    return remoteResult;
  }

  async getDoctorById(id: string): Promise<Doctor | null> {
    const cached = await this.local.getDoctorById(id);
    if (cached) return cached;

    if (!networkStatus.isConnected) throw new OfflineError();

    const remoteDoctor = await this.remote.getDoctorById(id);
    await this.local.upsertDoctors([remoteDoctor]);
    return remoteDoctor;
  }

  async getDoctorSlots(doctorId: string, date?: string): Promise<DoctorSlot[]> {
    const cached = await this.local.getDoctorSlots(doctorId, date);
    if (cached.length > 0) return cached;

    if (!networkStatus.isConnected) throw new OfflineError();

    const remoteSlots = await this.remote.getDoctorSlots(doctorId, date);
    await this.local.upsertDoctorSlots(remoteSlots);
    return remoteSlots;
  }

  async getReviews(doctorId: string): Promise<Review[]> {
    const cached = await this.local.getReviews(doctorId);
    if (cached.length > 0) return cached;

    if (!networkStatus.isConnected) throw new OfflineError();

    const remoteReviews = await this.remote.getReviews(doctorId);
    await this.local.upsertReviews(remoteReviews);
    return remoteReviews;
  }

  getSearchSuggestions(query: string): Promise<string[]> {
    return this.local.getSearchSuggestions(query);
  }
}

export function createConsultationRepository(): IConsultationRepository {
  return new ConsultationRepository(
    new ConsultationLocalDataSource(),
    new ConsultationRemoteDataSource(),
  );
}

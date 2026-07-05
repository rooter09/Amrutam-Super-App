import type {Scalar} from '@op-engineering/op-sqlite';

import {getDb} from '@/infra/database/db';
import {Table} from '@/infra/database/schema';

import type {PagedResult} from '@/core/utils';

import type {
  Doctor,
  DoctorFilters,
  DoctorSlot,
  DoctorSortOption,
  Review,
} from '../types/consultation.types';

import type {GetDoctorsQuery} from './IConsultationRepository';

type Row = Record<string, Scalar>;

const SORT_COLUMN: Record<DoctorSortOption, string> = {
  rating_desc: 'rating DESC',
  fee_asc: 'consultation_fee ASC',
  fee_desc: 'consultation_fee DESC',
  experience_desc: 'experience_years DESC',
};

const DEFAULT_SORT_COLUMN = 'rating DESC';
const SUGGESTION_LIMIT = 5;

function escapeFtsQuery(query: string): string {
  return query.replace(/[^\w\s]/g, ' ').trim();
}

function rowToDoctor(row: Row): Doctor {
  return {
    id: String(row.id),
    name: String(row.name),
    gender: row.gender === 'female' ? 'female' : 'male',
    specialty: String(row.specialty),
    qualification: String(row.qualification ?? ''),
    experienceYears: Number(row.experience_years ?? 0),
    rating: Number(row.rating ?? 0),
    reviewCount: Number(row.review_count ?? 0),
    consultationFee: Number(row.consultation_fee ?? 0),
    avatarUrl: row.avatar_url ? String(row.avatar_url) : null,
    isAvailable: Number(row.is_available) === 1,
    languages: row.languages ? (JSON.parse(String(row.languages)) as string[]) : [],
    consultationTypes: row.consultation_types
      ? (JSON.parse(String(row.consultation_types)) as Doctor['consultationTypes'])
      : [],
    updatedAt: String(row.updated_at),
  };
}

function rowToDoctorSlot(row: Row): DoctorSlot {
  return {
    id: String(row.id),
    doctorId: String(row.doctor_id),
    slotTime: String(row.slot_time),
    isBooked: Number(row.is_booked) === 1,
  };
}

function rowToReview(row: Row): Review {
  return {
    id: String(row.id),
    doctorId: String(row.doctor_id),
    userId: row.user_id ? String(row.user_id) : null,
    userName: String(row.user_name),
    rating: Number(row.rating ?? 0),
    comment: String(row.comment ?? ''),
    createdAt: String(row.created_at),
  };
}

interface DoctorQueryParts {
  fromClause: string;
  whereSql: string;
  whereParams: Scalar[];
  orderSql: string;
}

function buildDoctorQueryParts(
  filters: DoctorFilters | undefined,
  sort: DoctorSortOption | undefined,
): DoctorQueryParts {
  const conditions: string[] = [];
  const params: Scalar[] = [];
  let fromClause: string = Table.Doctors;

  const searchQuery = filters?.searchQuery?.trim();
  if (searchQuery) {
    fromClause = `${Table.Doctors} JOIN doctors_fts ON ${Table.Doctors}.id = doctors_fts.id`;
    conditions.push('doctors_fts MATCH ?');
    params.push(`${escapeFtsQuery(searchQuery)}*`);
  }

  if (filters?.specialties && filters.specialties.length > 0) {
    const placeholders = filters.specialties.map(() => '?').join(', ');
    conditions.push(`${Table.Doctors}.specialty IN (${placeholders})`);
    params.push(...filters.specialties);
  }
  if (filters?.minExperience !== undefined) {
    conditions.push(`${Table.Doctors}.experience_years >= ?`);
    params.push(filters.minExperience);
  }
  if (filters?.minRating !== undefined) {
    conditions.push(`${Table.Doctors}.rating >= ?`);
    params.push(filters.minRating);
  }
  if (filters?.maxFee !== undefined) {
    conditions.push(`${Table.Doctors}.consultation_fee <= ?`);
    params.push(filters.maxFee);
  }
  if (filters?.isAvailable !== undefined) {
    conditions.push(`${Table.Doctors}.is_available = ?`);
    params.push(filters.isAvailable ? 1 : 0);
  }
  if (filters?.gender !== undefined) {
    conditions.push(`${Table.Doctors}.gender = ?`);
    params.push(filters.gender);
  }
  if (filters?.consultationType) {
    conditions.push(`${Table.Doctors}.consultation_types LIKE ?`);
    params.push(`%"${filters.consultationType}"%`);
  }
  if (filters?.languages && filters.languages.length > 0) {
    const languageConditions = filters.languages.map(() => `${Table.Doctors}.languages LIKE ?`);
    conditions.push(`(${languageConditions.join(' OR ')})`);
    params.push(...filters.languages.map(language => `%"${language}"%`));
  }

  return {
    fromClause,
    whereSql: conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '',
    whereParams: params,
    orderSql: `ORDER BY ${Table.Doctors}.${sort ? SORT_COLUMN[sort] : DEFAULT_SORT_COLUMN}`,
  };
}

const UPSERT_DOCTOR_SQL = `
  INSERT INTO ${Table.Doctors}
    (id, name, gender, specialty, qualification, experience_years, rating, review_count, consultation_fee, avatar_url, is_available, languages, consultation_types, updated_at, synced_at)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  ON CONFLICT(id) DO UPDATE SET
    name = excluded.name, gender = excluded.gender, specialty = excluded.specialty, qualification = excluded.qualification,
    experience_years = excluded.experience_years, rating = excluded.rating, review_count = excluded.review_count,
    consultation_fee = excluded.consultation_fee, avatar_url = excluded.avatar_url, is_available = excluded.is_available,
    languages = excluded.languages, consultation_types = excluded.consultation_types,
    updated_at = excluded.updated_at, synced_at = excluded.synced_at
`;

const UPSERT_DOCTOR_SLOT_SQL = `
  INSERT INTO ${Table.DoctorSlots} (id, doctor_id, slot_time, is_booked, updated_at)
  VALUES (?, ?, ?, ?, ?)
  ON CONFLICT(id) DO UPDATE SET
    slot_time = excluded.slot_time, is_booked = excluded.is_booked, updated_at = excluded.updated_at
`;

const UPSERT_REVIEW_SQL = `
  INSERT INTO ${Table.Reviews} (id, doctor_id, user_id, user_name, rating, comment, created_at)
  VALUES (?, ?, ?, ?, ?, ?, ?)
  ON CONFLICT(id) DO UPDATE SET
    user_id = excluded.user_id, user_name = excluded.user_name, rating = excluded.rating,
    comment = excluded.comment, created_at = excluded.created_at
`;

export class ConsultationLocalDataSource {
  async getDoctors(query: GetDoctorsQuery = {}): Promise<PagedResult<Doctor>> {
    const db = await getDb();
    const page = query.page ?? 1;
    const perPage = query.perPage ?? 50;
    const {fromClause, whereSql, whereParams, orderSql} = buildDoctorQueryParts(
      query.filters,
      query.sort,
    );

    const offset = (page - 1) * perPage;
    const [countResult, dataResult] = await Promise.all([
      db.execute(`SELECT COUNT(*) as count FROM ${fromClause} ${whereSql}`, whereParams),
      db.execute(
        `SELECT ${Table.Doctors}.* FROM ${fromClause} ${whereSql} ${orderSql} LIMIT ? OFFSET ?`,
        [...whereParams, perPage, offset],
      ),
    ]);
    const total = Number(countResult.rows[0]?.count ?? 0);

    return {
      data: dataResult.rows.map(rowToDoctor),
      total,
      page,
      perPage,
      hasNextPage: offset + perPage < total,
    };
  }

  async getDoctorById(id: string): Promise<Doctor | null> {
    const db = await getDb();
    const result = await db.execute(`SELECT * FROM ${Table.Doctors} WHERE id = ?`, [id]);
    const [row] = result.rows;
    return row ? rowToDoctor(row) : null;
  }

  async upsertDoctors(doctors: Doctor[]): Promise<void> {
    if (doctors.length === 0) return;
    const db = await getDb();
    const syncedAt = new Date().toISOString();
    const rows: Scalar[][] = doctors.map(doctor => [
      doctor.id,
      doctor.name,
      doctor.gender,
      doctor.specialty,
      doctor.qualification,
      doctor.experienceYears,
      doctor.rating,
      doctor.reviewCount,
      doctor.consultationFee,
      doctor.avatarUrl,
      doctor.isAvailable ? 1 : 0,
      JSON.stringify(doctor.languages),
      JSON.stringify(doctor.consultationTypes),
      doctor.updatedAt,
      syncedAt,
    ]);
    await db.executeBatch([[UPSERT_DOCTOR_SQL, rows]]);
  }

  async getDoctorSlots(doctorId: string, date?: string): Promise<DoctorSlot[]> {
    const db = await getDb();
    const nowIso = new Date().toISOString();
    const conditions = [`doctor_id = ?`, `slot_time > ?`];
    const params: Scalar[] = [doctorId, nowIso];

    if (date) {
      conditions.push('slot_time LIKE ?');
      params.push(`${date}%`);
    }

    const result = await db.execute(
      `SELECT * FROM ${Table.DoctorSlots} WHERE ${conditions.join(' AND ')} ORDER BY slot_time ASC`,
      params,
    );
    return result.rows.map(rowToDoctorSlot);
  }

  async upsertDoctorSlots(slots: DoctorSlot[]): Promise<void> {
    if (slots.length === 0) return;
    const db = await getDb();
    const updatedAt = new Date().toISOString();
    const rows: Scalar[][] = slots.map(slot => [
      slot.id,
      slot.doctorId,
      slot.slotTime,
      slot.isBooked ? 1 : 0,
      updatedAt,
    ]);
    await db.executeBatch([[UPSERT_DOCTOR_SLOT_SQL, rows]]);
  }

  async getReviews(doctorId: string): Promise<Review[]> {
    const db = await getDb();
    const result = await db.execute(
      `SELECT * FROM ${Table.Reviews} WHERE doctor_id = ? ORDER BY created_at DESC`,
      [doctorId],
    );
    return result.rows.map(rowToReview);
  }

  /** Best-effort, local-cache-only typeahead — no remote fallback (see DECISIONS.md). */
  async getSearchSuggestions(query: string): Promise<string[]> {
    const trimmed = query.trim();
    if (!trimmed) return [];

    const db = await getDb();
    const result = await db.execute(
      `SELECT ${Table.Doctors}.name AS name, MIN(doctors_fts.rank) AS best_rank
       FROM ${Table.Doctors}
       JOIN doctors_fts ON ${Table.Doctors}.id = doctors_fts.id
       WHERE doctors_fts MATCH ?
       GROUP BY ${Table.Doctors}.name
       ORDER BY best_rank ASC, ${Table.Doctors}.name ASC
       LIMIT ?`,
      [`${escapeFtsQuery(trimmed)}*`, SUGGESTION_LIMIT],
    );
    return result.rows.map(row => String(row.name));
  }

  async upsertReviews(reviews: Review[]): Promise<void> {
    if (reviews.length === 0) return;
    const db = await getDb();
    const rows: Scalar[][] = reviews.map(review => [
      review.id,
      review.doctorId,
      review.userId,
      review.userName,
      review.rating,
      review.comment,
      review.createdAt,
    ]);
    await db.executeBatch([[UPSERT_REVIEW_SQL, rows]]);
  }
}

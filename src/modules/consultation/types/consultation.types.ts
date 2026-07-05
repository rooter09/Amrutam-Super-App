export type AppointmentStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';

export type DoctorGender = 'male' | 'female';

export type ConsultationType = 'video' | 'audio' | 'in_person';

export interface Doctor {
  id: string;
  name: string;
  gender: DoctorGender;
  specialty: string;
  qualification: string;
  experienceYears: number;
  rating: number;
  reviewCount: number;
  consultationFee: number;
  avatarUrl: string | null;
  isAvailable: boolean;
  languages: string[];
  consultationTypes: ConsultationType[];
  updatedAt: string;
}

export interface DoctorSlot {
  id: string;
  doctorId: string;
  slotTime: string;
  isBooked: boolean;
}

export interface Review {
  id: string;
  doctorId: string;
  userId: string | null;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface DoctorFilters {
  searchQuery?: string;
  specialties?: string[];
  languages?: string[];
  minExperience?: number;
  minRating?: number;
  maxFee?: number;
  gender?: DoctorGender;
  consultationType?: ConsultationType;
  isAvailable?: boolean;
}

export type DoctorSortOption = 'rating_desc' | 'fee_asc' | 'fee_desc' | 'experience_desc';

export type ErrorCode =
  | 'NETWORK_UNAVAILABLE'
  | 'OFFLINE_WRITE_QUEUED'
  | 'DOCTOR_NOT_FOUND'
  | 'SLOT_UNAVAILABLE'
  | 'PRODUCT_OUT_OF_STOCK'
  | 'PAYMENT_FAILED'
  | 'RECORD_NOT_FOUND'
  | 'UPLOAD_FAILED'
  | 'AUTH_EXPIRED'
  | 'AUTH_BIOMETRIC_FAILED'
  | 'DB_MIGRATION_FAILED'
  | 'UNKNOWN';

export class AppError extends Error {
  public readonly code: ErrorCode;

  constructor(code: ErrorCode, message: string) {
    super(message);
    this.name = 'AppError';
    this.code = code;
  }
}

export class NetworkError extends AppError {
  constructor(message = 'No network connectivity') {
    super('NETWORK_UNAVAILABLE', message);
    this.name = 'NetworkError';
  }
}

export class OfflineError extends AppError {
  constructor(message = 'This action requires an internet connection') {
    super('NETWORK_UNAVAILABLE', message);
    this.name = 'OfflineError';
  }
}

export class ApiError extends AppError {
  public readonly statusCode: number;

  constructor(code: ErrorCode, message: string, statusCode: number) {
    super(code, message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
  }
}

export class DatabaseError extends AppError {
  constructor(message: string) {
    super('DB_MIGRATION_FAILED', message);
    this.name = 'DatabaseError';
  }
}

export class AuthError extends AppError {
  constructor(message: string) {
    super('AUTH_EXPIRED', message);
    this.name = 'AuthError';
  }
}

export const Table = {
  Doctors: 'doctors',
  Appointments: 'appointments',
  Products: 'products',
  Categories: 'categories',
  Orders: 'orders',
  HealthRecords: 'health_records',
  Vitals: 'vitals',
  SyncQueue: 'sync_queue',
} as const;

export type TableName = (typeof Table)[keyof typeof Table];

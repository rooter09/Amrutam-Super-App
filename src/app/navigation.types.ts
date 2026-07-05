import type {NavigatorScreenParams} from '@react-navigation/native';

// Mirrors src/modules/health/types/health.types.ts (HealthRecordType), inlined
// here so the app-shell navigation types have no dependency on feature modules.
type HealthRecordType = 'prescription' | 'lab_report' | 'imaging' | 'vaccination';

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
};

export type AuthStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Login: undefined;
  BiometricPrompt: undefined;
};

export type MainTabParamList = {
  ConsultationTab: NavigatorScreenParams<ConsultationStackParamList>;
  ShopTab: NavigatorScreenParams<ShopStackParamList>;
  HealthTab: NavigatorScreenParams<HealthStackParamList>;
};

export type ConsultationStackParamList = {
  DoctorList: {specialty?: string};
  DoctorDetail: {doctorId: string};
  BookAppointment: {doctorId: string; slotId: string};
  AppointmentHistory: undefined;
};

export type ShopStackParamList = {
  ProductList: {categoryId?: string};
  ProductDetail: {productId: string};
  Cart: undefined;
  OrderHistory: undefined;
};

export type HealthStackParamList = {
  HealthDashboard: undefined;
  RecordDetail: {recordId: string};
  AddRecord: {recordType: HealthRecordType};
  Vitals: undefined;
};

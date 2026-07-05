# Amrutam Super App — Architecture Design Document

**Version**: 1.0.0  
**Author**: Staff Software Engineer / React Native Architect  
**Date**: July 2026  
**Status**: Approved for Implementation  

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [System Requirements & Constraints](#2-system-requirements--constraints)
3. [Folder Structure](#3-folder-structure)
4. [Module Boundaries](#4-module-boundaries)
5. [Navigation Architecture](#5-navigation-architecture)
6. [Repository Pattern](#6-repository-pattern)
7. [State Management](#7-state-management)
8. [API Layer](#8-api-layer)
9. [Offline Sync Architecture](#9-offline-sync-architecture)
10. [Local Database Design](#10-local-database-design)
11. [Entity Relationship Diagram](#11-entity-relationship-diagram)
12. [TypeScript Interfaces](#12-typescript-interfaces)
13. [Shared Components](#13-shared-components)
14. [Shared Hooks](#14-shared-hooks)
15. [Theme Architecture](#15-theme-architecture)
16. [Error Handling Strategy](#16-error-handling-strategy)
17. [Logging Strategy](#17-logging-strategy)
18. [Network Layer](#18-network-layer)
19. [Queue System](#19-queue-system)
20. [Performance Strategy](#20-performance-strategy)
21. [Large Data Rendering Strategy](#21-large-data-rendering-strategy)
22. [Testing Strategy](#22-testing-strategy)
23. [Environment Structure](#23-environment-structure)
24. [Folder & File Naming Conventions](#24-folder--file-naming-conventions)
25. [Coding Guidelines](#25-coding-guidelines)
26. [Component Guidelines](#26-component-guidelines)
27. [Dependency Graph](#27-dependency-graph)
28. [Data Flow Diagram](#28-data-flow-diagram)
29. [Architectural Decision Records (ADRs)](#29-architectural-decision-records-adrs)

---

## 1. Executive Summary

Amrutam Super App is a production-grade, offline-first React Native application built for the healthcare domain. It consolidates three core user journeys — **Doctor Consultation**, **Ayurvedic Shop**, and **Health Records** — into a single performant application.

The architecture is designed around four governing principles:

| Principle | Implication |
|-----------|-------------|
| **Offline-first** | Every read works without internet; writes are queued and synced |
| **Scale** | 5 000 doctors, 20 000 products, 10 000 records render without lag |
| **Separation of Concerns** | Feature modules are fully decoupled from each other |
| **Testability** | Every business-logic unit is independently testable |

---

## 2. System Requirements & Constraints

### 2.1 Functional Scope

| Module | Key Entities | Scale Target |
|--------|-------------|--------------|
| Consultation | Doctors, Appointments, Reviews | 5 000 doctors |
| Shop | Products, Cart, Orders | 20 000 products |
| Health Records | Records, Vitals, Documents | 10 000 records |

### 2.2 Non-Functional Requirements

- **First Contentful Paint (FCP)**: < 1.5 s on mid-range Android
- **List scroll**: Constant 60 fps with 20 000 rows
- **Offline reads**: 100% available without network
- **Sync latency**: Queued writes synced within 30 s of reconnection
- **Bundle size**: < 8 MB JS bundle (code-split by module)
- **Crash-free sessions**: > 99.5%

### 2.3 Tech Stack (Locked)

```
Runtime          React Native CLI (0.74+)
Language         TypeScript 5.x (strict mode)
Navigation       React Navigation 6
State            Zustand 4
Server State     TanStack Query (React Query) 5
HTTP             Axios 1.x
Local DB         SQLite (op-sqlite / expo-sqlite or better-sqlite3)
Fast Storage     MMKV 2.x
Lists            FlashList 1.x
Unit Tests       Jest + React Native Testing Library
E2E Tests        Detox 20
Biometrics       react-native-biometrics
Push             Firebase Cloud Messaging (react-native-firebase)
```

---

## 3. Folder Structure

> **Rationale**: Feature-first folder structure keeps module boundaries explicit. Shared primitives live in `core/`. Cross-cutting concerns live in `infrastructure/`. No barrel-of-barrels anti-pattern.

```
amrutam-super-app/
├── .env.development
├── .env.staging
├── .env.production
├── .detoxrc.js
├── jest.config.ts
├── babel.config.js
├── metro.config.js
├── tsconfig.json
├── tsconfig.paths.json          ← path aliases
├── index.js
│
├── src/
│   │
│   ├── app/                     ← App bootstrap
│   │   ├── App.tsx
│   │   ├── AppProviders.tsx     ← All providers composed here
│   │   └── AppNavigator.tsx     ← Root navigator
│   │
│   ├── core/                    ← Pure shared primitives (no business logic)
│   │   ├── components/
│   │   │   ├── Button/
│   │   │   ├── Text/
│   │   │   ├── Input/
│   │   │   ├── Card/
│   │   │   ├── Avatar/
│   │   │   ├── Badge/
│   │   │   ├── Skeleton/
│   │   │   ├── EmptyState/
│   │   │   ├── ErrorBoundary/
│   │   │   └── index.ts
│   │   ├── hooks/
│   │   │   ├── useNetworkStatus.ts
│   │   │   ├── useDebounce.ts
│   │   │   ├── usePagination.ts
│   │   │   ├── useAppState.ts
│   │   │   └── index.ts
│   │   ├── theme/
│   │   │   ├── colors.ts
│   │   │   ├── typography.ts
│   │   │   ├── spacing.ts
│   │   │   ├── shadows.ts
│   │   │   ├── theme.ts
│   │   │   └── ThemeProvider.tsx
│   │   ├── i18n/
│   │   │   ├── en.json
│   │   │   └── i18n.ts
│   │   └── utils/
│   │       ├── formatters.ts
│   │       ├── validators.ts
│   │       └── constants.ts
│   │
│   ├── infrastructure/          ← Technical cross-cutting concerns
│   │   ├── api/
│   │   │   ├── axiosInstance.ts
│   │   │   ├── interceptors/
│   │   │   │   ├── authInterceptor.ts
│   │   │   │   ├── retryInterceptor.ts
│   │   │   │   └── loggingInterceptor.ts
│   │   │   └── apiClient.ts
│   │   ├── database/
│   │   │   ├── db.ts            ← SQLite init & singleton
│   │   │   ├── migrations/
│   │   │   │   ├── 001_initial.sql
│   │   │   │   ├── 002_shop.sql
│   │   │   │   └── 003_health.sql
│   │   │   └── schema.ts        ← Table definitions as TS constants
│   │   ├── storage/
│   │   │   └── mmkvStorage.ts   ← MMKV wrapper + typed accessors
│   │   ├── queue/
│   │   │   ├── SyncQueue.ts     ← Durable write queue
│   │   │   ├── QueueWorker.ts
│   │   │   └── QueueTypes.ts
│   │   ├── sync/
│   │   │   ├── SyncManager.ts   ← Orchestrates queue + delta sync
│   │   │   ├── DeltaSync.ts
│   │   │   └── ConflictResolver.ts
│   │   ├── auth/
│   │   │   ├── AuthService.ts
│   │   │   ├── BiometricService.ts
│   │   │   └── TokenManager.ts
│   │   ├── notifications/
│   │   │   ├── PushService.ts
│   │   │   └── NotificationHandler.ts
│   │   ├── logger/
│   │   │   ├── Logger.ts
│   │   │   └── Sentry.ts        ← Error monitoring adapter
│   │   └── queryClient.ts       ← TanStack Query singleton
│   │
│   ├── modules/
│   │   │
│   │   ├── consultation/        ← Bounded context: Doctor Consultation
│   │   │   ├── api/
│   │   │   │   └── consultationApi.ts
│   │   │   ├── repository/
│   │   │   │   └── ConsultationRepository.ts
│   │   │   ├── store/
│   │   │   │   └── consultationStore.ts   ← Zustand slice
│   │   │   ├── hooks/
│   │   │   │   ├── useDoctors.ts
│   │   │   │   ├── useAppointments.ts
│   │   │   │   └── useConsultationFilters.ts
│   │   │   ├── screens/
│   │   │   │   ├── DoctorListScreen/
│   │   │   │   │   ├── DoctorListScreen.tsx
│   │   │   │   │   ├── DoctorListScreen.styles.ts
│   │   │   │   │   └── components/
│   │   │   │   │       ├── DoctorCard.tsx
│   │   │   │   │       └── FilterBar.tsx
│   │   │   │   ├── DoctorDetailScreen/
│   │   │   │   ├── BookAppointmentScreen/
│   │   │   │   └── AppointmentHistoryScreen/
│   │   │   ├── navigation/
│   │   │   │   └── ConsultationNavigator.tsx
│   │   │   └── types/
│   │   │       └── consultation.types.ts
│   │   │
│   │   ├── shop/                ← Bounded context: Shop
│   │   │   ├── api/
│   │   │   │   └── shopApi.ts
│   │   │   ├── repository/
│   │   │   │   └── ShopRepository.ts
│   │   │   ├── store/
│   │   │   │   ├── cartStore.ts
│   │   │   │   └── shopStore.ts
│   │   │   ├── hooks/
│   │   │   │   ├── useProducts.ts
│   │   │   │   ├── useCart.ts
│   │   │   │   └── useOrders.ts
│   │   │   ├── screens/
│   │   │   │   ├── ProductListScreen/
│   │   │   │   ├── ProductDetailScreen/
│   │   │   │   ├── CartScreen/
│   │   │   │   └── OrderHistoryScreen/
│   │   │   ├── navigation/
│   │   │   │   └── ShopNavigator.tsx
│   │   │   └── types/
│   │   │       └── shop.types.ts
│   │   │
│   │   └── health/              ← Bounded context: Health Records
│   │       ├── api/
│   │       │   └── healthApi.ts
│   │       ├── repository/
│   │       │   └── HealthRepository.ts
│   │       ├── store/
│   │       │   └── healthStore.ts
│   │       ├── hooks/
│   │       │   ├── useHealthRecords.ts
│   │       │   └── useVitals.ts
│   │       ├── screens/
│   │       │   ├── HealthDashboardScreen/
│   │       │   ├── RecordDetailScreen/
│   │       │   ├── AddRecordScreen/
│   │       │   └── VitalsScreen/
│   │       ├── navigation/
│   │       │   └── HealthNavigator.tsx
│   │       └── types/
│   │           └── health.types.ts
│   │
│   └── shared/                  ← Domain-aware shared components
│       ├── components/
│       │   ├── OfflineBanner.tsx
│       │   ├── SyncStatusIndicator.tsx
│       │   └── BiometricPrompt.tsx
│       └── hooks/
│           ├── useSync.ts
│           └── useAuth.ts
│
├── e2e/                         ← Detox tests
│   ├── consultation.e2e.ts
│   ├── shop.e2e.ts
│   └── health.e2e.ts
│
└── __tests__/                   ← Unit & integration tests (mirroring src/)
    ├── infrastructure/
    ├── modules/
    └── core/
```

---

## 4. Module Boundaries

> **Rationale**: Domain-Driven Design bounded contexts prevent cross-module coupling. Each module owns its API, repository, store, hooks, and screens. They communicate only via navigation params or shared Zustand selectors — never by importing each other's internals.

```
┌─────────────────────────────────────────────────────────┐
│                     APP SHELL                           │
│  AppNavigator  ·  AppProviders  ·  AuthGate             │
└──────────┬──────────────┬─────────────────┬─────────────┘
           │              │                 │
    ┌──────▼──────┐ ┌─────▼──────┐ ┌───────▼──────┐
    │CONSULTATION │ │   SHOP     │ │    HEALTH    │
    │  Module     │ │  Module    │ │   Module     │
    │             │ │            │ │              │
    │ api/        │ │ api/       │ │ api/         │
    │ repository/ │ │ repository/│ │ repository/  │
    │ store/      │ │ store/     │ │ store/       │
    │ hooks/      │ │ hooks/     │ │ hooks/       │
    │ screens/    │ │ screens/   │ │ screens/     │
    └──────┬──────┘ └─────┬──────┘ └───────┬──────┘
           │              │                 │
           └──────────────▼─────────────────┘
                    ┌─────────────┐
                    │    CORE     │  (read-only: no writes up)
                    │ components/ │
                    │ hooks/      │
                    │ theme/      │
                    │ utils/      │
                    └──────┬──────┘
                           │
                    ┌──────▼──────┐
                    │INFRASTRUCTURE│ (never imported by Core)
                    │ api/         │
                    │ database/    │
                    │ storage/     │
                    │ queue/       │
                    │ sync/        │
                    │ auth/        │
                    │ logger/      │
                    └─────────────┘
```

**Module Communication Rules**:

| From → To | Allowed Mechanism |
|-----------|-------------------|
| Module → Core | Direct import (components, hooks, theme) |
| Module → Infrastructure | Direct import (repository uses db, api) |
| Module → Module | Navigation params only; no internal imports |
| Core → Infrastructure | ❌ Never |
| Infrastructure → Module | ❌ Never |

---

## 5. Navigation Architecture

> **Rationale**: Tab-based navigation for top-level modules provides instant context switching. Stack navigators within each module maintain module isolation. Auth flow uses a separate root stack to prevent authenticated screens from being reachable without login.

### 5.1 Navigator Hierarchy

```
RootNavigator (Stack)
├── AuthStack (Stack)            ← Shown when unauthenticated
│   ├── SplashScreen
│   ├── OnboardingScreen
│   ├── LoginScreen
│   └── BiometricPromptScreen
│
└── MainTabs (Bottom Tabs)       ← Shown when authenticated
    ├── ConsultationNavigator (Stack)
    │   ├── DoctorListScreen
    │   ├── DoctorDetailScreen
    │   ├── BookAppointmentScreen
    │   └── AppointmentHistoryScreen
    │
    ├── ShopNavigator (Stack)
    │   ├── ProductListScreen
    │   ├── ProductDetailScreen
    │   ├── CartScreen
    │   └── OrderHistoryScreen
    │
    └── HealthNavigator (Stack)
        ├── HealthDashboardScreen
        ├── RecordDetailScreen
        ├── AddRecordScreen
        └── VitalsScreen
```

### 5.2 Navigation Type Definitions

```typescript
// src/app/navigation.types.ts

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
  DoctorList: { specialty?: string };
  DoctorDetail: { doctorId: string };
  BookAppointment: { doctorId: string; slotId: string };
  AppointmentHistory: undefined;
};

export type ShopStackParamList = {
  ProductList: { categoryId?: string };
  ProductDetail: { productId: string };
  Cart: undefined;
  OrderHistory: undefined;
};

export type HealthStackParamList = {
  HealthDashboard: undefined;
  RecordDetail: { recordId: string };
  AddRecord: { recordType: HealthRecordType };
  Vitals: undefined;
};
```

### 5.3 Deep Linking Configuration

```typescript
const linking: LinkingOptions<RootStackParamList> = {
  prefixes: ['amrutam://', 'https://app.amrutam.com'],
  config: {
    screens: {
      Main: {
        screens: {
          ShopTab: { screens: { ProductDetail: 'product/:productId' } },
          ConsultationTab: { screens: { DoctorDetail: 'doctor/:doctorId' } },
        },
      },
    },
  },
};
```

---

## 6. Repository Pattern

> **Rationale**: The Repository pattern decouples data-access concerns from business logic. Screens and hooks never know whether data came from SQLite or the network. This is the foundation for offline-first behavior and testability.

### 6.1 Pattern Definition

```
Screen/Hook
    │
    ▼
Repository Interface (TypeScript interface)
    │
    ├── LocalRepository (SQLite)     ← always tried first
    └── RemoteRepository (Axios)     ← tried on cache-miss or sync
```

### 6.2 Repository Interfaces

```typescript
// src/modules/consultation/repository/IConsultationRepository.ts

export interface IConsultationRepository {
  getDoctors(filters: DoctorFilters, pagination: Pagination): Promise<PagedResult<Doctor>>;
  getDoctorById(id: string): Promise<Doctor | null>;
  getAppointments(userId: string): Promise<Appointment[]>;
  bookAppointment(payload: BookAppointmentPayload): Promise<Appointment>;
  cancelAppointment(appointmentId: string): Promise<void>;
}
```

### 6.3 Concrete Repository Implementation

```typescript
// src/modules/consultation/repository/ConsultationRepository.ts

export class ConsultationRepository implements IConsultationRepository {
  constructor(
    private readonly local: ConsultationLocalDataSource,
    private readonly remote: ConsultationRemoteDataSource,
    private readonly queue: SyncQueue,
    private readonly network: NetworkStatus,
  ) {}

  async getDoctors(filters: DoctorFilters, pagination: Pagination) {
    // 1. Always serve from SQLite (offline-first)
    const cached = await this.local.getDoctors(filters, pagination);
    if (cached.data.length > 0) return cached;

    // 2. On cache miss, fetch from API and hydrate SQLite
    if (!this.network.isConnected) throw new OfflineError();
    const remote = await this.remote.getDoctors(filters, pagination);
    await this.local.upsertDoctors(remote.data);
    return remote;
  }

  async bookAppointment(payload: BookAppointmentPayload) {
    // 1. Write optimistically to SQLite
    const tempAppointment = await this.local.createOptimisticAppointment(payload);

    // 2. Queue for sync if offline; otherwise sync immediately
    if (!this.network.isConnected) {
      await this.queue.enqueue({ type: 'BOOK_APPOINTMENT', payload });
      return tempAppointment;
    }
    return this.remote.bookAppointment(payload);
  }
}
```

### 6.4 Repository DI via Custom Hook

```typescript
// Each module exposes a factory hook — no global DI container needed
export function useConsultationRepository(): IConsultationRepository {
  return useMemo(() => new ConsultationRepository(
    new ConsultationLocalDataSource(db),
    new ConsultationRemoteDataSource(apiClient),
    syncQueue,
    networkStatus,
  ), []);
}
```

---

## 7. State Management

> **Rationale**: Dual-store strategy. TanStack Query owns all **server state** (caching, invalidation, background refetch). Zustand owns all **client/UI state** (filters, selected items, cart, auth session). This eliminates the anti-pattern of duplicating server data in a global store.

### 7.1 State Ownership Matrix

| State Type | Owner | Examples |
|------------|-------|---------|
| Server data (read) | TanStack Query | doctor list, products, records |
| Mutation status | TanStack Query | booking in-flight, upload progress |
| UI/Filter state | Zustand | selected filters, search query |
| Cart (client) | Zustand + MMKV persist | cart items, quantities |
| Auth session | Zustand + MMKV persist | user, tokens |
| Sync status | Zustand | queue depth, last-synced-at |

### 7.2 Zustand Store Structure

```typescript
// src/modules/consultation/store/consultationStore.ts
// Each store is a slice — no single god-store

interface ConsultationState {
  activeFilters: DoctorFilters;
  selectedSpecialty: string | null;
  searchQuery: string;
  // Actions
  setFilters: (filters: Partial<DoctorFilters>) => void;
  setSpecialty: (specialty: string | null) => void;
  setSearch: (query: string) => void;
  resetFilters: () => void;
}

export const useConsultationStore = create<ConsultationState>()(
  devtools(
    (set) => ({
      activeFilters: DEFAULT_FILTERS,
      selectedSpecialty: null,
      searchQuery: '',
      setFilters: (f) => set((s) => ({ activeFilters: { ...s.activeFilters, ...f } })),
      setSpecialty: (specialty) => set({ selectedSpecialty: specialty }),
      setSearch: (query) => set({ searchQuery: query }),
      resetFilters: () => set({ activeFilters: DEFAULT_FILTERS, selectedSpecialty: null }),
    }),
    { name: 'ConsultationStore' },
  ),
);
```

```typescript
// src/modules/shop/store/cartStore.ts — persisted to MMKV

import { MMKVStorageAdapter } from '@/infrastructure/storage/mmkvStorage';

export const useCartStore = create<CartState>()(
  devtools(
    persist(
      (set, get) => ({
        items: [],
        addItem: (product, qty) => set((s) => ({ items: upsertItem(s.items, product, qty) })),
        removeItem: (productId) => set((s) => ({ items: s.items.filter((i) => i.productId !== productId) })),
        clearCart: () => set({ items: [] }),
        totalAmount: () => get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
      }),
      { name: 'cart-storage', storage: createJSONStorage(() => MMKVStorageAdapter) },
    ),
  ),
);
```

### 7.3 TanStack Query Configuration

```typescript
// src/infrastructure/queryClient.ts

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,        // 5 min: data is fresh, no refetch
      gcTime: 30 * 60 * 1000,          // 30 min: cached in memory
      retry: 3,
      retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 30_000),
      networkMode: 'offlineFirst',       // Serve from cache when offline
    },
    mutations: {
      networkMode: 'offlineFirst',
    },
  },
});
```

---

## 8. API Layer

> **Rationale**: A single Axios instance with composable interceptors ensures consistent auth headers, retry logic, and logging across all modules. Module-specific API files are thin wrappers that call this shared client.

### 8.1 Axios Instance

```typescript
// src/infrastructure/api/axiosInstance.ts

export const axiosInstance = axios.create({
  baseURL: Config.API_BASE_URL,
  timeout: 15_000,
  headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
});

// Interceptors are applied in order
applyAuthInterceptor(axiosInstance);
applyRetryInterceptor(axiosInstance);
applyLoggingInterceptor(axiosInstance);
```

### 8.2 Auth Interceptor

```typescript
// src/infrastructure/api/interceptors/authInterceptor.ts

export function applyAuthInterceptor(instance: AxiosInstance) {
  instance.interceptors.request.use(async (config) => {
    const token = TokenManager.getAccessToken();
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  });

  instance.interceptors.response.use(
    (res) => res,
    async (error: AxiosError) => {
      if (error.response?.status === 401) {
        const refreshed = await TokenManager.refreshToken();
        if (refreshed) return instance.request(error.config!);
        AuthService.logout(); // Force re-login
      }
      return Promise.reject(error);
    },
  );
}
```

### 8.3 Module API Files

```typescript
// src/modules/consultation/api/consultationApi.ts
// Thin — only knows endpoints, no business logic

export const consultationApi = {
  getDoctors: (params: GetDoctorsParams) =>
    apiClient.get<PagedResponse<DoctorDTO>>('/v1/doctors', { params }),

  getDoctorById: (id: string) =>
    apiClient.get<DoctorDTO>(`/v1/doctors/${id}`),

  bookAppointment: (payload: BookAppointmentDTO) =>
    apiClient.post<AppointmentDTO>('/v1/appointments', payload),

  getAppointments: (userId: string) =>
    apiClient.get<AppointmentDTO[]>(`/v1/users/${userId}/appointments`),
};
```

### 8.4 API Response Contract (Generic)

```typescript
// src/infrastructure/api/apiClient.ts

interface ApiResponse<T> {
  data: T;
  meta?: {
    total: number;
    page: number;
    perPage: number;
    cursor?: string;        // cursor-based pagination for large sets
  };
  error?: ApiError;
}

interface ApiError {
  code: string;            // e.g. "DOCTOR_NOT_FOUND"
  message: string;
  details?: Record<string, string>;
}
```

---

## 9. Offline Sync Architecture

> **Rationale**: Offline-first requires a clear strategy for reads (serve from SQLite always) and writes (queue → sync). Conflict resolution uses a "last-write-wins" strategy with server timestamps, suitable for a single-user medical app.

### 9.1 Read Strategy (Cache-First)

```
Request Data
     │
     ▼
SQLite has data? ──YES──► Return SQLite data
     │                         │
     NO                    Background refetch if stale
     │                         │
     ▼                         ▼
Online? ──NO──► Throw OfflineError (show cached banner)
     │
     YES
     │
     ▼
Fetch from API ──► Upsert to SQLite ──► Return data
```

### 9.2 Write Strategy (Queue-First)

```
User Action (mutate)
     │
     ▼
Write to SQLite (optimistic) ──► Update UI immediately
     │
     ▼
Online? ──YES──► POST to API ──OK──► Mark as synced in SQLite
     │               │
     │              FAIL ──► Add to SyncQueue (persisted in MMKV)
     │
     NO
     │
     ▼
Add to SyncQueue (persisted in MMKV)
     │
Network reconnects
     │
     ▼
QueueWorker drains queue in FIFO order
```

### 9.3 Delta Sync

For large datasets (doctors, products), a full re-fetch on reconnect is unacceptable. Delta sync is used:

```typescript
// src/infrastructure/sync/DeltaSync.ts

export class DeltaSync {
  async syncDoctors() {
    const lastSyncedAt = mmkv.getString('doctors:lastSyncedAt');
    const delta = await consultationApi.getDoctors({ updatedSince: lastSyncedAt });
    await db.bulkUpsertDoctors(delta.data);           // Only changed records
    mmkv.set('doctors:lastSyncedAt', new Date().toISOString());
  }
}
```

**API Contract for Delta Sync**:
```
GET /v1/doctors?updatedSince=2026-07-01T00:00:00Z&limit=500
```
Server returns only records modified since that timestamp.

### 9.4 Conflict Resolution

```typescript
// src/infrastructure/sync/ConflictResolver.ts

export class ConflictResolver {
  resolve<T extends { updatedAt: string }>(local: T, remote: T): T {
    // Last-write-wins by server timestamp
    return new Date(remote.updatedAt) >= new Date(local.updatedAt)
      ? remote
      : local;
  }
}
```

---

## 10. Local Database Design

> **Rationale**: SQLite via `op-sqlite` (fastest React Native SQLite library, uses C++ JSI bridge) stores all offline data. Schema is migration-based for safe upgrades. Indexes are on foreign keys and all frequently-filtered columns.

### 10.1 Core Tables

```sql
-- 001_initial.sql: Consultation module

CREATE TABLE IF NOT EXISTS doctors (
  id              TEXT PRIMARY KEY,
  name            TEXT NOT NULL,
  specialty       TEXT NOT NULL,
  qualification   TEXT,
  experience_years INTEGER,
  rating          REAL DEFAULT 0,
  review_count    INTEGER DEFAULT 0,
  consultation_fee REAL,
  avatar_url      TEXT,
  is_available    INTEGER DEFAULT 1,      -- boolean (0/1 in SQLite)
  languages       TEXT,                   -- JSON array stored as string
  updated_at      TEXT NOT NULL,
  synced_at       TEXT
);
CREATE INDEX idx_doctors_specialty ON doctors(specialty);
CREATE INDEX idx_doctors_rating ON doctors(rating DESC);
CREATE INDEX idx_doctors_updated_at ON doctors(updated_at);

CREATE TABLE IF NOT EXISTS appointments (
  id              TEXT PRIMARY KEY,
  doctor_id       TEXT NOT NULL,
  user_id         TEXT NOT NULL,
  slot_time       TEXT NOT NULL,
  status          TEXT NOT NULL,          -- 'pending'|'confirmed'|'cancelled'|'completed'
  is_optimistic   INTEGER DEFAULT 0,      -- 1 = not yet synced to server
  notes           TEXT,
  updated_at      TEXT NOT NULL,
  FOREIGN KEY (doctor_id) REFERENCES doctors(id)
);
CREATE INDEX idx_appointments_user ON appointments(user_id);
CREATE INDEX idx_appointments_status ON appointments(status);
```

```sql
-- 002_shop.sql: Shop module

CREATE TABLE IF NOT EXISTS products (
  id              TEXT PRIMARY KEY,
  name            TEXT NOT NULL,
  description     TEXT,
  category_id     TEXT,
  price           REAL NOT NULL,
  discounted_price REAL,
  stock_quantity  INTEGER DEFAULT 0,
  images          TEXT,                   -- JSON array
  tags            TEXT,                   -- JSON array
  ingredients     TEXT,
  rating          REAL DEFAULT 0,
  is_active       INTEGER DEFAULT 1,
  updated_at      TEXT NOT NULL,
  synced_at       TEXT
);
CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_name ON products(name);
CREATE INDEX idx_products_price ON products(price);

CREATE TABLE IF NOT EXISTS categories (
  id   TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS orders (
  id              TEXT PRIMARY KEY,
  user_id         TEXT NOT NULL,
  status          TEXT NOT NULL,
  items           TEXT NOT NULL,          -- JSON snapshot of cart at purchase
  total_amount    REAL NOT NULL,
  address         TEXT,
  is_optimistic   INTEGER DEFAULT 0,
  created_at      TEXT NOT NULL,
  updated_at      TEXT NOT NULL
);
CREATE INDEX idx_orders_user ON orders(user_id);
```

```sql
-- 003_health.sql: Health Records module

CREATE TABLE IF NOT EXISTS health_records (
  id              TEXT PRIMARY KEY,
  user_id         TEXT NOT NULL,
  type            TEXT NOT NULL,          -- 'prescription'|'lab_report'|'imaging'|'vaccination'
  title           TEXT NOT NULL,
  description     TEXT,
  document_uri    TEXT,                   -- local file path after download
  document_url    TEXT,                   -- remote URL
  record_date     TEXT NOT NULL,
  doctor_id       TEXT,
  is_optimistic   INTEGER DEFAULT 0,
  updated_at      TEXT NOT NULL
);
CREATE INDEX idx_health_user ON health_records(user_id);
CREATE INDEX idx_health_type ON health_records(type);
CREATE INDEX idx_health_date ON health_records(record_date DESC);

CREATE TABLE IF NOT EXISTS vitals (
  id              TEXT PRIMARY KEY,
  user_id         TEXT NOT NULL,
  type            TEXT NOT NULL,          -- 'blood_pressure'|'weight'|'glucose'|'spo2'
  value           TEXT NOT NULL,          -- JSON for multi-value (e.g. {sys: 120, dia: 80})
  unit            TEXT,
  recorded_at     TEXT NOT NULL,
  is_optimistic   INTEGER DEFAULT 0,
  updated_at      TEXT NOT NULL
);
CREATE INDEX idx_vitals_user_type ON vitals(user_id, type);
```

```sql
-- Sync Queue table (persisted even across app restarts)

CREATE TABLE IF NOT EXISTS sync_queue (
  id              TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  operation_type  TEXT NOT NULL,          -- 'BOOK_APPOINTMENT'|'CREATE_ORDER'|etc
  payload         TEXT NOT NULL,          -- JSON
  retry_count     INTEGER DEFAULT 0,
  max_retries     INTEGER DEFAULT 5,
  status          TEXT DEFAULT 'pending', -- 'pending'|'in_flight'|'failed'
  created_at      TEXT NOT NULL,
  last_attempted_at TEXT
);
```

### 10.2 Migration Runner

```typescript
// src/infrastructure/database/db.ts

const MIGRATIONS = [
  { version: 1, sql: migration_001 },
  { version: 2, sql: migration_002 },
  { version: 3, sql: migration_003 },
];

async function runMigrations(db: DB) {
  const { userVersion } = await db.executeSql('PRAGMA user_version');
  const current = userVersion ?? 0;
  for (const m of MIGRATIONS.filter((m) => m.version > current)) {
    await db.executeSql(m.sql);
    await db.executeSql(`PRAGMA user_version = ${m.version}`);
  }
}
```

---

## 11. Entity Relationship Diagram

```
┌──────────────────┐         ┌──────────────────┐
│      USERS       │         │     DOCTORS       │
├──────────────────┤         ├──────────────────┤
│ id (PK)         │         │ id (PK)          │
│ name            │         │ name             │
│ email           │         │ specialty        │
│ phone           │         │ qualification    │
│ avatar_url      │         │ experience_years │
│ dob             │         │ rating           │
│ created_at      │         │ review_count     │
└────────┬─────────┘         │ consultation_fee │
         │                   │ is_available     │
         │                   │ updated_at       │
         │ 1                 └────────┬─────────┘
         │                           │ 1
         │ N                         │ N
┌────────▼─────────┐         ┌───────▼──────────┐
│  APPOINTMENTS    │         │    REVIEWS        │
├──────────────────┤         ├──────────────────┤
│ id (PK)         │         │ id (PK)          │
│ user_id (FK)    │─────────│ doctor_id (FK)   │
│ doctor_id (FK)  │         │ user_id (FK)     │
│ slot_time       │         │ rating           │
│ status          │         │ comment          │
│ notes           │         │ created_at       │
│ is_optimistic   │         └──────────────────┘
│ updated_at      │
└──────────────────┘

┌──────────────────┐         ┌──────────────────┐
│   CATEGORIES     │         │    PRODUCTS       │
├──────────────────┤         ├──────────────────┤
│ id (PK)         │─────────│ id (PK)          │
│ name            │ 1     N │ category_id (FK) │
│ slug            │         │ name             │
└──────────────────┘         │ price            │
                             │ discounted_price │
                             │ stock_quantity   │
                             │ images (JSON)    │
                             │ rating           │
                             │ updated_at       │
                             └────────┬─────────┘
                                      │ N
                                      │
┌──────────────────┐         ┌────────▼─────────┐
│     ORDERS       │         │   ORDER_ITEMS     │
├──────────────────┤         ├──────────────────┤
│ id (PK)         │─────────│ id (PK)          │
│ user_id (FK)    │ 1     N │ order_id (FK)    │
│ status          │         │ product_id (FK)  │
│ total_amount    │         │ quantity         │
│ is_optimistic   │         │ unit_price       │
│ created_at      │         └──────────────────┘
└──────────────────┘

┌──────────────────┐         ┌──────────────────┐
│  HEALTH_RECORDS  │         │     VITALS        │
├──────────────────┤         ├──────────────────┤
│ id (PK)         │         │ id (PK)          │
│ user_id (FK)    │         │ user_id (FK)     │
│ type            │         │ type             │
│ title           │         │ value (JSON)     │
│ document_uri    │         │ unit             │
│ document_url    │         │ recorded_at      │
│ record_date     │         │ is_optimistic    │
│ doctor_id (FK)  │         └──────────────────┘
│ is_optimistic   │
└──────────────────┘
```

---

## 12. TypeScript Interfaces

### 12.1 Domain Entities

```typescript
// src/modules/consultation/types/consultation.types.ts

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  qualification: string;
  experienceYears: number;
  rating: number;
  reviewCount: number;
  consultationFee: number;
  avatarUrl: string | null;
  isAvailable: boolean;
  languages: string[];
  updatedAt: string;     // ISO 8601
}

export interface Appointment {
  id: string;
  doctorId: string;
  userId: string;
  slotTime: string;      // ISO 8601
  status: AppointmentStatus;
  notes: string | null;
  isOptimistic: boolean; // local-only, not sent to server
  updatedAt: string;
}

export type AppointmentStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';

export interface DoctorFilters {
  specialty?: string;
  minRating?: number;
  maxFee?: number;
  isAvailable?: boolean;
  language?: string;
  searchQuery?: string;
}
```

```typescript
// src/modules/shop/types/shop.types.ts

export interface Product {
  id: string;
  name: string;
  description: string;
  categoryId: string;
  price: number;
  discountedPrice: number | null;
  stockQuantity: number;
  images: string[];
  tags: string[];
  ingredients: string | null;
  rating: number;
  isActive: boolean;
  updatedAt: string;
}

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl: string | null;
}

export interface Order {
  id: string;
  userId: string;
  status: OrderStatus;
  items: CartItem[];
  totalAmount: number;
  isOptimistic: boolean;
  createdAt: string;
  updatedAt: string;
}

export type OrderStatus = 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
```

```typescript
// src/modules/health/types/health.types.ts

export type HealthRecordType = 'prescription' | 'lab_report' | 'imaging' | 'vaccination';
export type VitalType = 'blood_pressure' | 'weight' | 'glucose' | 'spo2';

export interface HealthRecord {
  id: string;
  userId: string;
  type: HealthRecordType;
  title: string;
  description: string | null;
  documentUri: string | null;  // local path
  documentUrl: string | null;  // remote URL
  recordDate: string;
  doctorId: string | null;
  isOptimistic: boolean;
  updatedAt: string;
}

export interface Vital {
  id: string;
  userId: string;
  type: VitalType;
  value: VitalValue;
  unit: string | null;
  recordedAt: string;
  isOptimistic: boolean;
}

export type VitalValue =
  | { systolic: number; diastolic: number }   // blood_pressure
  | { value: number };                         // all others
```

### 12.2 Infrastructure Interfaces

```typescript
// src/infrastructure/queue/QueueTypes.ts

export type QueueOperationType =
  | 'BOOK_APPOINTMENT'
  | 'CANCEL_APPOINTMENT'
  | 'CREATE_ORDER'
  | 'ADD_HEALTH_RECORD'
  | 'ADD_VITAL';

export interface QueueItem<T = unknown> {
  id: string;
  operationType: QueueOperationType;
  payload: T;
  retryCount: number;
  maxRetries: number;
  status: 'pending' | 'in_flight' | 'failed';
  createdAt: string;
  lastAttemptedAt: string | null;
}
```

```typescript
// src/core/utils/pagination.ts

export interface Pagination {
  page?: number;
  perPage?: number;
  cursor?: string;
}

export interface PagedResult<T> {
  data: T[];
  total: number;
  page: number;
  perPage: number;
  hasNextPage: boolean;
  cursor?: string;
}
```

---

## 13. Shared Components

> **Rationale**: A design-system-level component library in `core/components/` ensures visual consistency and prevents duplicated styling logic across modules.

| Component | Purpose | Key Props |
|-----------|---------|-----------|
| `Button` | Primary CTA, outline, ghost variants | `variant`, `size`, `loading`, `disabled` |
| `Text` | Typography scale enforcement | `variant` (h1–h6, body, caption), `color` |
| `Input` | Text input with validation state | `error`, `label`, `rightIcon` |
| `Card` | Elevation-aware container | `elevation`, `onPress` |
| `Avatar` | User/doctor profile photo | `size`, `fallbackText` |
| `Badge` | Status pill | `status`, `label` |
| `Skeleton` | Loading placeholder | `width`, `height`, `variant` |
| `EmptyState` | Zero-data screen | `icon`, `title`, `subtitle`, `action` |
| `ErrorBoundary` | React error boundary | `fallback`, `onError` |
| `OfflineBanner` | Network status bar | — (reads network store) |

Each component follows the **Compound Component** pattern for complex cases:

```typescript
// Usage pattern
<Card>
  <Card.Header />
  <Card.Body />
  <Card.Footer />
</Card>
```

---

## 14. Shared Hooks

### Core Hooks (no business domain knowledge)

```typescript
// src/core/hooks/useNetworkStatus.ts
// Returns { isConnected, isInternetReachable, connectionType }

// src/core/hooks/useDebounce.ts
// Returns debounced value — used for search inputs

// src/core/hooks/usePagination.ts
// Manages cursor/page state for FlashList infinite scroll

// src/core/hooks/useAppState.ts
// Fires callbacks on foreground/background transitions
// Used by SyncManager to trigger sync on app foreground

// src/core/hooks/useKeyboard.ts
// Returns keyboardHeight — for form scroll adjustments
```

### Infrastructure Hooks

```typescript
// src/shared/hooks/useSync.ts
// { syncStatus, lastSyncedAt, queueDepth, triggerSync }

// src/shared/hooks/useAuth.ts
// { user, isAuthenticated, login, logout, refreshSession }

// src/shared/hooks/useBiometric.ts
// { isAvailable, isEnabled, authenticate }
```

---

## 15. Theme Architecture

> **Rationale**: Token-based theming with a `ThemeProvider` ensures light/dark mode support and enables future white-labeling. No hardcoded hex values anywhere in component files.

### 15.1 Design Tokens

```typescript
// src/core/theme/colors.ts

export const palette = {
  // Brand
  emerald50: '#ecfdf5',
  emerald500: '#10b981',
  emerald700: '#047857',
  // Neutral
  gray50: '#f9fafb',
  gray900: '#111827',
  // Semantic
  error: '#ef4444',
  warning: '#f59e0b',
  success: '#10b981',
  info: '#3b82f6',
} as const;

// src/core/theme/theme.ts

export const lightTheme = {
  colors: {
    primary: palette.emerald500,
    primaryDark: palette.emerald700,
    background: palette.gray50,
    surface: '#ffffff',
    text: palette.gray900,
    textSecondary: '#6b7280',
    border: '#e5e7eb',
    error: palette.error,
    success: palette.success,
  },
  spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 },
  radii: { sm: 4, md: 8, lg: 16, full: 9999 },
  typography: { /* font sizes, weights, line heights */ },
} satisfies Theme;

export const darkTheme: Theme = {
  ...lightTheme,
  colors: { ...lightTheme.colors, background: '#0f172a', surface: '#1e293b', text: '#f1f5f9' },
};
```

### 15.2 Usage in Components

```typescript
// Components consume theme via hook — never import palette directly
const styles = useThemeStyles((theme) =>
  StyleSheet.create({
    container: { backgroundColor: theme.colors.surface, padding: theme.spacing.md },
    title: { color: theme.colors.text, fontSize: theme.typography.h2.size },
  }),
);
```

---

## 16. Error Handling Strategy

> **Rationale**: Errors are classified at the infrastructure layer so that UI components receive typed error objects rather than raw exceptions.

### 16.1 Error Taxonomy

```typescript
// src/infrastructure/errors.ts

export class AppError extends Error {
  constructor(public code: ErrorCode, message: string) { super(message); }
}

export class NetworkError extends AppError {}      // No connectivity
export class OfflineError extends AppError {}      // Online required for this op
export class ApiError extends AppError {           // Server returned error
  constructor(code: ErrorCode, message: string, public statusCode: number) { super(code, message); }
}
export class DatabaseError extends AppError {}    // SQLite failure
export class AuthError extends AppError {}         // 401/403

export type ErrorCode =
  | 'NETWORK_UNAVAILABLE' | 'OFFLINE_WRITE_QUEUED'
  | 'DOCTOR_NOT_FOUND' | 'SLOT_UNAVAILABLE'
  | 'PRODUCT_OUT_OF_STOCK' | 'PAYMENT_FAILED'
  | 'RECORD_NOT_FOUND' | 'UPLOAD_FAILED'
  | 'AUTH_EXPIRED' | 'AUTH_BIOMETRIC_FAILED'
  | 'DB_MIGRATION_FAILED' | 'UNKNOWN';
```

### 16.2 Error Handling Layers

```
Infrastructure Layer: throws typed AppError subclasses
     │
Repository Layer: catches and wraps unknown errors
     │
Hook Layer (TanStack Query): exposes error to UI
     │
Screen Layer: ErrorBoundary catches React errors
              useQuery.error handled in JSX render
```

### 16.3 React Error Boundary

```typescript
// src/core/components/ErrorBoundary/ErrorBoundary.tsx
// Each module navigator wraps its screens in an ErrorBoundary
// to prevent one module's crash from crashing the whole tab bar
```

### 16.4 Global Unhandled Error Handler

```typescript
// src/app/AppProviders.tsx
ErrorUtils.setGlobalHandler((error, isFatal) => {
  Logger.error('UNHANDLED', error);
  if (isFatal) Sentry.captureException(error);
});
```

---

## 17. Logging Strategy

> **Rationale**: Structured, leveled logging prevents log spam in production while retaining full detail in development. Sentry captures errors and traces in production only.

### 17.1 Logger Interface

```typescript
// src/infrastructure/logger/Logger.ts

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

export const Logger = {
  debug: (tag: string, msg: string, meta?: object) => log('debug', tag, msg, meta),
  info:  (tag: string, msg: string, meta?: object) => log('info',  tag, msg, meta),
  warn:  (tag: string, msg: string, meta?: object) => log('warn',  tag, msg, meta),
  error: (tag: string, error: unknown, meta?: object) => log('error', tag, String(error), meta),
};

function log(level: LogLevel, tag: string, msg: string, meta?: object) {
  if (__DEV__) {
    console[level](`[${tag}] ${msg}`, meta ?? '');
  }
  if (level === 'error') {
    Sentry.captureMessage(`[${tag}] ${msg}`, { level, extra: meta });
  }
}
```

### 17.2 Log Tags

| Tag | Owner |
|-----|-------|
| `AUTH` | AuthService |
| `SYNC` | SyncManager |
| `QUEUE` | QueueWorker |
| `DB` | Database layer |
| `API` | Axios interceptors |
| `CONSULTATION` | Consultation module |
| `SHOP` | Shop module |
| `HEALTH` | Health module |

---

## 18. Network Layer

> **Rationale**: Network status must be a first-class concern. All data-access paths branch on connectivity. `useNetworkStatus` is a singleton backed by `@react-native-community/netinfo`.

### 18.1 NetworkStatus Service

```typescript
// src/infrastructure/api/NetworkStatus.ts

class NetworkStatus {
  private _isConnected = true;

  initialize() {
    NetInfo.addEventListener((state) => {
      this._isConnected = state.isConnected ?? false;
      if (this._isConnected) SyncManager.triggerSync();  // Auto-sync on reconnect
    });
  }

  get isConnected() { return this._isConnected; }
}

export const networkStatus = new NetworkStatus();
```

### 18.2 Retry Configuration

| Condition | Behavior |
|-----------|---------|
| 4xx (except 401, 429) | No retry — client error |
| 401 | Token refresh, then 1 retry |
| 429 | Respect `Retry-After` header |
| 5xx | Exponential backoff, up to 3 retries |
| Timeout | 2 retries with 2× timeout |
| Network error | Queue write, skip read retry |

---

## 19. Queue System

> **Rationale**: A durable, SQLite-backed queue ensures that user writes are never lost, even if the app is killed while offline. MMKV stores queue metadata for quick access; SQLite stores the full payload for durability.

### 19.1 SyncQueue

```typescript
// src/infrastructure/queue/SyncQueue.ts

export class SyncQueue {
  async enqueue(item: Omit<QueueItem, 'id' | 'retryCount' | 'status' | 'createdAt'>) {
    const record = { ...item, id: uuid(), retryCount: 0, status: 'pending', createdAt: now() };
    await db.insert('sync_queue', record);
    mmkv.set('queue:depth', (mmkv.getNumber('queue:depth') ?? 0) + 1);
  }

  async drain(): Promise<void> {
    const items = await db.query<QueueItem>(
      "SELECT * FROM sync_queue WHERE status = 'pending' ORDER BY created_at ASC LIMIT 10",
    );
    for (const item of items) {
      await this.process(item);
    }
  }

  private async process(item: QueueItem) {
    await db.update('sync_queue', item.id, { status: 'in_flight' });
    try {
      await QueueWorker.execute(item);
      await db.delete('sync_queue', item.id);
    } catch (e) {
      const retries = item.retryCount + 1;
      const status = retries >= item.maxRetries ? 'failed' : 'pending';
      await db.update('sync_queue', item.id, { retryCount: retries, status });
    }
  }
}
```

### 19.2 QueueWorker

```typescript
// src/infrastructure/queue/QueueWorker.ts

const HANDLERS: Record<QueueOperationType, (payload: unknown) => Promise<void>> = {
  BOOK_APPOINTMENT: (p) => consultationApi.bookAppointment(p as BookAppointmentDTO),
  CANCEL_APPOINTMENT: (p) => consultationApi.cancelAppointment(p as string),
  CREATE_ORDER: (p) => shopApi.createOrder(p as CreateOrderDTO),
  ADD_HEALTH_RECORD: (p) => healthApi.createRecord(p as CreateRecordDTO),
  ADD_VITAL: (p) => healthApi.createVital(p as CreateVitalDTO),
};

export const QueueWorker = {
  execute: (item: QueueItem) => HANDLERS[item.operationType](item.payload),
};
```

---

## 20. Performance Strategy

### 20.1 JavaScript Thread

| Technique | Where Applied |
|-----------|--------------|
| `useMemo` / `useCallback` on all list item renderers | All FlashList screens |
| `React.memo` on all list item components | DoctorCard, ProductCard, RecordCard |
| Avoid anonymous functions in JSX | Linting rule enforced |
| Debounce search inputs (300 ms) | DoctorList, ProductList |
| Virtualized selects (> 20 options) | Specialty picker, Category picker |

### 20.2 SQLite Query Performance

| Technique | Where Applied |
|-----------|--------------|
| Indexes on all FK and filter columns | schema.sql |
| Cursor-based pagination (no `OFFSET`) | All list queries |
| Prepared statements via `op-sqlite` | All queries via repository |
| WAL mode enabled on DB init | `PRAGMA journal_mode=WAL` |
| Batch upserts in transactions | Delta sync |

### 20.3 Network Performance

| Technique | Benefit |
|-----------|---------|
| Cursor-based pagination (page size = 50) | Minimizes payload per request |
| Delta sync with `updatedSince` | Only changed records fetched |
| Image lazy loading via FlashList | No off-screen image fetches |
| Request deduplication (TanStack Query) | Parallel hooks share one request |

### 20.4 Image Performance

```
Image loading strategy:
1. MMKV: thumbnail URL cache (< 1 KB per entry, ultra-fast)
2. React Native Fast Image: disk cache for full images
3. Progressive loading: thumbnail → full image
4. Placeholder: Skeleton component while loading
```

---

## 21. Large Data Rendering Strategy

> **Rationale**: FlashList from Shopify is the only React Native list component that maintains 60 fps at 20 000+ rows. It recycles cell components and avoids the JavaScript-thread layout measurement overhead of FlatList.

### 21.1 FlashList Configuration

```typescript
// Template: used in ProductListScreen (20 000 products)

<FlashList
  data={products}
  renderItem={({ item }) => <ProductCard product={item} />}
  estimatedItemSize={120}          // Critical: must match actual item height
  keyExtractor={(item) => item.id}
  getItemType={(item) => item.type} // Enable type-based recycling
  onEndReached={fetchNextPage}
  onEndReachedThreshold={0.5}
  ListEmptyComponent={<EmptyState />}
  ListFooterComponent={isFetchingNextPage ? <Skeleton /> : null}
  removeClippedSubviews                  // Android memory optimization
  maxToRenderPerBatch={10}
  windowSize={5}
/>
```

### 21.2 Infinite Scroll with Cursor Pagination

```typescript
// src/modules/shop/hooks/useProducts.ts

export function useProducts(filters: ProductFilters) {
  return useInfiniteQuery({
    queryKey: ['products', filters],
    queryFn: ({ pageParam }) =>
      shopRepository.getProducts(filters, { cursor: pageParam, perPage: 50 }),
    initialPageParam: undefined,
    getNextPageParam: (last) => last.cursor,
  });
}

// In screen: data = pages.flatMap(page => page.data) — flat array for FlashList
```

### 21.3 Search with SQLite FTS5

For product/doctor name search, SQLite's FTS5 (Full-Text Search) is used:

```sql
CREATE VIRTUAL TABLE products_fts USING fts5(
  id UNINDEXED,
  name,
  tags,
  content='products',
  content_rowid='rowid'
);
-- Trigger to keep FTS in sync
CREATE TRIGGER products_ai AFTER INSERT ON products BEGIN
  INSERT INTO products_fts(rowid, id, name, tags) VALUES (new.rowid, new.id, new.name, new.tags);
END;
```

```sql
-- Query: fast full-text search on 20 000 products
SELECT p.* FROM products p
JOIN products_fts fts ON p.id = fts.id
WHERE products_fts MATCH ?
ORDER BY rank LIMIT 50;
```

---

## 22. Testing Strategy

### 22.1 Testing Pyramid

```
             ┌──────────────┐
             │   E2E (Detox)│  ← 10–20 critical user flows
             │  Slow, High  │
             │  confidence  │
             └──────┬───────┘
           ┌────────▼─────────┐
           │  Integration     │  ← Repository + DB + Queue tests
           │  (Jest + SQLite) │
           └────────┬─────────┘
        ┌───────────▼────────────┐
        │     Unit Tests (Jest)  │  ← Pure functions, hooks, stores
        │   Fast, High coverage  │
        └────────────────────────┘
```

### 22.2 Unit Test Coverage Targets

| Layer | Target Coverage |
|-------|----------------|
| Core utils (formatters, validators) | 100% |
| Zustand stores | 95% |
| Repository business logic | 90% |
| TanStack Query hooks | 80% |
| UI components | 70% (snapshot + interaction) |

### 22.3 Unit Test Examples

```typescript
// __tests__/modules/shop/cartStore.test.ts
describe('cartStore', () => {
  it('adds item to empty cart', () => {
    const { result } = renderHook(() => useCartStore());
    act(() => result.current.addItem(mockProduct, 2));
    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0].quantity).toBe(2);
  });
});

// __tests__/infrastructure/queue/SyncQueue.test.ts
describe('SyncQueue', () => {
  it('processes pending items in FIFO order', async () => {
    const queue = new SyncQueue(mockDb);
    await queue.enqueue({ operationType: 'BOOK_APPOINTMENT', payload: mockPayload });
    await queue.drain();
    expect(mockWorker.execute).toHaveBeenCalledWith(expect.objectContaining({ operationType: 'BOOK_APPOINTMENT' }));
  });
});
```

### 22.4 E2E Test Scenarios (Detox)

```typescript
// e2e/consultation.e2e.ts

describe('Doctor Consultation Flow', () => {
  it('should list doctors and book an appointment (online)', async () => {
    await element(by.id('tab-consultation')).tap();
    await expect(element(by.id('doctor-list'))).toBeVisible();
    await element(by.id('doctor-card-0')).tap();
    await element(by.id('btn-book-appointment')).tap();
    await element(by.id('slot-0')).tap();
    await element(by.id('btn-confirm-booking')).tap();
    await expect(element(by.id('booking-success-banner'))).toBeVisible();
  });

  it('should queue appointment when offline', async () => {
    await device.setURLBlacklist(['.*']);        // Simulate offline
    await element(by.id('btn-confirm-booking')).tap();
    await expect(element(by.id('offline-queued-banner'))).toBeVisible();
  });
});
```

### 22.5 Mocking Strategy

| Dependency | Mock Approach |
|-----------|--------------|
| Axios | `jest.mock` with msw (Mock Service Worker) |
| SQLite | In-memory SQLite instance |
| MMKV | `jest-mmkv` mock |
| NetInfo | `@react-native-community/netinfo` mock |
| Biometrics | Manual `jest.mock` |
| FCM | `@react-native-firebase` mock |

---

## 23. Environment Structure

```bash
# .env.development
API_BASE_URL=https://dev-api.amrutam.com
SENTRY_DSN=
ENABLE_FLIPPER=true
LOG_LEVEL=debug

# .env.staging
API_BASE_URL=https://staging-api.amrutam.com
SENTRY_DSN=https://xxxxx@sentry.io/yyyyy
ENABLE_FLIPPER=false
LOG_LEVEL=info

# .env.production
API_BASE_URL=https://api.amrutam.com
SENTRY_DSN=https://xxxxx@sentry.io/yyyyy
ENABLE_FLIPPER=false
LOG_LEVEL=error
```

All env vars are accessed via `react-native-config`:

```typescript
// src/core/utils/constants.ts
import Config from 'react-native-config';

export const API_BASE_URL = Config.API_BASE_URL!;
export const LOG_LEVEL = Config.LOG_LEVEL ?? 'info';
```

---

## 24. Folder & File Naming Conventions

| Item | Convention | Example |
|------|-----------|---------|
| Folders | `kebab-case` | `doctor-list/` |
| React components | `PascalCase.tsx` | `DoctorCard.tsx` |
| Hooks | `camelCase.ts` prefixed `use` | `useDoctors.ts` |
| Stores | `camelCase.ts` suffixed `Store` | `cartStore.ts` |
| Types file | `[module].types.ts` | `consultation.types.ts` |
| API file | `[module]Api.ts` | `shopApi.ts` |
| Repository | `[Entity]Repository.ts` | `ConsultationRepository.ts` |
| Styles | `[Component].styles.ts` | `DoctorCard.styles.ts` |
| Tests | `[file].test.ts` / `.spec.ts` | `cartStore.test.ts` |
| E2E | `[module].e2e.ts` | `shop.e2e.ts` |
| Constants | `SCREAMING_SNAKE_CASE` | `MAX_RETRY_COUNT = 5` |
| Env vars | `SCREAMING_SNAKE_CASE` | `API_BASE_URL` |

---

## 25. Coding Guidelines

### TypeScript

- `strict: true` in `tsconfig.json` — no escape hatches
- No `any` — use `unknown` and narrow types explicitly
- No `!` non-null assertions — use optional chaining + type guards
- Prefer `type` over `interface` for unions; prefer `interface` for object shapes
- All async functions must have explicit return types

### React Native

- No inline `StyleSheet` objects in JSX — always `StyleSheet.create` in separate `.styles.ts`
- No direct `console.log` — use `Logger`
- No hardcoded strings — use `i18n` keys
- No hardcoded colors/spacing — use theme tokens
- No magic numbers — extract to named constants

### State Management

- Zustand stores are slices, never monolithic
- No server state in Zustand — use TanStack Query
- No Zustand mutations inside `useEffect` — use actions triggered by user events

### Imports

```typescript
// Import order (enforced by ESLint import plugin)
// 1. React / RN
import React from 'react';
// 2. External packages
import { FlashList } from '@shopify/flash-list';
// 3. Internal — infrastructure
import { Logger } from '@/infrastructure/logger/Logger';
// 4. Internal — core
import { Button } from '@/core/components';
// 5. Internal — module-relative
import { DoctorCard } from './components/DoctorCard';
// 6. Types (import type)
import type { Doctor } from '../types/consultation.types';
```

---

## 26. Component Guidelines

1. **Single Responsibility**: One component, one job. If a component exceeds 150 lines, split it.
2. **Props Interface**: Every component has an explicit, exported `Props` interface.
3. **Memoization**: All list item components are wrapped with `React.memo`.
4. **Test IDs**: Every interactive element has a `testID` prop for Detox.
5. **Accessibility**: `accessibilityLabel`, `accessibilityRole`, `accessibilityHint` on interactive elements.
6. **No business logic in components**: Components call hooks; hooks contain logic.

```typescript
// Template: Module screen component

interface DoctorCardProps {
  doctor: Doctor;
  onPress: (id: string) => void;
}

export const DoctorCard = React.memo<DoctorCardProps>(({ doctor, onPress }) => {
  const styles = useThemeStyles(makeStyles);
  const handlePress = useCallback(() => onPress(doctor.id), [doctor.id, onPress]);

  return (
    <Pressable
      style={styles.container}
      onPress={handlePress}
      testID={`doctor-card-${doctor.id}`}
      accessibilityRole="button"
      accessibilityLabel={`Book consultation with Dr. ${doctor.name}`}
    >
      {/* ... */}
    </Pressable>
  );
});
DoctorCard.displayName = 'DoctorCard';
```

---

## 27. Dependency Graph

```
index.js
  └── App.tsx
        └── AppProviders.tsx
              ├── QueryClientProvider      ← TanStack Query
              ├── ThemeProvider            ← Core theme
              ├── GestureHandlerRootView   ← React Navigation dep
              └── AppNavigator.tsx
                    ├── AuthStack
                    │     └── screens (use AuthService, BiometricService)
                    └── MainTabs
                          ├── ConsultationNavigator
                          │     └── screens
                          │           └── useConsultationStore  (Zustand)
                          │           └── useDoctors            (TanStack Query)
                          │                 └── ConsultationRepository
                          │                       ├── ConsultationLocalDataSource  (SQLite)
                          │                       └── ConsultationRemoteDataSource (Axios)
                          ├── ShopNavigator
                          │     └── screens
                          │           └── useCartStore          (Zustand + MMKV)
                          │           └── useProducts           (TanStack Query)
                          │                 └── ShopRepository
                          └── HealthNavigator
                                └── screens
                                      └── useHealthRecords      (TanStack Query)
                                            └── HealthRepository
                                                  └── (SQLite + Axios)

Infrastructure (shared, no upward deps)
  ├── axiosInstance ← consumed by all Remote data sources
  ├── db            ← consumed by all Local data sources
  ├── mmkvStorage   ← consumed by Zustand persist, SyncQueue, TokenManager
  ├── SyncQueue     ← consumed by all Repositories (write path)
  ├── SyncManager   ← triggered by NetworkStatus, AppState
  └── Logger        ← consumed by all layers
```

---

## 28. Data Flow Diagram

### Read Flow (Online)

```
User scrolls ProductList
        │
        ▼
useProducts() hook (TanStack Query)
        │
        ▼
queryFn: ShopRepository.getProducts()
        │
        ▼
ShopLocalDataSource.getProducts() ─── SQLite has data? ──YES──► Return + stale check
        │                                                                │
        NO (cache miss)                                    Stale? YES: background refetch
        │
        ▼
ShopRemoteDataSource.getProducts() → Axios → API Server
        │
        ▼
Upsert to SQLite → return to TanStack Query cache → FlashList renders
```

### Write Flow (Offline)

```
User books appointment (offline)
        │
        ▼
useBookAppointment mutation (TanStack Query)
        │
        ▼
ConsultationRepository.bookAppointment()
        │
        ├──► ConsultationLocalDataSource.createOptimistic() → SQLite
        │         (UI updates immediately with optimistic record)
        │
        ├──► SyncQueue.enqueue({ BOOK_APPOINTMENT, payload })
        │         (persisted to SQLite sync_queue table)
        │
        └──► return optimistic Appointment to UI
                   (isOptimistic: true shown as "Pending sync" badge)

Later: Network reconnects
        │
        ▼
SyncManager.triggerSync()
        │
        ▼
SyncQueue.drain() → QueueWorker.execute(BOOK_APPOINTMENT)
        │
        ▼
API: POST /v1/appointments → success
        │
        ▼
Update SQLite: set isOptimistic=0, update id with server id
        │
        ▼
TanStack Query invalidate('appointments') → UI refreshes
```

---

## 29. Architectural Decision Records (ADRs)

### ADR-001: FlashList over FlatList

**Decision**: Use Shopify FlashList for all list screens.  
**Reasoning**: FlatList uses JavaScript-thread layout measurement. At 20 000 products, this causes frame drops and `VirtualizedList` warnings. FlashList uses a C++ recycler with fixed-height cells, maintaining 60 fps. **Trade-off**: `estimatedItemSize` must be accurate; variable-height items need `overrideItemLayout`.

---

### ADR-002: SQLite over Realm / WatermelonDB

**Decision**: SQLite via `op-sqlite`.  
**Reasoning**: `op-sqlite` uses JSI (C++ bridge) — the fastest SQLite binding available for React Native. It supports prepared statements, WAL mode, and FTS5. Realm introduces a custom object model that leaks into business logic. WatermelonDB adds complexity for marginal benefit. **Trade-off**: Must write raw SQL migrations; no ORM magic.

---

### ADR-003: Zustand over Redux Toolkit

**Decision**: Zustand for client state.  
**Reasoning**: Zero boilerplate, native TypeScript inference, supports MMKV persistence adapter out-of-box, devtools integration, and slice-based architecture without extra libraries. Redux Toolkit adds `Provider`, slices, `createSlice`, `createAsyncThunk` ceremony unnecessary when TanStack Query handles server state. **Trade-off**: Less opinionated — requires team discipline on store organization.

---

### ADR-004: Cursor Pagination over Offset Pagination

**Decision**: All list APIs use cursor-based pagination.  
**Reasoning**: Offset pagination (`LIMIT x OFFSET y`) degrades on SQLite at large offsets because it scans all preceding rows. Cursor pagination (`WHERE id > cursor ORDER BY id LIMIT 50`) is O(log n) with an index. Critical for 20 000-product lists. **Trade-off**: Prevents random-page jumps; requires cursor to be opaque and stable.

---

### ADR-005: Durable Queue in SQLite

**Decision**: Sync queue stored in SQLite (not MMKV).  
**Reasoning**: MMKV is an in-process key-value store; it does not survive process kills reliably for large payloads. SQLite provides ACID guarantees. A medical appointment booking must not be silently lost if the app crashes. MMKV stores only the queue depth counter for quick badge display. **Trade-off**: Slightly more overhead per enqueue compared to MMKV.

---

### ADR-006: TanStack Query for Server State

**Decision**: All server data (doctors, products, records) fetched via TanStack Query.  
**Reasoning**: Provides built-in caching, deduplication, background refetching, infinite query support, and optimistic update utilities. Replaces ~80% of custom state management code. The `networkMode: 'offlineFirst'` option allows queries to resolve from SQLite even when offline. **Trade-off**: Requires understanding of `staleTime` vs `gcTime` semantics.

---

### ADR-007: Module-Scoped Repositories

**Decision**: Each module owns its repository; no cross-module data access.  
**Reasoning**: Prevents tight coupling between business domains. The Health module never queries the Consultation module's SQLite tables directly. Data that is shared (e.g., doctor names shown in health records) is denormalized at write time. **Trade-off**: Some data duplication in SQLite.

---

### ADR-008: Biometrics as Optional Layer

**Decision**: Biometric authentication gates the app session, not the login.  
**Reasoning**: The user logs in once with credentials. The access token is stored in MMKV (encrypted). On subsequent launches, biometrics are required to decrypt and use the token. This prevents unauthorized access without re-entering credentials on every launch. **Trade-off**: If biometrics are disabled/unavailable, fall back to PIN or password.

---

*End of Architecture Design Document*  
*Next step: Team leads review and approve. Implementation begins in sprint 1 with infrastructure setup (DB, queue, theme, navigation skeleton).*

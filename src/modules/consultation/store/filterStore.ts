import {create} from 'zustand';
import {createJSONStorage, persist} from 'zustand/middleware';

import {MMKVStorageAdapter} from '@/infra/storage/mmkvStorage';

import type {DoctorFilters} from '../types/consultation.types';

export const DEFAULT_DOCTOR_FILTERS: DoctorFilters = {};

interface DoctorFilterState {
  appliedFilters: DoctorFilters;
  draftFilters: DoctorFilters;
  beginEditing: () => void;
  updateDraftFilter: <K extends keyof DoctorFilters>(
    key: K,
    value: DoctorFilters[K] | undefined,
  ) => void;
  applyFilters: () => void;
  resetFilters: () => void;
}

export const useFilterStore = create<DoctorFilterState>()(
  persist(
    (set, get) => ({
      appliedFilters: DEFAULT_DOCTOR_FILTERS,
      draftFilters: DEFAULT_DOCTOR_FILTERS,
      beginEditing: () => set({draftFilters: get().appliedFilters}),
      updateDraftFilter: (key, value) => {
        const nextDraft = {...get().draftFilters};
        if (value === undefined) {
          delete nextDraft[key];
        } else {
          nextDraft[key] = value;
        }
        set({draftFilters: nextDraft});
      },
      applyFilters: () => set({appliedFilters: get().draftFilters}),
      resetFilters: () =>
        set({appliedFilters: DEFAULT_DOCTOR_FILTERS, draftFilters: DEFAULT_DOCTOR_FILTERS}),
    }),
    {
      name: 'consultation-filter-storage',
      storage: createJSONStorage(() => MMKVStorageAdapter),
      partialize: state => ({appliedFilters: state.appliedFilters}),
    },
  ),
);

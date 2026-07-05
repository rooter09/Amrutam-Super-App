import {useCallback, useMemo} from 'react';

import {useFilterStore} from '../store/filterStore';
import type {DoctorFilters} from '../types/consultation.types';

export function countActiveFilters(filters: DoctorFilters): number {
  let count = 0;
  if (filters.specialties && filters.specialties.length > 0) count += 1;
  if (filters.languages && filters.languages.length > 0) count += 1;
  if (filters.minExperience !== undefined) count += 1;
  if (filters.minRating !== undefined) count += 1;
  if (filters.maxFee !== undefined) count += 1;
  if (filters.gender !== undefined) count += 1;
  if (filters.consultationType !== undefined) count += 1;
  if (filters.isAvailable !== undefined) count += 1;
  return count;
}

export interface UseDoctorFiltersResult {
  appliedFilters: DoctorFilters;
  draftFilters: DoctorFilters;
  activeFilterCount: number;
  beginEditing: () => void;
  updateDraftFilter: <K extends keyof DoctorFilters>(
    key: K,
    value: DoctorFilters[K] | undefined,
  ) => void;
  applyFilters: () => void;
  resetFilters: () => void;
}

export function useDoctorFilters(): UseDoctorFiltersResult {
  const appliedFilters = useFilterStore(state => state.appliedFilters);
  const draftFilters = useFilterStore(state => state.draftFilters);
  const beginEditing = useFilterStore(state => state.beginEditing);
  const updateDraftFilter = useFilterStore(state => state.updateDraftFilter);
  const applyFilters = useFilterStore(state => state.applyFilters);
  const resetFilters = useFilterStore(state => state.resetFilters);

  const activeFilterCount = useMemo(() => countActiveFilters(appliedFilters), [appliedFilters]);

  const handleApplyFilters = useCallback(() => applyFilters(), [applyFilters]);
  const handleResetFilters = useCallback(() => resetFilters(), [resetFilters]);
  const handleBeginEditing = useCallback(() => beginEditing(), [beginEditing]);

  return {
    appliedFilters,
    draftFilters,
    activeFilterCount,
    beginEditing: handleBeginEditing,
    updateDraftFilter,
    applyFilters: handleApplyFilters,
    resetFilters: handleResetFilters,
  };
}

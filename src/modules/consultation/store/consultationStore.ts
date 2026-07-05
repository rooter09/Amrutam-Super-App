import {create} from 'zustand';
import {createJSONStorage, persist} from 'zustand/middleware';

import {MMKVStorageAdapter} from '@/infra/storage/mmkvStorage';

const MAX_RECENT_SEARCHES = 10;

interface ConsultationSearchState {
  recentSearches: string[];
  addRecentSearch: (query: string) => void;
  clearRecentSearches: () => void;
}

export const useConsultationStore = create<ConsultationSearchState>()(
  persist(
    (set, get) => ({
      recentSearches: [],
      addRecentSearch: (query: string) => {
        const trimmed = query.trim();
        if (trimmed.length === 0) return;

        const withoutDuplicate = get().recentSearches.filter(
          existing => existing.toLowerCase() !== trimmed.toLowerCase(),
        );
        set({recentSearches: [trimmed, ...withoutDuplicate].slice(0, MAX_RECENT_SEARCHES)});
      },
      clearRecentSearches: () => set({recentSearches: []}),
    }),
    {
      name: 'consultation-search-storage',
      storage: createJSONStorage(() => MMKVStorageAdapter),
    },
  ),
);

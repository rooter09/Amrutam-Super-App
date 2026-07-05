import {useQuery} from '@tanstack/react-query';

import {useConsultationRepository} from './useConsultationRepository';

const MIN_SUGGESTION_QUERY_LENGTH = 2;
const SUGGESTIONS_STALE_TIME_MS = 60_000;

export interface UseDoctorSuggestionsResult {
  suggestions: string[];
  isLoading: boolean;
}

export function useDoctorSuggestions(query: string): UseDoctorSuggestionsResult {
  const repository = useConsultationRepository();
  const trimmedQuery = query.trim();

  const {data, isLoading} = useQuery({
    queryKey: ['doctorSuggestions', trimmedQuery] as const,
    queryFn: () => repository.getSearchSuggestions(trimmedQuery),
    enabled: trimmedQuery.length >= MIN_SUGGESTION_QUERY_LENGTH,
    staleTime: SUGGESTIONS_STALE_TIME_MS,
    networkMode: 'offlineFirst',
  });

  return {
    suggestions: data ?? [],
    isLoading,
  };
}

import {useCallback, useMemo} from 'react';

import {useInfiniteQuery} from '@tanstack/react-query';

import type {Doctor, DoctorFilters} from '../types/consultation.types';

import {useConsultationRepository} from './useConsultationRepository';

const FIRST_PAGE = 1;

export interface UseDoctorsResult {
  doctors: Doctor[];
  isLoading: boolean;
  isError: boolean;
  error: unknown;
  isRefetching: boolean;
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  fetchNextPage: () => void;
  refetch: () => void;
}

export function useDoctors(filters: DoctorFilters = {}): UseDoctorsResult {
  const repository = useConsultationRepository();

  const query = useInfiniteQuery({
    queryKey: ['doctors', filters] as const,
    queryFn: ({pageParam}) => repository.getDoctors({page: pageParam, filters}),
    initialPageParam: FIRST_PAGE,
    getNextPageParam: lastPage => (lastPage.hasNextPage ? lastPage.page + 1 : undefined),
    networkMode: 'offlineFirst',
  });

  const doctors = useMemo(() => query.data?.pages.flatMap(page => page.data) ?? [], [query.data]);

  const fetchNextPage = useCallback(() => {
    void query.fetchNextPage();
  }, [query]);

  const refetch = useCallback(() => {
    void query.refetch();
  }, [query]);

  return {
    doctors,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    isRefetching: query.isRefetching,
    hasNextPage: Boolean(query.hasNextPage),
    isFetchingNextPage: query.isFetchingNextPage,
    fetchNextPage,
    refetch,
  };
}

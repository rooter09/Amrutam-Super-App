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

import type {Query} from '@tanstack/react-query';

export interface QueryEntrySnapshot {
  queryHash: string;
  queryKeyLabel: string;
  status: string;
  fetchStatus: string;
  lastUpdatedLabel: string;
  dataSizeLabel: string;
  observerCount: number;
  isStale: boolean;
  isActive: boolean;
}

export interface CacheStatsSnapshot {
  totalQueries: number;
  activeQueries: number;
  inactiveQueries: number;
  memoryEstimateLabel: string;
}

const BYTES_PER_KB = 1024;
const BYTES_PER_MB = 1024 * 1024;
const SECONDS_PER_MINUTE = 60;
const MINUTES_PER_HOUR = 60;

export function formatBytes(bytes: number): string {
  if (bytes >= BYTES_PER_MB) return `${(bytes / BYTES_PER_MB).toFixed(1)} MB`;
  if (bytes >= BYTES_PER_KB) return `${(bytes / BYTES_PER_KB).toFixed(1)} KB`;
  return `${bytes} B`;
}

/** Rough byte-size estimate via JSON serialization — good enough for a dev-only inspector, not exact. */
export function estimateDataSize(data: unknown): number {
  if (data === undefined) return 0;
  try {
    return JSON.stringify(data)?.length ?? 0;
  } catch {
    return 0;
  }
}

export function formatQueryKey(queryKey: readonly unknown[]): string {
  try {
    return JSON.stringify(queryKey);
  } catch {
    return String(queryKey);
  }
}

export function formatRelativeTime(timestampMs: number): string {
  if (!timestampMs) return 'never';
  const seconds = Math.max(0, Math.round((Date.now() - timestampMs) / 1000));
  if (seconds < 1) return 'just now';
  if (seconds < SECONDS_PER_MINUTE) return `${seconds}s ago`;
  const minutes = Math.round(seconds / SECONDS_PER_MINUTE);
  if (minutes < MINUTES_PER_HOUR) return `${minutes}m ago`;
  return `${Math.round(minutes / MINUTES_PER_HOUR)}h ago`;
}

export function buildQuerySnapshot(query: Query): QueryEntrySnapshot {
  return {
    queryHash: query.queryHash,
    queryKeyLabel: formatQueryKey(query.queryKey),
    status: query.state.status,
    fetchStatus: query.state.fetchStatus,
    lastUpdatedLabel: formatRelativeTime(query.state.dataUpdatedAt),
    dataSizeLabel: formatBytes(estimateDataSize(query.state.data)),
    observerCount: query.getObserversCount(),
    isStale: query.isStale(),
    isActive: query.isActive(),
  };
}

export function buildCacheStats(queries: readonly Query[]): CacheStatsSnapshot {
  let activeQueries = 0;
  let memoryBytes = 0;

  for (const query of queries) {
    if (query.isActive()) activeQueries += 1;
    memoryBytes += estimateDataSize(query.state.data);
  }

  return {
    totalQueries: queries.length,
    activeQueries,
    inactiveQueries: queries.length - activeQueries,
    memoryEstimateLabel: formatBytes(memoryBytes),
  };
}

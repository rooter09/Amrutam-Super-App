import type {ReactElement} from 'react';
import {memo, useCallback, useEffect, useMemo, useRef, useState} from 'react';

import {View} from 'react-native';

import NetInfo from '@react-native-community/netinfo';
import {useQueryClient} from '@tanstack/react-query';

import type {BadgeStatus} from '@/core/components';
import {Badge, BottomSheet, Button, Typography} from '@/core/components';
import {useTheme} from '@/core/theme';

import {makeStyles} from './QueryInspector.styles';
import type {CacheStatsSnapshot, QueryEntrySnapshot} from './QueryMetrics';
import {buildCacheStats, buildQuerySnapshot} from './QueryMetrics';

export interface QueryInspectorProps {
  visible: boolean;
  onClose: () => void;
}

const REFRESH_THROTTLE_MS = 500;

const EMPTY_STATS: CacheStatsSnapshot = {
  totalQueries: 0,
  activeQueries: 0,
  inactiveQueries: 0,
  memoryEstimateLabel: '0 B',
};

const STATUS_BADGE: Record<string, BadgeStatus> = {
  success: 'success',
  error: 'error',
  pending: 'warning',
};

const FETCH_STATUS_BADGE: Record<string, BadgeStatus> = {
  fetching: 'info',
  paused: 'warning',
  idle: 'neutral',
};

interface QueryRowProps {
  snapshot: QueryEntrySnapshot;
  onInvalidate: (queryHash: string) => void;
  onRefetch: (queryHash: string) => void;
  onRemove: (queryHash: string) => void;
}

function QueryRowBase({snapshot, onInvalidate, onRefetch, onRemove}: QueryRowProps): ReactElement {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);

  const handleInvalidate = useCallback(
    () => onInvalidate(snapshot.queryHash),
    [onInvalidate, snapshot.queryHash],
  );
  const handleRefetch = useCallback(
    () => onRefetch(snapshot.queryHash),
    [onRefetch, snapshot.queryHash],
  );
  const handleRemove = useCallback(
    () => onRemove(snapshot.queryHash),
    [onRemove, snapshot.queryHash],
  );

  return (
    <View style={styles.row} accessibilityRole="summary" testID={`query-row-${snapshot.queryHash}`}>
      <View style={styles.rowHeader}>
        <Typography variant="bodySmall" weight="semiBold" numberOfLines={1}>
          {snapshot.queryKeyLabel}
        </Typography>
      </View>
      <View style={styles.badgeRow}>
        <Badge
          label={snapshot.status}
          status={STATUS_BADGE[snapshot.status] ?? 'neutral'}
          size="sm"
        />
        <Badge
          label={snapshot.fetchStatus}
          status={FETCH_STATUS_BADGE[snapshot.fetchStatus] ?? 'neutral'}
          size="sm"
        />
        <Badge
          label={snapshot.isStale ? 'stale' : 'fresh'}
          status={snapshot.isStale ? 'warning' : 'success'}
          size="sm"
        />
        <Badge
          label={snapshot.isActive ? 'active' : 'inactive'}
          status={snapshot.isActive ? 'info' : 'neutral'}
          size="sm"
        />
      </View>
      <View style={styles.metaRow}>
        <Typography variant="caption" color={theme.colors.textSecondary}>
          {`Updated ${snapshot.lastUpdatedLabel}`}
        </Typography>
        <Typography variant="caption" color={theme.colors.textSecondary}>
          {`Size ${snapshot.dataSizeLabel}`}
        </Typography>
        <Typography variant="caption" color={theme.colors.textSecondary}>
          {`Observers ${snapshot.observerCount}`}
        </Typography>
      </View>
      <View style={styles.actionsRow}>
        <Button
          label="Invalidate"
          onPress={handleInvalidate}
          size="sm"
          variant="outline"
          accessibilityLabel={`Invalidate query ${snapshot.queryKeyLabel}`}
          testID={`query-row-${snapshot.queryHash}-invalidate`}
        />
        <Button
          label="Refetch"
          onPress={handleRefetch}
          size="sm"
          variant="outline"
          accessibilityLabel={`Refetch query ${snapshot.queryKeyLabel}`}
          testID={`query-row-${snapshot.queryHash}-refetch`}
        />
        <Button
          label="Remove"
          onPress={handleRemove}
          size="sm"
          variant="danger"
          accessibilityLabel={`Remove query ${snapshot.queryKeyLabel} from cache`}
          testID={`query-row-${snapshot.queryHash}-remove`}
        />
      </View>
    </View>
  );
}

const QueryRow = memo(QueryRowBase);
QueryRow.displayName = 'QueryInspector.Row';

interface StatTileProps {
  label: string;
  value: string;
}

function StatTileBase({label, value}: StatTileProps): ReactElement {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);

  return (
    <View style={styles.statTile}>
      <View style={styles.statValue}>
        <Typography variant="h5" weight="bold">
          {value}
        </Typography>
      </View>
      <Typography variant="caption" color={theme.colors.textSecondary}>
        {label}
      </Typography>
    </View>
  );
}

const StatTile = memo(StatTileBase);
StatTile.displayName = 'QueryInspector.StatTile';

function QueryInspectorBase({visible, onClose}: QueryInspectorProps): ReactElement | null {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const queryClient = useQueryClient();

  const [snapshots, setSnapshots] = useState<QueryEntrySnapshot[]>([]);
  const [stats, setStats] = useState<CacheStatsSnapshot>(EMPTY_STATS);
  const [isConnected, setIsConnected] = useState(true);
  const throttleRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const refresh = useCallback(() => {
    const queries = queryClient.getQueryCache().getAll();
    setSnapshots(queries.map(buildQuerySnapshot));
    setStats(buildCacheStats(queries));
  }, [queryClient]);

  useEffect(() => {
    if (!visible) return undefined;

    refresh();

    const unsubscribeCache = queryClient.getQueryCache().subscribe(() => {
      if (throttleRef.current) return;
      throttleRef.current = setTimeout(() => {
        throttleRef.current = null;
        refresh();
      }, REFRESH_THROTTLE_MS);
    });

    const unsubscribeNetInfo = NetInfo.addEventListener(state => {
      setIsConnected(state.isConnected ?? false);
    });

    return () => {
      unsubscribeCache();
      unsubscribeNetInfo();
      if (throttleRef.current) {
        clearTimeout(throttleRef.current);
        throttleRef.current = null;
      }
    };
  }, [visible, queryClient, refresh]);

  const handleInvalidate = useCallback(
    (queryHash: string) => {
      const query = queryClient.getQueryCache().get(queryHash);
      if (query) void queryClient.invalidateQueries({queryKey: query.queryKey, exact: true});
    },
    [queryClient],
  );

  const handleRefetch = useCallback(
    (queryHash: string) => {
      const query = queryClient.getQueryCache().get(queryHash);
      if (query) void queryClient.refetchQueries({queryKey: query.queryKey, exact: true});
    },
    [queryClient],
  );

  const handleRemove = useCallback(
    (queryHash: string) => {
      const query = queryClient.getQueryCache().get(queryHash);
      if (query) queryClient.removeQueries({queryKey: query.queryKey, exact: true});
    },
    [queryClient],
  );

  if (!visible) return null;

  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      title="Query Inspector"
      size="lg"
      testID="query-inspector">
      <View style={styles.section}>
        <View style={styles.sectionTitle}>
          <Typography variant="h6">Cache Stats</Typography>
        </View>
        <View style={styles.statsRow}>
          <StatTile label="Total" value={String(stats.totalQueries)} />
          <StatTile label="Active" value={String(stats.activeQueries)} />
          <StatTile label="Inactive" value={String(stats.inactiveQueries)} />
          <StatTile label="Est. Memory" value={stats.memoryEstimateLabel} />
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionTitle}>
          <Typography variant="h6">Network</Typography>
        </View>
        <View style={styles.metaRow}>
          <Badge
            label={isConnected ? 'Online' : 'Offline'}
            status={isConnected ? 'success' : 'error'}
          />
          <Typography variant="caption" color={theme.colors.textSecondary}>
            Offline queue: 0 (not yet implemented)
          </Typography>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionTitle}>
          <Typography variant="h6">{`Cache Entries (${snapshots.length})`}</Typography>
        </View>
        {snapshots.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Typography variant="bodySmall" color={theme.colors.textSecondary}>
              No cache entries yet.
            </Typography>
          </View>
        ) : (
          snapshots.map(snapshot => (
            <QueryRow
              key={snapshot.queryHash}
              snapshot={snapshot}
              onInvalidate={handleInvalidate}
              onRefetch={handleRefetch}
              onRemove={handleRemove}
            />
          ))
        )}
      </View>
    </BottomSheet>
  );
}

export const QueryInspector = memo(QueryInspectorBase);
QueryInspector.displayName = 'QueryInspector';

function triggerSync(): void {
  // Queue draining and delta sync are implemented in the offline-engine phase;
  // this stub gives NetworkStatus a stable target to call on reconnect.
}

export const SyncManager = {triggerSync};

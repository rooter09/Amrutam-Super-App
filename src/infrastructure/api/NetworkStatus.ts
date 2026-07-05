import NetInfo from '@react-native-community/netinfo';

import {SyncManager} from '@/infra/sync/SyncManager';

class NetworkStatusService {
  private connected = true;

  initialize(): void {
    NetInfo.addEventListener(state => {
      const wasConnected = this.connected;
      this.connected = state.isConnected ?? false;
      if (!wasConnected && this.connected) {
        SyncManager.triggerSync();
      }
    });
  }

  get isConnected(): boolean {
    return this.connected;
  }
}

export const networkStatus = new NetworkStatusService();

import axios from 'axios';
import Config from 'react-native-config';

import {MMKV_KEYS, mmkvStorage} from '@/infra/storage/mmkvStorage';

interface RefreshTokenResponse {
  accessToken: string;
  refreshToken: string;
}

let refreshInFlight: Promise<boolean> | null = null;

function getAccessToken(): string | undefined {
  return mmkvStorage.getString(MMKV_KEYS.ACCESS_TOKEN);
}

function getRefreshToken(): string | undefined {
  return mmkvStorage.getString(MMKV_KEYS.REFRESH_TOKEN);
}

function setTokens(accessToken: string, refreshToken: string): void {
  mmkvStorage.setString(MMKV_KEYS.ACCESS_TOKEN, accessToken);
  mmkvStorage.setString(MMKV_KEYS.REFRESH_TOKEN, refreshToken);
}

function clearTokens(): void {
  mmkvStorage.delete(MMKV_KEYS.ACCESS_TOKEN);
  mmkvStorage.delete(MMKV_KEYS.REFRESH_TOKEN);
}

async function performRefresh(): Promise<boolean> {
  const currentRefreshToken = getRefreshToken();
  if (!currentRefreshToken) return false;

  try {
    // A bare axios call — not the shared axiosInstance — so the refresh
    // request never re-enters the auth/retry interceptors it exists to serve.
    const response = await axios.post<RefreshTokenResponse>(
      `${Config.API_BASE_URL ?? ''}/v1/auth/refresh`,
      {
        refreshToken: currentRefreshToken,
      },
    );
    setTokens(response.data.accessToken, response.data.refreshToken);
    return true;
  } catch {
    clearTokens();
    return false;
  }
}

async function refreshToken(): Promise<boolean> {
  if (!refreshInFlight) {
    refreshInFlight = performRefresh().finally(() => {
      refreshInFlight = null;
    });
  }
  return refreshInFlight;
}

export const TokenManager = {
  getAccessToken,
  getRefreshToken,
  setTokens,
  clearTokens,
  refreshToken,
};

import type {AxiosError, AxiosInstance} from 'axios';

import {AuthService} from '@/infra/auth/AuthService';
import {TokenManager} from '@/infra/auth/TokenManager';

export function applyAuthInterceptor(instance: AxiosInstance): void {
  instance.interceptors.request.use(config => {
    const token = TokenManager.getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  instance.interceptors.response.use(
    response => response,
    async (error: AxiosError) => {
      if (error.response?.status === 401 && error.config) {
        const refreshed = await TokenManager.refreshToken();
        if (refreshed) {
          return instance.request(error.config);
        }
        AuthService.logout();
      }
      return Promise.reject(error);
    },
  );
}

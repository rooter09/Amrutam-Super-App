import type {AxiosError, AxiosInstance, AxiosResponse, InternalAxiosRequestConfig} from 'axios';

import {Logger} from '@/infra/logger/Logger';

export function applyLoggingInterceptor(instance: AxiosInstance): void {
  instance.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    Logger.debug('API', `${(config.method ?? 'get').toUpperCase()} ${config.url ?? ''}`);
    return config;
  });

  instance.interceptors.response.use(
    (response: AxiosResponse) => {
      Logger.debug('API', `${response.status} ${response.config.url ?? ''}`);
      return response;
    },
    (error: AxiosError) => {
      Logger.error('API', error, {url: error.config?.url, status: error.response?.status});
      return Promise.reject(error);
    },
  );
}

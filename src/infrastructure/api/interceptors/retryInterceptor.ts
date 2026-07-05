import type {AxiosError, AxiosInstance, InternalAxiosRequestConfig} from 'axios';

const MAX_SERVER_ERROR_RETRIES = 3;
const MAX_TIMEOUT_RETRIES = 2;
const BASE_BACKOFF_MS = 1000;
const MAX_BACKOFF_MS = 30_000;

interface RetryableRequestConfig extends InternalAxiosRequestConfig {
  __retryCount?: number;
  __timeoutRetryCount?: number;
}

function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function backoffMs(attempt: number): number {
  return Math.min(BASE_BACKOFF_MS * 2 ** attempt, MAX_BACKOFF_MS);
}

export function applyRetryInterceptor(instance: AxiosInstance): void {
  instance.interceptors.response.use(
    response => response,
    async (error: AxiosError) => {
      const config = error.config as RetryableRequestConfig | undefined;
      if (!config) return Promise.reject(error);

      const status = error.response?.status;

      if (error.code === 'ECONNABORTED') {
        config.__timeoutRetryCount = (config.__timeoutRetryCount ?? 0) + 1;
        if (config.__timeoutRetryCount <= MAX_TIMEOUT_RETRIES) {
          config.timeout = (config.timeout ?? 15_000) * 2;
          return instance.request(config);
        }
        return Promise.reject(error);
      }

      if (status === 429) {
        const retryAfterHeader = error.response?.headers['retry-after'];
        const retryAfterSeconds = Number(retryAfterHeader);
        const waitMs =
          Number.isFinite(retryAfterSeconds) && retryAfterSeconds > 0
            ? retryAfterSeconds * 1000
            : backoffMs(0);
        await delay(waitMs);
        return instance.request(config);
      }

      if (status !== undefined && status >= 500) {
        config.__retryCount = (config.__retryCount ?? 0) + 1;
        if (config.__retryCount <= MAX_SERVER_ERROR_RETRIES) {
          await delay(backoffMs(config.__retryCount));
          return instance.request(config);
        }
      }

      return Promise.reject(error);
    },
  );
}

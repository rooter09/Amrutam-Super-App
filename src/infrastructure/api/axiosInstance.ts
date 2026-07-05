import axios from 'axios';
import Config from 'react-native-config';

import {applyAuthInterceptor} from './interceptors/authInterceptor';
import {applyLoggingInterceptor} from './interceptors/loggingInterceptor';
import {applyRetryInterceptor} from './interceptors/retryInterceptor';

export const axiosInstance = axios.create({
  baseURL: Config.API_BASE_URL ?? '',
  timeout: 15_000,
  headers: {'Content-Type': 'application/json', Accept: 'application/json'},
});

applyAuthInterceptor(axiosInstance);
applyRetryInterceptor(axiosInstance);
applyLoggingInterceptor(axiosInstance);

import {axiosInstance} from '@/infra/api/axiosInstance';

import {TokenManager} from './TokenManager';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

interface LoginResponse {
  user: AuthUser;
  accessToken: string;
  refreshToken: string;
}

async function login(email: string, password: string): Promise<AuthUser> {
  const {data} = await axiosInstance.post<LoginResponse>('/v1/auth/login', {email, password});
  TokenManager.setTokens(data.accessToken, data.refreshToken);
  return data.user;
}

function logout(): void {
  TokenManager.clearTokens();
}

async function refreshSession(): Promise<boolean> {
  return TokenManager.refreshToken();
}

function isAuthenticated(): boolean {
  return Boolean(TokenManager.getAccessToken());
}

export const AuthService = {login, logout, refreshSession, isAuthenticated};

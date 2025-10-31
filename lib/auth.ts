import { LoginRequest, LoginData, RegisterRequest } from '@/types/auth';
import { ApiResponse } from '@/types/common';
import { api } from './api';

export const auth = {
  login: (data: LoginRequest): Promise<ApiResponse<LoginData>> =>
    api.post('/auth/login', data),

  register: (data: RegisterRequest): Promise<ApiResponse<string>> =>
    api.post('/auth/register', data),

  me: (): Promise<ApiResponse<unknown>> => api.get('/auth/me'),
};

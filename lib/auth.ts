import { LoginRequest, LoginData, RegisterRequest } from '@/types/auth';
import { ApiResponse } from '@/types/common';
import { api } from './api';
import Cookies from 'js-cookie';

export const auth = {
  login: async (data: LoginRequest): Promise<ApiResponse<LoginData>> => {
    const res = await api.post<ApiResponse<LoginData>, LoginRequest>(
      '/auth/login',
      data
    );
    console.log('🚀 ~ auth --> res:', res);

    if (res.success && res.data.token) {
      Cookies.set('token', res.data.token, {
        expires: 7,
        sameSite: 'lax',
      });
    }

    return res;
  },

  register: (data: RegisterRequest): Promise<ApiResponse<string>> =>
    api.post('/auth/register', data),

  me: (): Promise<ApiResponse<string>> => api.get('/auth/me'),
  logout: () => Cookies.remove('token'),
};

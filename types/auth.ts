export interface LoginRequest {
  email: string;
  password: string;
  remember?: boolean | null;
}

export interface LoginData {
  email: string;
  token?: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface RegisterResponse {
  message: string;
  userId: number | string;
}

export interface UserProfile {
  email: string;
  fullName?: string;
  avatarUrl?: string;
  roles: string[];
  permissions: string[];
}

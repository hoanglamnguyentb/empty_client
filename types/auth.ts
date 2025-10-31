export interface LoginRequest {
  email: string;
  password: string;
  remember?: boolean | null;
}

export interface LoginData {
  email: string;
  // Nếu có token thì thêm: token?: string;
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

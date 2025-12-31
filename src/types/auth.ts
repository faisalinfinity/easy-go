export interface User {
  _id: string;
  userId: string;
  mobileNumber?: string;
  email?: string;
  phone?: string;
  firstName?: string;
  lastName?: string;
  profileImage?: string;
  role: string[];
  currentRole: string;
  isVerified: boolean;
  accountVerification: boolean;
  completeProfile: boolean;
  refferalCode?: string;
  wallet?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface SignupResponse {
  status: number;
  message?: string;
  data: {
    userId: string;
    _id: string;
    mobileNumber: string;
    region: string;
    otp: string;
    accountVerification: boolean;
    completeProfile: boolean;
    refferalCode: string;
    isVerified: boolean;
    role: string[];
    currentRole: string;
    createdAt: string;
    updatedAt: string;
  };
}

export interface LoginResponse {
  status: number;
  message: string;
  data: {
    token: string;
    id?: string;
    userId?: string;
    otp?: string;
    mobileNumber?: string;
    completeProfile?: boolean;
    role?: string[];
    currentRole?: string;
  };
}

export interface AuthResponse {
  success?: boolean;
  status: number;
  message?: string;
  data?: User | SignupResponse['data'] | LoginResponse['data'] | Record<string, unknown>;
  error?: string;
}

export interface LoginCredentials {
  email?: string;
  mobileNumber?: string;
  password: string;
  region?: string;
}

export interface SignupCredentials {
  email?: string;
  mobileNumber?: string;
  password: string;
  rePassword: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  region?: string;
  referralCode?: string;
  agreeToTerms: boolean;
}

export interface OTPVerificationPayload {
  email?: string;
  mobileNumber?: string;
  otp: string;
  region?: string;
}

export interface ResetPasswordPayload {
  email: string;
  newPassword: string;
  confirmPassword: string;
  otp: string;
}

export interface ChangePasswordPayload {
  otp: string;
  newPassword: string;
  confirmPassword: string;
  userId?: string;
}

export interface SocialLoginPayload {
  provider: 'google' | 'facebook' | 'apple' | 'twitter';
  accessToken: string;
  idToken?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  successMessage: string | null;
  otpSent: boolean;
  otpEmail: string | null;
}

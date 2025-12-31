import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { AuthState, User } from '../../types/auth';

const initialState: AuthState = {
  user: null,
  token: null,
  refreshToken: null,
  isAuthenticated: false,
  loading: false,
  error: null,
  successMessage: null,
  otpSent: false,
  otpEmail: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Login actions
    loginStart: (state) => {
      state.loading = true;
      state.error = null;
      state.successMessage = null;
    },
    loginSuccess: (
      state,
      action: PayloadAction<{ user: User; token: string; refreshToken?: string }>
    ) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.refreshToken = action.payload.refreshToken || null;
      state.error = null;
      state.successMessage = 'Login successful!';
    },
    loginFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.isAuthenticated = false;
      state.error = action.payload;
      state.user = null;
      state.token = null;
    },

    // Signup actions
    signupStart: (state) => {
      state.loading = true;
      state.error = null;
      state.successMessage = null;
    },
    signupSuccess: (state, action: PayloadAction<{ email: string }>) => {
      state.loading = false;
      state.otpSent = true;
      state.otpEmail = action.payload.email;
      state.successMessage = 'OTP sent to your email!';
      state.error = null;
    },
    signupFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
      state.otpSent = false;
    },

    // OTP verification actions
    otpVerificationStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    otpVerificationSuccess: (
      state,
      action: PayloadAction<{ user: User; token: string; refreshToken?: string }>
    ) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.refreshToken = action.payload.refreshToken || null;
      state.otpSent = false;
      state.otpEmail = null;
      state.successMessage = 'Email verified successfully!';
      state.error = null;
    },
    otpVerificationFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Reset password actions
    resetPasswordStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    resetPasswordSuccess: (state) => {
      state.loading = false;
      state.successMessage = 'Password reset successfully!';
      state.error = null;
      state.otpSent = false;
      state.otpEmail = null;
    },
    resetPasswordFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Send OTP for password reset
    sendOTPStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    sendOTPSuccess: (state, action: PayloadAction<{ email: string }>) => {
      state.loading = false;
      state.otpSent = true;
      state.otpEmail = action.payload.email;
      state.successMessage = 'OTP sent to your email!';
      state.error = null;
    },
    sendOTPFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Social login actions
    socialLoginStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    socialLoginSuccess: (
      state,
      action: PayloadAction<{ user: User; token: string; refreshToken?: string }>
    ) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.refreshToken = action.payload.refreshToken || null;
      state.successMessage = 'Social login successful!';
      state.error = null;
    },
    socialLoginFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Logout action
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.refreshToken = null;
      state.isAuthenticated = false;
      state.error = null;
      state.successMessage = null;
      state.otpSent = false;
      state.otpEmail = null;
      state.loading = false;
    },

    // Clear messages
    clearError: (state) => {
      state.error = null;
    },
    clearSuccessMessage: (state) => {
      state.successMessage = null;
    },

    // Restore auth from storage
    restoreAuth: (state, action: PayloadAction<Partial<AuthState>>) => {
      return { ...state, ...action.payload };
    },
  },
});

export const {
  loginStart,
  loginSuccess,
  loginFailure,
  signupStart,
  signupSuccess,
  signupFailure,
  otpVerificationStart,
  otpVerificationSuccess,
  otpVerificationFailure,
  resetPasswordStart,
  resetPasswordSuccess,
  resetPasswordFailure,
  sendOTPStart,
  sendOTPSuccess,
  sendOTPFailure,
  socialLoginStart,
  socialLoginSuccess,
  socialLoginFailure,
  logout,
  clearError,
  clearSuccessMessage,
  restoreAuth,
} = authSlice.actions;

export default authSlice.reducer;

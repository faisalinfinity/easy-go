import axios from "axios";
import type { AxiosInstance } from "axios";
import type {
  LoginCredentials,
  SignupCredentials,
  OTPVerificationPayload,
  ResetPasswordPayload,
  SocialLoginPayload,
  AuthResponse,
} from "../types/auth";

const BASE_URL = "https://easygo-backend-project.vercel.app/api/v1";

class AuthService {
  private api: AxiosInstance;
  private token: string | null = null;

  constructor() {
    this.api = axios.create({
      baseURL: BASE_URL,
      headers: {
        "Content-Type": "application/json",
      },
    });

    // Add token to requests
    this.api.interceptors.request.use((config) => {
      if (this.token) {
        config.headers.Authorization = `Bearer ${this.token}`;
      }
      return config;
    });
  }

  setToken(token: string | null) {
    this.token = token;
  }

  // User Registration (Email or Mobile)
  async signup(credentials: SignupCredentials): Promise<AuthResponse> {
    try {
      const payload: Record<string, unknown> = {
        password: credentials.password,
        rePassword: credentials.rePassword,
      };

      // Add email or mobile number based on signup method
      if (credentials.email) {
        payload.email = credentials.email;
      }
      if (credentials.mobileNumber) {
        payload.mobileNumber = credentials.mobileNumber;
        payload.region = credentials.region || "+91";
      }

      // Add optional fields
      if (credentials.referralCode) {
        payload.referralCode = credentials.referralCode;
      }

      const response = await this.api.post("/user/signup", payload);

      // Check for already registered user
      if (
        response.data.status === 409 ||
        response.data.message === "User Already Registered"
      ) {
        throw new Error("User Already Registered");
      }

      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // User Login (Email or Mobile)
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const payload: Record<string, unknown> = {
        password: credentials.password,
      };

      // Use loginWithPhone if mobile number, otherwise use login
      if (credentials.mobileNumber) {
        payload.mobileNumber = credentials.mobileNumber;
        payload.region = credentials.region || "+91";
      } else if (credentials.email) {
        payload.email = credentials.email;
      }

      
      const response = await this.api.post("/user/loginWithPhone", payload);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Login with Mobile/OTP
  async sendOTPForLogin(
    identifier: string,
    region?: string
  ): Promise<AuthResponse> {
    try {
      // Check if identifier is a mobile number or email
      const isMobileNumber = /^\d+$/.test(identifier);
      const payload: Record<string, unknown> = {};

      if (isMobileNumber) {
        payload.mobileNumber = identifier;
        payload.region = region || "+91";
      } else {
        payload.email = identifier;
      }

      const response = await this.api.post("/user/sendOTP", payload);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Verify OTP during signup (userId-based endpoint)
  async verifyOTP(
    payload: OTPVerificationPayload & { userId?: string }
  ): Promise<AuthResponse> {
    try {
      // If userId is provided, use userId-based endpoint
      if (payload.userId) {
        const response = await this.api.post(`/user/${payload.userId}`, {
          otp: payload.otp,
        });
        return response.data;
      }

      // Fallback to email/mobile based verification
      const verifyPayload: Record<string, unknown> = {
        otp: payload.otp,
      };

      if (payload.email) {
        verifyPayload.email = payload.email;
      }
      if (payload.mobileNumber) {
        verifyPayload.mobileNumber = payload.mobileNumber;
        verifyPayload.region = payload.region || "+91";
      }

      const response = await this.api.post("/user/verifyOtp", verifyPayload);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Resend OTP
  async resendOTP(userId: string): Promise<AuthResponse> {
    try {
      const response = await this.api.post(`/user/resendOtp/${userId}`);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Forgot Password - Send OTP
  async sendOTPForPasswordReset(mobileNumber: string): Promise<AuthResponse> {
    try {
      const response = await this.api.post("/user/forget/Password", {
        mobileNumber,
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Forgot Password - Verify OTP
  async verifyPasswordResetOTP(payload: {
    mobileNumber: string;
    otp: string;
  }): Promise<AuthResponse> {
    try {
      const response = await this.api.post("/user/forgot/Verifyotp", payload);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Change Password (after OTP verification)
  async changePassword(payload: {
    userId: string;
    otp: string;
    newPassword: string;
    confirmPassword: string;
  }): Promise<AuthResponse> {
    try {
      const response = await this.api.post(
        `/user/changePassword/${payload.userId}`,
        {
          otp: payload.otp,
          newPassword: payload.newPassword,
          confirmPassword: payload.confirmPassword,
        }
      );
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Reset Password
  async resetPassword(payload: ResetPasswordPayload): Promise<AuthResponse> {
    try {
      const response = await this.api.post("/user/changePassword", {
        email: payload.email,
        otp: payload.otp,
        newPassword: payload.newPassword,
        confirmPassword: payload.confirmPassword,
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Social Login (Google, Facebook, Apple, Twitter)
  async socialLogin(payload: SocialLoginPayload): Promise<AuthResponse> {
    try {
      // Adjust endpoint based on provider - you may need to adjust this based on actual API
      const response = await this.api.post(
        `/user/social-login/${payload.provider}`,
        {
          accessToken: payload.accessToken,
          idToken: payload.idToken,
        }
      );
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Get Current User Profile
  async getUserProfile(): Promise<AuthResponse> {
    try {
      const response = await this.api.get("/user/getUserProfile");
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Update User Profile
  async updateUserProfile(
    data: Record<string, unknown>
  ): Promise<AuthResponse> {
    try {
      const response = await this.api.post("/user/update", data);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  private handleError(error: unknown): string {
    if (axios.isAxiosError(error)) {
      const data = error.response?.data as Record<string, unknown> | undefined;
      const message =
        typeof data?.message === "string" ? data.message : undefined;
      const errorMsg = typeof data?.error === "string" ? data.error : undefined;
      return message || errorMsg || error.message || "An error occurred";
    }
    return "An unexpected error occurred";
  }
}

export default new AuthService();

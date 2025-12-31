import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../store';
import { Button } from '../components/common/Button';
import { InputField } from '../components/common/InputField';
import { SocialButton } from '../components/common/SocialButton';
import { OTPVerificationModalNew as OTPVerificationModal } from '../components/common/OTPVerificationModalNew';
import authService from '../services/authService';
import {
  signupStart,
  signupSuccess,
  signupFailure,
  otpVerificationStart,
  otpVerificationSuccess,
  otpVerificationFailure,
  clearError,
} from '../store/slices/authSlice';
import { GoogleIcon, FacebookIcon, AppleIcon, TwitterIcon } from '../components/icons';

export const SignupPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error, otpEmail } = useSelector((state: RootState) => state.auth);

  const [signupMethod, setSignupMethod] = useState<'email' | 'mobile'>('mobile');
  const [userId, setUserId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    email: '',
    mobileNumber: '',
    region: '+91',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    phone: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showOTPModal, setShowOTPModal] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const mobileRegex = /^\d{10}$/;

    if (signupMethod === 'email') {
      if (!formData.email || !emailRegex.test(formData.email)) {
        newErrors.email = 'Please enter a valid email';
      }
    } else {
      if (!formData.mobileNumber || !mobileRegex.test(formData.mobileNumber)) {
        newErrors.mobileNumber = 'Please enter a valid 10-digit phone number';
      }
    }

    if (!formData.password || formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!formData.confirmPassword || formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!agreeToTerms) {
      newErrors.terms = 'You must agree to terms and conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    dispatch(clearError());
    dispatch(signupStart());

    try {
      const response = await authService.signup({
        ...(signupMethod === 'email' && { email: formData.email }),
        ...(signupMethod === 'mobile' && {
          mobileNumber: formData.mobileNumber,
          region: formData.region,
        }),
        password: formData.password,
        rePassword: formData.confirmPassword,
        agreeToTerms: true,
      });

      // Extract userId from response
      const userId = (response.data as Record<string, unknown>)?._id || (response.data as Record<string, unknown>)?.userId;
      setUserId(userId as string);

      dispatch(
        signupSuccess({
          email: signupMethod === 'email' ? formData.email : formData.mobileNumber,
        })
      );
      setShowOTPModal(true);
    } catch (err) {
      dispatch(signupFailure(err instanceof Error ? err.message : 'Signup failed'));
    }
  };

  const handleOTPVerification = async (otp: string) => {
    dispatch(otpVerificationStart());

    try {
      const response = await authService.verifyOTP({
        ...(signupMethod === 'email' && { email: otpEmail || formData.email }),
        ...(signupMethod === 'mobile' && {
          mobileNumber: otpEmail || formData.mobileNumber,
          region: formData.region,
        }),
        userId: userId || undefined,
        otp,
      });

      if (response.data && (response.data as Record<string, unknown>).token) {
        const data = response.data as Record<string, unknown>;
        dispatch(
          otpVerificationSuccess({
            user: {
              _id: (data.userId as string) || (data.id as string) || '',
              userId: (data.userId as string) || (data.id as string) || '',
              mobileNumber: data.mobileNumber as string,
              role: (data.role as string[]) || ['USER'],
              currentRole: (data.currentRole as string) || 'USER',
              isVerified: true,
              accountVerification: false,
              completeProfile: (data.completeProfile as boolean) || false,
            },
            token: data.token as string,
            refreshToken: undefined,
          })
        );
        setShowOTPModal(false);
        navigate('/home');
      }
    } catch (err) {
      dispatch(otpVerificationFailure(err instanceof Error ? err.message : 'OTP verification failed'));
      throw err;
    }
  };

  const handleSocialLogin = async (provider: 'google' | 'facebook' | 'apple' | 'twitter') => {
    console.log(`Social signup with ${provider}`);
  };

  const socialIcons = {
    google: <GoogleIcon />,
    facebook: <FacebookIcon />,
    apple: <AppleIcon />,
    twitter: <TwitterIcon />,
  };

  return (
    <div className="min-h-screen w-full bg-slate-900 flex items-center justify-center px-4 py-8">
      <img
        src="courier-carrying-boxes-customer-1.jpeg"
        className="absolute inset-0 w-full h-full object-cover opacity-30"
        alt="background"
      />

      <div className="relative max-w-2xl w-full">
        <div className="rounded-2xl border border-white/50 bg-blue-950/20 p-8 backdrop-blur-lg">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Sign Up Using Number or email</h1>
            <p className="text-white/70">Join us to get started with easy deliveries</p>
          </div>

          {/* Toggle Buttons */}
          <div className="flex gap-4 mb-8">
            <button
              type="button"
              onClick={() => setSignupMethod('mobile')}
              className={`flex-1 py-2 px-4 rounded-lg font-semibold transition-all ${
                signupMethod === 'mobile'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white/10 text-white/70 hover:bg-white/20'
              }`}
            >
              Mobile
            </button>
            <button
              type="button"
              onClick={() => setSignupMethod('email')}
              className={`flex-1 py-2 px-4 rounded-lg font-semibold transition-all ${
                signupMethod === 'email'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white/10 text-white/70 hover:bg-white/20'
              }`}
            >
              Email
            </button>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-lg bg-red-500/20 border border-red-500 text-red-400 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSignup} className="space-y-4 mb-8">
            {/* Mobile Number Input */}
            {signupMethod === 'mobile' && (
              <>
                <div className="flex gap-2">
                  <div className="shrink-0">
                    <InputField
                      label="Region"
                      type="text"
                      placeholder="+91"
                      name="region"
                      value={formData.region}
                      onChange={handleInputChange}
                      error={errors.region}
                    />
                  </div>
                  <div className="flex-1">
                    <InputField
                      label="Mobile Number"
                      type="tel"
                      placeholder="Enter Phone Number"
                      name="mobileNumber"
                      value={formData.mobileNumber}
                      onChange={handleInputChange}
                      error={errors.mobileNumber}
                    />
                  </div>
                </div>
              </>
            )}

            {/* Email Input */}
            {signupMethod === 'email' && (
              <InputField
                label="Email Address"
                type="email"
                placeholder="your@email.com"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                error={errors.email}
              />
            )}

            {/* Password Fields */}

            <InputField
              label="Password"
              type="password"
              placeholder="••••••••"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              error={errors.password}
              helperText="At least 8 characters with uppercase, lowercase, and numbers"
            />

            <InputField
              label="Confirm Password"
              type="password"
              placeholder="••••••••"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              error={errors.confirmPassword}
            />

            {/* Terms and Conditions */}
            <div className="flex items-start gap-3 py-2">
              <input
                type="checkbox"
                id="terms"
                checked={agreeToTerms}
                onChange={(e) => {
                  setAgreeToTerms(e.target.checked);
                  if (e.target.checked && errors.terms) {
                    setErrors((prev) => ({
                      ...prev,
                      terms: '',
                    }));
                  }
                }}
                className="mt-1 w-5 h-5 rounded border border-white/30 bg-white/10 text-blue-600 cursor-pointer"
              />
              <label htmlFor="terms" className="text-white/80 text-sm">
                I agree to the{' '}
                <a href="#" className="text-blue-400 hover:text-blue-300">
                  Terms & Conditions
                </a>{' '}
                and{' '}
                <a href="#" className="text-blue-400 hover:text-blue-300">
                  Privacy Policy
                </a>
              </label>
            </div>

            {errors.terms && (
              <p className="text-xs text-red-500">{errors.terms}</p>
            )}

            <Button
              type="submit"
              variant="primary"
              fullWidth
              loading={loading}
              disabled={loading}
            >
              Sign Up
            </Button>
          </form>

          {/* Social Signup */}
          <div className="mb-6">
            <p className="text-center text-white/70 mb-4">Or sign up with</p>
            <div className="grid grid-cols-2 gap-4">
              {(['google', 'facebook', 'apple', 'twitter'] as const).map((provider) => (
                <SocialButton
                  key={provider}
                  provider={provider}
                  onClick={() => handleSocialLogin(provider)}
                  label={provider.charAt(0).toUpperCase() + provider.slice(1)}
                  icon={socialIcons[provider]}
                />
              ))}
            </div>
          </div>

          {/* Login Link */}
          <p className="text-center text-white/70">
            Already have an account?{' '}
            <Link to="/login" className="text-blue-400 hover:text-blue-300 font-semibold">
              Log In
            </Link>
          </p>
        </div>
      </div>

      {/* OTP Verification Modal */}
      <OTPVerificationModal
        isOpen={showOTPModal}
        onClose={() => setShowOTPModal(false)}
        email={otpEmail || formData.email || formData.mobileNumber}
        onSubmit={handleOTPVerification}
        onResend={async () => {
          if (userId) {
            await authService.resendOTP(userId);
          }
        }}
        loading={loading}
      />
    </div>
  );
};

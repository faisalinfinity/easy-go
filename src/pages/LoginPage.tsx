import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../store';
import { Button } from '../components/common/Button';
import { InputField } from '../components/common/InputField';
import { SocialButton } from '../components/common/SocialButton';
import authService from '../services/authService';
import {
  loginStart,
  loginSuccess,
  loginFailure,
  clearError,
} from '../store/slices/authSlice';
import { GoogleIcon, FacebookIcon, AppleIcon, TwitterIcon } from '../components/icons';

type LoginTab = 'email' | 'mobile';

export const LoginPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error } = useSelector((state: RootState) => state.auth);

  const [tab, setTab] = useState<LoginTab>('email');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [region, setRegion] = useState('+91');
  const [mobilePassword, setMobilePassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [mobileError, setMobileError] = useState('');

  const validateEmail = (value: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value);
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    let hasError = false;

    if (!email || !validateEmail(email)) {
      setEmailError('Please enter a valid email');
      hasError = true;
    }
    if (!password || password.length < 6) {
      setPasswordError('Password must be at least 6 characters');
      hasError = true;
    }

    if (hasError) return;

    dispatch(clearError());
    dispatch(loginStart());

    try {
      const response = await authService.login({ email, password });
      if (response.data && (response.data as Record<string, unknown>).token) {
        const data = response.data as Record<string, unknown>;
        dispatch(
          loginSuccess({
            user: {
              _id: (data.userId as string) || (data.id as string) || '',
              userId: (data.userId as string) || (data.id as string) || '',
              mobileNumber: (data.mobileNumber as string) || '',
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
        navigate('/home');
      }
    } catch (err) {
      dispatch(loginFailure(err instanceof Error ? err.message : 'Login failed'));
    }
  };

  const handleMobileLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    const mobileRegex = /^\d{10}$/;
    if (!mobileNumber || !mobileRegex.test(mobileNumber)) {
      setMobileError('Please enter a valid 10-digit mobile number');
      return;
    }

    if (!mobilePassword || mobilePassword.length < 6) {
      setPasswordError('Password must be at least 6 characters');
      return;
    }

    dispatch(clearError());
    dispatch(loginStart());

    try {
      const response = await authService.login({
        mobileNumber,
        password: mobilePassword,
        region,
      });
      if (response.data && (response.data as Record<string, unknown>).token) {
        const data = response.data as Record<string, unknown>;
        dispatch(
          loginSuccess({
            user: {
              _id: (data.userId as string) || (data.id as string) || '',
              userId: (data.userId as string) || (data.id as string) || '',
              mobileNumber: (data.mobileNumber as string) || '',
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
        navigate('/home');
      }
    } catch (err) {
      dispatch(loginFailure(err instanceof Error ? err.message : 'Login failed'));
    }
  };

  const handleSocialLogin = async (provider: 'google' | 'facebook' | 'apple' | 'twitter') => {
    // Implementation will depend on your social login SDK setup
    // For now, this is a placeholder
    console.log(`Social login with ${provider}`);
  };

  const socialIcons = {
    google: <GoogleIcon />,
    facebook: <FacebookIcon />,
    apple: <AppleIcon />,
    twitter: <TwitterIcon />,
  };

  return (
    <div className="min-h-screen w-full bg-slate-900 flex items-center justify-center px-4">
      <img
        src="courier-carrying-boxes-customer-2.png"
        className="absolute inset-0 w-full h-full object-cover opacity-30"
        alt="background"
      />

      <div className="relative max-w-2xl w-full">
        <div className="rounded-2xl border border-white/50 bg-blue-950/20 p-8 backdrop-blur-lg">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Log In</h1>
            <p className="text-white/70">Welcome back! Log in to your account</p>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-lg bg-red-500/20 border border-red-500 text-red-400 text-sm">
              {error}
            </div>
          )}

          {/* Tab Buttons */}
          <div className="mb-8 flex gap-4 rounded-lg bg-white/10 p-1">
            <button
              onClick={() => {
                setTab('email');
                dispatch(clearError());
              }}
              className={`flex-1 py-2 rounded-md font-semibold transition ${
                tab === 'email'
                  ? 'bg-blue-600 text-white'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              Email
            </button>
            <button
              onClick={() => {
                setTab('mobile');
                dispatch(clearError());
              }}
              className={`flex-1 py-2 rounded-md font-semibold transition ${
                tab === 'mobile'
                  ? 'bg-blue-600 text-white'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              Mobile OTP
            </button>
          </div>

          {/* Email Login */}
          {tab === 'email' && (
            <form onSubmit={handleEmailLogin} className="space-y-6 mb-8">
              <InputField
                label="Email Address"
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setEmailError('');
                }}
                error={emailError}
              />

              <InputField
                label="Password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setPasswordError('');
                }}
                error={passwordError}
              />

              <Button
                type="submit"
                variant="primary"
                fullWidth
                loading={loading}
                disabled={loading}
              >
                Log In
              </Button>
            </form>
          )}

          {/* Mobile OTP Login */}
          {tab === 'mobile' && (
            <form onSubmit={handleMobileLogin} className="space-y-6 mb-8">
              <div className="flex gap-2">
                <div className="flex-shrink-0 w-20">
                  <InputField
                    label="Region"
                    type="text"
                    placeholder="+91"
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                  />
                </div>
                <div className="flex-1">
                  <InputField
                    label="Mobile Number"
                    type="tel"
                    placeholder="Enter Phone Number"
                    value={mobileNumber}
                    onChange={(e) => {
                      setMobileNumber(e.target.value);
                      setMobileError('');
                    }}
                    error={mobileError}
                  />
                </div>
              </div>

              <InputField
                label="Password"
                type="password"
                placeholder="••••••••"
                value={mobilePassword}
                onChange={(e) => {
                  setMobilePassword(e.target.value);
                  setPasswordError('');
                }}
                error={passwordError}
              />

              <Button
                type="submit"
                variant="primary"
                fullWidth
                loading={loading}
                disabled={loading}
              >
                Log In
              </Button>
            </form>
          )}

          {/* Social Login */}
          <div className="mb-6">
            <p className="text-center text-white/70 mb-4">Or continue with</p>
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

          {/* Sign Up Link */}
          <p className="text-center text-white/70">
            Don't have an account?{' '}
            <Link to="/signup" className="text-blue-400 hover:text-blue-300 font-semibold">
              Sign Up
            </Link>
          </p>

          {/* Forgot Password Link */}
          <p className="text-center text-white/70 mt-4">
            <Link to="/forgot-password" className="text-blue-400 hover:text-blue-300 text-sm">
              Forgot Password?
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

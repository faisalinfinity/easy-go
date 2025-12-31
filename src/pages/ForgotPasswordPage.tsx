import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../store';
import { Button } from '../components/common/Button';
import { InputField } from '../components/common/InputField';
import { OTPVerificationModalNew as OTPVerificationModal } from '../components/common/OTPVerificationModalNew';
import authService from '../services/authService';
import {
  sendOTPStart,
  sendOTPSuccess,
  sendOTPFailure,
  resetPasswordStart,
  resetPasswordSuccess,
  resetPasswordFailure,
  clearError,
} from '../store/slices/authSlice';

type ForgotPasswordStep = 'email' | 'otp' | 'newPassword';

export const ForgotPasswordPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error, otpEmail } = useSelector((state: RootState) => state.auth);

  const [step, setStep] = useState<ForgotPasswordStep>('email');
  const [mobileNumber, setMobileNumber] = useState('');
  const [region, setRegion] = useState('+91');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showOTPModal, setShowOTPModal] = useState(false);
  const [formError, setFormError] = useState('');
  const [userId, setUserId] = useState<string | null>(null);
  const [otpValue, setOtpValue] = useState<string>('');

  const validateEmail = (value: string) => {
    const mobileRegex = /^\d{10}$/;
    return mobileRegex.test(value);
  };

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!mobileNumber || !validateEmail(mobileNumber)) {
      setFormError('Please enter a valid 10-digit mobile number');
      return;
    }

    dispatch(clearError());
    dispatch(sendOTPStart());

    try {
      await authService.sendOTPForPasswordReset(mobileNumber);
      dispatch(sendOTPSuccess({ email: mobileNumber }));
      setShowOTPModal(true);
    } catch (err) {
      dispatch(sendOTPFailure(err instanceof Error ? err.message : 'Failed to send OTP'));
    }
  };

  const handleOTPVerification = async (otpValueFromModal: string) => {
    dispatch(sendOTPStart());

    try {
      const response = await authService.verifyPasswordResetOTP({
        mobileNumber: otpEmail || mobileNumber,
        otp: otpValueFromModal,
      });

      // Extract userId from response
      const responseData = response.data as Record<string, unknown>;
      if (responseData?.userId) {
        setUserId(responseData.userId as string);
      } else if (responseData?._id) {
        setUserId(responseData._id as string);
      }

      // Store the OTP value for use in password change
      setOtpValue(otpValueFromModal);

      dispatch(clearError());
      setShowOTPModal(false);
      setStep('newPassword');
    } catch (err) {
      dispatch(sendOTPFailure(err instanceof Error ? err.message : 'OTP verification failed'));
      throw err;
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!newPassword || newPassword.length < 6) {
      setFormError('Password must be at least 6 characters');
      return;
    }

    if (newPassword !== confirmPassword) {
      setFormError('Passwords do not match');
      return;
    }

    if (!userId) {
      setFormError('User ID not found. Please verify OTP again.');
      return;
    }

    if (!otpValue) {
      setFormError('OTP value not found. Please verify OTP again.');
      return;
    }

    dispatch(clearError());
    dispatch(resetPasswordStart());

    try {
      // Call changePassword endpoint with userId and OTP
      await authService.changePassword({
        userId,
        otp: otpValue,
        newPassword,
        confirmPassword,
      });

      dispatch(resetPasswordSuccess());
      setTimeout(() => {
        navigate('/login');
      }, 1500);
    } catch (err) {
      dispatch(resetPasswordFailure(err instanceof Error ? err.message : 'Failed to reset password'));
    }
  };

  return (
    <div className="min-h-screen w-full bg-slate-900 flex items-center justify-center px-4">
      <img
        src="courier-carrying-boxes-customer-2.png"
        className="absolute inset-0 w-full h-full object-cover opacity-30"
        alt="background"
      />

      <div className="relative max-w-md w-full">
        <div className="rounded-2xl border border-white/50 bg-blue-950/20 p-8 backdrop-blur-lg">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Reset Password</h1>
            <p className="text-white/70 text-sm">
              {step === 'email' && 'Enter your email to receive a password reset OTP'}
              {step === 'otp' && 'Check your email for the OTP'}
              {step === 'newPassword' && 'Enter your new password'}
            </p>
          </div>

          {(error || formError) && (
            <div className="mb-6 p-4 rounded-lg bg-red-500/20 border border-red-500 text-red-400 text-sm">
              {error || formError}
            </div>
          )}

          {/* Step 1: Mobile Number */}
          {step === 'email' && (
            <form onSubmit={handleSendOTP} className="space-y-6">
              <div className="flex gap-2">
                <div className="shrink-0 w-20">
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
                      setFormError('');
                    }}
                  />
                </div>
              </div>

              <Button
                type="submit"
                variant="primary"
                fullWidth
                loading={loading}
                disabled={loading}
              >
                Send OTP
              </Button>

              <div className="text-center">
                <Link to="/login" className="text-blue-400 hover:text-blue-300 text-sm">
                  Back to Login
                </Link>
              </div>
            </form>
          )}

          {/* Step 3: New Password */}
          {step === 'newPassword' && (
            <form onSubmit={handleResetPassword} className="space-y-6">
              <InputField
                label="New Password"
                type="password"
                placeholder="••••••••"
                value={newPassword}
                onChange={(e) => {
                  setNewPassword(e.target.value);
                  setFormError('');
                }}
                helperText="At least 8 characters"
              />

              <InputField
                label="Confirm Password"
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  setFormError('');
                }}
              />

              <Button
                type="submit"
                variant="primary"
                fullWidth
                loading={loading}
                disabled={loading}
              >
                Reset Password
              </Button>

              <div className="text-center">
                <Link to="/login" className="text-blue-400 hover:text-blue-300 text-sm">
                  Back to Login
                </Link>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* OTP Verification Modal */}
      <OTPVerificationModal
        isOpen={showOTPModal}
        onClose={() => setShowOTPModal(false)}
        email={otpEmail || mobileNumber}
        onSubmit={handleOTPVerification}
        onResend={async () => {
          await authService.sendOTPForPasswordReset(otpEmail || mobileNumber);
        }}
        loading={loading}
      />
    </div>
  );
};

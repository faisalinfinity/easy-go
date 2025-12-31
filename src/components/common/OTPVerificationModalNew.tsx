import React, { useState, useRef, useEffect } from 'react';
import type { ChangeEvent, KeyboardEvent } from 'react';

interface OTPVerificationModalNewProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (otp: string) => void;
  onResend: () => void;
  email: string;
  loading?: boolean;
  error?: string;
  otpLength?: number;
}

export const OTPVerificationModalNew: React.FC<OTPVerificationModalNewProps> = ({
  isOpen,
  onClose,
  onSubmit,
  onResend,
  email,
  loading = false,
  error = '',
  otpLength = 4,
}) => {
  const [otp, setOtp] = useState<string[]>(Array(otpLength).fill(''));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (isOpen) {
      setOtp(Array(otpLength).fill(''));
      inputRefs.current[0]?.focus();
    }
  }, [isOpen, otpLength]);

  const handleOtpChange = (index: number, value: string) => {
    // Only allow digits
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1); // Take only the last digit
    setOtp(newOtp);

    // Move to next input
    if (value && index < otpLength - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index]) {
      // Move to previous input on backspace
      if (index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < otpLength - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const otpCode = otp.join('');

    if (otpCode.length !== otpLength) {
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(otpCode);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  // Mask email for display
  const maskEmail = (emailStr: string) => {
    const [localPart, domain] = emailStr.split('@');
    if (!localPart || !domain) return emailStr;

    const visibleChars = Math.max(1, Math.floor(localPart.length / 2));
    const maskedLocal = localPart.substring(0, visibleChars) + '*'.repeat(localPart.length - visibleChars);
    
    return `${maskedLocal}@${domain}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div
        className="flex flex-col justify-start items-center overflow-hidden gap-10 p-8 rounded-2xl border border-white/50 backdrop-blur-lg w-full max-w-2xl mx-4"
        style={{
          background:
            "linear-gradient(136.11deg, rgba(32,51,244,0.2) 6.09%, rgba(153,153,153,0.2) 98.54%)",
        }}
      >
        {/* Header Section */}
        <div className="flex flex-col justify-start items-center gap-1.5 w-full">
          <div className="flex flex-col justify-start items-center gap-1.5">
            <h2 className="text-2xl md:text-4xl font-bold text-center text-white">
              OTP Verification
            </h2>
            <p className="text-sm md:text-base text-center text-white leading-relaxed">
              <span className="text-white">
                A {otpLength} digit OTP code has been sent to{" "}
              </span>
              <span className="font-bold text-white">
                {maskEmail(email)}
              </span>
              <br />
              <span className="text-white">enter the code to continue.</span>
            </p>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="w-full p-3 rounded-lg bg-red-500/20 border border-red-500 text-red-200 text-sm text-center">
            {error}
          </div>
        )}

        {/* OTP Input Section */}
        <form onSubmit={handleSubmit} className="flex flex-col justify-center items-center gap-5 w-full">
          <p className="text-lg font-medium text-left text-white w-full">
            Verification Code
          </p>

          {/* OTP Input Boxes */}
          <div className="flex justify-center items-center gap-3 md:gap-4 flex-wrap w-full">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  handleOtpChange(index, e.target.value)
                }
                onKeyDown={(e: KeyboardEvent<HTMLInputElement>) =>
                  handleKeyDown(index, e)
                }
                className="flex flex-col justify-center items-center h-12 w-12 md:h-16 md:w-16 rounded-lg bg-white/20 text-lg md:text-2xl font-semibold text-center text-white border border-white/30 focus:border-white/70 focus:outline-none focus:bg-white/30 transition-all"
                disabled={isSubmitting || loading}
              />
            ))}
          </div>

          {/* Buttons Section */}
          <div className="flex flex-col justify-start items-start gap-3 md:gap-5 w-full">
            {/* Sign Up / Verify Button */}
            <button
              type="submit"
              disabled={otp.join('').length !== otpLength || isSubmitting || loading}
              className="flex justify-center items-center self-stretch gap-2 px-6 md:px-8 py-3 md:py-4 rounded-lg bg-[#1d7bd8] hover:bg-[#1565b8] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <p className="text-base md:text-lg font-semibold text-center uppercase text-white">
                {isSubmitting || loading ? 'Verifying...' : 'Verify'}
              </p>
            </button>

            {/* Resend Button */}
            <button
              type="button"
              onClick={onResend}
              disabled={isSubmitting || loading}
              className="flex justify-center items-center self-stretch gap-2 px-6 md:px-8 py-3 md:py-4 rounded-lg border border-[#1d7bd8] hover:border-[#2a88e0] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              style={{
                background:
                  "linear-gradient(135.88deg, rgba(255,255,255,0.5) 2.05%, rgba(153,153,153,0.5) 100.44%)",
              }}
            >
              <p className="text-base md:text-lg font-semibold text-center uppercase text-white">
                Resend Code
              </p>
            </button>
          </div>
        </form>

        {/* Close Button (Optional) */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default OTPVerificationModalNew;

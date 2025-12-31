import { useState, useRef, useEffect } from 'react';
import type { FC } from 'react';
import { Modal } from './Modal';
import { Button } from './Button';

interface OTPVerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (otp: string) => Promise<void>;
  email: string;
  onResendOTP?: () => Promise<void>;
  loading?: boolean;
}

export const OTPVerificationModal: FC<OTPVerificationModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  email,
  onResendOTP,
  loading = false,
}) => {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [resendTimer, setResendTimer] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [resendTimer]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!otp || otp.length !== 4) {
      setError('Please enter a valid 6-digit OTP');
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit(otp);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to verify OTP');
    } finally {
      setSubmitting(false);
    }
  };

  const handleResend = async () => {
    if (!onResendOTP) return;
    try {
      await onResendOTP();
      setResendTimer(60);
      setOtp('');
      setError('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to resend OTP');
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Verify Your Email" size="sm" closeButton={false}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <p className="text-white/80 text-sm">
          We've sent a 6-digit OTP to <strong>{email}</strong>
        </p>

        <input
          ref={inputRef}
          type="text"
          inputMode="numeric"
          maxLength={6}
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) => {
            const value = e.target.value.replace(/\D/g, '');
            setOtp(value);
            setError('');
          }}
          className={`
            w-full rounded-lg bg-white/10 border border-blue-500 px-4 py-3 text-white text-center text-2xl tracking-widest
            placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500/50
            transition duration-200 disabled:bg-white/5 disabled:cursor-not-allowed
            ${error ? 'border-red-500 focus:ring-red-500/50' : ''}
          `}
        />
        {error && (
          <p className="text-xs text-red-500">{error}</p>
        )}

        <Button
          type="submit"
          variant="primary"
          fullWidth
          loading={submitting || loading}
          disabled={submitting || loading}
        >
          Verify OTP
        </Button>

        <div className="flex items-center justify-between">
          <p className="text-white/70 text-sm">Didn't receive the code?</p>
          {resendTimer > 0 ? (
            <p className="text-blue-500 text-sm font-semibold">Resend in {resendTimer}s</p>
          ) : (
            <button
              type="button"
              onClick={handleResend}
              disabled={loading}
              className="text-blue-500 hover:text-blue-400 text-sm font-semibold transition"
            >
              Resend OTP
            </button>
          )}
        </div>
      </form>
    </Modal>
  );
};

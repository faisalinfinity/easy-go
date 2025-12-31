import type { FC, ReactNode } from 'react';

interface SocialButtonProps {
  provider: 'google' | 'apple' | 'facebook' | 'twitter';
  onClick: () => void;
  loading?: boolean;
  icon: ReactNode;
  label: string;
}

export const SocialButton: FC<SocialButtonProps> = ({
  provider,
  onClick,
  loading = false,
  icon,
  label,
}) => {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className="w-full flex items-center justify-center gap-4 px-6 py-3 rounded-lg border border-white hover:bg-white/10 transition duration-200 text-white text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
      title={`Continue with ${provider.charAt(0).toUpperCase() + provider.slice(1)}`}
    >
      {loading ? (
        <svg className="h-6 w-6 animate-spin" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      ) : (
        <>
          <div className="shrink-0 w-8 h-8">{icon}</div>
          <span>{label}</span>
        </>
      )}
    </button>
  );
};

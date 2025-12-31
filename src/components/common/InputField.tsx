import type { FC, InputHTMLAttributes, ReactNode } from 'react';

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: ReactNode;
  helperText?: string;
}

export const InputField: FC<InputFieldProps> = ({
  label,
  error,
  icon,
  helperText,
  className = '',
  ...props
}) => {
  return (
    <div className="flex flex-col gap-2">
      {label && (
        <label className="text-sm font-semibold text-white">
          {label}
          {props.required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      <div className="relative flex items-center">
        {icon && (
          <div className="absolute left-3 text-white/60 flex items-center">
            {icon}
          </div>
        )}
        <input
          className={`
            w-full rounded-lg bg-white/10 border border-blue-500 px-4 py-3 text-white
            placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500/50
            transition duration-200 disabled:bg-white/5 disabled:cursor-not-allowed
            ${icon ? 'pl-10' : 'pl-4'}
            ${error ? 'border-red-500 focus:ring-red-500/50' : ''}
            ${className}
          `}
          {...props}
        />
      </div>

      {error && (
        <p className="text-xs text-red-500">{error}</p>
      )}

      {helperText && !error && (
        <p className="text-xs text-white/60">{helperText}</p>
      )}
    </div>
  );
};

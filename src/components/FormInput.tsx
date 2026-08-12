import React from 'react';

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
  error?: string;
  icon?: React.ReactNode;
}

export const FormInput: React.FC<FormInputProps> = ({
  label,
  id,
  error,
  icon,
  required,
  className = '',
  ...props
}) => {
  return (
    <div className="w-full flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-xs font-semibold text-gray-300 flex items-center gap-1"
      >
        <span>{label}</span>
        {required && <span className="text-blue-400">*</span>}
      </label>

      <div className="relative flex items-center">
        {icon && (
          <div className="absolute left-3.5 text-gray-500 pointer-events-none">
            {icon}
          </div>
        )}

        <input
          id={id}
          required={required}
          className={`w-full bg-[#0A0A0B] border text-sm text-white placeholder-gray-500 rounded-xl py-3 transition-all duration-200 outline-none ${
            icon ? 'pl-10 pr-4' : 'px-4'
          } ${
            error
              ? 'border-red-500/80 focus:border-red-500 focus:ring-1 focus:ring-red-500'
              : 'border-white/10 hover:border-white/20 focus:border-blue-500 focus:ring-1 focus:ring-blue-500'
          } ${className}`}
          {...props}
        />
      </div>

      {error && (
        <p id={`${id}-error`} className="text-xs text-red-400 mt-0.5">
          {error}
        </p>
      )}
    </div>
  );
};

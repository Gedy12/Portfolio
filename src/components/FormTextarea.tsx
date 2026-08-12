import React from 'react';

interface FormTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  id: string;
  error?: string;
}

export const FormTextarea: React.FC<FormTextareaProps> = ({
  label,
  id,
  error,
  required,
  className = '',
  rows = 5,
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

      <textarea
        id={id}
        rows={rows}
        required={required}
        className={`w-full bg-[#0A0A0B] border text-sm text-white placeholder-gray-500 rounded-xl px-4 py-3 transition-all duration-200 outline-none resize-none ${
          error
            ? 'border-red-500/80 focus:border-red-500 focus:ring-1 focus:ring-red-500'
            : 'border-white/10 hover:border-white/20 focus:border-blue-500 focus:ring-1 focus:ring-blue-500'
        } ${className}`}
        {...props}
      />

      {error && (
        <p id={`${id}-error`} className="text-xs text-red-400 mt-0.5">
          {error}
        </p>
      )}
    </div>
  );
};

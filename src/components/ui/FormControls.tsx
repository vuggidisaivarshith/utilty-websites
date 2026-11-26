import React, { useId } from 'react';
import { AlertCircle } from 'lucide-react';

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  unitPrefix?: string;
  unitSuffix?: string;
  error?: string;
  helperText?: string;
}

export const FormInput: React.FC<FormInputProps> = ({
  label,
  unitPrefix,
  unitSuffix,
  error,
  helperText,
  id,
  className = '',
  disabled,
  readOnly,
  ...rest
}) => {
  const autoId = useId();
  const inputId = id || autoId;
  const errorId = `${inputId}-error`;
  const helperId = `${inputId}-helper`;

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={inputId}
        className="block text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7]"
      >
        {label}
      </label>
      <div
        className={`flex items-center rounded-[10px] border transition-colors motion-standard min-h-[44px] px-3 ${
          disabled
            ? 'bg-[#E9E7DF]/40 dark:bg-[#121A21]/60 border-[#E9E7DF] dark:border-[#273541] opacity-60 cursor-not-allowed'
            : readOnly
            ? 'bg-[#F7F6F2]/70 dark:bg-[#121A21]/80 border-[#E9E7DF] dark:border-[#273541]'
            : error
            ? 'bg-white dark:bg-[#121A21] border-[#A53D3D] focus-within:ring-2 focus-within:ring-[#A53D3D]/25'
            : 'bg-[#F7F6F2] dark:bg-[#121A21] border-[#E9E7DF] dark:border-[#273541] focus-within:border-[#347568] focus-within:bg-white dark:focus-within:bg-[#1A242D]'
        }`}
      >
        {unitPrefix && (
          <span className="text-xs font-semibold text-[#52616B] dark:text-[#94A3B8] mr-2 select-none">
            {unitPrefix}
          </span>
        )}
        <input
          id={inputId}
          disabled={disabled}
          readOnly={readOnly}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : helperText ? helperId : undefined}
          className={`w-full bg-transparent py-2 text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] placeholder:text-[#52616B]/60 focus:outline-none tabular-nums ${className}`}
          {...rest}
        />
        {unitSuffix && (
          <span className="text-xs font-semibold text-[#52616B] dark:text-[#94A3B8] ml-2 select-none">
            {unitSuffix}
          </span>
        )}
      </div>
      {error ? (
        <p id={errorId} role="alert" className="text-xs text-[#A53D3D] flex items-center space-x-1.5 font-medium">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : helperText ? (
        <p id={helperId} className="text-xs text-[#52616B] dark:text-[#94A3B8]">
          {helperText}
        </p>
      ) : null}
    </div>
  );
};

interface FormSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: Array<{ value: string | number; label: string }>;
}

export const FormSelect: React.FC<FormSelectProps> = ({
  label,
  options,
  id,
  className = '',
  ...rest
}) => {
  const autoId = useId();
  const selectId = id || autoId;

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={selectId}
        className="block text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7]"
      >
        {label}
      </label>
      <select
        id={selectId}
        className={`w-full min-h-[44px] rounded-[10px] bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] px-3 py-2 text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] focus:outline-none focus:border-[#347568] transition-colors motion-standard ${className}`}
        {...rest}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};

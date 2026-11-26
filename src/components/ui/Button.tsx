import React from 'react';
import { Check, Loader2 } from 'lucide-react';

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'destructive';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  loadingText?: string;
  isSuccess?: boolean;
  successText?: string;
  fullWidthMobile?: boolean;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#347568] hover:bg-[#295C52] text-white border border-transparent shadow-subtle',
  secondary:
    'bg-white dark:bg-[#1A242D] hover:bg-[#F7F6F2] dark:hover:bg-[#121A21] text-[#172B3A] dark:text-[#F2F4F7] border border-[#E9E7DF] dark:border-[#273541] hover:border-[#347568] shadow-subtle',
  tertiary:
    'bg-transparent hover:bg-[#F7F6F2] dark:hover:bg-[#1A242D] text-[#347568] dark:text-[#479585] border border-transparent',
  destructive:
    'bg-[#A53D3D] hover:bg-[#8E3232] text-white border border-transparent shadow-subtle'
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[38px] px-3.5 text-xs',
  md: 'min-h-[44px] px-4.5 text-sm',
  lg: 'min-h-[48px] px-5 text-[15px]'
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  loadingText,
  isSuccess = false,
  successText,
  fullWidthMobile = false,
  className = '',
  disabled,
  children,
  ...rest
}) => {
  const isDisabled = disabled || isLoading;

  return (
    <button
      disabled={isDisabled}
      aria-busy={isLoading || undefined}
      className={`inline-flex items-center justify-center gap-2 rounded-[10px] font-semibold transition-colors motion-standard press-scale disabled:opacity-55 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${
        fullWidthMobile ? 'w-full sm:w-auto' : ''
      } ${className}`}
      {...rest}
    >
      {isLoading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
          <span>{loadingText || children}</span>
        </>
      ) : isSuccess ? (
        <>
          <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{successText || children}</span>
        </>
      ) : (
        children
      )}
    </button>
  );
};

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  children: React.ReactNode;
}

export const IconButton: React.FC<IconButtonProps> = ({
  label,
  className = '',
  children,
  ...rest
}) => {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-[10px] text-[#52616B] dark:text-[#94A3B8] hover:text-[#172B3A] dark:hover:text-[#F2F4F7] hover:bg-[#F7F6F2] dark:hover:bg-[#121A21] transition-colors motion-standard press-scale disabled:opacity-55 disabled:cursor-not-allowed ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};

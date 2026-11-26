import React from 'react';
import { AlertCircle, AlertTriangle, Info, CheckCircle2, Loader2, RotateCcw } from 'lucide-react';

export const Spinner: React.FC<{ label?: string; className?: string }> = ({
  label = 'Loading',
  className = 'w-5 h-5'
}) => (
  <span role="status" aria-label={label} className="inline-flex items-center">
    <Loader2 className={`${className} animate-spin text-[#347568]`} aria-hidden="true" />
  </span>
);

export const Skeleton: React.FC<{ className?: string }> = ({ className = 'h-4 w-full' }) => (
  <div
    aria-hidden="true"
    className={`animate-pulse rounded-lg bg-[#E9E7DF]/70 dark:bg-[#273541]/70 ${className}`}
  />
);

export const ProgressBar: React.FC<{
  value: number;
  label?: string;
}> = ({ value, label }) => {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className="space-y-1.5">
      {label && (
        <div className="flex justify-between text-xs font-medium text-[#52616B] dark:text-[#94A3B8] tabular-nums">
          <span>{label}</span>
          <span>{Math.round(clamped)}%</span>
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={Math.round(clamped)}
        aria-valuemin={0}
        aria-valuemax={100}
        className="w-full h-2 bg-[#E9E7DF] dark:bg-[#273541] rounded-full overflow-hidden"
      >
        <div
          style={{ width: `${clamped}%` }}
          className="h-full bg-[#347568] transition-all motion-medium"
        />
      </div>
    </div>
  );
};

interface InlineAlertProps {
  type: 'error' | 'warning' | 'info' | 'success';
  title?: string;
  message: string;
  solution?: string;
  onRetry?: () => void;
}

export const InlineAlert: React.FC<InlineAlertProps> = ({
  type,
  title,
  message,
  solution,
  onRetry
}) => {
  const styles = {
    error: {
      box: 'bg-[#A53D3D]/10 border-[#A53D3D]/30 text-[#A53D3D]',
      icon: <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#A53D3D]" />
    },
    warning: {
      box: 'bg-[#A66A22]/10 border-[#A66A22]/30 text-[#A66A22]',
      icon: <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[#A66A22]" />
    },
    info: {
      box: 'bg-[#347568]/10 border-[#347568]/30 text-[#172B3A] dark:text-[#F2F4F7]',
      icon: <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#347568]" />
    },
    success: {
      box: 'bg-[#34704F]/10 border-[#34704F]/30 text-[#34704F]',
      icon: <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#34704F]" />
    }
  }[type];

  return (
    <div
      role={type === 'error' ? 'alert' : 'status'}
      className={`p-3.5 rounded-[10px] border text-xs sm:text-sm flex items-start justify-between gap-3 ${styles.box}`}
    >
      <div className="flex items-start space-x-2.5">
        {styles.icon}
        <div className="space-y-0.5">
          {title && <div className="font-bold">{title}</div>}
          <div>{message}</div>
          {solution && <div className="text-xs opacity-90">{solution}</div>}
        </div>
      </div>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#1A242D] border border-current/20 text-xs font-semibold inline-flex items-center space-x-1 shrink-0"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Retry</span>
        </button>
      )}
    </div>
  );
};

export const EmptyState: React.FC<{
  title: string;
  description: string;
  action?: React.ReactNode;
}> = ({ title, description, action }) => (
  <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-8 text-center space-y-2">
    <p className="text-sm font-bold text-[#172B3A] dark:text-[#F2F4F7]">{title}</p>
    <p className="text-xs text-[#52616B] dark:text-[#94A3B8] max-w-md mx-auto">{description}</p>
    {action && <div className="pt-2">{action}</div>}
  </div>
);

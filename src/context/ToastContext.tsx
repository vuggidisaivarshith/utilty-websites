import React, { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react';
import { CheckCircle2, AlertCircle, AlertTriangle, Info, X } from 'lucide-react';

export type ToastType = 'success' | 'info' | 'warning' | 'error';

interface ToastItem {
  id: string;
  message: string;
  type: ToastType;
}

interface ToastContextValue {
  showToast: (message: string, type?: ToastType) => void;
  dismissToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

const DEFAULT_DURATIONS: Record<ToastType, number | null> = {
  success: 2800,
  info: 3500,
  warning: 4500,
  error: null // Action-required errors remain until dismissed
};

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const timersRef = useRef<Map<string, number>>(new Map());
  const lastShownRef = useRef<{ message: string; time: number }>({ message: '', time: 0 });

  const dismissToast = useCallback((id: string) => {
    const timer = timersRef.current.get(id);
    if (timer) {
      window.clearTimeout(timer);
      timersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, type: ToastType = 'success') => {
      const now = Date.now();
      // Prevent duplicate identical notifications within 1.5s
      if (lastShownRef.current.message === message && now - lastShownRef.current.time < 1500) {
        return;
      }
      lastShownRef.current = { message, time: now };

      const id = `${now}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, message, type }]);

      const duration = DEFAULT_DURATIONS[type];
      if (duration !== null) {
        const timer = window.setTimeout(() => {
          dismissToast(id);
        }, duration);
        timersRef.current.set(id, timer);
      }
    },
    [dismissToast]
  );

  useEffect(() => {
    const map = timersRef.current;
    return () => {
      map.forEach((t) => window.clearTimeout(t));
      map.clear();
    };
  }, []);

  const getStyles = (type: ToastType) => {
    switch (type) {
      case 'success':
        return {
          border: 'border-l-4 border-l-[#34704F]',
          icon: <CheckCircle2 className="w-4 h-4 text-[#34704F] shrink-0" />
        };
      case 'warning':
        return {
          border: 'border-l-4 border-l-[#A66A22]',
          icon: <AlertTriangle className="w-4 h-4 text-[#A66A22] shrink-0" />
        };
      case 'error':
        return {
          border: 'border-l-4 border-l-[#A53D3D]',
          icon: <AlertCircle className="w-4 h-4 text-[#A53D3D] shrink-0" />
        };
      default:
        return {
          border: 'border-l-4 border-l-[#347568]',
          icon: <Info className="w-4 h-4 text-[#347568] shrink-0" />
        };
    }
  };

  return (
    <ToastContext.Provider value={{ showToast, dismissToast }}>
      {children}
      {/* Desktop: bottom-right; Mobile: bottom-center */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="fixed z-50 bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:w-full sm:max-w-sm flex flex-col gap-2 pointer-events-none"
      >
        {toasts.map((toast) => {
          const style = getStyles(toast.type);
          return (
            <div
              key={toast.id}
              role={toast.type === 'error' ? 'alert' : 'status'}
              className={`pointer-events-auto animate-toast-in bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] ${style.border} rounded-[10px] px-4 py-3 shadow-card-hover flex items-center justify-between gap-3`}
            >
              <div className="flex items-center space-x-2.5 min-w-0">
                {style.icon}
                <span className="text-xs sm:text-sm font-medium text-[#172B3A] dark:text-[#F2F4F7]">
                  {toast.message}
                </span>
              </div>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="p-1.5 rounded-lg text-[#52616B] hover:text-[#172B3A] dark:hover:text-[#F2F4F7] hover:bg-[#F7F6F2] dark:hover:bg-[#121A21] transition-colors shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within a ToastProvider');
  return ctx;
};

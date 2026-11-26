import React from 'react';

interface AdSlotProps {
  slotId?: string;
  format?: 'horizontal' | 'rectangle' | 'in-feed' | 'responsive';
  className?: string;
}

export const AdSlot: React.FC<AdSlotProps> = ({
  format = 'responsive',
  className = ''
}) => {
  // Check if an AdSense Client ID is configured in the environment
  const adClientId = import.meta.env.VITE_ADSENSE_CLIENT_ID;

  if (adClientId) {
    return (
      <div className={`my-6 flex flex-col items-center justify-center overflow-hidden ${className}`}>
        <span className="text-[10px] uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1">
          Advertisement
        </span>
        <div className="w-full bg-slate-100 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-lg p-2 min-h-[90px] flex items-center justify-center">
          <ins
            className="adsbygoogle"
            style={{ display: 'block', width: '100%' }}
            data-ad-client={adClientId}
            data-ad-format={format}
            data-full-width-responsive="true"
          />
        </div>
      </div>
    );
  }

  // Graceful non-intrusive container placeholder prior to AdSense publisher account activation
  return (
    <div className={`my-6 flex flex-col items-center justify-center ${className}`}>
      <div className="w-full max-w-4xl border border-dashed border-slate-200 dark:border-slate-800/80 rounded-xl py-3 px-4 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/30 text-xs text-slate-400 dark:text-slate-500">
        <span className="uppercase tracking-wider font-medium text-[10px]">Advertisement Area</span>
        <span className="text-[11px]">Free utility platform powered by community & sponsor support</span>
      </div>
    </div>
  );
};

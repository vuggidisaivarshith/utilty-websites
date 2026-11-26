import React, { useState, useId } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { Copy, Check } from 'lucide-react';

export const DiscountCalculator: React.FC = () => {
  const tool = getToolById('discount-calculator')!;
  const [originalPrice, setOriginalPrice] = useState<number>(100);
  const [discountPercent, setDiscountPercent] = useState<number>(20);
  const [extraDiscountPercent, setExtraDiscountPercent] = useState<number>(0);
  const [taxPercent, setTaxPercent] = useState<number>(0);
  const [currency, setCurrency] = useState<string>('$');
  const [copied, setCopied] = useState(false);

  const priceId = useId();
  const discId = useId();
  const extraId = useId();
  const taxId = useId();

  const firstDiscountAmount = originalPrice * (discountPercent / 100);
  const priceAfterFirst = Math.max(0, originalPrice - firstDiscountAmount);
  const extraDiscountAmount = priceAfterFirst * (extraDiscountPercent / 100);
  const discountedPrice = Math.max(0, priceAfterFirst - extraDiscountAmount);
  const totalSavings = originalPrice - discountedPrice;
  const taxAmount = discountedPrice * (taxPercent / 100);
  const finalPrice = discountedPrice + taxAmount;

  const handleReset = () => {
    setOriginalPrice(100);
    setDiscountPercent(20);
    setExtraDiscountPercent(0);
    setTaxPercent(0);
  };

  const handleCopy = () => {
    const text = `Original Price: ${currency}${originalPrice.toFixed(2)}\nTotal Savings: ${currency}${totalSavings.toFixed(2)}\nFinal Price (incl. tax): ${currency}${finalPrice.toFixed(2)}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolLayout
      tool={tool}
      onReset={handleReset}
      instructions={[
        'Enter the original retail or list price of the item.',
        'Set the primary discount percentage or use the quick preset chips.',
        'Optionally add an extra stacked coupon discount or local sales tax.',
        'Read your total savings and final checkout price immediately.'
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 sm:p-8 shadow-subtle space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E9E7DF] dark:border-[#273541]">
            <h2 className="text-base font-bold text-[#172B3A] dark:text-[#F2F4F7]">Price & Discount Inputs</h2>
            <div className="flex bg-[#F7F6F2] dark:bg-[#121A21] p-1 rounded-lg border border-[#E9E7DF] dark:border-[#273541] text-xs font-semibold">
              {['$', '₹', '€', '£'].map((sym) => (
                <button
                  key={sym}
                  type="button"
                  onClick={() => setCurrency(sym)}
                  className={`px-2.5 py-1 rounded transition-colors min-h-[32px] ${
                    currency === sym ? 'bg-[#347568] text-white' : 'text-[#52616B] dark:text-[#94A3B8]'
                  }`}
                >
                  {sym}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor={priceId} className="block text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] mb-2">
              Original Price ({currency})
            </label>
            <input
              id={priceId}
              type="number"
              min="0"
              step="1"
              value={originalPrice}
              onChange={(e) => setOriginalPrice(Math.max(0, Number(e.target.value)))}
              className="w-full bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-4 py-2.5 text-base font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums focus:outline-none focus:border-[#347568] min-h-[44px]"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label htmlFor={discId} className="text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7]">
                Discount (%)
              </label>
              <input
                id={discId}
                type="number"
                min="0"
                max="100"
                step="1"
                value={discountPercent}
                onChange={(e) => setDiscountPercent(Math.min(100, Math.max(0, Number(e.target.value))))}
                className="w-24 text-right bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-3 py-1.5 text-sm font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums focus:outline-none focus:border-[#347568]"
              />
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {[10, 15, 20, 25, 30, 50, 70].map((pct) => (
                <button
                  key={pct}
                  type="button"
                  onClick={() => setDiscountPercent(pct)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors min-h-[36px] ${
                    discountPercent === pct
                      ? 'bg-[#347568] border-[#347568] text-white'
                      : 'bg-[#F7F6F2] dark:bg-[#121A21] border-[#E9E7DF] dark:border-[#273541] text-[#52616B] dark:text-[#94A3B8] hover:border-[#347568]'
                  }`}
                >
                  {pct}% off
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#E9E7DF] dark:border-[#273541]">
            <div>
              <label htmlFor={extraId} className="block text-xs font-semibold text-[#52616B] dark:text-[#94A3B8] mb-1.5">
                Extra Stacked Discount (%)
              </label>
              <input
                id={extraId}
                type="number"
                min="0"
                max="100"
                step="1"
                value={extraDiscountPercent}
                onChange={(e) => setExtraDiscountPercent(Math.min(100, Math.max(0, Number(e.target.value))))}
                className="w-full bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-3 py-2 text-sm font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums focus:outline-none focus:border-[#347568] min-h-[44px]"
              />
            </div>

            <div>
              <label htmlFor={taxId} className="block text-xs font-semibold text-[#52616B] dark:text-[#94A3B8] mb-1.5">
                Sales Tax / VAT (%)
              </label>
              <input
                id={taxId}
                type="number"
                min="0"
                max="50"
                step="0.5"
                value={taxPercent}
                onChange={(e) => setTaxPercent(Math.max(0, Number(e.target.value)))}
                className="w-full bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-3 py-2 text-sm font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums focus:outline-none focus:border-[#347568] min-h-[44px]"
              />
            </div>
          </div>
        </div>

        {/* Output Panel */}
        <div className="lg:col-span-5 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 sm:p-8 shadow-subtle flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#E9E7DF] dark:border-[#273541]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#52616B] dark:text-[#94A3B8]">
                Checkout Summary
              </span>
              <button
                onClick={handleCopy}
                className="px-2.5 py-1 rounded bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] hover:border-[#347568] text-xs font-medium text-[#172B3A] dark:text-[#F2F4F7] transition-colors flex items-center space-x-1 min-h-[32px]"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#34704F]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="mt-4 p-4 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541]">
              <span className="text-xs text-[#52616B] dark:text-[#94A3B8] font-medium block">
                Final Payable Price
              </span>
              <div className="text-3xl sm:text-4xl font-bold tracking-tight text-[#172B3A] dark:text-[#F2F4F7] tabular-nums mt-1">
                {currency}{finalPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
              <p className="text-xs font-semibold text-[#34704F] dark:text-[#479585] mt-1 tabular-nums">
                You save {currency}{totalSavings.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ({originalPrice > 0 ? ((totalSavings / originalPrice) * 100).toFixed(1) : '0.0'}%)
              </p>
            </div>

            <div className="mt-6 space-y-2.5 pt-4 border-t border-[#E9E7DF] dark:border-[#273541] text-xs sm:text-sm">
              <div className="flex justify-between items-center text-[#52616B] dark:text-[#94A3B8]">
                <span>Original List Price</span>
                <span className="font-semibold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums">
                  {currency}{originalPrice.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between items-center text-[#52616B] dark:text-[#94A3B8]">
                <span>Total Discount Savings</span>
                <span className="font-semibold text-[#34704F] dark:text-[#479585] tabular-nums">
                  - {currency}{totalSavings.toFixed(2)}
                </span>
              </div>
              {taxPercent > 0 && (
                <div className="flex justify-between items-center text-[#52616B] dark:text-[#94A3B8]">
                  <span>Sales Tax ({taxPercent}%)</span>
                  <span className="font-semibold text-[#A66A22] tabular-nums">
                    + {currency}{taxAmount.toFixed(2)}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

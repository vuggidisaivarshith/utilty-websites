import React, { useState, useId } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { Copy, Check } from 'lucide-react';

export const TipSplitCalculator: React.FC = () => {
  const tool = getToolById('tip-calculator')!;
  const [billAmount, setBillAmount] = useState<number>(120);
  const [tipPercent, setTipPercent] = useState<number>(15);
  const [people, setPeople] = useState<number>(2);
  const [currency, setCurrency] = useState<string>('$');
  const [copied, setCopied] = useState(false);

  const billId = useId();
  const tipId = useId();
  const peopleId = useId();

  const totalTip = billAmount * (tipPercent / 100);
  const totalBill = billAmount + totalTip;
  const perPersonTip = people > 0 ? totalTip / people : totalTip;
  const perPersonTotal = people > 0 ? totalBill / people : totalBill;

  const handleReset = () => {
    setBillAmount(120);
    setTipPercent(15);
    setPeople(2);
  };

  const handleCopy = () => {
    const text = `Bill: ${currency}${billAmount.toFixed(2)}\nTip (${tipPercent}%): ${currency}${totalTip.toFixed(2)}\nTotal: ${currency}${totalBill.toFixed(2)}\nPer Person (${people}): ${currency}${perPersonTotal.toFixed(2)}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolLayout
      tool={tool}
      onReset={handleReset}
      instructions={[
        'Enter the pre-tip subtotal or restaurant bill amount.',
        'Choose a standard tip percentage (10%, 15%, 18%, 20%) or enter a custom rate.',
        'Specify the number of people splitting the bill equally.',
        'View the exact per-person tip and total share immediately.'
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 sm:p-8 shadow-subtle space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E9E7DF] dark:border-[#273541]">
            <h2 className="text-base font-bold text-[#172B3A] dark:text-[#F2F4F7]">Bill & Tip Details</h2>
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
            <label htmlFor={billId} className="block text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] mb-2">
              Bill Subtotal ({currency})
            </label>
            <input
              id={billId}
              type="number"
              min="0"
              step="1"
              value={billAmount}
              onChange={(e) => setBillAmount(Math.max(0, Number(e.target.value)))}
              className="w-full bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-4 py-2.5 text-base font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums focus:outline-none focus:border-[#347568] min-h-[44px]"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label htmlFor={tipId} className="text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7]">
                Tip Percentage (%)
              </label>
              <input
                id={tipId}
                type="number"
                min="0"
                max="100"
                step="1"
                value={tipPercent}
                onChange={(e) => setTipPercent(Math.max(0, Number(e.target.value)))}
                className="w-20 text-right bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-3 py-1.5 text-sm font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums focus:outline-none focus:border-[#347568]"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {[0, 10, 15, 18, 20, 25].map((pct) => (
                <button
                  key={pct}
                  type="button"
                  onClick={() => setTipPercent(pct)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors min-h-[40px] ${
                    tipPercent === pct
                      ? 'bg-[#347568] border-[#347568] text-white'
                      : 'bg-[#F7F6F2] dark:bg-[#121A21] border-[#E9E7DF] dark:border-[#273541] text-[#52616B] dark:text-[#94A3B8] hover:border-[#347568]'
                  }`}
                >
                  {pct}%
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor={peopleId} className="block text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] mb-2">
              Split Between (People)
            </label>
            <input
              id={peopleId}
              type="number"
              min="1"
              max="100"
              value={people}
              onChange={(e) => setPeople(Math.max(1, Math.floor(Number(e.target.value)) || 1))}
              className="w-full bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-4 py-2.5 text-base font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums focus:outline-none focus:border-[#347568] min-h-[44px]"
            />
          </div>
        </div>

        <div className="lg:col-span-5 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 sm:p-8 shadow-subtle flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#E9E7DF] dark:border-[#273541]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#52616B] dark:text-[#94A3B8]">
                Split Summary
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
                Total Per Person ({people} {people === 1 ? 'person' : 'people'})
              </span>
              <div className="text-3xl sm:text-4xl font-bold tracking-tight text-[#172B3A] dark:text-[#F2F4F7] tabular-nums mt-1">
                {currency}{perPersonTotal.toFixed(2)}
              </div>
              <p className="text-xs text-[#52616B] dark:text-[#94A3B8] mt-1 tabular-nums">
                Includes {currency}{perPersonTip.toFixed(2)} tip per person
              </p>
            </div>

            <div className="mt-6 space-y-2.5 pt-4 border-t border-[#E9E7DF] dark:border-[#273541] text-xs sm:text-sm">
              <div className="flex justify-between items-center text-[#52616B] dark:text-[#94A3B8]">
                <span>Total Tip ({tipPercent}%)</span>
                <span className="font-semibold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums">
                  {currency}{totalTip.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between items-center text-[#172B3A] dark:text-[#F2F4F7] pt-2 border-t border-[#E9E7DF] dark:border-[#273541] font-bold">
                <span>Grand Total (Bill + Tip)</span>
                <span className="tabular-nums text-base text-[#347568] dark:text-[#479585]">
                  {currency}{totalBill.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

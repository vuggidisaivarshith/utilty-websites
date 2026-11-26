import React, { useState, useId } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { Copy, Check } from 'lucide-react';

type CompoundFrequency = 1 | 2 | 4 | 12 | 365;

export const CompoundInterestCalculator: React.FC = () => {
  const tool = getToolById('compound-interest-calculator')!;
  const [principal, setPrincipal] = useState<number>(10000);
  const [rate, setRate] = useState<number>(8);
  const [years, setYears] = useState<number>(5);
  const [frequency, setFrequency] = useState<CompoundFrequency>(12);
  const [currency, setCurrency] = useState<string>('$');
  const [copied, setCopied] = useState(false);

  const principalId = useId();
  const rateId = useId();
  const yearsId = useId();
  const freqId = useId();

  // A = P * (1 + r/n)^(n*t)
  const r = rate / 100;
  const totalAmount = principal * Math.pow(1 + r / frequency, frequency * years);
  const compoundInterest = Math.max(0, totalAmount - principal);

  const principalPct = totalAmount > 0 ? (principal / totalAmount) * 100 : 100;
  const interestPct = totalAmount > 0 ? (compoundInterest / totalAmount) * 100 : 0;

  const handleReset = () => {
    setPrincipal(10000);
    setRate(8);
    setYears(5);
    setFrequency(12);
  };

  const handleCopy = () => {
    const text = `Principal: ${currency}${principal.toLocaleString()}\nRate: ${rate}% p.a.\nYears: ${years}\nCompounded: ${frequency}x/year\nInterest Earned: ${currency}${compoundInterest.toFixed(2)}\nFinal Balance: ${currency}${totalAmount.toFixed(2)}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolLayout
      tool={tool}
      onReset={handleReset}
      instructions={[
        'Enter your initial principal investment or deposit.',
        'Specify the annual nominal interest rate percentage.',
        'Set the investment duration in years.',
        'Choose how frequently interest compounds (Annually, Semi-Annually, Quarterly, Monthly, or Daily).'
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 sm:p-8 shadow-subtle space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E9E7DF] dark:border-[#273541]">
            <h2 className="text-base font-bold text-[#172B3A] dark:text-[#F2F4F7]">Compounding Inputs</h2>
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
            <div className="flex justify-between items-center mb-2">
              <label htmlFor={principalId} className="text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7]">
                Principal Amount ({currency})
              </label>
              <input
                id={principalId}
                type="number"
                min="0"
                step="500"
                value={principal}
                onChange={(e) => setPrincipal(Math.max(0, Number(e.target.value)))}
                className="w-36 text-right bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-3 py-1.5 text-sm font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums focus:outline-none focus:border-[#347568]"
              />
            </div>
            <input
              type="range"
              min="500"
              max="500000"
              step="500"
              value={Math.min(500000, principal)}
              onChange={(e) => setPrincipal(Number(e.target.value))}
              aria-label="Principal Slider"
              className="w-full h-2 bg-[#E9E7DF] dark:bg-[#273541] rounded appearance-none cursor-pointer accent-[#347568]"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label htmlFor={rateId} className="text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7]">
                Annual Interest Rate (%)
              </label>
              <input
                id={rateId}
                type="number"
                min="0"
                max="50"
                step="0.25"
                value={rate}
                onChange={(e) => setRate(Math.max(0, Number(e.target.value)))}
                className="w-24 text-right bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-3 py-1.5 text-sm font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums focus:outline-none focus:border-[#347568]"
              />
            </div>
            <input
              type="range"
              min="0.5"
              max="30"
              step="0.25"
              value={Math.min(30, rate)}
              onChange={(e) => setRate(Number(e.target.value))}
              aria-label="Interest Rate Slider"
              className="w-full h-2 bg-[#E9E7DF] dark:bg-[#273541] rounded appearance-none cursor-pointer accent-[#347568]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor={yearsId} className="block text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] mb-2">
                Duration (Years)
              </label>
              <input
                id={yearsId}
                type="number"
                min="1"
                max="100"
                value={years}
                onChange={(e) => setYears(Math.max(1, Number(e.target.value)))}
                className="w-full bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-3 py-2 text-sm font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums focus:outline-none focus:border-[#347568] min-h-[44px]"
              />
            </div>

            <div>
              <label htmlFor={freqId} className="block text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] mb-2">
                Compounding Frequency
              </label>
              <select
                id={freqId}
                value={frequency}
                onChange={(e) => setFrequency(Number(e.target.value) as CompoundFrequency)}
                className="w-full bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-3 py-2 text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] focus:outline-none focus:border-[#347568] min-h-[44px]"
              >
                <option value={1}>Annually (1/yr)</option>
                <option value={2}>Semi-Annually (2/yr)</option>
                <option value={4}>Quarterly (4/yr)</option>
                <option value={12}>Monthly (12/yr)</option>
                <option value={365}>Daily (365/yr)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Result Panel */}
        <div className="lg:col-span-5 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 sm:p-8 shadow-subtle flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#E9E7DF] dark:border-[#273541]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#52616B] dark:text-[#94A3B8]">
                Compounded Projection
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
                Final Maturity Balance
              </span>
              <div className="text-3xl sm:text-4xl font-bold tracking-tight text-[#172B3A] dark:text-[#F2F4F7] tabular-nums mt-1">
                {currency}{totalAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
              <p className="text-xs text-[#52616B] dark:text-[#94A3B8] mt-1 tabular-nums">
                Effective annual yield: {((Math.pow(1 + r / frequency, frequency) - 1) * 100).toFixed(2)}% APY
              </p>
            </div>

            <div className="mt-6">
              <div className="flex justify-between text-xs font-medium mb-1.5 text-[#52616B] dark:text-[#94A3B8] tabular-nums">
                <span>Principal: {principalPct.toFixed(1)}%</span>
                <span>Interest: {interestPct.toFixed(1)}%</span>
              </div>
              <div className="w-full h-2.5 bg-[#E9E7DF] dark:bg-[#273541] rounded overflow-hidden flex">
                <div style={{ width: `${principalPct}%` }} className="bg-[#347568] transition-all duration-200" />
                <div style={{ width: `${interestPct}%` }} className="bg-[#34704F] transition-all duration-200" />
              </div>
            </div>

            <div className="mt-6 space-y-2.5 pt-4 border-t border-[#E9E7DF] dark:border-[#273541] text-xs sm:text-sm">
              <div className="flex justify-between items-center text-[#52616B] dark:text-[#94A3B8]">
                <span>Initial Principal</span>
                <span className="font-semibold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums">
                  {currency}{principal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex justify-between items-center text-[#52616B] dark:text-[#94A3B8]">
                <span>Total Interest Earned</span>
                <span className="font-bold text-[#34704F] dark:text-[#479585] tabular-nums">
                  + {currency}{compoundInterest.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

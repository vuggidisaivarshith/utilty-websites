import React, { useState } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { TrendingUp, Copy, Check } from 'lucide-react';

export const SIPCalculator: React.FC = () => {
  const tool = getToolById('sip-calculator')!;
  const [investmentType, setInvestmentType] = useState<'sip' | 'lumpsum'>('sip');
  const [monthlyInvestment, setMonthlyInvestment] = useState<number>(5000);
  const [expectedRate, setExpectedRate] = useState<number>(12);
  const [timeYears, setTimeYears] = useState<number>(10);
  const [copied, setCopied] = useState(false);

  // SIP Formula: M = P × ({[1 + i]^n - 1} / i) × (1 + i)
  // where i = r / 12 / 100, n = years * 12
  const i = expectedRate / 12 / 100;
  const n = timeYears * 12;

  let totalInvested = 0;
  let maturityValue = 0;

  if (investmentType === 'sip') {
    totalInvested = monthlyInvestment * n;
    maturityValue = i > 0
      ? monthlyInvestment * ((Math.pow(1 + i, n) - 1) / i) * (1 + i)
      : totalInvested;
  } else {
    // Lump Sum: A = P × (1 + r/100)^t
    totalInvested = monthlyInvestment; // In this case, single deposit
    maturityValue = monthlyInvestment * Math.pow(1 + expectedRate / 100, timeYears);
  }

  const estimatedReturns = Math.max(0, maturityValue - totalInvested);
  const investedPercent = maturityValue > 0 ? (totalInvested / maturityValue) * 100 : 0;
  const returnsPercent = maturityValue > 0 ? (estimatedReturns / maturityValue) * 100 : 0;

  const handleReset = () => {
    setMonthlyInvestment(5000);
    setExpectedRate(12);
    setTimeYears(10);
    setInvestmentType('sip');
  };

  const handleCopy = () => {
    const text = `Investment: ₹${totalInvested.toLocaleString()}\nExpected Return: ₹${Math.round(estimatedReturns).toLocaleString()}\nTotal Value: ₹${Math.round(maturityValue).toLocaleString()} in ${timeYears} years at ${expectedRate}%`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolLayout
      tool={tool}
      onReset={handleReset}
      instructions={[
        'Choose between Systematic Investment Plan (SIP) or One-Time (Lump Sum) investment.',
        'Enter your monthly contribution or initial deposit amount.',
        'Specify expected annual rate of return (e.g. 12% for equity mutual funds).',
        'Slide or enter your investment horizon in years to see the power of compounding.'
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Input */}
        <div className="lg:col-span-7 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 sm:p-8 shadow-subtle space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E9E7DF] dark:border-[#273541]">
            <h2 className="text-base font-bold text-[#172B3A] dark:text-[#F2F4F7]">Plan Your Wealth</h2>
            <div className="flex bg-[#F7F6F2] dark:bg-[#121A21] p-1 rounded-lg border border-[#E9E7DF] dark:border-[#273541] text-xs font-semibold">
              <button
                type="button"
                onClick={() => setInvestmentType('sip')}
                className={`px-3 py-1.5 rounded transition-colors ${investmentType === 'sip' ? 'bg-[#347568] text-white shadow-xs' : 'text-[#52616B] dark:text-[#94A3B8]'}`}
              >
                Monthly SIP
              </button>
              <button
                type="button"
                onClick={() => setInvestmentType('lumpsum')}
                className={`px-3 py-1.5 rounded transition-colors ${investmentType === 'lumpsum' ? 'bg-[#347568] text-white shadow-xs' : 'text-[#52616B] dark:text-[#94A3B8]'}`}
              >
                Lump Sum
              </button>
            </div>
          </div>

          {/* Investment Amount */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7]">
                {investmentType === 'sip' ? 'Monthly Investment (₹)' : 'One-Time Investment (₹)'}
              </label>
              <input
                type="number"
                min="500"
                step="500"
                value={monthlyInvestment}
                onChange={(e) => setMonthlyInvestment(Math.max(0, Number(e.target.value)))}
                className="w-32 text-right bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-3 py-1 text-sm font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums focus:outline-none focus:border-[#347568]"
              />
            </div>
            <input
              type="range"
              min="500"
              max="200000"
              step="500"
              value={monthlyInvestment}
              onChange={(e) => setMonthlyInvestment(Number(e.target.value))}
              className="w-full h-2 bg-[#E9E7DF] dark:bg-[#273541] rounded appearance-none cursor-pointer accent-[#347568]"
            />
          </div>

          {/* Expected Return Rate */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7]">
                Expected Annual Return Rate (%)
              </label>
              <input
                type="number"
                min="1"
                max="30"
                step="0.5"
                value={expectedRate}
                onChange={(e) => setExpectedRate(Math.max(1, Number(e.target.value)))}
                className="w-20 text-right bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-3 py-1 text-sm font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums focus:outline-none focus:border-[#347568]"
              />
            </div>
            <input
              type="range"
              min="1"
              max="30"
              step="0.5"
              value={expectedRate}
              onChange={(e) => setExpectedRate(Number(e.target.value))}
              className="w-full h-2 bg-[#E9E7DF] dark:bg-[#273541] rounded appearance-none cursor-pointer accent-[#347568]"
            />
          </div>

          {/* Time Horizon */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7]">
                Time Horizon (Years)
              </label>
              <input
                type="number"
                min="1"
                max="40"
                value={timeYears}
                onChange={(e) => setTimeYears(Math.max(1, Number(e.target.value)))}
                className="w-20 text-right bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-3 py-1 text-sm font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums focus:outline-none focus:border-[#347568]"
              />
            </div>
            <input
              type="range"
              min="1"
              max="35"
              step="1"
              value={timeYears}
              onChange={(e) => setTimeYears(Number(e.target.value))}
              className="w-full h-2 bg-[#E9E7DF] dark:bg-[#273541] rounded appearance-none cursor-pointer accent-[#347568]"
            />
          </div>
        </div>

        {/* Output */}
        <div className="lg:col-span-5 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 sm:p-8 shadow-subtle flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#E9E7DF] dark:border-[#273541]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#52616B] dark:text-[#94A3B8]">
                Maturity Projection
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
              <span className="text-xs text-[#52616B] dark:text-[#94A3B8] font-medium block">Estimated Future Maturity Value</span>
              <div className="text-3xl sm:text-4xl font-bold tracking-tight text-[#172B3A] dark:text-[#F2F4F7] tabular-nums mt-1">
                ₹{Math.round(maturityValue).toLocaleString()}
              </div>
              <p className="text-xs text-[#52616B] dark:text-[#94A3B8] mt-1 tabular-nums">
                Compounded across {timeYears} years at {expectedRate}% p.a.
              </p>
            </div>

            {/* Split bar */}
            <div className="mt-6">
              <div className="flex justify-between text-xs font-medium mb-1.5 text-[#52616B] dark:text-[#94A3B8] tabular-nums">
                <span>Invested: {investedPercent.toFixed(1)}%</span>
                <span>Returns: {returnsPercent.toFixed(1)}%</span>
              </div>
              <div className="w-full h-2.5 bg-[#E9E7DF] dark:bg-[#273541] rounded overflow-hidden flex">
                <div style={{ width: `${investedPercent}%` }} className="bg-[#347568] transition-all duration-300" />
                <div style={{ width: `${returnsPercent}%` }} className="bg-[#34704F] transition-all duration-300" />
              </div>
            </div>

            <div className="mt-6 space-y-2.5 pt-4 border-t border-[#E9E7DF] dark:border-[#273541] text-xs sm:text-sm">
              <div className="flex justify-between items-center text-[#52616B] dark:text-[#94A3B8]">
                <span className="flex items-center">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#347568] mr-2" />
                  Total Amount Invested
                </span>
                <span className="font-semibold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums">₹{Math.round(totalInvested).toLocaleString()}</span>
              </div>

              <div className="flex justify-between items-center text-[#52616B] dark:text-[#94A3B8]">
                <span className="flex items-center">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#34704F] mr-2" />
                  Estimated Wealth Gain
                </span>
                <span className="font-bold text-[#34704F] dark:text-[#479585] tabular-nums">+ ₹{Math.round(estimatedReturns).toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#E9E7DF] dark:border-[#273541] text-[11px] text-[#52616B] dark:text-[#94A3B8] text-center">
            Projections assume constant compounding annual return rate over {timeYears} years. Mutual fund investments are subject to market risks.
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

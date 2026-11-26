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
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-subtle space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Plan Your Wealth</h2>
            <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-semibold">
              <button
                type="button"
                onClick={() => setInvestmentType('sip')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${investmentType === 'sip' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-500'}`}
              >
                Monthly SIP
              </button>
              <button
                type="button"
                onClick={() => setInvestmentType('lumpsum')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${investmentType === 'lumpsum' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-500'}`}
              >
                Lump Sum
              </button>
            </div>
          </div>

          {/* Investment Amount */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                {investmentType === 'sip' ? 'Monthly Investment (₹)' : 'One-Time Investment (₹)'}
              </label>
              <input
                type="number"
                min="500"
                step="500"
                value={monthlyInvestment}
                onChange={(e) => setMonthlyInvestment(Math.max(0, Number(e.target.value)))}
                className="w-32 text-right bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-1 text-sm font-bold text-slate-900 dark:text-white focus:outline-none"
              />
            </div>
            <input
              type="range"
              min="500"
              max="200000"
              step="500"
              value={monthlyInvestment}
              onChange={(e) => setMonthlyInvestment(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          {/* Expected Return Rate */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                Expected Annual Return Rate (%)
              </label>
              <input
                type="number"
                min="1"
                max="30"
                step="0.5"
                value={expectedRate}
                onChange={(e) => setExpectedRate(Math.max(1, Number(e.target.value)))}
                className="w-20 text-right bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-1 text-sm font-bold text-slate-900 dark:text-white focus:outline-none"
              />
            </div>
            <input
              type="range"
              min="1"
              max="30"
              step="0.5"
              value={expectedRate}
              onChange={(e) => setExpectedRate(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          {/* Time Horizon */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                Time Horizon (Years)
              </label>
              <input
                type="number"
                min="1"
                max="40"
                value={timeYears}
                onChange={(e) => setTimeYears(Math.max(1, Number(e.target.value)))}
                className="w-20 text-right bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-1 text-sm font-bold text-slate-900 dark:text-white focus:outline-none"
              />
            </div>
            <input
              type="range"
              min="1"
              max="35"
              step="1"
              value={timeYears}
              onChange={(e) => setTimeYears(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>
        </div>

        {/* Output */}
        <div className="lg:col-span-5 bg-gradient-to-br from-blue-700 via-indigo-800 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-blue-500/40">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                Maturity Projection
              </span>
              <button
                onClick={handleCopy}
                className="px-2.5 py-1 rounded-lg bg-blue-500/30 hover:bg-blue-500/50 text-xs font-medium text-white transition-colors flex items-center space-x-1"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="mt-6">
              <span className="text-xs text-blue-200 font-medium">Estimated Future Maturity Value</span>
              <div className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1 text-white">
                ₹{Math.round(maturityValue).toLocaleString()}
              </div>
            </div>

            {/* Split bar */}
            <div className="mt-8">
              <div className="flex justify-between text-xs font-medium mb-1.5 text-blue-100">
                <span>Invested: {investedPercent.toFixed(1)}%</span>
                <span>Returns: {returnsPercent.toFixed(1)}%</span>
              </div>
              <div className="w-full h-3 bg-blue-950 rounded-full overflow-hidden flex">
                <div style={{ width: `${investedPercent}%` }} className="bg-sky-400 transition-all duration-300" />
                <div style={{ width: `${returnsPercent}%` }} className="bg-emerald-400 transition-all duration-300" />
              </div>
            </div>

            <div className="mt-8 space-y-3.5 pt-6 border-t border-blue-500/40 text-xs sm:text-sm">
              <div className="flex justify-between items-center text-blue-100">
                <span>Total Amount Invested:</span>
                <span className="font-semibold text-white">₹{Math.round(totalInvested).toLocaleString()}</span>
              </div>

              <div className="flex justify-between items-center text-blue-100">
                <span>Estimated Wealth Gain:</span>
                <span className="font-bold text-emerald-300">+ ₹{Math.round(estimatedReturns).toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-blue-500/30 text-[11px] text-blue-200/70 text-center">
            Projections assume constant compounding annual return rate over {timeYears} years.
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

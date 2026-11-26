import React, { useState, useId } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { IndianRupee, DollarSign, Calendar, TrendingUp, PieChart as PieIcon, Copy, Check } from 'lucide-react';

export const EMICalculator: React.FC = () => {
  const tool = getToolById('emi-calculator')!;
  const [loanAmount, setLoanAmount] = useState<number>(1000000);
  const [interestRate, setInterestRate] = useState<number>(8.5);
  const [tenureYears, setTenureYears] = useState<number>(20);
  const [currency, setCurrency] = useState<string>('₹');
  const [copied, setCopied] = useState(false);

  const amountSliderId = useId();
  const rateSliderId = useId();
  const tenureSliderId = useId();

  // EMI Formula: E = P * r * (1 + r)^n / ((1 + r)^n - 1)
  const monthlyRate = interestRate / 12 / 100;
  const totalMonths = tenureYears * 12;

  const emi = totalMonths > 0 && monthlyRate > 0
    ? (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / (Math.pow(1 + monthlyRate, totalMonths) - 1)
    : totalMonths > 0 ? loanAmount / totalMonths : 0;

  const totalPayment = emi * totalMonths;
  const totalInterest = Math.max(0, totalPayment - loanAmount);
  const principalPercentage = totalPayment > 0 ? (loanAmount / totalPayment) * 100 : 0;
  const interestPercentage = totalPayment > 0 ? (totalInterest / totalPayment) * 100 : 0;

  const handleReset = () => {
    setLoanAmount(1000000);
    setInterestRate(8.5);
    setTenureYears(20);
  };

  const handleCopy = () => {
    const text = `Loan Amount: ${currency}${loanAmount.toLocaleString()}\nInterest Rate: ${interestRate}%\nTenure: ${tenureYears} years\nMonthly EMI: ${currency}${Math.round(emi).toLocaleString()}\nTotal Interest: ${currency}${Math.round(totalInterest).toLocaleString()}\nTotal Payment: ${currency}${Math.round(totalPayment).toLocaleString()}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolLayout
      tool={tool}
      onReset={handleReset}
      instructions={[
        'Enter or slide the total loan principal amount.',
        'Specify the annual interest rate offered by your bank or lender.',
        'Choose the loan tenure in years.',
        'View the instant monthly EMI, total interest payable, and amortization breakdown.'
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Input Parameters Form */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-subtle space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Loan Details</h2>
            <div className="flex items-center space-x-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
              <button
                type="button"
                onClick={() => setCurrency('₹')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-colors flex items-center ${currency === '₹' ? 'bg-white dark:bg-slate-700 text-blue-600 shadow-xs' : 'text-slate-500'}`}
              >
                <IndianRupee className="w-3.5 h-3.5 mr-0.5" /> INR (₹)
              </button>
              <button
                type="button"
                onClick={() => setCurrency('$')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-colors flex items-center ${currency === '$' ? 'bg-white dark:bg-slate-700 text-blue-600 shadow-xs' : 'text-slate-500'}`}
              >
                <DollarSign className="w-3.5 h-3.5 mr-0.5" /> USD ($)
              </button>
            </div>
          </div>

          {/* Loan Amount */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label htmlFor={amountSliderId} className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                Loan Amount
              </label>
              <div className="flex items-center space-x-1 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-1 bg-slate-50 dark:bg-slate-800">
                <span className="text-sm font-bold text-slate-400">{currency}</span>
                <input
                  type="number"
                  min="1000"
                  max="100000000"
                  step="5000"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Math.max(0, Number(e.target.value)))}
                  className="w-28 text-right bg-transparent text-sm font-bold text-slate-900 dark:text-white focus:outline-none"
                />
              </div>
            </div>
            <input
              id={amountSliderId}
              type="range"
              min="10000"
              max="20000000"
              step="10000"
              value={loanAmount}
              onChange={(e) => setLoanAmount(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <div className="flex justify-between text-[11px] text-slate-400 mt-1">
              <span>{currency}10,000</span>
              <span>{currency}1 Crore</span>
              <span>{currency}2 Crore</span>
            </div>
          </div>

          {/* Interest Rate */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label htmlFor={rateSliderId} className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                Annual Interest Rate
              </label>
              <div className="flex items-center space-x-1 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-1 bg-slate-50 dark:bg-slate-800">
                <input
                  type="number"
                  min="0.1"
                  max="30"
                  step="0.1"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Math.max(0, Number(e.target.value)))}
                  className="w-16 text-right bg-transparent text-sm font-bold text-slate-900 dark:text-white focus:outline-none"
                />
                <span className="text-sm font-bold text-slate-400">%</span>
              </div>
            </div>
            <input
              id={rateSliderId}
              type="range"
              min="1"
              max="20"
              step="0.1"
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <div className="flex justify-between text-[11px] text-slate-400 mt-1">
              <span>1%</span>
              <span>8.5% (Typical Home)</span>
              <span>20%</span>
            </div>
          </div>

          {/* Tenure */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label htmlFor={tenureSliderId} className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                Loan Tenure
              </label>
              <div className="flex items-center space-x-1 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-1 bg-slate-50 dark:bg-slate-800">
                <input
                  type="number"
                  min="1"
                  max="40"
                  step="1"
                  value={tenureYears}
                  onChange={(e) => setTenureYears(Math.max(1, Number(e.target.value)))}
                  className="w-14 text-right bg-transparent text-sm font-bold text-slate-900 dark:text-white focus:outline-none"
                />
                <span className="text-sm font-bold text-slate-400">Yrs</span>
              </div>
            </div>
            <input
              id={tenureSliderId}
              type="range"
              min="1"
              max="35"
              step="1"
              value={tenureYears}
              onChange={(e) => setTenureYears(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <div className="flex justify-between text-[11px] text-slate-400 mt-1">
              <span>1 Year</span>
              <span>15 Years</span>
              <span>35 Years</span>
            </div>
          </div>
        </div>

        {/* Output & Breakdown Panel */}
        <div className="lg:col-span-5 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 rounded-3xl p-6 sm:p-8 text-white shadow-xl shadow-blue-500/20 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-blue-500/40">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                Monthly Repayment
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
              <span className="text-sm text-blue-200 font-medium">Equated Monthly Installment (EMI)</span>
              <div className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1 text-white">
                {currency}{Math.round(emi).toLocaleString()}
              </div>
              <p className="text-xs text-blue-200/80 mt-1">
                for {totalMonths} months ({tenureYears} years)
              </p>
            </div>

            {/* Visual ratio bar */}
            <div className="mt-8">
              <div className="flex justify-between text-xs font-medium mb-1.5 text-blue-100">
                <span>Principal: {principalPercentage.toFixed(1)}%</span>
                <span>Interest: {interestPercentage.toFixed(1)}%</span>
              </div>
              <div className="w-full h-3 bg-blue-900/60 rounded-full overflow-hidden flex">
                <div style={{ width: `${principalPercentage}%` }} className="bg-emerald-400 transition-all duration-300" />
                <div style={{ width: `${interestPercentage}%` }} className="bg-amber-400 transition-all duration-300" />
              </div>
            </div>

            {/* Summary List */}
            <div className="mt-8 space-y-3.5 pt-6 border-t border-blue-500/40 text-xs sm:text-sm">
              <div className="flex justify-between items-center text-blue-100">
                <span className="flex items-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 mr-2" />
                  Principal Loan Amount
                </span>
                <span className="font-semibold text-white">
                  {currency}{loanAmount.toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between items-center text-blue-100">
                <span className="flex items-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400 mr-2" />
                  Total Interest Payable
                </span>
                <span className="font-semibold text-white">
                  {currency}{Math.round(totalInterest).toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between items-center text-blue-100 pt-2 border-t border-blue-500/30">
                <span className="font-medium text-white">Total Amount (Principal + Interest)</span>
                <span className="font-bold text-base text-white">
                  {currency}{Math.round(totalPayment).toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-blue-500/30 text-[11px] text-blue-200/70 text-center">
            Amortization calculates compounding monthly interest reducing on principal balance.
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

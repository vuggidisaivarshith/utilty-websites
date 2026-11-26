import React, { useState, useId } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { IndianRupee, DollarSign, Copy, Check } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { InlineAlert } from '../../components/ui/Feedback';

export const EMICalculator: React.FC = () => {
  const tool = getToolById('emi-calculator')!;
  const { showToast } = useToast();
  const [loanAmount, setLoanAmount] = useState<number>(1000000);
  const [interestRate, setInterestRate] = useState<number>(8.5);
  const [tenureYears, setTenureYears] = useState<number>(20);
  const [currency, setCurrency] = useState<string>('₹');
  const [copied, setCopied] = useState(false);

  const amountSliderId = useId();
  const rateSliderId = useId();
  const tenureSliderId = useId();

  const validationError =
    loanAmount <= 0
      ? 'Loan amount must be greater than zero.'
      : tenureYears <= 0
      ? 'Loan tenure must be at least 1 year.'
      : interestRate < 0 || interestRate > 50
      ? 'Interest rate must be between 0% and 50%.'
      : null;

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
    showToast('EMI summary copied to clipboard', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolLayout
      tool={tool}
      onReset={handleReset}
      instructions={[
        'Enter or slide the total loan principal amount.',
        'Specify the annual interest rate offered by your lender.',
        'Choose the repayment period in years.',
        'View the calculated monthly installment, cumulative interest, and principal ratio.'
      ]}
      assumptions={[
        'Interest rate is calculated on a reducing monthly balance basis.',
        'Does not include lender processing fees, stamp duty, or insurance premiums.'
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Input Parameters Form */}
        <div className="lg:col-span-7 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 shadow-subtle space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-[#E9E7DF] dark:border-[#273541]">
            <h2 className="text-base font-bold text-[#172B3A] dark:text-[#F2F4F7]">Loan Parameters</h2>
            <div className="flex items-center space-x-1 bg-[#F7F6F2] dark:bg-[#121A21] p-1 rounded-lg border border-[#E9E7DF] dark:border-[#273541]">
              <button
                type="button"
                onClick={() => setCurrency('₹')}
                className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors flex items-center min-h-[32px] ${currency === '₹' ? 'bg-white dark:bg-[#1A242D] text-[#347568] shadow-subtle' : 'text-[#52616B]'}`}
              >
                <IndianRupee className="w-3.5 h-3.5 mr-0.5" /> INR (₹)
              </button>
              <button
                type="button"
                onClick={() => setCurrency('$')}
                className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors flex items-center min-h-[32px] ${currency === '$' ? 'bg-white dark:bg-[#1A242D] text-[#347568] shadow-subtle' : 'text-[#52616B]'}`}
              >
                <DollarSign className="w-3.5 h-3.5 mr-0.5" /> USD ($)
              </button>
            </div>
          </div>

          <div className="mt-4 space-y-4">
            {validationError && <InlineAlert type="error" message={validationError} />}
          </div>

          {/* Loan Amount */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label htmlFor={amountSliderId} className="text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7]">
                Principal Loan Amount
              </label>
              <div className="flex items-center space-x-1 border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-2.5 py-1 bg-[#F7F6F2] dark:bg-[#121A21]">
                <span className="text-xs font-semibold text-[#52616B]">{currency}</span>
                <input
                  type="number"
                  min="1000"
                  max="100000000"
                  step="5000"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Math.max(0, Number(e.target.value)))}
                  className="w-28 text-right bg-transparent text-sm font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums focus:outline-none"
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
              className="w-full h-2 bg-[#E9E7DF] dark:bg-[#273541] rounded appearance-none cursor-pointer accent-[#347568]"
            />
            <div className="flex justify-between text-[11px] text-[#52616B] mt-1 tabular-nums">
              <span>{currency}10,000</span>
              <span>{currency}1,00,00,000</span>
              <span>{currency}2,00,00,000</span>
            </div>
          </div>

          {/* Interest Rate */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label htmlFor={rateSliderId} className="text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7]">
                Annual Interest Rate
              </label>
              <div className="flex items-center space-x-1 border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-2.5 py-1 bg-[#F7F6F2] dark:bg-[#121A21]">
                <input
                  type="number"
                  min="0.1"
                  max="30"
                  step="0.1"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Math.max(0, Number(e.target.value)))}
                  className="w-16 text-right bg-transparent text-sm font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums focus:outline-none"
                />
                <span className="text-xs font-semibold text-[#52616B]">%</span>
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
              className="w-full h-2 bg-[#E9E7DF] dark:bg-[#273541] rounded appearance-none cursor-pointer accent-[#347568]"
            />
            <div className="flex justify-between text-[11px] text-[#52616B] mt-1 tabular-nums">
              <span>1%</span>
              <span>8.5% (Typical)</span>
              <span>20%</span>
            </div>
          </div>

          {/* Tenure */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label htmlFor={tenureSliderId} className="text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7]">
                Loan Repayment Tenure
              </label>
              <div className="flex items-center space-x-1 border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-2.5 py-1 bg-[#F7F6F2] dark:bg-[#121A21]">
                <input
                  type="number"
                  min="1"
                  max="40"
                  step="1"
                  value={tenureYears}
                  onChange={(e) => setTenureYears(Math.max(1, Number(e.target.value)))}
                  className="w-14 text-right bg-transparent text-sm font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums focus:outline-none"
                />
                <span className="text-xs font-semibold text-[#52616B]">Years</span>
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
              className="w-full h-2 bg-[#E9E7DF] dark:bg-[#273541] rounded appearance-none cursor-pointer accent-[#347568]"
            />
            <div className="flex justify-between text-[11px] text-[#52616B] mt-1 tabular-nums">
              <span>1 Year</span>
              <span>15 Years</span>
              <span>35 Years</span>
            </div>
          </div>
        </div>

        {/* Output & Breakdown Panel - Calm, Professional Editorial Surface */}
        <div className="lg:col-span-5 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 shadow-subtle flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#E9E7DF] dark:border-[#273541]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#52616B] dark:text-[#94A3B8]">
                Estimated Payment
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
                Monthly Loan Installment (EMI)
              </span>
              <div className="text-3xl sm:text-4xl font-bold tracking-tight text-[#172B3A] dark:text-[#F2F4F7] tabular-nums mt-1">
                {currency}{Math.round(emi).toLocaleString()}
              </div>
              <p className="text-xs text-[#52616B] dark:text-[#94A3B8] mt-1 tabular-nums">
                Payable monthly for {totalMonths} months ({tenureYears} years)
              </p>
            </div>

            {/* Quiet ratio bar */}
            <div className="mt-6">
              <div className="flex justify-between text-xs font-medium mb-1 text-[#52616B] dark:text-[#94A3B8] tabular-nums">
                <span>Principal: {principalPercentage.toFixed(1)}%</span>
                <span>Interest: {interestPercentage.toFixed(1)}%</span>
              </div>
              <div className="w-full h-2.5 bg-[#E9E7DF] dark:bg-[#273541] rounded overflow-hidden flex">
                <div style={{ width: `${principalPercentage}%` }} className="bg-[#347568] transition-all duration-200" />
                <div style={{ width: `${interestPercentage}%` }} className="bg-[#A66A22] transition-all duration-200" />
              </div>
            </div>

            {/* Financial summary details */}
            <div className="mt-6 space-y-2.5 pt-4 border-t border-[#E9E7DF] dark:border-[#273541] text-xs sm:text-sm">
              <div className="flex justify-between items-center text-[#52616B] dark:text-[#94A3B8]">
                <span className="flex items-center">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#347568] mr-2" />
                  Principal Loan Amount
                </span>
                <span className="font-semibold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums">
                  {currency}{loanAmount.toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between items-center text-[#52616B] dark:text-[#94A3B8]">
                <span className="flex items-center">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#A66A22] mr-2" />
                  Total Interest Payable
                </span>
                <span className="font-semibold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums">
                  {currency}{Math.round(totalInterest).toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between items-center text-[#172B3A] dark:text-[#F2F4F7] pt-2 border-t border-[#E9E7DF] dark:border-[#273541] font-bold">
                <span>Total Repayment:</span>
                <span className="tabular-nums text-base">
                  {currency}{Math.round(totalPayment).toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-3 border-t border-[#E9E7DF] dark:border-[#273541] text-[11px] text-[#52616B] text-center">
            Standard compounding reducing monthly balance calculation.
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

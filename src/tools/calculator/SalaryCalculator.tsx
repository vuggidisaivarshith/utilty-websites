import React, { useState, useId } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { Copy, Check } from 'lucide-react';

type PayPeriod = 'annual' | 'monthly' | 'weekly' | 'hourly';

export const SalaryCalculator: React.FC = () => {
  const tool = getToolById('salary-calculator')!;
  const [amount, setAmount] = useState<number>(60000);
  const [period, setPeriod] = useState<PayPeriod>('annual');
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(40);
  const [taxRate, setTaxRate] = useState<number>(18);
  const [currency, setCurrency] = useState<string>('$');
  const [copied, setCopied] = useState(false);

  const amountId = useId();
  const hoursId = useId();
  const taxId = useId();

  // Normalize to annual gross
  let annualGross = 0;
  switch (period) {
    case 'annual':
      annualGross = amount;
      break;
    case 'monthly':
      annualGross = amount * 12;
      break;
    case 'weekly':
      annualGross = amount * 52;
      break;
    case 'hourly':
      annualGross = amount * hoursPerWeek * 52;
      break;
  }

  const annualTax = annualGross * (taxRate / 100);
  const annualNet = Math.max(0, annualGross - annualTax);
  const monthlyGross = annualGross / 12;
  const monthlyNet = annualNet / 12;
  const biweeklyNet = annualNet / 26;
  const weeklyNet = annualNet / 52;
  const hourlyNet = hoursPerWeek > 0 ? annualNet / (hoursPerWeek * 52) : 0;

  const handleReset = () => {
    setAmount(60000);
    setPeriod('annual');
    setHoursPerWeek(40);
    setTaxRate(18);
  };

  const handleCopy = () => {
    const text = `Annual Gross: ${currency}${annualGross.toFixed(2)}\nEstimated Tax (${taxRate}%): ${currency}${annualTax.toFixed(2)}\nAnnual Take-Home: ${currency}${annualNet.toFixed(2)}\nMonthly Take-Home: ${currency}${monthlyNet.toFixed(2)}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolLayout
      tool={tool}
      onReset={handleReset}
      instructions={[
        'Enter your gross compensation amount and select the input pay frequency (Annual, Monthly, Weekly, or Hourly).',
        'Adjust your working hours per week (default 40 hrs) and estimated effective tax/deduction percentage.',
        'View your net take-home pay broken down across annual, monthly, bi-weekly, weekly, and hourly intervals.'
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 sm:p-8 shadow-subtle space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E9E7DF] dark:border-[#273541]">
            <h2 className="text-base font-bold text-[#172B3A] dark:text-[#F2F4F7]">Compensation Details</h2>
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
            <label htmlFor={amountId} className="block text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] mb-2">
              Gross Pay ({currency})
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                id={amountId}
                type="number"
                min="0"
                step="100"
                value={amount}
                onChange={(e) => setAmount(Math.max(0, Number(e.target.value)))}
                className="flex-grow bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-4 py-2.5 text-base font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums focus:outline-none focus:border-[#347568] min-h-[44px]"
              />
              <select
                value={period}
                onChange={(e) => setPeriod(e.target.value as PayPeriod)}
                aria-label="Pay frequency"
                className="bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-3 py-2.5 text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] focus:outline-none focus:border-[#347568] min-h-[44px]"
              >
                <option value="annual">Per Year</option>
                <option value="monthly">Per Month</option>
                <option value="weekly">Per Week</option>
                <option value="hourly">Per Hour</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor={hoursId} className="block text-xs font-semibold text-[#52616B] dark:text-[#94A3B8] mb-1.5">
                Hours per Week
              </label>
              <input
                id={hoursId}
                type="number"
                min="1"
                max="168"
                value={hoursPerWeek}
                onChange={(e) => setHoursPerWeek(Math.max(1, Number(e.target.value)))}
                className="w-full bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-3 py-2 text-sm font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums focus:outline-none focus:border-[#347568] min-h-[44px]"
              />
            </div>

            <div>
              <label htmlFor={taxId} className="block text-xs font-semibold text-[#52616B] dark:text-[#94A3B8] mb-1.5">
                Estimated Tax & Deductions (%)
              </label>
              <input
                id={taxId}
                type="number"
                min="0"
                max="80"
                step="0.5"
                value={taxRate}
                onChange={(e) => setTaxRate(Math.min(80, Math.max(0, Number(e.target.value))))}
                className="w-full bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-3 py-2 text-sm font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums focus:outline-none focus:border-[#347568] min-h-[44px]"
              />
            </div>
          </div>
          <p className="text-[11px] text-[#52616B] dark:text-[#94A3B8]">
            Note: Tax deductions vary by country, state, and filing status. This provides a general effective-rate estimate.
          </p>
        </div>

        <div className="lg:col-span-6 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 sm:p-8 shadow-subtle flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#E9E7DF] dark:border-[#273541]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#52616B] dark:text-[#94A3B8]">
                Take-Home Breakdown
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
                Estimated Monthly Take-Home
              </span>
              <div className="text-3xl sm:text-4xl font-bold tracking-tight text-[#172B3A] dark:text-[#F2F4F7] tabular-nums mt-1">
                {currency}{Math.round(monthlyNet).toLocaleString()}
              </div>
              <p className="text-xs text-[#52616B] dark:text-[#94A3B8] mt-1 tabular-nums">
                Gross Monthly: {currency}{Math.round(monthlyGross).toLocaleString()} | Effective Deduction: {taxRate}%
              </p>
            </div>

            <div className="mt-5 space-y-2.5 pt-4 border-t border-[#E9E7DF] dark:border-[#273541] text-xs sm:text-sm">
              <div className="flex justify-between items-center text-[#52616B] dark:text-[#94A3B8]">
                <span>Annual Gross Salary</span>
                <span className="font-semibold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums">{currency}{Math.round(annualGross).toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-[#52616B] dark:text-[#94A3B8]">
                <span>Annual Taxes & Deductions</span>
                <span className="font-semibold text-[#A66A22] tabular-nums">- {currency}{Math.round(annualTax).toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-[#172B3A] dark:text-[#F2F4F7] font-bold pt-2 border-t border-[#E9E7DF] dark:border-[#273541]">
                <span>Annual Net Take-Home</span>
                <span className="tabular-nums text-[#347568] dark:text-[#479585]">{currency}{Math.round(annualNet).toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-[#52616B] dark:text-[#94A3B8]">
                <span>Bi-Weekly Net (26 paychecks)</span>
                <span className="font-semibold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums">{currency}{Math.round(biweeklyNet).toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-[#52616B] dark:text-[#94A3B8]">
                <span>Weekly / Hourly Net</span>
                <span className="font-semibold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums">
                  {currency}{Math.round(weeklyNet).toLocaleString()} / {currency}{hourlyNet.toFixed(2)}/hr
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

import React, { useState, useId } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { Copy, Check } from 'lucide-react';

export const DateDifferenceCalculator: React.FC = () => {
  const tool = getToolById('date-difference-calculator')!;
  const todayStr = new Date().toISOString().split('T')[0];
  const nextMonth = new Date();
  nextMonth.setDate(nextMonth.getDate() + 45);
  const futureStr = nextMonth.toISOString().split('T')[0];

  const [startDate, setStartDate] = useState<string>(todayStr);
  const [endDate, setEndDate] = useState<string>(futureStr);
  const [includeEndDate, setIncludeEndDate] = useState<boolean>(false);
  const [copied, setCopied] = useState(false);

  const startId = useId();
  const endId = useId();

  const calculateDiff = () => {
    const d1 = new Date(startDate);
    const d2 = new Date(endDate);
    if (isNaN(d1.getTime()) || isNaN(d2.getTime())) {
      return { totalDays: 0, weeks: 0, remDays: 0, businessDays: 0, years: 0, months: 0, days: 0 };
    }

    const start = d1 <= d2 ? d1 : d2;
    const end = d1 <= d2 ? d2 : d1;

    const msPerDay = 1000 * 60 * 60 * 24;
    let totalDays = Math.round((end.getTime() - start.getTime()) / msPerDay);
    if (includeEndDate) totalDays += 1;

    const weeks = Math.floor(totalDays / 7);
    const remDays = totalDays % 7;

    // Count weekdays (Monday-Friday)
    let businessDays = 0;
    const cur = new Date(start.getTime());
    const limit = new Date(end.getTime());
    if (includeEndDate) limit.setDate(limit.getDate() + 1);
    while (cur < limit) {
      const day = cur.getDay();
      if (day !== 0 && day !== 6) businessDays++;
      cur.setDate(cur.getDate() + 1);
    }

    // Calendar breakdown
    let years = end.getFullYear() - start.getFullYear();
    let months = end.getMonth() - start.getMonth();
    let days = end.getDate() - start.getDate() + (includeEndDate ? 1 : 0);

    if (days < 0) {
      const prevMonth = new Date(end.getFullYear(), end.getMonth(), 0);
      days += prevMonth.getDate();
      months -= 1;
    }
    if (months < 0) {
      months += 12;
      years -= 1;
    }

    return { totalDays, weeks, remDays, businessDays, years, months, days };
  };

  const diff = calculateDiff();

  const handleReset = () => {
    setStartDate(todayStr);
    setEndDate(futureStr);
    setIncludeEndDate(false);
  };

  const handleCopy = () => {
    const text = `From ${startDate} to ${endDate}: ${diff.totalDays} days (${diff.years}y ${diff.months}m ${diff.days}d) | ${diff.businessDays} business days`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolLayout
      tool={tool}
      onReset={handleReset}
      instructions={[
        'Select the Start Date and End Date using the calendar pickers.',
        'Toggle "Include end date" if you want an inclusive day count (e.g., hotel nights vs inclusive project days).',
        'View total calendar days, weeks, exact year/month/day breakdown, and Monday–Friday business days.'
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 sm:p-8 shadow-subtle space-y-6">
          <h2 className="text-base font-bold text-[#172B3A] dark:text-[#F2F4F7] pb-3 border-b border-[#E9E7DF] dark:border-[#273541]">
            Select Date Range
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor={startId} className="block text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] mb-2">
                Start Date
              </label>
              <input
                id={startId}
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-3 py-2.5 text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] focus:outline-none focus:border-[#347568] min-h-[44px]"
              />
            </div>

            <div>
              <label htmlFor={endId} className="block text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] mb-2">
                End Date
              </label>
              <input
                id={endId}
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-3 py-2.5 text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] focus:outline-none focus:border-[#347568] min-h-[44px]"
              />
            </div>
          </div>

          <label className="flex items-center space-x-3 cursor-pointer p-3 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541]">
            <input
              type="checkbox"
              checked={includeEndDate}
              onChange={(e) => setIncludeEndDate(e.target.checked)}
              className="w-4 h-4 accent-[#347568] rounded"
            />
            <span className="text-xs sm:text-sm font-medium text-[#172B3A] dark:text-[#F2F4F7]">
              Include end date in total count (+1 day)
            </span>
          </label>
        </div>

        <div className="lg:col-span-6 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 sm:p-8 shadow-subtle flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#E9E7DF] dark:border-[#273541]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#52616B] dark:text-[#94A3B8]">
                Duration Result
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
                Total Calendar Days
              </span>
              <div className="text-3xl sm:text-4xl font-bold tracking-tight text-[#172B3A] dark:text-[#F2F4F7] tabular-nums mt-1">
                {diff.totalDays.toLocaleString()} {diff.totalDays === 1 ? 'Day' : 'Days'}
              </div>
              <p className="text-xs text-[#52616B] dark:text-[#94A3B8] mt-1 tabular-nums">
                {diff.years} year(s), {diff.months} month(s), {diff.days} day(s)
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="p-3.5 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541]">
                <span className="text-xs text-[#52616B] dark:text-[#94A3B8] block">Weeks Breakdown</span>
                <span className="text-lg font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums">
                  {diff.weeks}w {diff.remDays}d
                </span>
              </div>
              <div className="p-3.5 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541]">
                <span className="text-xs text-[#52616B] dark:text-[#94A3B8] block">Weekdays (Mon–Fri)</span>
                <span className="text-lg font-bold text-[#347568] dark:text-[#479585] tabular-nums">
                  {diff.businessDays.toLocaleString()} days
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

import React, { useState } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { Cake, Copy, Check } from 'lucide-react';

export const AgeCalculator: React.FC = () => {
  const tool = getToolById('age-calculator')!;
  const [birthDate, setBirthDate] = useState<string>('2000-01-15');
  const [targetDate, setTargetDate] = useState<string>(() => new Date().toISOString().split('T')[0]);
  const [copied, setCopied] = useState(false);

  const bDate = new Date(birthDate);
  const tDate = new Date(targetDate);

  let years = 0;
  let months = 0;
  let days = 0;
  let totalDaysLived = 0;
  let daysUntilNextBday = 0;

  if (!isNaN(bDate.getTime()) && !isNaN(tDate.getTime()) && tDate >= bDate) {
    const diffTime = tDate.getTime() - bDate.getTime();
    totalDaysLived = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    let y = tDate.getFullYear() - bDate.getFullYear();
    let m = tDate.getMonth() - bDate.getMonth();
    let d = tDate.getDate() - bDate.getDate();

    if (d < 0) {
      m -= 1;
      const prevMonthLastDay = new Date(tDate.getFullYear(), tDate.getMonth(), 0).getDate();
      d += prevMonthLastDay;
    }
    if (m < 0) {
      y -= 1;
      m += 12;
    }

    years = y;
    months = m;
    days = d;

    let nextBday = new Date(tDate.getFullYear(), bDate.getMonth(), bDate.getDate());
    if (nextBday < tDate) {
      nextBday = new Date(tDate.getFullYear() + 1, bDate.getMonth(), bDate.getDate());
    }
    const bdayDiffTime = nextBday.getTime() - tDate.getTime();
    daysUntilNextBday = Math.ceil(bdayDiffTime / (1000 * 60 * 60 * 24));
  }

  const handleReset = () => {
    setBirthDate('2000-01-15');
    setTargetDate(new Date().toISOString().split('T')[0]);
  };

  const handleCopy = () => {
    const text = `Age: ${years} Years, ${months} Months, ${days} Days\nTotal Days Lived: ${totalDaysLived.toLocaleString()} Days\nNext Birthday in: ${daysUntilNextBday} Days`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolLayout
      tool={tool}
      onReset={handleReset}
      instructions={[
        'Select your Date of Birth using the calendar selector.',
        'Choose the reference date (defaults to today).',
        'View your exact chronological age in years, months, and days.',
        'Check the countdown to your next birthday and total elapsed lifespan stats.'
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Input */}
        <div className="lg:col-span-5 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 shadow-subtle space-y-5">
          <h2 className="text-base font-bold text-[#172B3A] dark:text-[#F2F4F7] pb-3 border-b border-[#E9E7DF] dark:border-[#273541]">
            Dates Selection
          </h2>

          <div>
            <label className="block text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] mb-2">
              Date of Birth
            </label>
            <input
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] focus:outline-none focus:ring-1 focus:ring-[#347568] min-h-[44px]"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] mb-2">
              Age as of Date (Reference)
            </label>
            <input
              type="date"
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] focus:outline-none focus:ring-1 focus:ring-[#347568] min-h-[44px]"
            />
          </div>
        </div>

        {/* Results */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 shadow-subtle">
            <div className="flex items-center justify-between pb-3 border-b border-[#E9E7DF] dark:border-[#273541]">
              <span className="text-xs uppercase tracking-wider font-bold text-[#52616B] dark:text-[#94A3B8]">
                Chronological Age
              </span>
              <button
                onClick={handleCopy}
                className="px-2.5 py-1 rounded bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] hover:border-[#347568] text-xs font-medium text-[#172B3A] dark:text-[#F2F4F7] transition-colors flex items-center space-x-1 min-h-[32px]"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#34704F]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-baseline gap-6">
              <div>
                <span className="text-4xl sm:text-5xl font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums">{years}</span>
                <span className="text-sm font-medium text-[#52616B] dark:text-[#94A3B8] ml-1.5">Years</span>
              </div>
              <div>
                <span className="text-3xl sm:text-4xl font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums">{months}</span>
                <span className="text-sm font-medium text-[#52616B] dark:text-[#94A3B8] ml-1.5">Months</span>
              </div>
              <div>
                <span className="text-3xl sm:text-4xl font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums">{days}</span>
                <span className="text-sm font-medium text-[#52616B] dark:text-[#94A3B8] ml-1.5">Days</span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E9E7DF] dark:border-[#273541] flex items-center justify-between text-xs sm:text-sm text-[#52616B] dark:text-[#94A3B8]">
              <span className="flex items-center">
                <Cake className="w-4 h-4 mr-1.5 text-[#A66A22]" />
                Next Birthday:
              </span>
              <span className="font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums">
                {daysUntilNextBday === 0 ? 'Today' : `in ${daysUntilNextBday} Days`}
              </span>
            </div>
          </div>

          {/* Breakdown cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-3.5 text-center shadow-subtle">
              <span className="text-xs text-[#52616B] font-medium">Total Days</span>
              <div className="text-lg font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums mt-0.5">
                {totalDaysLived.toLocaleString()}
              </div>
            </div>

            <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-3.5 text-center shadow-subtle">
              <span className="text-xs text-[#52616B] font-medium">Total Weeks</span>
              <div className="text-lg font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums mt-0.5">
                {Math.floor(totalDaysLived / 7).toLocaleString()}
              </div>
            </div>

            <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-3.5 text-center shadow-subtle col-span-2 sm:col-span-1">
              <span className="text-xs text-[#52616B] font-medium">Total Hours</span>
              <div className="text-lg font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums mt-0.5">
                {(totalDaysLived * 24).toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

import React, { useState } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { Calendar, Cake, Clock, Heart, Copy, Check } from 'lucide-react';

export const AgeCalculator: React.FC = () => {
  const tool = getToolById('age-calculator')!;
  const [birthDate, setBirthDate] = useState<string>('2000-01-15');
  const [targetDate, setTargetDate] = useState<string>(() => new Date().toISOString().split('T')[0]);
  const [copied, setCopied] = useState(false);

  // Calculations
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

    // Next birthday calculation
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
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Input */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-subtle space-y-6">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white pb-3 border-b border-slate-100 dark:border-slate-800">
            Dates
          </h2>

          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Date of Birth
            </label>
            <div className="relative">
              <input
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-base font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Age at Date (Reference)
            </label>
            <div className="relative">
              <input
                type="date"
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-base font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Output Results */}
        <div className="lg:col-span-7 space-y-6">
          {/* Main age card */}
          <div className="bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-white/20">
              <span className="text-xs uppercase tracking-wider font-semibold text-blue-100">
                Exact Chronological Age
              </span>
              <button
                onClick={handleCopy}
                className="px-2.5 py-1 rounded-lg bg-white/20 hover:bg-white/30 text-xs font-medium text-white transition-colors flex items-center space-x-1"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-baseline gap-4">
              <div>
                <span className="text-4xl sm:text-5xl font-black">{years}</span>
                <span className="text-sm sm:text-base font-medium text-blue-100 ml-1.5">Years</span>
              </div>
              <div>
                <span className="text-3xl sm:text-4xl font-extrabold">{months}</span>
                <span className="text-sm font-medium text-blue-100 ml-1.5">Months</span>
              </div>
              <div>
                <span className="text-3xl sm:text-4xl font-extrabold">{days}</span>
                <span className="text-sm font-medium text-blue-100 ml-1.5">Days</span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/20 flex items-center justify-between text-xs sm:text-sm text-blue-100">
              <span className="flex items-center">
                <Cake className="w-4 h-4 mr-1.5 text-amber-300" />
                Next Birthday:
              </span>
              <span className="font-bold text-white">
                {daysUntilNextBday === 0 ? '🎉 Happy Birthday Today!' : `in ${daysUntilNextBday} Days`}
              </span>
            </div>
          </div>

          {/* Detailed summary units */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-4 text-center">
              <span className="text-xs text-slate-400 font-medium">Total Days</span>
              <div className="text-lg font-bold text-slate-900 dark:text-white mt-1">
                {totalDaysLived.toLocaleString()}
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-4 text-center">
              <span className="text-xs text-slate-400 font-medium">Total Weeks</span>
              <div className="text-lg font-bold text-slate-900 dark:text-white mt-1">
                {Math.floor(totalDaysLived / 7).toLocaleString()}
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-4 text-center col-span-2 sm:col-span-1">
              <span className="text-xs text-slate-400 font-medium">Total Hours (approx)</span>
              <div className="text-lg font-bold text-slate-900 dark:text-white mt-1">
                {(totalDaysLived * 24).toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

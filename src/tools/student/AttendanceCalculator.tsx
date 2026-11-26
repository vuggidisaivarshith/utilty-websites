import React, { useState } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { CheckCircle, AlertTriangle, Check, Copy } from 'lucide-react';

export const AttendanceCalculator: React.FC = () => {
  const tool = getToolById('attendance-calculator')!;
  const [totalClasses, setTotalClasses] = useState<number>(60);
  const [attendedClasses, setAttendedClasses] = useState<number>(45);
  const [targetPercentage, setTargetPercentage] = useState<number>(75);
  const [copied, setCopied] = useState(false);

  // Calculations
  const attended = Math.min(attendedClasses, totalClasses);
  const currentPercentage = totalClasses > 0 ? (attended / totalClasses) * 100 : 0;
  const isAboveTarget = currentPercentage >= targetPercentage;

  // If below target: how many more consecutive classes (x) needed?
  // (attended + x) / (total + x) >= target/100
  // (attended + x) >= (target/100) * (total + x)
  // x * (1 - target/100) >= (target/100)*total - attended
  // x = ceil(((target/100) * total - attended) / (1 - target/100))
  let classesToAttend = 0;
  if (!isAboveTarget && targetPercentage < 100) {
    const targetDecimal = targetPercentage / 100;
    classesToAttend = Math.max(0, Math.ceil((targetDecimal * totalClasses - attended) / (1 - targetDecimal)));
  }

  // If above target: how many classes (y) can safely miss?
  // attended / (total + y) >= target/100
  // total + y <= attended / (target/100)
  // y = floor((attended / (target/100)) - total)
  let classesCanBunk = 0;
  if (isAboveTarget && targetPercentage > 0) {
    const targetDecimal = targetPercentage / 100;
    classesCanBunk = Math.max(0, Math.floor((attended / targetDecimal) - totalClasses));
  }

  const handleReset = () => {
    setTotalClasses(60);
    setAttendedClasses(45);
    setTargetPercentage(75);
  };

  const handleCopy = () => {
    const statusText = isAboveTarget
      ? `You can safely miss up to ${classesCanBunk} more classes and stay above ${targetPercentage}%.`
      : `You must attend ${classesToAttend} consecutive classes to reach ${targetPercentage}%.`;
    const text = `Total Classes: ${totalClasses}\nAttended: ${attended}\nCurrent Attendance: ${currentPercentage.toFixed(1)}%\nTarget: ${targetPercentage}%\nResult: ${statusText}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolLayout
      tool={tool}
      onReset={handleReset}
      instructions={[
        'Enter the total number of lectures or classes conducted so far.',
        'Enter how many classes you attended.',
        'Set your college mandatory attendance threshold (default 75%).',
        'Immediately check your current status, shortage warning, or safe bunk limit.'
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Input */}
        <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-subtle space-y-6">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white pb-3 border-b border-slate-100 dark:border-slate-800">
            Attendance Log
          </h2>

          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Total Classes Held
            </label>
            <input
              type="number"
              min="1"
              value={totalClasses}
              onChange={(e) => setTotalClasses(Math.max(1, Number(e.target.value)))}
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-base font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Classes Attended
            </label>
            <input
              type="number"
              min="0"
              max={totalClasses}
              value={attendedClasses}
              onChange={(e) => setAttendedClasses(Math.max(0, Number(e.target.value)))}
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-base font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                Mandatory Attendance Target (%)
              </label>
              <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                {targetPercentage}%
              </span>
            </div>
            <div className="flex items-center space-x-3">
              {[70, 75, 80, 85].map((pct) => (
                <button
                  key={pct}
                  type="button"
                  onClick={() => setTargetPercentage(pct)}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-colors ${
                    targetPercentage === pct
                      ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-700 dark:text-emerald-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {pct}%
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Output Banner */}
        <div className="lg:col-span-6 space-y-6">
          {/* Main Percentage Card */}
          <div className={`rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col justify-between transition-colors ${
            isAboveTarget
              ? 'bg-gradient-to-br from-emerald-600 to-teal-800'
              : 'bg-gradient-to-br from-rose-600 to-amber-700'
          }`}>
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/20">
                <span className="text-xs uppercase tracking-wider font-semibold text-white/90">
                  Current Status
                </span>
                <button
                  onClick={handleCopy}
                  className="px-2.5 py-1 rounded-lg bg-white/20 hover:bg-white/30 text-xs font-medium text-white transition-colors flex items-center space-x-1"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-200" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="mt-6 flex items-baseline justify-between">
                <div>
                  <div className="text-5xl font-black tracking-tight text-white">
                    {currentPercentage.toFixed(1)}%
                  </div>
                  <span className="text-xs text-white/80 mt-1 font-medium block">
                    {attended} attended out of {totalClasses} classes
                  </span>
                </div>
                <div className="p-3 bg-white/10 rounded-2xl">
                  {isAboveTarget ? (
                    <CheckCircle className="w-8 h-8 text-emerald-300" />
                  ) : (
                    <AlertTriangle className="w-8 h-8 text-amber-300" />
                  )}
                </div>
              </div>
            </div>

            {/* Strategic Advice Card */}
            <div className="mt-8 pt-6 border-t border-white/20">
              {isAboveTarget ? (
                <div>
                  <span className="text-xs uppercase tracking-wider text-emerald-200 font-semibold block mb-1">
                    Safe to Miss (Bunk Limit)
                  </span>
                  <div className="text-xl sm:text-2xl font-bold text-white">
                    You can safely miss <span className="underline decoration-white/40">{classesCanBunk}</span> more classes.
                  </div>
                  <p className="text-xs text-white/80 mt-1">
                    You will still maintain at or above your required {targetPercentage}% minimum.
                  </p>
                </div>
              ) : (
                <div>
                  <span className="text-xs uppercase tracking-wider text-rose-200 font-semibold block mb-1">
                    Shortage Alert
                  </span>
                  <div className="text-xl sm:text-2xl font-bold text-white">
                    Attend the next <span className="underline decoration-white/40">{classesToAttend}</span> classes in a row.
                  </div>
                  <p className="text-xs text-white/80 mt-1">
                    This will restore your attendance back to your target {targetPercentage}%.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

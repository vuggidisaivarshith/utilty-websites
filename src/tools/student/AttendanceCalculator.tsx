import React, { useState } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { CheckCircle, AlertTriangle, Check, Copy } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { InlineAlert } from '../../components/ui/Feedback';

export const AttendanceCalculator: React.FC = () => {
  const tool = getToolById('attendance-calculator')!;
  const { showToast } = useToast();
  const [totalClasses, setTotalClasses] = useState<number>(60);
  const [attendedClasses, setAttendedClasses] = useState<number>(45);
  const [targetPercentage, setTargetPercentage] = useState<number>(75);
  const [copied, setCopied] = useState(false);

  const attendanceError =
    totalClasses <= 0
      ? 'Total classes held must be at least 1.'
      : attendedClasses > totalClasses
      ? 'Attended classes cannot exceed total classes held.'
      : targetPercentage <= 0 || targetPercentage >= 100
      ? 'Target percentage must be between 1% and 99%.'
      : null;

  const attended = Math.min(attendedClasses, totalClasses);
  const currentPercentage = totalClasses > 0 ? (attended / totalClasses) * 100 : 0;
  const isAboveTarget = currentPercentage >= targetPercentage;

  let classesToAttend = 0;
  if (!isAboveTarget && targetPercentage < 100) {
    const targetDecimal = targetPercentage / 100;
    classesToAttend = Math.max(0, Math.ceil((targetDecimal * totalClasses - attended) / (1 - targetDecimal)));
  }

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
    showToast('Attendance report copied to clipboard', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolLayout
      tool={tool}
      onReset={handleReset}
      instructions={[
        'Enter the total number of classes or lectures conducted to date.',
        'Enter how many classes you attended.',
        'Select your institution mandatory attendance threshold (default 75%).',
        'Review your current percentage and required attendance or safe absence allowance.'
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Input */}
        <div className="lg:col-span-6 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 shadow-subtle space-y-5">
          <h2 className="text-base font-bold text-[#172B3A] dark:text-[#F2F4F7] pb-3 border-b border-[#E9E7DF] dark:border-[#273541]">
            Attendance Log
          </h2>
          {attendanceError && <InlineAlert type="warning" message={attendanceError} />}

          <div>
            <label className="block text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] mb-2">
              Total Classes Held
            </label>
            <input
              type="number"
              min="1"
              value={totalClasses}
              onChange={(e) => setTotalClasses(Math.max(1, Number(e.target.value)))}
              className="w-full px-3.5 py-2.5 bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg text-base font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums focus:outline-none focus:ring-1 focus:ring-[#347568] min-h-[44px]"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] mb-2">
              Classes Attended
            </label>
            <input
              type="number"
              min="0"
              max={totalClasses}
              value={attendedClasses}
              onChange={(e) => setAttendedClasses(Math.max(0, Number(e.target.value)))}
              className="w-full px-3.5 py-2.5 bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg text-base font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums focus:outline-none focus:ring-1 focus:ring-[#347568] min-h-[44px]"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7]">
                Mandatory Attendance Target (%)
              </label>
              <span className="text-sm font-bold text-[#347568] dark:text-[#479585] tabular-nums">
                {targetPercentage}%
              </span>
            </div>
            <div className="flex items-center space-x-2">
              {[70, 75, 80, 85].map((pct) => (
                <button
                  key={pct}
                  type="button"
                  onClick={() => setTargetPercentage(pct)}
                  className={`flex-1 py-2 rounded-lg text-xs font-bold border transition-colors min-h-[40px] ${
                    targetPercentage === pct
                      ? 'bg-[#EBF2F0] dark:bg-[#182E29] border-[#347568] text-[#347568] dark:text-[#479585]'
                      : 'border-[#E9E7DF] dark:border-[#273541] text-[#52616B]'
                  }`}
                >
                  {pct}%
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Output Panel */}
        <div className="lg:col-span-6 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 shadow-subtle flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#E9E7DF] dark:border-[#273541]">
              <span className="text-xs uppercase tracking-wider font-bold text-[#52616B] dark:text-[#94A3B8]">
                Current Standing
              </span>
              <button
                onClick={handleCopy}
                className="px-2.5 py-1 rounded bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] hover:border-[#347568] text-xs font-medium text-[#172B3A] dark:text-[#F2F4F7] transition-colors flex items-center space-x-1 min-h-[32px]"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#34704F]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="mt-4 p-4 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] flex items-center justify-between">
              <div>
                <span className="text-xs text-[#52616B] font-medium block">Attendance Ratio</span>
                <div className="text-3xl sm:text-4xl font-bold tracking-tight text-[#172B3A] dark:text-[#F2F4F7] tabular-nums mt-0.5">
                  {currentPercentage.toFixed(1)}%
                </div>
                <span className="text-xs text-[#52616B] mt-1 tabular-nums block">
                  {attended} attended out of {totalClasses} classes
                </span>
              </div>
              <div>
                {isAboveTarget ? (
                  <CheckCircle className="w-8 h-8 text-[#34704F]" />
                ) : (
                  <AlertTriangle className="w-8 h-8 text-[#A66A22]" />
                )}
              </div>
            </div>

            {/* Strategic Advice */}
            <div className="mt-6 pt-4 border-t border-[#E9E7DF] dark:border-[#273541]">
              {isAboveTarget ? (
                <div className="space-y-1">
                  <span className="text-xs font-semibold text-[#34704F] uppercase tracking-wider block">
                    Safe Absence Allowance
                  </span>
                  <div className="text-lg font-bold text-[#172B3A] dark:text-[#F2F4F7]">
                    You can safely miss up to <span className="tabular-nums font-mono text-[#347568]">{classesCanBunk}</span> more classes.
                  </div>
                  <p className="text-xs text-[#52616B] dark:text-[#94A3B8]">
                    You will remain at or above your {targetPercentage}% requirement.
                  </p>
                </div>
              ) : (
                <div className="space-y-1">
                  <span className="text-xs font-semibold text-[#A66A22] uppercase tracking-wider block">
                    Shortage Warning
                  </span>
                  <div className="text-lg font-bold text-[#172B3A] dark:text-[#F2F4F7]">
                    You need to attend the next <span className="tabular-nums font-mono text-[#A53D3D]">{classesToAttend}</span> classes consecutively.
                  </div>
                  <p className="text-xs text-[#52616B] dark:text-[#94A3B8]">
                    This will restore your attendance to your required {targetPercentage}%.
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 pt-3 border-t border-[#E9E7DF] dark:border-[#273541] text-[11px] text-[#52616B] text-center">
            Calculations reflect university class bunk and shortage formula rules.
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

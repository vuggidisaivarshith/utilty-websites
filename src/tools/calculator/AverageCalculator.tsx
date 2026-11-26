import React, { useState, useId } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { Copy, Check } from 'lucide-react';

export const AverageCalculator: React.FC = () => {
  const tool = getToolById('average-calculator')!;
  const [input, setInput] = useState<string>('12, 18, 24, 24, 30, 42');
  const [copied, setCopied] = useState(false);
  const inputId = useId();

  const numbers = input
    .split(/[\s,;]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0)
    .map(Number)
    .filter((n) => !isNaN(n) && isFinite(n));

  const count = numbers.length;
  const sum = numbers.reduce((acc, val) => acc + val, 0);
  const mean = count > 0 ? sum / count : 0;

  const sorted = [...numbers].sort((a, b) => a - b);
  let median = 0;
  if (count > 0) {
    const mid = Math.floor(count / 2);
    median = count % 2 !== 0 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
  }

  const min = count > 0 ? sorted[0] : 0;
  const max = count > 0 ? sorted[count - 1] : 0;
  const range = max - min;

  // Mode calculation
  const freqMap = new Map<number, number>();
  let maxFreq = 0;
  for (const n of numbers) {
    const f = (freqMap.get(n) || 0) + 1;
    freqMap.set(n, f);
    if (f > maxFreq) maxFreq = f;
  }
  const modes = maxFreq > 1
    ? Array.from(freqMap.entries()).filter(([, f]) => f === maxFreq).map(([val]) => val)
    : [];

  const handleReset = () => setInput('12, 18, 24, 24, 30, 42');

  const handleCopy = () => {
    const text = `Count: ${count}\nSum: ${sum}\nMean (Average): ${mean.toFixed(4)}\nMedian: ${median}\nMode: ${modes.length ? modes.join(', ') : 'None'}\nRange: ${range} (${min} to ${max})`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolLayout
      tool={tool}
      onReset={handleReset}
      instructions={[
        'Enter or paste your numbers separated by commas, spaces, or new lines.',
        'View the arithmetic mean (average), median, mode, sum, count, and min/max range instantly.'
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 shadow-subtle space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#E9E7DF] dark:border-[#273541]">
            <label htmlFor={inputId} className="text-base font-bold text-[#172B3A] dark:text-[#F2F4F7]">
              Dataset Values
            </label>
            <span className="text-xs font-semibold text-[#52616B] dark:text-[#94A3B8] tabular-nums">
              {count} valid {count === 1 ? 'number' : 'numbers'}
            </span>
          </div>
          <textarea
            id={inputId}
            rows={7}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g. 10, 20, 35, 40"
            className="w-full bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg p-4 text-sm font-mono text-[#172B3A] dark:text-[#F2F4F7] focus:outline-none focus:border-[#347568]"
          />
          <p className="text-xs text-[#52616B] dark:text-[#94A3B8]">
            Accepts comma-separated, space-separated, or line-separated numbers.
          </p>
        </div>

        <div className="lg:col-span-6 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 shadow-subtle flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#E9E7DF] dark:border-[#273541]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#52616B] dark:text-[#94A3B8]">
                Statistical Summary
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
                Arithmetic Mean (Average)
              </span>
              <div className="text-3xl sm:text-4xl font-bold tracking-tight text-[#172B3A] dark:text-[#F2F4F7] tabular-nums mt-1">
                {Number(mean.toFixed(4)).toLocaleString()}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4">
              <div className="p-3 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541]">
                <span className="text-[11px] text-[#52616B] dark:text-[#94A3B8] block">Median</span>
                <span className="text-base font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums">{median}</span>
              </div>
              <div className="p-3 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541]">
                <span className="text-[11px] text-[#52616B] dark:text-[#94A3B8] block">Mode</span>
                <span className="text-base font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums truncate block">
                  {modes.length > 0 ? modes.join(', ') : 'None'}
                </span>
              </div>
              <div className="p-3 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541]">
                <span className="text-[11px] text-[#52616B] dark:text-[#94A3B8] block">Sum</span>
                <span className="text-base font-bold text-[#347568] dark:text-[#479585] tabular-nums">{Number(sum.toFixed(4)).toLocaleString()}</span>
              </div>
              <div className="p-3 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541]">
                <span className="text-[11px] text-[#52616B] dark:text-[#94A3B8] block">Min</span>
                <span className="text-base font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums">{min}</span>
              </div>
              <div className="p-3 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541]">
                <span className="text-[11px] text-[#52616B] dark:text-[#94A3B8] block">Max</span>
                <span className="text-base font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums">{max}</span>
              </div>
              <div className="p-3 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541]">
                <span className="text-[11px] text-[#52616B] dark:text-[#94A3B8] block">Range</span>
                <span className="text-base font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums">{Number(range.toFixed(4))}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

import React, { useState } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { Copy, Check, ArrowRight } from 'lucide-react';

export const PercentageCalculator: React.FC = () => {
  const tool = getToolById('percentage-calculator')!;

  // Calculator 1: What is X% of Y?
  const [p1Rate, setP1Rate] = useState<number>(20);
  const [p1Total, setP1Total] = useState<number>(500);

  // Calculator 2: X is what percent of Y?
  const [p2Part, setP2Part] = useState<number>(45);
  const [p2Total, setP2Total] = useState<number>(150);

  // Calculator 3: Percentage Change from X to Y
  const [p3Initial, setP3Initial] = useState<number>(100);
  const [p3Final, setP3Final] = useState<number>(135);

  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Math
  const res1 = (p1Rate * p1Total) / 100;
  const res2 = p2Total !== 0 ? (p2Part / p2Total) * 100 : 0;
  const res3Change = p3Initial !== 0 ? ((p3Final - p3Initial) / Math.abs(p3Initial)) * 100 : 0;

  const handleReset = () => {
    setP1Rate(20);
    setP1Total(500);
    setP2Part(45);
    setP2Total(150);
    setP3Initial(100);
    setP3Final(135);
  };

  const copyResult = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <ToolLayout
      tool={tool}
      onReset={handleReset}
      instructions={[
        'Use Section 1 to calculate standard percentages (e.g. 20% of 500 = 100).',
        'Use Section 2 to find what percentage a fraction or part represents of a whole.',
        'Use Section 3 to determine percentage growth, increase, or reduction between two numbers.'
      ]}
    >
      <div className="space-y-8">
        {/* Section 1: What is X% of Y? */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-subtle">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              1. What is X% of Y?
            </h2>
            <button
              onClick={() => copyResult(`${p1Rate}% of ${p1Total} = ${res1}`, 'sec1')}
              className="text-xs text-slate-500 hover:text-blue-600 flex items-center space-x-1"
            >
              {copiedKey === 'sec1' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedKey === 'sec1' ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-slate-700 dark:text-slate-300">
            <span>What is</span>
            <div className="relative">
              <input
                type="number"
                value={p1Rate}
                onChange={(e) => setP1Rate(Number(e.target.value))}
                className="w-24 px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <span className="ml-1 text-slate-400">%</span>
            </div>
            <span>of</span>
            <input
              type="number"
              value={p1Total}
              onChange={(e) => setP1Total(Number(e.target.value))}
              className="w-32 px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <ArrowRight className="w-4 h-4 text-slate-400" />
            <div className="px-4 py-2 bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-900 rounded-xl text-blue-700 dark:text-blue-300 font-extrabold text-base">
              {Number(res1.toFixed(4))}
            </div>
          </div>
        </div>

        {/* Section 2: X is what % of Y? */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-subtle">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              2. X is what percentage of Y?
            </h2>
            <button
              onClick={() => copyResult(`${p2Part} is ${res2.toFixed(2)}% of ${p2Total}`, 'sec2')}
              className="text-xs text-slate-500 hover:text-blue-600 flex items-center space-x-1"
            >
              {copiedKey === 'sec2' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedKey === 'sec2' ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-slate-700 dark:text-slate-300">
            <input
              type="number"
              value={p2Part}
              onChange={(e) => setP2Part(Number(e.target.value))}
              className="w-28 px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <span>is what percent of</span>
            <input
              type="number"
              value={p2Total}
              onChange={(e) => setP2Total(Number(e.target.value))}
              className="w-32 px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <ArrowRight className="w-4 h-4 text-slate-400" />
            <div className="px-4 py-2 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900 rounded-xl text-emerald-700 dark:text-emerald-300 font-extrabold text-base">
              {res2.toFixed(2)}%
            </div>
          </div>
        </div>

        {/* Section 3: Percentage Increase / Decrease */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-subtle">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              3. Percentage Increase or Decrease from X to Y
            </h2>
            <button
              onClick={() => copyResult(`Change from ${p3Initial} to ${p3Final} is ${res3Change > 0 ? '+' : ''}${res3Change.toFixed(2)}%`, 'sec3')}
              className="text-xs text-slate-500 hover:text-blue-600 flex items-center space-x-1"
            >
              {copiedKey === 'sec3' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedKey === 'sec3' ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-slate-700 dark:text-slate-300">
            <span>From</span>
            <input
              type="number"
              value={p3Initial}
              onChange={(e) => setP3Initial(Number(e.target.value))}
              className="w-28 px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <span>to</span>
            <input
              type="number"
              value={p3Final}
              onChange={(e) => setP3Final(Number(e.target.value))}
              className="w-28 px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <ArrowRight className="w-4 h-4 text-slate-400" />
            <div className={`px-4 py-2 rounded-xl border font-extrabold text-base ${
              res3Change >= 0
                ? 'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-300'
                : 'bg-rose-50 border-rose-200 text-rose-700 dark:bg-rose-950/40 dark:border-rose-800 dark:text-rose-300'
            }`}>
              {res3Change >= 0 ? `+${res3Change.toFixed(2)}% Increase` : `${res3Change.toFixed(2)}% Decrease`}
            </div>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

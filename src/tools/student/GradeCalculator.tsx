import React, { useState, useId } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { Plus, Trash2, Copy, Check } from 'lucide-react';

interface GradeRow {
  id: string;
  name: string;
  score: number;
  weight: number;
}

export const GradeCalculator: React.FC = () => {
  const tool = getToolById('grade-percentage-calculator')!;
  const [rows, setRows] = useState<GradeRow[]>([
    { id: '1', name: 'Assignments & Labs', score: 88, weight: 30 },
    { id: '2', name: 'Midterm Exam', score: 82, weight: 30 },
    { id: '3', name: 'Quizzes', score: 91, weight: 10 }
  ]);
  const [targetGrade, setTargetGrade] = useState<number>(85);
  const [copied, setCopied] = useState(false);

  const targetId = useId();

  const totalWeight = rows.reduce((sum, r) => sum + r.weight, 0);
  const weightedSum = rows.reduce((sum, r) => sum + r.score * r.weight, 0);
  const currentAverage = totalWeight > 0 ? weightedSum / totalWeight : 0;

  const remainingWeight = Math.max(0, 100 - totalWeight);
  const requiredOnFinal =
    remainingWeight > 0 ? (targetGrade * 100 - weightedSum) / remainingWeight : null;

  const addRow = () => {
    setRows((prev) => [
      ...prev,
      { id: String(Date.now()), name: `Assessment ${prev.length + 1}`, score: 85, weight: 10 }
    ]);
  };

  const updateRow = (id: string, field: keyof GradeRow, value: string | number) => {
    setRows((prev) =>
      prev.map((r) => (r.id === id ? { ...r, [field]: value } : r))
    );
  };

  const removeRow = (id: string) => {
    if (rows.length > 1) {
      setRows((prev) => prev.filter((r) => r.id !== id));
    }
  };

  const handleReset = () => {
    setRows([
      { id: '1', name: 'Assignments & Labs', score: 88, weight: 30 },
      { id: '2', name: 'Midterm Exam', score: 82, weight: 30 },
      { id: '3', name: 'Quizzes', score: 91, weight: 10 }
    ]);
    setTargetGrade(85);
  };

  const handleCopy = () => {
    const text = `Current Weighted Grade: ${currentAverage.toFixed(2)}% (across ${totalWeight}% weight)\n${
      requiredOnFinal !== null
        ? `Score needed on remaining ${remainingWeight}% to achieve ${targetGrade}%: ${requiredOnFinal.toFixed(2)}%`
        : '100% weight accounted for.'
    }`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getLetterGrade = (pct: number) => {
    if (pct >= 90) return 'A';
    if (pct >= 80) return 'B';
    if (pct >= 70) return 'C';
    if (pct >= 60) return 'D';
    return 'F';
  };

  return (
    <ToolLayout
      tool={tool}
      onReset={handleReset}
      instructions={[
        'Enter each graded component (Assignments, Quizzes, Midterms) along with its percentage score and syllabus weight.',
        'View your current weighted average across completed coursework.',
        'Set your desired final course grade to see the exact score needed on your remaining final exam.'
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 shadow-subtle space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-[#E9E7DF] dark:border-[#273541]">
            <h2 className="text-base font-bold text-[#172B3A] dark:text-[#F2F4F7]">Course Assessments</h2>
            <button
              type="button"
              onClick={addRow}
              className="px-3 py-1.5 rounded-lg bg-[#347568] hover:bg-[#295C52] text-white text-xs font-semibold flex items-center space-x-1 transition-colors min-h-[36px]"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Component</span>
            </button>
          </div>

          <div className="space-y-3">
            <div className="grid grid-cols-12 gap-2 text-xs font-semibold text-[#52616B] dark:text-[#94A3B8] px-1">
              <div className="col-span-5">Assessment</div>
              <div className="col-span-3 text-right">Grade (%)</div>
              <div className="col-span-3 text-right">Weight (%)</div>
              <div className="col-span-1"></div>
            </div>

            {rows.map((row) => (
              <div key={row.id} className="grid grid-cols-12 gap-2 items-center">
                <input
                  type="text"
                  value={row.name}
                  onChange={(e) => updateRow(row.id, 'name', e.target.value)}
                  aria-label="Assessment name"
                  className="col-span-5 bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-3 py-2 text-xs sm:text-sm font-medium text-[#172B3A] dark:text-[#F2F4F7] focus:outline-none focus:border-[#347568] min-h-[42px]"
                />
                <input
                  type="number"
                  min="0"
                  max="150"
                  step="0.5"
                  value={row.score}
                  onChange={(e) => updateRow(row.id, 'score', Math.max(0, Number(e.target.value)))}
                  aria-label="Score percentage"
                  className="col-span-3 text-right bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-2.5 py-2 text-xs sm:text-sm font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums focus:outline-none focus:border-[#347568] min-h-[42px]"
                />
                <input
                  type="number"
                  min="0"
                  max="100"
                  step="1"
                  value={row.weight}
                  onChange={(e) => updateRow(row.id, 'weight', Math.max(0, Number(e.target.value)))}
                  aria-label="Weight percentage"
                  className="col-span-3 text-right bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-2.5 py-2 text-xs sm:text-sm font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums focus:outline-none focus:border-[#347568] min-h-[42px]"
                />
                <button
                  type="button"
                  onClick={() => removeRow(row.id)}
                  disabled={rows.length <= 1}
                  aria-label="Remove assessment"
                  className="col-span-1 flex items-center justify-center p-2 text-[#52616B] hover:text-[#A53D3D] disabled:opacity-30"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-[#E9E7DF] dark:border-[#273541] flex items-center justify-between">
            <label htmlFor={targetId} className="text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7]">
              Desired Final Course Grade (%)
            </label>
            <input
              id={targetId}
              type="number"
              min="0"
              max="100"
              value={targetGrade}
              onChange={(e) => setTargetGrade(Math.min(100, Math.max(0, Number(e.target.value))))}
              className="w-24 text-right bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-3 py-1.5 text-sm font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums focus:outline-none focus:border-[#347568]"
            />
          </div>
        </div>

        <div className="lg:col-span-5 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 shadow-subtle flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#E9E7DF] dark:border-[#273541]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#52616B] dark:text-[#94A3B8]">
                Grade Analysis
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
                Current Weighted Average
              </span>
              <div className="flex items-baseline space-x-3 mt-1">
                <span className="text-3xl sm:text-4xl font-bold tracking-tight text-[#172B3A] dark:text-[#F2F4F7] tabular-nums">
                  {currentAverage.toFixed(2)}%
                </span>
                <span className="px-2 py-0.5 rounded bg-[#347568]/10 text-[#347568] text-sm font-bold">
                  Grade {getLetterGrade(currentAverage)}
                </span>
              </div>
              <p className="text-xs text-[#52616B] dark:text-[#94A3B8] mt-1 tabular-nums">
                Based on {totalWeight}% completed syllabus weight
              </p>
            </div>

            {remainingWeight > 0 && requiredOnFinal !== null ? (
              <div className="mt-4 p-4 rounded-lg border border-[#E9E7DF] dark:border-[#273541] bg-white dark:bg-[#1A242D]">
                <span className="text-xs font-semibold text-[#52616B] dark:text-[#94A3B8] block">
                  Required on Remaining {remainingWeight}% (Final Exam)
                </span>
                <div className={`text-2xl font-bold tabular-nums mt-1 ${requiredOnFinal > 100 ? 'text-[#A53D3D]' : 'text-[#347568] dark:text-[#479585]'}`}>
                  {requiredOnFinal <= 0 ? '0.00% (Target Secured)' : `${requiredOnFinal.toFixed(2)}%`}
                </div>
                <p className="text-xs text-[#52616B] dark:text-[#94A3B8] mt-1">
                  {requiredOnFinal > 100
                    ? `Target of ${targetGrade}% exceeds 100% on remaining coursework.`
                    : `Score needed on remaining weight to finish with ${targetGrade}%.`}
                </p>
              </div>
            ) : (
              <div className="mt-4 p-4 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] text-xs text-[#52616B]">
                Total weight is {totalWeight}%. Reduce weights below 100% to calculate required final exam scores.
              </div>
            )}
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

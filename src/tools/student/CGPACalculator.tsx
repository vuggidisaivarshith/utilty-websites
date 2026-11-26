import React, { useState } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { Plus, Trash2, Award, Copy, Check } from 'lucide-react';

interface SemesterRow {
  id: string;
  name: string;
  gpa: number;
  credits: number;
}

export const CGPACalculator: React.FC = () => {
  const tool = getToolById('cgpa-calculator')!;
  const [scale, setScale] = useState<'10' | '4'>('10');
  const [semesters, setSemesters] = useState<SemesterRow[]>([
    { id: '1', name: 'Semester 1', gpa: 8.5, credits: 20 },
    { id: '2', name: 'Semester 2', gpa: 8.8, credits: 22 },
    { id: '3', name: 'Semester 3', gpa: 9.1, credits: 21 },
    { id: '4', name: 'Semester 4', gpa: 8.9, credits: 20 }
  ]);
  const [copied, setCopied] = useState(false);

  // Calculations
  const totalCredits = semesters.reduce((acc, sem) => acc + (Number(sem.credits) || 0), 0);
  const weightedPoints = semesters.reduce((acc, sem) => acc + ((Number(sem.gpa) || 0) * (Number(sem.credits) || 0)), 0);
  const cgpa = totalCredits > 0 ? weightedPoints / totalCredits : 0;
  
  // Percentage formula approx: (CGPA - 0.75) * 10 for 10-scale or CGPA * 9.5
  const percentageEquivalent = scale === '10' ? (cgpa * 9.5) : ((cgpa / 4) * 100);

  const addSemester = () => {
    const nextNum = semesters.length + 1;
    setSemesters([
      ...semesters,
      { id: Date.now().toString(), name: `Semester ${nextNum}`, gpa: scale === '10' ? 8.0 : 3.5, credits: 20 }
    ]);
  };

  const removeSemester = (id: string) => {
    if (semesters.length <= 1) return;
    setSemesters(semesters.filter((s) => s.id !== id));
  };

  const updateSemester = (id: string, field: 'name' | 'gpa' | 'credits', value: string | number) => {
    setSemesters(
      semesters.map((s) => (s.id === id ? { ...s, [field]: value } : s))
    );
  };

  const handleReset = () => {
    setSemesters([
      { id: '1', name: 'Semester 1', gpa: 8.5, credits: 20 },
      { id: '2', name: 'Semester 2', gpa: 8.8, credits: 22 }
    ]);
  };

  const handleCopy = () => {
    const text = `Cumulative CGPA (${scale} Scale): ${cgpa.toFixed(2)}\nTotal Credits: ${totalCredits}\nApprox Percentage: ${percentageEquivalent.toFixed(1)}%`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolLayout
      tool={tool}
      onReset={handleReset}
      instructions={[
        'Select your college/university grading scale (10-point scale or 4-point scale).',
        'Enter each semester or term name, GPA/SGPA earned, and total credits.',
        'Click "Add Semester" to insert more terms.',
        'View your cumulative CGPA and equivalent percentage estimate instantly.'
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Semester Input Table */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-subtle space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Semester Breakdown</h2>
              <p className="text-xs text-slate-500">Configure your terms and credit weightings</p>
            </div>

            {/* Scale toggle */}
            <div className="flex items-center space-x-2 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-semibold">
              <button
                type="button"
                onClick={() => setScale('10')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  scale === '10' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                10.0 Scale
              </button>
              <button
                type="button"
                onClick={() => setScale('4')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  scale === '4' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                4.0 Scale
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="space-y-3">
            <div className="grid grid-cols-12 gap-2 text-xs font-semibold text-slate-400 px-2 uppercase tracking-wider">
              <span className="col-span-5 sm:col-span-5">Semester / Course</span>
              <span className="col-span-3 sm:col-span-3 text-right">GPA / SGPA</span>
              <span className="col-span-3 sm:col-span-3 text-right">Credits</span>
              <span className="col-span-1 text-center"></span>
            </div>

            {semesters.map((sem) => (
              <div
                key={sem.id}
                className="grid grid-cols-12 gap-2 items-center bg-slate-50 dark:bg-slate-800/60 p-2 sm:p-3 rounded-2xl border border-slate-200/60 dark:border-slate-700/60"
              >
                <div className="col-span-5 sm:col-span-5">
                  <input
                    type="text"
                    value={sem.name}
                    onChange={(e) => updateSemester(sem.id, 'name', e.target.value)}
                    className="w-full bg-transparent text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 focus:outline-none"
                    placeholder="Semester Name"
                  />
                </div>

                <div className="col-span-3 sm:col-span-3">
                  <input
                    type="number"
                    min="0"
                    max={scale === '10' ? 10 : 4}
                    step="0.01"
                    value={sem.gpa}
                    onChange={(e) => updateSemester(sem.id, 'gpa', Number(e.target.value))}
                    className="w-full text-right bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-2.5 py-1.5 text-xs sm:text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                </div>

                <div className="col-span-3 sm:col-span-3">
                  <input
                    type="number"
                    min="0"
                    max="100"
                    step="1"
                    value={sem.credits}
                    onChange={(e) => updateSemester(sem.id, 'credits', Number(e.target.value))}
                    className="w-full text-right bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-2.5 py-1.5 text-xs sm:text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                </div>

                <div className="col-span-1 flex justify-center">
                  <button
                    onClick={() => removeSemester(sem.id)}
                    disabled={semesters.length <= 1}
                    className="p-1.5 text-slate-400 hover:text-rose-500 disabled:opacity-30 transition-colors"
                    title="Remove Semester"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={addSemester}
            className="w-full py-3 rounded-2xl border-2 border-dashed border-emerald-300 dark:border-emerald-800/80 text-emerald-600 dark:text-emerald-400 font-semibold text-xs sm:text-sm flex items-center justify-center space-x-2 hover:bg-emerald-50/50 dark:hover:bg-emerald-950/20 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Next Semester</span>
          </button>
        </div>

        {/* CGPA Summary Card */}
        <div className="lg:col-span-4 bg-gradient-to-br from-emerald-600 via-teal-700 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-emerald-500/40">
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-200">
                Academic Performance
              </span>
              <button
                onClick={handleCopy}
                className="px-2.5 py-1 rounded-lg bg-emerald-500/30 hover:bg-emerald-500/50 text-xs font-medium text-white transition-colors flex items-center space-x-1"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="mt-8 text-center">
              <div className="inline-flex p-3 rounded-2xl bg-white/10 mb-3 text-emerald-200">
                <Award className="w-8 h-8" />
              </div>
              <div className="text-5xl font-black tracking-tight text-white">
                {cgpa.toFixed(2)}
              </div>
              <div className="text-xs text-emerald-200 mt-1 font-semibold uppercase tracking-wider">
                Out of {scale}.0 Scale
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-emerald-500/40 space-y-3.5 text-xs sm:text-sm">
              <div className="flex justify-between items-center text-emerald-100">
                <span>Total Accumulated Credits:</span>
                <span className="font-bold text-white">{totalCredits}</span>
              </div>
              <div className="flex justify-between items-center text-emerald-100">
                <span>Completed Semesters:</span>
                <span className="font-bold text-white">{semesters.length}</span>
              </div>
              <div className="flex justify-between items-center text-emerald-100 pt-2 border-t border-emerald-500/30">
                <span>Estimated Percentage:</span>
                <span className="font-bold text-amber-300 text-base">{percentageEquivalent.toFixed(1)}%</span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-emerald-500/30 text-[11px] text-emerald-200/70 text-center">
            Weighted calculation gives accurate university transcript standing.
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

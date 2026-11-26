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

  const totalCredits = semesters.reduce((acc, sem) => acc + (Number(sem.credits) || 0), 0);
  const weightedPoints = semesters.reduce((acc, sem) => acc + ((Number(sem.gpa) || 0) * (Number(sem.credits) || 0)), 0);
  const cgpa = totalCredits > 0 ? weightedPoints / totalCredits : 0;
  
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
        'Select your institution grading scale (10-point scale or 4-point scale).',
        'Enter each semester or term name, GPA/SGPA earned, and total credits.',
        'Click "Add Semester" to include additional terms.',
        'View cumulative CGPA and equivalent percentage estimate instantly.'
      ]}
      assumptions={[
        'Calculations use standard credit-weighted grade points.',
        'Percentage conversion follows standard CBSE/AICTE 9.5 multiplier for 10-point scales.'
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Semester Input Table */}
        <div className="lg:col-span-8 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 shadow-subtle space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#E9E7DF] dark:border-[#273541]">
            <div>
              <h2 className="text-base font-bold text-[#172B3A] dark:text-[#F2F4F7]">Semester Breakdown</h2>
              <p className="text-xs text-[#52616B] dark:text-[#94A3B8]">Configure your terms and credit weightings</p>
            </div>

            {/* Scale toggle */}
            <div className="flex items-center space-x-1 bg-[#F7F6F2] dark:bg-[#121A21] p-1 rounded-lg border border-[#E9E7DF] dark:border-[#273541] text-xs font-semibold">
              <button
                type="button"
                onClick={() => setScale('10')}
                className={`px-3 py-1 rounded transition-colors min-h-[32px] ${
                  scale === '10' ? 'bg-white dark:bg-[#1A242D] text-[#347568] shadow-subtle' : 'text-[#52616B]'
                }`}
              >
                10.0 Scale
              </button>
              <button
                type="button"
                onClick={() => setScale('4')}
                className={`px-3 py-1 rounded transition-colors min-h-[32px] ${
                  scale === '4' ? 'bg-white dark:bg-[#1A242D] text-[#347568] shadow-subtle' : 'text-[#52616B]'
                }`}
              >
                4.0 Scale
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="space-y-2.5">
            <div className="grid grid-cols-12 gap-2 text-xs font-bold text-[#52616B] px-2 uppercase tracking-wider">
              <span className="col-span-5 sm:col-span-5">Semester / Course</span>
              <span className="col-span-3 sm:col-span-3 text-right">GPA</span>
              <span className="col-span-3 sm:col-span-3 text-right">Credits</span>
              <span className="col-span-1 text-center"></span>
            </div>

            {semesters.map((sem) => (
              <div
                key={sem.id}
                className="grid grid-cols-12 gap-2 items-center bg-[#F7F6F2] dark:bg-[#121A21] p-2 sm:p-2.5 rounded-lg border border-[#E9E7DF] dark:border-[#273541]"
              >
                <div className="col-span-5 sm:col-span-5">
                  <input
                    type="text"
                    value={sem.name}
                    onChange={(e) => updateSemester(sem.id, 'name', e.target.value)}
                    className="w-full bg-transparent text-xs sm:text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] focus:outline-none min-h-[36px]"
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
                    className="w-full text-right bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-2.5 py-1 text-xs sm:text-sm font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums focus:outline-none focus:ring-1 focus:ring-[#347568] min-h-[36px]"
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
                    className="w-full text-right bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-2.5 py-1 text-xs sm:text-sm font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums focus:outline-none focus:ring-1 focus:ring-[#347568] min-h-[36px]"
                  />
                </div>

                <div className="col-span-1 flex justify-center">
                  <button
                    onClick={() => removeSemester(sem.id)}
                    disabled={semesters.length <= 1}
                    className="w-8 h-8 flex items-center justify-center text-[#52616B] hover:text-[#A53D3D] disabled:opacity-30 transition-colors"
                    title="Remove Semester"
                    aria-label="Remove Semester"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={addSemester}
            className="w-full py-2.5 rounded-lg border border-dashed border-[#347568]/40 hover:border-[#347568] text-[#347568] dark:text-[#479585] font-semibold text-xs sm:text-sm flex items-center justify-center space-x-1.5 transition-colors min-h-[44px]"
          >
            <Plus className="w-4 h-4" />
            <span>Add Next Semester</span>
          </button>
        </div>

        {/* Summary Card */}
        <div className="lg:col-span-4 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 shadow-subtle flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#E9E7DF] dark:border-[#273541]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#52616B] dark:text-[#94A3B8]">
                Cumulative Standing
              </span>
              <button
                onClick={handleCopy}
                className="px-2.5 py-1 rounded bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] hover:border-[#347568] text-xs font-medium text-[#172B3A] dark:text-[#F2F4F7] transition-colors flex items-center space-x-1 min-h-[32px]"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#34704F]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="mt-6 text-center p-4 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541]">
              <div className="text-4xl font-bold tracking-tight text-[#172B3A] dark:text-[#F2F4F7] tabular-nums">
                {cgpa.toFixed(2)}
              </div>
              <div className="text-xs text-[#52616B] mt-1 font-semibold uppercase tracking-wider">
                Out of {scale}.0 Scale
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E9E7DF] dark:border-[#273541] space-y-2.5 text-xs sm:text-sm">
              <div className="flex justify-between items-center text-[#52616B] dark:text-[#94A3B8]">
                <span>Total Accumulated Credits:</span>
                <span className="font-semibold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums">{totalCredits}</span>
              </div>
              <div className="flex justify-between items-center text-[#52616B] dark:text-[#94A3B8]">
                <span>Completed Terms:</span>
                <span className="font-semibold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums">{semesters.length}</span>
              </div>
              <div className="flex justify-between items-center text-[#172B3A] dark:text-[#F2F4F7] pt-2 border-t border-[#E9E7DF] dark:border-[#273541] font-bold">
                <span>Estimated Percentage:</span>
                <span className="tabular-nums text-base">{percentageEquivalent.toFixed(1)}%</span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-3 border-t border-[#E9E7DF] dark:border-[#273541] text-[11px] text-[#52616B] text-center">
            Weighted calculation gives accurate transcript standing.
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

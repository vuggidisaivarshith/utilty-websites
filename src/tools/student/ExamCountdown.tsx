import React, { useState, useEffect, useId } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { Calendar, Plus, Trash2 } from 'lucide-react';

interface ExamItem {
  id: string;
  name: string;
  date: string;
}

export const ExamCountdown: React.FC = () => {
  const tool = getToolById('exam-countdown')!;
  const defaultFuture = new Date();
  defaultFuture.setDate(defaultFuture.getDate() + 21);
  const defaultDateStr = defaultFuture.toISOString().split('T')[0];

  const [exams, setExams] = useState<ExamItem[]>(() => {
    try {
      const saved = localStorage.getItem('alltoolshub_exams');
      if (saved) return JSON.parse(saved);
    } catch { /* ignore */ }
    return [{ id: '1', name: 'Final Semester Exam', date: defaultDateStr }];
  });

  const [newName, setNewName] = useState('');
  const [newDate, setNewDate] = useState(defaultDateStr);
  const [now, setNow] = useState(Date.now());

  const nameId = useId();
  const dateId = useId();

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('alltoolshub_exams', JSON.stringify(exams));
    } catch { /* ignore */ }
  }, [exams]);

  const addExam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newDate) return;
    setExams((prev) => [
      ...prev,
      { id: String(Date.now()), name: newName.trim(), date: newDate }
    ]);
    setNewName('');
  };

  const removeExam = (id: string) => {
    setExams((prev) => prev.filter((item) => item.id !== id));
  };

  const handleReset = () => {
    setExams([{ id: '1', name: 'Final Semester Exam', date: defaultDateStr }]);
  };

  const getBreakdown = (targetDateStr: string) => {
    const target = new Date(`${targetDateStr}T09:00:00`).getTime();
    const diff = target - now;
    if (diff <= 0) {
      return { passed: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
    }
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    return { passed: false, days, hours, minutes, seconds };
  };

  return (
    <ToolLayout
      tool={tool}
      onReset={handleReset}
      instructions={[
        'Enter your upcoming exam or assignment title and target date.',
        'Click "Add Exam" to track multiple exam dates simultaneously.',
        'Countdowns are saved locally in your browser so you can return anytime.'
      ]}
    >
      <div className="space-y-6">
        {/* Add Exam Form */}
        <form
          onSubmit={addExam}
          className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-5 shadow-subtle grid grid-cols-1 sm:grid-cols-12 gap-4 items-end"
        >
          <div className="sm:col-span-6">
            <label htmlFor={nameId} className="block text-xs font-semibold text-[#52616B] dark:text-[#94A3B8] mb-1.5">
              Exam or Milestone Name
            </label>
            <input
              id={nameId}
              type="text"
              required
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="e.g. Organic Chemistry Midterm"
              className="w-full bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-3.5 py-2.5 text-sm text-[#172B3A] dark:text-[#F2F4F7] focus:outline-none focus:border-[#347568] min-h-[44px]"
            />
          </div>

          <div className="sm:col-span-4">
            <label htmlFor={dateId} className="block text-xs font-semibold text-[#52616B] dark:text-[#94A3B8] mb-1.5">
              Exam Date
            </label>
            <input
              id={dateId}
              type="date"
              required
              value={newDate}
              onChange={(e) => setNewDate(e.target.value)}
              className="w-full bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-3.5 py-2.5 text-sm text-[#172B3A] dark:text-[#F2F4F7] focus:outline-none focus:border-[#347568] min-h-[44px]"
            />
          </div>

          <div className="sm:col-span-2">
            <button
              type="submit"
              className="w-full px-4 py-2.5 rounded-lg bg-[#347568] hover:bg-[#295C52] text-white font-semibold text-sm flex items-center justify-center space-x-1.5 transition-colors min-h-[44px]"
            >
              <Plus className="w-4 h-4" />
              <span>Add</span>
            </button>
          </div>
        </form>

        {/* Active Countdowns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {exams.map((exam) => {
            const b = getBreakdown(exam.date);
            return (
              <div
                key={exam.id}
                className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 shadow-subtle flex flex-col justify-between space-y-5"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-[#172B3A] dark:text-[#F2F4F7]">{exam.name}</h3>
                    <span className="inline-flex items-center text-xs text-[#52616B] dark:text-[#94A3B8] mt-1">
                      <Calendar className="w-3.5 h-3.5 mr-1.5 text-[#347568]" />
                      {new Date(exam.date).toLocaleDateString(undefined, { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                  <button
                    onClick={() => removeExam(exam.id)}
                    aria-label={`Remove ${exam.name}`}
                    className="p-2 rounded-lg text-[#52616B] hover:text-[#A53D3D] hover:bg-[#A53D3D]/10 transition-colors min-h-[36px] min-w-[36px] flex items-center justify-center"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {b.passed ? (
                  <div className="p-4 rounded-lg bg-[#34704F]/10 border border-[#34704F]/30 text-[#34704F] text-sm font-semibold text-center">
                    Exam date has arrived or passed.
                  </div>
                ) : (
                  <div className="grid grid-cols-4 gap-2 text-center">
                    {[
                      { label: 'Days', val: b.days },
                      { label: 'Hours', val: b.hours },
                      { label: 'Mins', val: b.minutes },
                      { label: 'Secs', val: b.seconds }
                    ].map((unit) => (
                      <div key={unit.label} className="p-3 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541]">
                        <div className="text-2xl font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums">
                          {String(unit.val).padStart(2, '0')}
                        </div>
                        <div className="text-[11px] font-semibold text-[#52616B] dark:text-[#94A3B8] uppercase">
                          {unit.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </ToolLayout>
  );
};

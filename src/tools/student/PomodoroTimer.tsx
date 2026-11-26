import React, { useState, useEffect, useRef } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { Play, Pause, RotateCcw, Coffee, BookOpen, Bell } from 'lucide-react';

type TimerMode = 'pomodoro' | 'shortBreak' | 'longBreak';

const TIMER_DURATIONS: Record<TimerMode, number> = {
  pomodoro: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60
};

export const PomodoroTimer: React.FC = () => {
  const tool = getToolById('pomodoro-timer')!;
  const [mode, setMode] = useState<TimerMode>('pomodoro');
  const [timeLeft, setTimeLeft] = useState<number>(TIMER_DURATIONS.pomodoro);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [completedSessions, setCompletedSessions] = useState<number>(0);
  const intervalRef = useRef<number | null>(null);

  // Play Web Audio Chime without external MP3 dependencies
  const playBeep = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, audioCtx.currentTime); // D5
      osc.frequency.setValueAtTime(880, audioCtx.currentTime + 0.15); // A5
      gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.8);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.8);
    } catch {
      // AudioContext fallback
    }
  };

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = window.setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            playBeep();
            if (mode === 'pomodoro') {
              setCompletedSessions((s) => s + 1);
              setMode('shortBreak');
              return TIMER_DURATIONS.shortBreak;
            } else {
              setMode('pomodoro');
              return TIMER_DURATIONS.pomodoro;
            }
          }
          return prev - 1;
        });
      }, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, mode]);

  const switchMode = (newMode: TimerMode) => {
    setIsRunning(false);
    setMode(newMode);
    setTimeLeft(TIMER_DURATIONS[newMode]);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(TIMER_DURATIONS[mode]);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  const progressPercent = ((TIMER_DURATIONS[mode] - timeLeft) / TIMER_DURATIONS[mode]) * 100;

  return (
    <ToolLayout
      tool={tool}
      onReset={handleReset}
      instructions={[
        'Choose "Study (25m)" to begin an uninterrupted focus block.',
        'Click Start to initiate the countdown timer.',
        'When the chime sounds, take a 5-minute or 15-minute restorative break.',
        'Track your completed daily study pomodoro streaks automatically.'
      ]}
    >
      <div className="max-w-2xl mx-auto bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-subtle text-center space-y-8">
        
        {/* Mode Selector */}
        <div className="inline-flex bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl text-xs sm:text-sm font-bold">
          <button
            onClick={() => switchMode('pomodoro')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center space-x-1.5 ${
              mode === 'pomodoro'
                ? 'bg-rose-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Study (25m)</span>
          </button>
          <button
            onClick={() => switchMode('shortBreak')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center space-x-1.5 ${
              mode === 'shortBreak'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            <Coffee className="w-4 h-4" />
            <span>Short Break (5m)</span>
          </button>
          <button
            onClick={() => switchMode('longBreak')}
            className={`px-4 py-2 rounded-xl transition-all flex items-center space-x-1.5 ${
              mode === 'longBreak'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            <Coffee className="w-4 h-4" />
            <span>Long Break (15m)</span>
          </button>
        </div>

        {/* Big Time Display */}
        <div className="relative py-4">
          <div className="text-7xl sm:text-8xl font-black tracking-tight text-slate-900 dark:text-white font-mono">
            {formattedTime}
          </div>
          <div className="w-48 h-2 bg-slate-100 dark:bg-slate-800 rounded-full mx-auto mt-4 overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${
                mode === 'pomodoro' ? 'bg-rose-500' : 'bg-emerald-500'
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Primary Controls */}
        <div className="flex items-center justify-center space-x-4">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className={`px-8 py-4 rounded-2xl text-base font-extrabold text-white flex items-center space-x-2 shadow-lg transition-transform hover:scale-105 active:scale-95 ${
              isRunning ? 'bg-amber-600 shadow-amber-500/20' : 'bg-rose-600 shadow-rose-500/20'
            }`}
          >
            {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current" />}
            <span>{isRunning ? 'Pause' : 'Start Focus'}</span>
          </button>

          <button
            onClick={handleReset}
            className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 transition-colors"
            title="Reset interval"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>

        {/* Sessions Counter */}
        <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-center space-x-6 text-xs sm:text-sm text-slate-500">
          <div>
            Completed Focus Intervals: <strong className="text-slate-900 dark:text-white text-base ml-1">{completedSessions}</strong>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

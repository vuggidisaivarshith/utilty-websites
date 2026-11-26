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
      <div className="max-w-2xl mx-auto bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 sm:p-10 shadow-subtle text-center space-y-8">
        
        {/* Mode Selector */}
        <div className="inline-flex bg-[#F7F6F2] dark:bg-[#121A21] p-1.5 rounded-lg border border-[#E9E7DF] dark:border-[#273541] text-xs sm:text-sm font-semibold">
          <button
            onClick={() => switchMode('pomodoro')}
            className={`px-4 py-2 rounded transition-all flex items-center space-x-1.5 ${
              mode === 'pomodoro'
                ? 'bg-[#347568] text-white shadow-xs'
                : 'text-[#52616B] dark:text-[#94A3B8] hover:text-[#172B3A]'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Study (25m)</span>
          </button>
          <button
            onClick={() => switchMode('shortBreak')}
            className={`px-4 py-2 rounded transition-all flex items-center space-x-1.5 ${
              mode === 'shortBreak'
                ? 'bg-[#34704F] text-white shadow-xs'
                : 'text-[#52616B] dark:text-[#94A3B8] hover:text-[#172B3A]'
            }`}
          >
            <Coffee className="w-4 h-4" />
            <span>Short Break (5m)</span>
          </button>
          <button
            onClick={() => switchMode('longBreak')}
            className={`px-4 py-2 rounded transition-all flex items-center space-x-1.5 ${
              mode === 'longBreak'
                ? 'bg-[#172B3A] dark:bg-[#273541] text-white shadow-xs'
                : 'text-[#52616B] dark:text-[#94A3B8] hover:text-[#172B3A]'
            }`}
          >
            <Coffee className="w-4 h-4" />
            <span>Long Break (15m)</span>
          </button>
        </div>

        {/* Big Time Display */}
        <div className="relative py-4">
          <div className="text-7xl sm:text-8xl font-black tracking-tight text-[#172B3A] dark:text-[#F2F4F7] font-mono tabular-nums">
            {formattedTime}
          </div>
          <div className="w-48 h-2 bg-[#E9E7DF] dark:bg-[#273541] rounded-full mx-auto mt-4 overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${
                mode === 'pomodoro' ? 'bg-[#347568]' : 'bg-[#34704F]'
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Primary Controls */}
        <div className="flex items-center justify-center space-x-4">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className={`px-8 py-3.5 rounded-lg text-sm sm:text-base font-bold text-white flex items-center space-x-2 transition-colors min-h-[44px] ${
              isRunning ? 'bg-[#A66A22] hover:bg-[#A66A22]/90' : 'bg-[#347568] hover:bg-[#295C52]'
            }`}
          >
            {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current" />}
            <span>{isRunning ? 'Pause' : 'Start Focus'}</span>
          </button>

          <button
            onClick={handleReset}
            className="p-3 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] hover:border-[#347568] transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
            title="Reset interval"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>

        {/* Sessions Counter */}
        <div className="pt-6 border-t border-[#E9E7DF] dark:border-[#273541] flex items-center justify-center space-x-6 text-xs sm:text-sm text-[#52616B] dark:text-[#94A3B8]">
          <div>
            Completed Focus Intervals: <strong className="text-[#172B3A] dark:text-[#F2F4F7] text-base ml-1 tabular-nums">{completedSessions}</strong>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

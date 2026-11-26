import React, { useState } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { Delete, RotateCcw, Copy, Check } from 'lucide-react';

export const ScientificCalculator: React.FC = () => {
  const tool = getToolById('scientific-calculator')!;
  const [display, setDisplay] = useState('0');
  const [memory, setMemory] = useState<number>(0);
  const [degMode, setDegMode] = useState<boolean>(true); // true = DEG, false = RAD
  const [copied, setCopied] = useState(false);

  const handleDigit = (digit: string) => {
    setDisplay((prev) => (prev === '0' || prev === 'Error' ? digit : prev + digit));
  };

  const handleOperator = (op: string) => {
    setDisplay((prev) => (prev === 'Error' ? op : prev + op));
  };

  const handleClear = () => setDisplay('0');

  const handleDelete = () => {
    setDisplay((prev) => (prev.length > 1 ? prev.slice(0, -1) : '0'));
  };

  const handleCalculate = () => {
    try {
      // Clean safe math evaluation
      let sanitized = display
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/π/g, 'Math.PI')
        .replace(/e/g, 'Math.E');

      // eslint-disable-next-line no-eval
      const result = Function(`'use strict'; return (${sanitized})`)();
      if (isNaN(result) || !isFinite(result)) {
        setDisplay('Error');
      } else {
        setDisplay(String(Number(result.toFixed(8))));
      }
    } catch {
      setDisplay('Error');
    }
  };

  const handleFunc = (fnName: string) => {
    try {
      const currentVal = parseFloat(display) || 0;
      let res = 0;
      switch (fnName) {
        case 'sin': {
          const angle = degMode ? (currentVal * Math.PI) / 180 : currentVal;
          res = Math.sin(angle);
          break;
        }
        case 'cos': {
          const angle = degMode ? (currentVal * Math.PI) / 180 : currentVal;
          res = Math.cos(angle);
          break;
        }
        case 'tan': {
          const angle = degMode ? (currentVal * Math.PI) / 180 : currentVal;
          res = Math.tan(angle);
          break;
        }
        case 'sqrt':
          res = Math.sqrt(currentVal);
          break;
        case 'cbrt':
          res = Math.cbrt(currentVal);
          break;
        case 'log':
          res = Math.log10(currentVal);
          break;
        case 'ln':
          res = Math.log(currentVal);
          break;
        case 'sq':
          res = currentVal * currentVal;
          break;
        case 'fact': {
          let f = 1;
          for (let i = 2; i <= Math.min(100, Math.floor(currentVal)); i++) f *= i;
          res = f;
          break;
        }
        default:
          res = currentVal;
      }
      setDisplay(String(Number(res.toFixed(8))));
    } catch {
      setDisplay('Error');
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(display);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolLayout
      tool={tool}
      onReset={handleClear}
      instructions={[
        'Use the numeric keys or keyboard to input values and standard operations.',
        'Toggle between Degrees (DEG) and Radians (RAD) for trigonometric functions (sin, cos, tan).',
        'Use advanced scientific functions: square root, logarithms, powers, and mathematical constants (π, e).'
      ]}
    >
      <div className="max-w-md mx-auto bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 shadow-subtle space-y-4">
        
        {/* Top bar with DEG/RAD mode & Copy */}
        <div className="flex items-center justify-between text-xs font-semibold pb-2 border-b border-[#E9E7DF] dark:border-[#273541]">
          <button
            type="button"
            onClick={() => setDegMode(!degMode)}
            className="px-2.5 py-1 rounded bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] hover:border-[#347568] transition-colors"
          >
            {degMode ? 'DEG' : 'RAD'}
          </button>
          <button
            onClick={handleCopy}
            className="text-[#52616B] hover:text-[#347568] dark:text-[#94A3B8] flex items-center space-x-1"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#34704F]" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        {/* Display Screen */}
        <div className="bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] rounded-lg p-5 text-right font-mono text-3xl sm:text-4xl font-bold tracking-tight overflow-x-auto select-all tabular-nums">
          {display}
        </div>

        {/* Scientific & Arithmetic Keypad */}
        <div className="grid grid-cols-5 gap-2 text-xs sm:text-sm font-semibold">
          
          {/* Scientific row 1 */}
          <button onClick={() => handleFunc('sin')} className="p-3 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] hover:bg-[#E9E7DF] transition-colors">sin</button>
          <button onClick={() => handleFunc('cos')} className="p-3 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] hover:bg-[#E9E7DF] transition-colors">cos</button>
          <button onClick={() => handleFunc('tan')} className="p-3 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] hover:bg-[#E9E7DF] transition-colors">tan</button>
          <button onClick={() => handleDigit('π')} className="p-3 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] hover:bg-[#E9E7DF] transition-colors">π</button>
          <button onClick={() => handleDigit('e')} className="p-3 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] hover:bg-[#E9E7DF] transition-colors">e</button>

          {/* Scientific row 2 */}
          <button onClick={() => handleFunc('sqrt')} className="p-3 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] hover:bg-[#E9E7DF] transition-colors">√</button>
          <button onClick={() => handleFunc('sq')} className="p-3 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] hover:bg-[#E9E7DF] transition-colors">x²</button>
          <button onClick={() => handleFunc('log')} className="p-3 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] hover:bg-[#E9E7DF] transition-colors">log</button>
          <button onClick={() => handleFunc('ln')} className="p-3 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] hover:bg-[#E9E7DF] transition-colors">ln</button>
          <button onClick={() => handleFunc('fact')} className="p-3 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] hover:bg-[#E9E7DF] transition-colors">n!</button>

          {/* Standard row 1 */}
          <button onClick={() => handleDigit('(')} className="p-3 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] hover:bg-[#E9E7DF] transition-colors">(</button>
          <button onClick={() => handleDigit(')')} className="p-3 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] hover:bg-[#E9E7DF] transition-colors">)</button>
          <button onClick={handleDelete} className="p-3 rounded-lg bg-[#A53D3D]/10 text-[#A53D3D] hover:bg-[#A53D3D]/20 border border-[#A53D3D]/30 flex items-center justify-center transition-colors"><Delete className="w-4 h-4" /></button>
          <button onClick={handleClear} className="p-3 rounded-lg bg-[#A53D3D]/10 text-[#A53D3D] hover:bg-[#A53D3D]/20 border border-[#A53D3D]/30 font-bold transition-colors">C</button>
          <button onClick={() => handleOperator('÷')} className="p-3 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] text-[#347568] dark:text-[#479585] hover:border-[#347568] text-base font-bold transition-colors">÷</button>

          {/* Keypad numbers */}
          <button onClick={() => handleDigit('7')} className="p-3.5 rounded-lg bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] hover:bg-[#F7F6F2] text-base font-semibold tabular-nums transition-colors">7</button>
          <button onClick={() => handleDigit('8')} className="p-3.5 rounded-lg bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] hover:bg-[#F7F6F2] text-base font-semibold tabular-nums transition-colors">8</button>
          <button onClick={() => handleDigit('9')} className="p-3.5 rounded-lg bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] hover:bg-[#F7F6F2] text-base font-semibold tabular-nums transition-colors">9</button>
          <button onClick={() => handleOperator('×')} className="p-3.5 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] text-[#347568] dark:text-[#479585] hover:border-[#347568] text-base font-bold transition-colors">×</button>
          <button onClick={() => handleOperator('-')} className="p-3.5 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] text-[#347568] dark:text-[#479585] hover:border-[#347568] text-base font-bold transition-colors">-</button>

          <button onClick={() => handleDigit('4')} className="p-3.5 rounded-lg bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] hover:bg-[#F7F6F2] text-base font-semibold tabular-nums transition-colors">4</button>
          <button onClick={() => handleDigit('5')} className="p-3.5 rounded-lg bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] hover:bg-[#F7F6F2] text-base font-semibold tabular-nums transition-colors">5</button>
          <button onClick={() => handleDigit('6')} className="p-3.5 rounded-lg bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] hover:bg-[#F7F6F2] text-base font-semibold tabular-nums transition-colors">6</button>
          <button onClick={() => handleOperator('+')} className="p-3.5 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] text-[#347568] dark:text-[#479585] hover:border-[#347568] text-base font-bold col-span-2 transition-colors">+</button>

          <button onClick={() => handleDigit('1')} className="p-3.5 rounded-lg bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] hover:bg-[#F7F6F2] text-base font-semibold tabular-nums transition-colors">1</button>
          <button onClick={() => handleDigit('2')} className="p-3.5 rounded-lg bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] hover:bg-[#F7F6F2] text-base font-semibold tabular-nums transition-colors">2</button>
          <button onClick={() => handleDigit('3')} className="p-3.5 rounded-lg bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] hover:bg-[#F7F6F2] text-base font-semibold tabular-nums transition-colors">3</button>
          <button onClick={() => handleDigit('0')} className="p-3.5 rounded-lg bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] hover:bg-[#F7F6F2] text-base font-semibold tabular-nums transition-colors">0</button>
          <button onClick={() => handleDigit('.')} className="p-3.5 rounded-lg bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] hover:bg-[#F7F6F2] text-base font-semibold tabular-nums transition-colors">.</button>

          {/* Equal button spanning full width */}
          <button
            onClick={handleCalculate}
            className="p-3.5 rounded-lg bg-[#347568] hover:bg-[#295C52] text-white font-bold text-lg col-span-5 shadow-xs transition-colors"
          >
            =
          </button>
        </div>
      </div>
    </ToolLayout>
  );
};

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
      <div className="max-w-md mx-auto bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
        
        {/* Top bar with DEG/RAD mode & Copy */}
        <div className="flex items-center justify-between text-xs font-semibold pb-2 border-b border-slate-100 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setDegMode(!degMode)}
            className="px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200/60"
          >
            {degMode ? 'DEG' : 'RAD'}
          </button>
          <button
            onClick={handleCopy}
            className="text-slate-400 hover:text-blue-600 flex items-center space-x-1"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        {/* Display Screen */}
        <div className="bg-slate-900 text-white rounded-2xl p-5 text-right font-mono text-3xl sm:text-4xl font-extrabold tracking-tight overflow-x-auto select-all">
          {display}
        </div>

        {/* Scientific & Arithmetic Keypad */}
        <div className="grid grid-cols-5 gap-2 text-xs sm:text-sm font-bold">
          
          {/* Scientific row 1 */}
          <button onClick={() => handleFunc('sin')} className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200">sin</button>
          <button onClick={() => handleFunc('cos')} className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200">cos</button>
          <button onClick={() => handleFunc('tan')} className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200">tan</button>
          <button onClick={() => handleDigit('π')} className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200">π</button>
          <button onClick={() => handleDigit('e')} className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200">e</button>

          {/* Scientific row 2 */}
          <button onClick={() => handleFunc('sqrt')} className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200">√</button>
          <button onClick={() => handleFunc('sq')} className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200">x²</button>
          <button onClick={() => handleFunc('log')} className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200">log</button>
          <button onClick={() => handleFunc('ln')} className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200">ln</button>
          <button onClick={() => handleFunc('fact')} className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200">n!</button>

          {/* Standard row 1 */}
          <button onClick={() => handleDigit('(')} className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200">(</button>
          <button onClick={() => handleDigit(')')} className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200">)</button>
          <button onClick={handleDelete} className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 hover:bg-rose-100 flex items-center justify-center"><Delete className="w-4 h-4" /></button>
          <button onClick={handleClear} className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 hover:bg-rose-100">C</button>
          <button onClick={() => handleOperator('÷')} className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 hover:bg-blue-100 text-base">÷</button>

          {/* Keypad numbers */}
          <button onClick={() => handleDigit('7')} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-slate-900 dark:text-white hover:bg-slate-200 text-base">7</button>
          <button onClick={() => handleDigit('8')} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-slate-900 dark:text-white hover:bg-slate-200 text-base">8</button>
          <button onClick={() => handleDigit('9')} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-slate-900 dark:text-white hover:bg-slate-200 text-base">9</button>
          <button onClick={() => handleOperator('×')} className="p-3.5 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 hover:bg-blue-100 text-base">×</button>
          <button onClick={() => handleOperator('-')} className="p-3.5 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 hover:bg-blue-100 text-base">-</button>

          <button onClick={() => handleDigit('4')} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-slate-900 dark:text-white hover:bg-slate-200 text-base">4</button>
          <button onClick={() => handleDigit('5')} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-slate-900 dark:text-white hover:bg-slate-200 text-base">5</button>
          <button onClick={() => handleDigit('6')} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-slate-900 dark:text-white hover:bg-slate-200 text-base">6</button>
          <button onClick={() => handleOperator('+')} className="p-3.5 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 hover:bg-blue-100 text-base col-span-2">+</button>

          <button onClick={() => handleDigit('1')} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-slate-900 dark:text-white hover:bg-slate-200 text-base">1</button>
          <button onClick={() => handleDigit('2')} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-slate-900 dark:text-white hover:bg-slate-200 text-base">2</button>
          <button onClick={() => handleDigit('3')} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-slate-900 dark:text-white hover:bg-slate-200 text-base">3</button>
          <button onClick={() => handleDigit('0')} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-slate-900 dark:text-white hover:bg-slate-200 text-base">0</button>
          <button onClick={() => handleDigit('.')} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-slate-900 dark:text-white hover:bg-slate-200 text-base">.</button>

          {/* Equal button spanning full width */}
          <button
            onClick={handleCalculate}
            className="p-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-lg col-span-5 shadow-md shadow-blue-500/20"
          >
            =
          </button>
        </div>
      </div>
    </ToolLayout>
  );
};

import React, { useState } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { Copy, Check, Type } from 'lucide-react';

export const CaseConverter: React.FC = () => {
  const tool = getToolById('case-converter')!;
  const [text, setText] = useState<string>('hello world from alltools hub! this is a fast online utility platform.');
  const [copied, setCopied] = useState(false);

  const toUppercase = () => setText(text.toUpperCase());
  const toLowercase = () => setText(text.toLowerCase());
  
  const toTitleCase = () => {
    setText(
      text.replace(
        /\w\S*/g,
        (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
      )
    );
  };

  const toSentenceCase = () => {
    setText(
      text.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, (c) => c.toUpperCase())
    );
  };

  const toCamelCase = () => {
    setText(
      text
        .replace(/[^a-zA-Z0-9 ]/g, '')
        .split(' ')
        .filter(Boolean)
        .map((word, idx) =>
          idx === 0
            ? word.toLowerCase()
            : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
        )
        .join('')
    );
  };

  const toSnakeCase = () => {
    setText(
      text
        .trim()
        .toLowerCase()
        .replace(/[^a-zA-Z0-9]+/g, '_')
        .replace(/^_+|_+$/g, '')
    );
  };

  const toKebabCase = () => {
    setText(
      text
        .trim()
        .toLowerCase()
        .replace(/[^a-zA-Z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
    );
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setText('hello world from alltools hub!');
  };

  return (
    <ToolLayout
      tool={tool}
      onReset={handleReset}
      instructions={[
        'Type or paste your text into the editor area below.',
        'Click any conversion button to instantly transform your text.',
        'Use "Copy to Clipboard" to transfer the formatted string.'
      ]}
    >
      <div className="space-y-6">
        {/* Transformation Action Buttons */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-subtle">
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
            Case Conversions
          </label>
          <div className="flex flex-wrap gap-2.5">
            <button
              onClick={toSentenceCase}
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-amber-500 hover:text-white transition-colors"
            >
              Sentence case
            </button>
            <button
              onClick={toTitleCase}
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-amber-500 hover:text-white transition-colors"
            >
              Title Case
            </button>
            <button
              onClick={toUppercase}
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-amber-500 hover:text-white transition-colors uppercase font-mono"
            >
              UPPERCASE
            </button>
            <button
              onClick={toLowercase}
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-amber-500 hover:text-white transition-colors lowercase font-mono"
            >
              lowercase
            </button>
            <button
              onClick={toCamelCase}
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-amber-500 hover:text-white transition-colors font-mono"
            >
              camelCase
            </button>
            <button
              onClick={toSnakeCase}
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-amber-500 hover:text-white transition-colors font-mono"
            >
              snake_case
            </button>
            <button
              onClick={toKebabCase}
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-amber-500 hover:text-white transition-colors font-mono"
            >
              kebab-case
            </button>
          </div>
        </div>

        {/* Text Area */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-subtle">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 mb-4">
            <span className="text-xs text-slate-400">
              {text.length} characters · {text.trim() ? text.trim().split(/\s+/).length : 0} words
            </span>
            <div className="flex items-center space-x-2">
              <button
                onClick={handleCopy}
                className="px-4 py-1.5 rounded-xl text-xs font-semibold bg-amber-500 text-white hover:bg-amber-600 transition-colors flex items-center space-x-1.5"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Result'}</span>
              </button>
              <button
                onClick={() => setText('')}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40"
              >
                Clear
              </button>
            </div>
          </div>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={10}
            className="w-full bg-slate-50/70 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-4 text-sm sm:text-base text-slate-900 dark:text-white leading-relaxed focus:outline-none focus:ring-2 focus:ring-amber-500"
            placeholder="Type or paste text..."
          />
        </div>
      </div>
    </ToolLayout>
  );
};

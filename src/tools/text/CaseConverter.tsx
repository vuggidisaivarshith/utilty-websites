import React, { useState } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { Copy, Check } from 'lucide-react';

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
        <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-5 shadow-subtle">
          <label className="block text-xs font-bold text-[#52616B] uppercase tracking-wider mb-2.5">
            Available Case Formats
          </label>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={toSentenceCase}
              className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] hover:border-[#347568] hover:text-[#347568] transition-colors min-h-[36px]"
            >
              Sentence case
            </button>
            <button
              onClick={toTitleCase}
              className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] hover:border-[#347568] hover:text-[#347568] transition-colors min-h-[36px]"
            >
              Title Case
            </button>
            <button
              onClick={toUppercase}
              className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] hover:border-[#347568] hover:text-[#347568] transition-colors font-mono min-h-[36px]"
            >
              UPPERCASE
            </button>
            <button
              onClick={toLowercase}
              className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] hover:border-[#347568] hover:text-[#347568] transition-colors font-mono min-h-[36px]"
            >
              lowercase
            </button>
            <button
              onClick={toCamelCase}
              className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] hover:border-[#347568] hover:text-[#347568] transition-colors font-mono min-h-[36px]"
            >
              camelCase
            </button>
            <button
              onClick={toSnakeCase}
              className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] hover:border-[#347568] hover:text-[#347568] transition-colors font-mono min-h-[36px]"
            >
              snake_case
            </button>
            <button
              onClick={toKebabCase}
              className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] hover:border-[#347568] hover:text-[#347568] transition-colors font-mono min-h-[36px]"
            >
              kebab-case
            </button>
          </div>
        </div>

        {/* Text Area */}
        <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 shadow-subtle">
          <div className="flex items-center justify-between pb-3 border-b border-[#E9E7DF] dark:border-[#273541] mb-4">
            <span className="text-xs text-[#52616B] tabular-nums">
              {text.length} characters · {text.trim() ? text.trim().split(/\s+/).length : 0} words
            </span>
            <div className="flex items-center space-x-2">
              <button
                onClick={handleCopy}
                className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#347568] text-white hover:bg-[#295C52] transition-colors flex items-center space-x-1.5 min-h-[34px]"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Result'}</span>
              </button>
              <button
                onClick={() => setText('')}
                className="px-3 py-1.5 rounded text-xs font-semibold text-[#A53D3D] hover:bg-[#F7F6F2] transition-colors min-h-[34px]"
              >
                Clear
              </button>
            </div>
          </div>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={10}
            className="w-full bg-[#F7F6F2]/70 dark:bg-[#121A21]/70 border border-[#E9E7DF] dark:border-[#273541] rounded-lg p-4 text-sm text-[#172B3A] dark:text-[#F2F4F7] leading-relaxed focus:outline-none focus:ring-1 focus:ring-[#347568]"
            placeholder="Type or paste text..."
          />
        </div>
      </div>
    </ToolLayout>
  );
};

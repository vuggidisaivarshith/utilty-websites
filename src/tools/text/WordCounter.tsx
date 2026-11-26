import React, { useState } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { Copy, Check, RotateCcw, Clock, Volume2, AlignLeft, Hash } from 'lucide-react';

export const WordCounter: React.FC = () => {
  const tool = getToolById('word-counter')!;
  const [text, setText] = useState<string>(
    'The quick brown fox jumps over the lazy dog. ALLTOOLS HUB provides lightning-fast browser-side utility tools for people worldwide with complete privacy and zero mandatory signups.'
  );
  const [copied, setCopied] = useState(false);

  // Metrics
  const charCountWithSpaces = text.length;
  const charCountWithoutSpaces = text.replace(/\s+/g, '').length;
  
  // Word count with Unicode support
  const wordsArray = text.trim() ? text.trim().split(/\s+/) : [];
  const wordCount = wordsArray.length;

  // Sentences
  const sentenceCount = text.trim()
    ? (text.match(/[^.!?]+[.!?]+(\s|$)/g) || [text]).length
    : 0;

  // Paragraphs
  const paragraphCount = text.trim()
    ? text.split(/\n+/).filter((p) => p.trim().length > 0).length
    : 0;

  // Lines
  const lineCount = text ? text.split(/\r\n|\r|\n/).length : 0;

  // Reading time (approx 225 wpm)
  const readingTimeMinutes = Math.ceil(wordCount / 225);
  // Speaking time (approx 135 wpm)
  const speakingTimeMinutes = Math.ceil(wordCount / 135);

  const handleClear = () => setText('');
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setText('The quick brown fox jumps over the lazy dog.');
  };

  return (
    <ToolLayout
      tool={tool}
      onReset={handleReset}
      instructions={[
        'Type or paste your text directly into the main text editor area.',
        'View live statistics including words, characters, sentences, lines, and paragraphs.',
        'Inspect estimated reading time (for silent readers) and speaking duration (for speeches/presentations).',
        'Use quick action buttons to copy or clear text.'
      ]}
    >
      <div className="space-y-6">
        
        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-4 text-center shadow-xs">
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              Words
            </span>
            <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1">
              {wordCount.toLocaleString()}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-4 text-center shadow-xs">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Characters
            </span>
            <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1">
              {charCountWithSpaces.toLocaleString()}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-4 text-center shadow-xs">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              No Spaces
            </span>
            <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1">
              {charCountWithoutSpaces.toLocaleString()}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-4 text-center shadow-xs">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Sentences
            </span>
            <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1">
              {sentenceCount}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-4 text-center shadow-xs">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Paragraphs
            </span>
            <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1">
              {paragraphCount}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-4 text-center shadow-xs">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Lines
            </span>
            <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1">
              {lineCount}
            </div>
          </div>
        </div>

        {/* Text Area Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-subtle">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 mb-4">
            <div className="flex items-center space-x-4 text-xs text-slate-500">
              <span className="flex items-center">
                <Clock className="w-3.5 h-3.5 mr-1 text-amber-500" />
                Reading Time: ~{readingTimeMinutes} min
              </span>
              <span className="flex items-center">
                <Volume2 className="w-3.5 h-3.5 mr-1 text-blue-500" />
                Speaking Time: ~{speakingTimeMinutes} min
              </span>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={handleCopy}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 transition-colors flex items-center space-x-1"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
              <button
                onClick={handleClear}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
              >
                Clear
              </button>
            </div>
          </div>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={12}
            className="w-full bg-slate-50/70 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-4 text-sm sm:text-base text-slate-900 dark:text-white leading-relaxed focus:outline-none focus:ring-2 focus:ring-amber-500"
            placeholder="Type, write or paste your content here..."
          />
        </div>
      </div>
    </ToolLayout>
  );
};

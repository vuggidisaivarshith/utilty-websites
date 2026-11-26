import React, { useState } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { Copy, Check, Clock, Volume2 } from 'lucide-react';

export const WordCounter: React.FC = () => {
  const tool = getToolById('word-counter')!;
  const [text, setText] = useState<string>(
    'The quick brown fox jumps over the lazy dog. ALLTOOLS HUB provides lightning-fast browser-side utility tools for people worldwide with complete privacy and zero mandatory signups.'
  );
  const [copied, setCopied] = useState(false);

  const charCountWithSpaces = text.length;
  const charCountWithoutSpaces = text.replace(/\s+/g, '').length;
  
  const wordsArray = text.trim() ? text.trim().split(/\s+/) : [];
  const wordCount = wordsArray.length;

  const sentenceCount = text.trim()
    ? (text.match(/[^.!?]+[.!?]+(\s|$)/g) || [text]).length
    : 0;

  const paragraphCount = text.trim()
    ? text.split(/\n+/).filter((p) => p.trim().length > 0).length
    : 0;

  const lineCount = text ? text.split(/\r\n|\r|\n/).length : 0;

  const readingTimeMinutes = Math.ceil(wordCount / 225);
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
        'Type or paste your text directly into the text editor area.',
        'View live statistics including words, characters, sentences, lines, and paragraphs.',
        'Inspect estimated reading time (for silent readers) and speaking duration (for presentations).',
        'Use the copy or clear controls as needed.'
      ]}
      assumptions={[
        'Silent reading speed is estimated at 225 words per minute (standard average adult rate).',
        'Speaking duration is estimated at 135 words per minute (typical conversational keynote speech pace).',
        'Calculations support Unicode, multi-byte characters, and non-Latin alphabets.'
      ]}
    >
      <div className="space-y-6">
        
        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-3.5 text-center shadow-subtle">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#347568] dark:text-[#479585]">
              Words
            </span>
            <div className="text-2xl sm:text-3xl font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums mt-0.5">
              {wordCount.toLocaleString()}
            </div>
          </div>

          <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-3.5 text-center shadow-subtle">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#52616B] dark:text-[#94A3B8]">
              Characters
            </span>
            <div className="text-2xl sm:text-3xl font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums mt-0.5">
              {charCountWithSpaces.toLocaleString()}
            </div>
          </div>

          <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-3.5 text-center shadow-subtle">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#52616B] dark:text-[#94A3B8]">
              No Spaces
            </span>
            <div className="text-2xl sm:text-3xl font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums mt-0.5">
              {charCountWithoutSpaces.toLocaleString()}
            </div>
          </div>

          <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-3.5 text-center shadow-subtle">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#52616B] dark:text-[#94A3B8]">
              Sentences
            </span>
            <div className="text-2xl sm:text-3xl font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums mt-0.5">
              {sentenceCount}
            </div>
          </div>

          <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-3.5 text-center shadow-subtle">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#52616B] dark:text-[#94A3B8]">
              Paragraphs
            </span>
            <div className="text-2xl sm:text-3xl font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums mt-0.5">
              {paragraphCount}
            </div>
          </div>

          <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-3.5 text-center shadow-subtle">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#52616B] dark:text-[#94A3B8]">
              Lines
            </span>
            <div className="text-2xl sm:text-3xl font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums mt-0.5">
              {lineCount}
            </div>
          </div>
        </div>

        {/* Text Area Card */}
        <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 shadow-subtle">
          <div className="flex items-center justify-between pb-3 border-b border-[#E9E7DF] dark:border-[#273541] mb-4">
            <div className="flex items-center space-x-4 text-xs text-[#52616B] dark:text-[#94A3B8]">
              <span className="flex items-center">
                <Clock className="w-3.5 h-3.5 mr-1 text-[#347568]" />
                Reading Time: ~{readingTimeMinutes} min
              </span>
              <span className="flex items-center">
                <Volume2 className="w-3.5 h-3.5 mr-1 text-[#52616B]" />
                Speaking Time: ~{speakingTimeMinutes} min
              </span>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={handleCopy}
                className="px-3 py-1.5 rounded bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] hover:border-[#347568] text-xs font-semibold text-[#172B3A] dark:text-[#F2F4F7] transition-colors flex items-center space-x-1 min-h-[32px]"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#34704F]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
              <button
                onClick={handleClear}
                className="px-3 py-1.5 rounded text-xs font-semibold text-[#A53D3D] hover:bg-[#F7F6F2] transition-colors min-h-[32px]"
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
            placeholder="Type or paste your content here..."
          />
        </div>
      </div>
    </ToolLayout>
  );
};

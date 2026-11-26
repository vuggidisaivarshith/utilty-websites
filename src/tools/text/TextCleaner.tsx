import React, { useState, useId } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { Copy, Check } from 'lucide-react';

export const TextCleaner: React.FC = () => {
  const tool = getToolById('text-cleaner')!;
  const [text, setText] = useState<string>(
    'Apple\nBanana\n  Extra   spaces   here  \nApple\n\nOrange\nBanana'
  );
  const [findStr, setFindStr] = useState('');
  const [replaceStr, setReplaceStr] = useState('');
  const [copied, setCopied] = useState(false);

  const editorId = useId();

  const removeExtraSpaces = () => {
    setText((prev) =>
      prev
        .split('\n')
        .map((line) => line.replace(/[ \t]+/g, ' ').trim())
        .join('\n')
    );
  };

  const removeEmptyLines = () => {
    setText((prev) =>
      prev
        .split('\n')
        .filter((line) => line.trim().length > 0)
        .join('\n')
    );
  };

  const removeDuplicateLines = () => {
    setText((prev) => {
      const seen = new Set<string>();
      return prev
        .split('\n')
        .filter((line) => {
          if (seen.has(line)) return false;
          seen.add(line);
          return true;
        })
        .join('\n');
    });
  };

  const sortLinesAZ = () => {
    setText((prev) => prev.split('\n').sort((a, b) => a.localeCompare(b)).join('\n'));
  };

  const handleFindReplace = () => {
    if (!findStr) return;
    setText((prev) => prev.split(findStr).join(replaceStr));
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setText('Apple\nBanana\n  Extra   spaces   here  \nApple\n\nOrange\nBanana');
    setFindStr('');
    setReplaceStr('');
  };

  const lineCount = text ? text.split('\n').length : 0;

  return (
    <ToolLayout
      tool={tool}
      onReset={handleReset}
      instructions={[
        'Paste your raw text or list into the editor.',
        'Use the quick-clean actions to remove duplicate lines, strip empty lines, normalize extra whitespace, or sort alphabetically.',
        'Optionally use Find & Replace to bulk-substitute text.'
      ]}
    >
      <div className="space-y-6">
        <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-5 shadow-subtle space-y-4">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={removeDuplicateLines}
              className="px-4 py-2 rounded-lg bg-[#347568] hover:bg-[#295C52] text-white text-xs sm:text-sm font-semibold transition-colors min-h-[40px]"
            >
              Remove Duplicate Lines
            </button>
            <button
              type="button"
              onClick={removeExtraSpaces}
              className="px-4 py-2 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] hover:border-[#347568] text-[#172B3A] dark:text-[#F2F4F7] text-xs sm:text-sm font-semibold transition-colors min-h-[40px]"
            >
              Trim & Fix Spaces
            </button>
            <button
              type="button"
              onClick={removeEmptyLines}
              className="px-4 py-2 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] hover:border-[#347568] text-[#172B3A] dark:text-[#F2F4F7] text-xs sm:text-sm font-semibold transition-colors min-h-[40px]"
            >
              Remove Empty Lines
            </button>
            <button
              type="button"
              onClick={sortLinesAZ}
              className="px-4 py-2 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] hover:border-[#347568] text-[#172B3A] dark:text-[#F2F4F7] text-xs sm:text-sm font-semibold transition-colors min-h-[40px]"
            >
              Sort A–Z
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#E9E7DF] dark:border-[#273541]">
            <input
              type="text"
              value={findStr}
              onChange={(e) => setFindStr(e.target.value)}
              placeholder="Find text..."
              aria-label="Find text"
              className="flex-1 min-w-[140px] bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-3 py-2 text-xs sm:text-sm text-[#172B3A] dark:text-[#F2F4F7] focus:outline-none focus:border-[#347568] min-h-[40px]"
            />
            <input
              type="text"
              value={replaceStr}
              onChange={(e) => setReplaceStr(e.target.value)}
              placeholder="Replace with..."
              aria-label="Replace with"
              className="flex-1 min-w-[140px] bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-3 py-2 text-xs sm:text-sm text-[#172B3A] dark:text-[#F2F4F7] focus:outline-none focus:border-[#347568] min-h-[40px]"
            />
            <button
              type="button"
              onClick={handleFindReplace}
              className="px-4 py-2 rounded-lg bg-[#172B3A] hover:bg-[#172B3A]/90 text-white text-xs sm:text-sm font-semibold min-h-[40px]"
            >
              Replace All
            </button>
          </div>
        </div>

        <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-5 shadow-subtle space-y-3">
          <div className="flex items-center justify-between">
            <label htmlFor={editorId} className="text-xs font-bold uppercase tracking-wider text-[#52616B] dark:text-[#94A3B8]">
              Text Workspace ({lineCount} lines)
            </label>
            <button
              type="button"
              onClick={handleCopy}
              className="px-3 py-1 rounded bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] hover:border-[#347568] text-xs font-medium text-[#172B3A] dark:text-[#F2F4F7] flex items-center space-x-1"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#34704F]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
          <textarea
            id={editorId}
            rows={12}
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg p-4 text-sm font-mono text-[#172B3A] dark:text-[#F2F4F7] focus:outline-none focus:border-[#347568]"
          />
        </div>
      </div>
    </ToolLayout>
  );
};

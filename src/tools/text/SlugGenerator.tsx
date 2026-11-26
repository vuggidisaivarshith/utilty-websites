import React, { useState, useId } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { Copy, Check } from 'lucide-react';

export const SlugGenerator: React.FC = () => {
  const tool = getToolById('slug-generator')!;
  const [title, setTitle] = useState('How to Calculate Home Loan EMI in 2026!');
  const [separator, setSeparator] = useState<'-' | '_'>('-');
  const [removeStopWords, setRemoveStopWords] = useState(false);
  const [copied, setCopied] = useState(false);
  const inputId = useId();

  const stopWords = new Set(['a', 'an', 'the', 'and', 'or', 'in', 'on', 'at', 'to', 'for', 'of', 'with']);

  const generateSlug = (text: string) => {
    const cleaned = text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s_-]/g, ' ')
      .trim();

    let words = cleaned.split(/[\s_-]+/).filter(Boolean);
    if (removeStopWords && words.length > 1) {
      words = words.filter((w) => !stopWords.has(w));
    }
    return words.join(separator);
  };

  const slug = generateSlug(title);

  const handleCopy = () => {
    navigator.clipboard.writeText(slug);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setTitle('How to Calculate Home Loan EMI in 2026!');
    setSeparator('-');
    setRemoveStopWords(false);
  };

  return (
    <ToolLayout
      tool={tool}
      onReset={handleReset}
      instructions={[
        'Enter an article headline, product title, or page name.',
        'Choose hyphen (-) or underscore (_) as the word separator.',
        'Optionally remove common English stop words for shorter SEO URLs.'
      ]}
    >
      <div className="max-w-3xl mx-auto bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 sm:p-8 shadow-subtle space-y-6">
        <div>
          <label htmlFor={inputId} className="block text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] mb-2">
            Title or Phrase
          </label>
          <input
            id={inputId}
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter title to convert into a URL slug..."
            className="w-full bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg px-4 py-3 text-sm sm:text-base text-[#172B3A] dark:text-[#F2F4F7] focus:outline-none focus:border-[#347568] min-h-[44px]"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex bg-[#F7F6F2] dark:bg-[#121A21] p-1 rounded-lg border border-[#E9E7DF] dark:border-[#273541] text-xs font-semibold">
            <button
              type="button"
              onClick={() => setSeparator('-')}
              className={`px-3 py-1.5 rounded transition-colors ${separator === '-' ? 'bg-[#347568] text-white' : 'text-[#52616B]'}`}
            >
              Hyphen (-)
            </button>
            <button
              type="button"
              onClick={() => setSeparator('_')}
              className={`px-3 py-1.5 rounded transition-colors ${separator === '_' ? 'bg-[#347568] text-white' : 'text-[#52616B]'}`}
            >
              Underscore (_)
            </button>
          </div>

          <label className="flex items-center space-x-2 text-xs sm:text-sm font-medium text-[#172B3A] dark:text-[#F2F4F7] cursor-pointer">
            <input
              type="checkbox"
              checked={removeStopWords}
              onChange={(e) => setRemoveStopWords(e.target.checked)}
              className="w-4 h-4 accent-[#347568]"
            />
            <span>Remove stop words (a, the, in, of...)</span>
          </label>
        </div>

        <div className="p-4 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] flex items-center justify-between gap-4">
          <div className="overflow-x-auto">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#52616B] block mb-1">
              Generated SEO Slug
            </span>
            <code className="text-base sm:text-lg font-bold text-[#347568] dark:text-[#479585] font-mono">
              {slug || 'empty-slug'}
            </code>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="px-4 py-2 rounded-lg bg-[#347568] hover:bg-[#295C52] text-white text-xs sm:text-sm font-semibold flex items-center space-x-1.5 shrink-0 min-h-[40px]"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      </div>
    </ToolLayout>
  );
};

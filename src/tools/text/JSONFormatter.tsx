import React, { useState } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { Copy, Check, CheckCircle2, AlertCircle } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export const JSONFormatter: React.FC = () => {
  const tool = getToolById('json-formatter-validator')!;
  const { showToast } = useToast();
  const [inputJson, setInputJson] = useState<string>(
    JSON.stringify(
      {
        platform: 'ALLTOOLS HUB',
        category: 'developer-tools',
        features: ['100% browser-side', 'zero database', 'secure'],
        version: 2.0,
        published: true
      },
      null,
      2
    )
  );
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const formatJson = (indent: number) => {
    try {
      const parsed = JSON.parse(inputJson);
      setInputJson(JSON.stringify(parsed, null, indent));
      setError(null);
    } catch (err: unknown) {
      setError((err as Error).message);
    }
  };

  const minifyJson = () => {
    try {
      const parsed = JSON.parse(inputJson);
      setInputJson(JSON.stringify(parsed));
      setError(null);
    } catch (err: unknown) {
      setError((err as Error).message);
    }
  };

  const validateJson = () => {
    try {
      JSON.parse(inputJson);
      setError(null);
    } catch (err: unknown) {
      setError((err as Error).message);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(inputJson);
    setCopied(true);
    showToast('JSON copied to clipboard', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setInputJson('{"hello": "world"}');
    setError(null);
  };

  return (
    <ToolLayout
      tool={tool}
      onReset={handleReset}
      instructions={[
        'Paste your JSON payload into the editor below.',
        'Click "Prettify (2 Spaces)" or "Prettify (4 Spaces)" to indent cleanly.',
        'Click "Minify / Compact" to compress JSON into a single line.',
        'Automatic validator checks for syntax errors or invalid trailing commas.'
      ]}
    >
      <div className="space-y-6">
        {/* Action Controls Bar */}
        <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-4 sm:p-5 shadow-subtle flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => formatJson(2)}
              className="px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-[#347568] hover:bg-[#295C52] text-white transition-colors min-h-[44px]"
            >
              Prettify (2 Spaces)
            </button>
            <button
              onClick={() => formatJson(4)}
              className="px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] hover:border-[#347568] transition-colors min-h-[44px]"
            >
              Prettify (4 Spaces)
            </button>
            <button
              onClick={minifyJson}
              className="px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] hover:border-[#347568] transition-colors min-h-[44px]"
            >
              Minify
            </button>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleCopy}
              className="px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] hover:border-[#347568] flex items-center space-x-1.5 transition-colors min-h-[44px]"
            >
              {copied ? <Check className="w-4 h-4 text-[#34704F]" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
            <button
              onClick={() => {
                setInputJson('');
                setError(null);
              }}
              className="px-3 py-2 rounded-lg text-xs font-semibold text-[#A53D3D] hover:bg-[#A53D3D]/10 min-h-[44px] transition-colors"
            >
              Clear
            </button>
          </div>
        </div>

        {/* Status notification */}
        {error ? (
          <div className="p-3.5 rounded-lg bg-[#A53D3D]/10 border border-[#A53D3D]/30 text-[#A53D3D] text-xs sm:text-sm flex items-start space-x-2.5">
            <AlertCircle className="w-5 h-5 flex-shrink-0 text-[#A53D3D]" />
            <div>
              <span className="font-bold">Invalid JSON Syntax: </span>
              <span>{error}</span>
            </div>
          </div>
        ) : (
          <div className="p-3 rounded-lg bg-[#34704F]/10 border border-[#34704F]/30 text-[#34704F] text-xs flex items-center space-x-2 font-semibold">
            <CheckCircle2 className="w-4 h-4 text-[#34704F]" />
            <span>Valid JSON Syntax</span>
          </div>
        )}

        {/* Code Editor */}
        <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-4 sm:p-5 shadow-subtle">
          <textarea
            value={inputJson}
            onChange={(e) => {
              setInputJson(e.target.value);
              try {
                if (e.target.value.trim()) {
                  JSON.parse(e.target.value);
                  setError(null);
                }
              } catch (err: unknown) {
                setError((err as Error).message);
              }
            }}
            rows={16}
            className="w-full bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] text-[#172B3A] dark:text-[#F2F4F7] font-mono text-xs sm:text-sm p-4 rounded-lg focus:outline-none focus:border-[#347568] leading-relaxed"
            placeholder="Paste your JSON here..."
            spellCheck={false}
          />
        </div>
      </div>
    </ToolLayout>
  );
};

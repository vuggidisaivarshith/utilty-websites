import React, { useState } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { Copy, Check, CheckCircle2, AlertCircle } from 'lucide-react';

export const JSONFormatter: React.FC = () => {
  const tool = getToolById('json-formatter-validator')!;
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
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-subtle flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => formatJson(2)}
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-amber-500 text-white hover:bg-amber-600 transition-colors"
            >
              Prettify (2 Spaces)
            </button>
            <button
              onClick={() => formatJson(4)}
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200"
            >
              Prettify (4 Spaces)
            </button>
            <button
              onClick={minifyJson}
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200"
            >
              Minify
            </button>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleCopy}
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 flex items-center space-x-1.5"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
            <button
              onClick={() => {
                setInputJson('');
                setError(null);
              }}
              className="px-3 py-2 rounded-xl text-xs font-semibold text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40"
            >
              Clear
            </button>
          </div>
        </div>

        {/* Status notification */}
        {error ? (
          <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-xs sm:text-sm flex items-start space-x-2.5">
            <AlertCircle className="w-5 h-5 flex-shrink-0 text-rose-500" />
            <div>
              <span className="font-bold">Invalid JSON Syntax: </span>
              <span>{error}</span>
            </div>
          </div>
        ) : (
          <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 text-emerald-700 dark:text-emerald-300 text-xs flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span className="font-semibold">Valid JSON Syntax</span>
          </div>
        )}

        {/* Code Editor */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-4 sm:p-6 shadow-subtle">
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
            className="w-full bg-slate-900 text-emerald-400 font-mono text-xs sm:text-sm p-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber-500 leading-relaxed"
            placeholder="Paste your JSON here..."
            spellCheck={false}
          />
        </div>
      </div>
    </ToolLayout>
  );
};

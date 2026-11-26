import React, { useState } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { Copy, Check, ArrowRightLeft } from 'lucide-react';

export const EncoderDecoder: React.FC = () => {
  const tool = getToolById('url-encoder-decoder')!;
  const [mode, setMode] = useState<'url' | 'base64'>('url');
  const [inputText, setInputText] = useState('https://alltoolshub.com/search?query=best calculators & tools=100%');
  const [outputText, setOutputText] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const encode = () => {
    try {
      if (mode === 'url') {
        setOutputText(encodeURIComponent(inputText));
      } else {
        // Base64 with UTF-8 safety
        const utf8Bytes = new TextEncoder().encode(inputText);
        let binary = '';
        for (let i = 0; i < utf8Bytes.byteLength; i++) {
          binary += String.fromCharCode(utf8Bytes[i]);
        }
        setOutputText(btoa(binary));
      }
      setError(null);
    } catch (err: unknown) {
      setError((err as Error).message);
    }
  };

  const decode = () => {
    try {
      if (mode === 'url') {
        setOutputText(decodeURIComponent(inputText));
      } else {
        const binary = atob(inputText);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) {
          bytes[i] = binary.charCodeAt(i);
        }
        setOutputText(new TextDecoder().decode(bytes));
      }
      setError(null);
    } catch (err: unknown) {
      setError((err as Error).message);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(outputText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setInputText('https://example.com/api?user=john doe&status=active');
    setOutputText('');
    setError(null);
  };

  return (
    <ToolLayout
      tool={tool}
      onReset={handleReset}
      instructions={[
        'Choose between URL Encoding/Decoding and Base64 Encoding/Decoding.',
        'Enter or paste your raw or encoded string into the input box.',
        'Click "Encode" or "Decode" to execute the transformation.',
        'Copy your result immediately.'
      ]}
    >
      <div className="space-y-6">
        {/* Mode Switcher */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-subtle flex items-center justify-between">
          <div className="flex bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl text-xs sm:text-sm font-bold">
            <button
              onClick={() => {
                setMode('url');
                setError(null);
              }}
              className={`px-4 py-2 rounded-xl transition-all ${
                mode === 'url' ? 'bg-amber-500 text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              URL Encoder / Decoder
            </button>
            <button
              onClick={() => {
                setMode('base64');
                setError(null);
              }}
              className={`px-4 py-2 rounded-xl transition-all ${
                mode === 'base64' ? 'bg-amber-500 text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Base64 Encoder / Decoder
            </button>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={encode}
              className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm shadow-sm transition-all"
            >
              Encode
            </button>
            <button
              onClick={decode}
              className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs sm:text-sm shadow-sm transition-all"
            >
              Decode
            </button>
          </div>
        </div>

        {error && (
          <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm">
            {error}
          </div>
        )}

        {/* Input & Output Areas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-subtle space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
              Input String
            </span>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              rows={8}
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 text-xs sm:text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
              placeholder="Paste text to encode or decode..."
            />
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-subtle space-y-3 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Transformed Output
                </span>
                {outputText && (
                  <button
                    onClick={handleCopy}
                    className="text-xs font-semibold text-blue-600 hover:underline flex items-center space-x-1"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                )}
              </div>
              <textarea
                value={outputText}
                readOnly
                rows={8}
                className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 text-xs sm:text-sm font-mono text-slate-800 dark:text-slate-200 focus:outline-none"
                placeholder="Result will appear here..."
              />
            </div>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

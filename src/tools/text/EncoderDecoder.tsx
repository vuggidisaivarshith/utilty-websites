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
        <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-4 sm:p-5 shadow-subtle flex flex-wrap items-center justify-between gap-3">
          <div className="flex bg-[#F7F6F2] dark:bg-[#121A21] p-1 rounded-lg border border-[#E9E7DF] dark:border-[#273541] text-xs sm:text-sm font-semibold">
            <button
              onClick={() => {
                setMode('url');
                setError(null);
              }}
              className={`px-4 py-2 rounded transition-all ${
                mode === 'url' ? 'bg-[#347568] text-white shadow-xs' : 'text-[#52616B] dark:text-[#94A3B8]'
              }`}
            >
              URL Encoder / Decoder
            </button>
            <button
              onClick={() => {
                setMode('base64');
                setError(null);
              }}
              className={`px-4 py-2 rounded transition-all ${
                mode === 'base64' ? 'bg-[#347568] text-white shadow-xs' : 'text-[#52616B] dark:text-[#94A3B8]'
              }`}
            >
              Base64 Encoder / Decoder
            </button>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={encode}
              className="px-5 py-2 rounded-lg bg-[#347568] hover:bg-[#295C52] text-white font-bold text-xs sm:text-sm transition-colors min-h-[44px]"
            >
              Encode
            </button>
            <button
              onClick={decode}
              className="px-5 py-2 rounded-lg bg-[#172B3A] dark:bg-[#273541] hover:bg-[#172B3A]/90 text-white font-bold text-xs sm:text-sm transition-colors min-h-[44px]"
            >
              Decode
            </button>
          </div>
        </div>

        {error && (
          <div className="p-3.5 rounded-lg bg-[#A53D3D]/10 border border-[#A53D3D]/30 text-[#A53D3D] text-xs sm:text-sm">
            {error}
          </div>
        )}

        {/* Input & Output Areas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-5 shadow-subtle space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#52616B] dark:text-[#94A3B8] block">
              Input String
            </span>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              rows={8}
              className="w-full bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg p-3.5 text-xs sm:text-sm font-mono text-[#172B3A] dark:text-[#F2F4F7] focus:outline-none focus:border-[#347568]"
              placeholder="Paste text to encode or decode..."
            />
          </div>

          <div className="bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-5 shadow-subtle space-y-3 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#52616B] dark:text-[#94A3B8]">
                  Transformed Output
                </span>
                {outputText && (
                  <button
                    onClick={handleCopy}
                    className="text-xs font-semibold text-[#347568] hover:underline flex items-center space-x-1"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-[#34704F]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                )}
              </div>
              <textarea
                value={outputText}
                readOnly
                rows={8}
                className="w-full bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] rounded-lg p-3.5 text-xs sm:text-sm font-mono text-[#172B3A] dark:text-[#F2F4F7] focus:outline-none"
                placeholder="Result will appear here..."
              />
            </div>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

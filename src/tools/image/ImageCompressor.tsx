import React, { useState, useRef } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { Upload, Download, Shield, Check, Image as ImageIcon } from 'lucide-react';

export const ImageCompressor: React.FC = () => {
  const tool = getToolById('image-compressor')!;
  const [quality, setQuality] = useState<number>(80);
  const [targetFormat, setTargetFormat] = useState<'image/jpeg' | 'image/png' | 'image/webp'>('image/webp');
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [originalSize, setOriginalSize] = useState<number>(0);
  const [compressedBlob, setCompressedBlob] = useState<Blob | null>(null);
  const [compressedSize, setCompressedSize] = useState<number>(0);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [compressedUrl, setCompressedUrl] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const processCompression = (file: File, q: number, format: string) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.src = reader.result as string;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // If target is JPEG and original had transparency, fill white background
        if (format === 'image/jpeg') {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        ctx.drawImage(img, 0, 0);

        canvas.toBlob(
          (blob) => {
            if (blob) {
              setCompressedBlob(blob);
              setCompressedSize(blob.size);
              setCompressedUrl(URL.createObjectURL(blob));
            }
          },
          format,
          q / 100
        );
      };
    };
    reader.readAsDataURL(file);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setOriginalFile(file);
      setOriginalSize(file.size);
      setPreviewUrl(URL.createObjectURL(file));
      processCompression(file, quality, targetFormat);
    }
  };

  const handleQualityChange = (newQ: number) => {
    setQuality(newQ);
    if (originalFile) {
      processCompression(originalFile, newQ, targetFormat);
    }
  };

  const handleFormatChange = (newF: 'image/jpeg' | 'image/png' | 'image/webp') => {
    setTargetFormat(newF);
    if (originalFile) {
      processCompression(originalFile, quality, newF);
    }
  };

  const handleDownload = () => {
    if (!compressedUrl || !compressedBlob) return;
    const ext = targetFormat === 'image/jpeg' ? 'jpg' : targetFormat === 'image/png' ? 'png' : 'webp';
    const link = document.createElement('a');
    link.href = compressedUrl;
    link.download = `optimized-image.${ext}`;
    link.click();
  };

  const handleReset = () => {
    setOriginalFile(null);
    setPreviewUrl(null);
    setCompressedUrl(null);
    setOriginalSize(0);
    setCompressedSize(0);
    setQuality(80);
    setTargetFormat('image/webp');
  };

  const savingsPercent = originalSize > 0 && compressedSize > 0
    ? Math.max(0, ((originalSize - compressedSize) / originalSize) * 100)
    : 0;

  const formatKB = (bytes: number) => {
    if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    return `${(bytes / 1024).toFixed(1)} KB`;
  };

  return (
    <ToolLayout
      tool={tool}
      onReset={handleReset}
      instructions={[
        'Upload any JPG, PNG, or WebP image from your computer or phone.',
        'Adjust the quality slider to find your preferred balance of compression and visual fidelity.',
        'Choose output format: WebP (best compression), JPG, or PNG.',
        'View the live before/after size reduction and download the optimized image.'
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Controls */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-subtle space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Compression Settings</h2>
            <span className="flex items-center text-xs text-emerald-600 dark:text-emerald-400 font-medium">
              <Shield className="w-3.5 h-3.5 mr-1" /> 100% Private
            </span>
          </div>

          {/* Upload Button */}
          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-full py-6 rounded-2xl border-2 border-dashed border-rose-300 dark:border-rose-900/60 hover:bg-rose-50/50 dark:hover:bg-rose-950/20 text-rose-600 dark:text-rose-400 font-semibold text-sm flex flex-col items-center justify-center space-y-2 transition-colors"
            >
              <Upload className="w-6 h-6" />
              <span>{originalFile ? 'Change Image' : 'Select Image to Compress'}</span>
              <span className="text-[11px] text-slate-400 font-normal">Browser-side compression only</span>
            </button>
          </div>

          {/* Target Format */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Output Format
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleFormatChange('image/webp')}
                className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                  targetFormat === 'image/webp'
                    ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-600 ring-2 ring-rose-500/20'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                }`}
              >
                WebP (Recommended)
              </button>
              <button
                type="button"
                onClick={() => handleFormatChange('image/jpeg')}
                className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                  targetFormat === 'image/jpeg'
                    ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-600 ring-2 ring-rose-500/20'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                }`}
              >
                JPG / JPEG
              </button>
              <button
                type="button"
                onClick={() => handleFormatChange('image/png')}
                className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                  targetFormat === 'image/png'
                    ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-600 ring-2 ring-rose-500/20'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                }`}
              >
                PNG
              </button>
            </div>
          </div>

          {/* Quality Slider */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                Quality: {quality}%
              </label>
              <span className="text-xs text-slate-400">
                {quality > 85 ? 'High Quality' : quality > 60 ? 'Balanced' : 'High Compression'}
              </span>
            </div>
            <input
              type="range"
              min="10"
              max="100"
              step="5"
              value={quality}
              onChange={(e) => handleQualityChange(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-rose-600"
            />
            <div className="flex justify-between text-[11px] text-slate-400 mt-1">
              <span>Small Size</span>
              <span>80% (Recommended)</span>
              <span>Original</span>
            </div>
          </div>
        </div>

        {/* Preview & Savings Panel */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-subtle flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Compression Preview
              </h3>
              {originalSize > 0 && (
                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 border border-emerald-200 dark:border-emerald-800">
                  Save ~{savingsPercent.toFixed(0)}%
                </span>
              )}
            </div>

            {/* Size comparison cards */}
            {originalSize > 0 && (
              <div className="grid grid-cols-2 gap-4 my-6">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 text-center">
                  <span className="text-xs text-slate-400 font-medium">Original Size</span>
                  <div className="text-xl font-bold text-slate-700 dark:text-slate-300 mt-1">
                    {formatKB(originalSize)}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-center">
                  <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold">Optimized Size</span>
                  <div className="text-xl font-black text-emerald-700 dark:text-emerald-300 mt-1">
                    {formatKB(compressedSize)}
                  </div>
                </div>
              </div>
            )}

            {/* Image Preview Box */}
            <div className="min-h-[220px] max-h-[360px] bg-slate-100 dark:bg-slate-950 rounded-2xl p-4 overflow-hidden border border-slate-200 dark:border-slate-800 flex items-center justify-center">
              {compressedUrl ? (
                <img
                  src={compressedUrl}
                  alt="Optimized preview"
                  className="max-h-[320px] max-w-full object-contain rounded-lg shadow-sm"
                />
              ) : (
                <div className="text-center p-8 text-slate-400">
                  <ImageIcon className="w-10 h-10 mx-auto mb-2 text-slate-300 dark:text-slate-700" />
                  <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">No Image Uploaded</p>
                  <p className="text-xs text-slate-400 mt-1">Select an image to view instant compression</p>
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <span className="text-xs text-slate-400">
              Processed directly in your browser with Canvas API
            </span>
            <button
              onClick={handleDownload}
              disabled={!compressedUrl}
              className="px-6 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-40 text-white font-bold text-xs sm:text-sm flex items-center space-x-2 shadow-md shadow-rose-500/20 transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Download Compressed</span>
            </button>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

import React, { useState, useRef } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { Upload, Download, Shield, Image as ImageIcon } from 'lucide-react';

type TargetMime = 'image/png' | 'image/jpeg' | 'image/webp';

export const ImageFormatConverter: React.FC = () => {
  const tool = getToolById('image-format-converter')!;
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [sourceFormat, setSourceFormat] = useState<string>('');
  const [targetMime, setTargetMime] = useState<TargetMime>('image/png');
  const [bgColor, setBgColor] = useState<string>('#ffffff');
  const [outputUrl, setOutputUrl] = useState<string | null>(null);
  const [outputSize, setOutputSize] = useState<number>(0);
  const [dimensions, setDimensions] = useState<{ w: number; h: number } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const convertFile = (file: File, mime: TargetMime, fillHex: string) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.src = reader.result as string;
      img.onload = () => {
        setDimensions({ w: img.width, h: img.height });
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        if (mime === 'image/jpeg') {
          ctx.fillStyle = fillHex;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        ctx.drawImage(img, 0, 0);
        canvas.toBlob(
          (blob) => {
            if (blob) {
              setOutputSize(blob.size);
              setOutputUrl(URL.createObjectURL(blob));
            }
          },
          mime,
          0.92
        );
      };
    };
    reader.readAsDataURL(file);
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSourceFile(file);
    setSourceFormat(file.type || 'image');
    convertFile(file, targetMime, bgColor);
  };

  const handleTargetChange = (mime: TargetMime) => {
    setTargetMime(mime);
    if (sourceFile) convertFile(sourceFile, mime, bgColor);
  };

  const handleBgChange = (hex: string) => {
    setBgColor(hex);
    if (sourceFile && targetMime === 'image/jpeg') convertFile(sourceFile, targetMime, hex);
  };

  const handleDownload = () => {
    if (!outputUrl) return;
    const ext = targetMime === 'image/png' ? 'png' : targetMime === 'image/jpeg' ? 'jpg' : 'webp';
    const baseName = sourceFile ? sourceFile.name.replace(/\.[^.]+$/, '') : 'converted';
    const a = document.createElement('a');
    a.href = outputUrl;
    a.download = `${baseName}.${ext}`;
    a.click();
  };

  const handleReset = () => {
    setSourceFile(null);
    setOutputUrl(null);
    setOutputSize(0);
    setDimensions(null);
    setTargetMime('image/png');
  };

  const formatSize = (bytes: number) =>
    bytes >= 1024 * 1024 ? `${(bytes / (1024 * 1024)).toFixed(2)} MB` : `${(bytes / 1024).toFixed(1)} KB`;

  return (
    <ToolLayout
      tool={tool}
      onReset={handleReset}
      instructions={[
        'Select any JPG, PNG, WebP, or GIF image from your device.',
        'Choose the desired output format: PNG (lossless, supports transparency), JPG (universal compatibility), or WebP (modern web efficiency).',
        'If converting transparent PNGs to JPG, select a background fill color.',
        'Preview the converted output and download immediately.'
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 shadow-subtle space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-[#E9E7DF] dark:border-[#273541]">
            <h2 className="text-base font-bold text-[#172B3A] dark:text-[#F2F4F7]">Format Settings</h2>
            <span className="flex items-center text-xs text-[#34704F] font-medium">
              <Shield className="w-3.5 h-3.5 mr-1" /> Local Browser Only
            </span>
          </div>

          <div>
            <input ref={inputRef} type="file" accept="image/*" onChange={handleUpload} className="hidden" />
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="w-full py-6 rounded-xl border-2 border-dashed border-[#E9E7DF] dark:border-[#273541] hover:border-[#347568] hover:bg-[#F7F6F2] dark:hover:bg-[#121A21] text-[#347568] font-semibold text-sm flex flex-col items-center justify-center space-y-2 transition-colors min-h-[44px]"
            >
              <Upload className="w-6 h-6" />
              <span>{sourceFile ? `Loaded: ${sourceFile.name}` : 'Select Image to Convert'}</span>
              {sourceFormat && <span className="text-xs text-[#52616B]">Source type: {sourceFormat}</span>}
            </button>
          </div>

          <div>
            <span className="block text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] mb-2">
              Convert To
            </span>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { mime: 'image/png', label: 'PNG' },
                  { mime: 'image/jpeg', label: 'JPG / JPEG' },
                  { mime: 'image/webp', label: 'WebP' }
                ] as const
              ).map((opt) => (
                <button
                  key={opt.mime}
                  type="button"
                  onClick={() => handleTargetChange(opt.mime)}
                  className={`py-2.5 rounded-lg text-xs font-bold border transition-all min-h-[42px] ${
                    targetMime === opt.mime
                      ? 'border-[#347568] bg-[#347568]/10 text-[#347568] ring-1 ring-[#347568]'
                      : 'border-[#E9E7DF] dark:border-[#273541] text-[#52616B] dark:text-[#94A3B8]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {targetMime === 'image/jpeg' && (
            <div className="flex items-center justify-between p-3 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541]">
              <span className="text-xs font-semibold text-[#172B3A] dark:text-[#F2F4F7]">
                Transparency Fill (for JPG)
              </span>
              <input
                type="color"
                value={bgColor}
                onChange={(e) => handleBgChange(e.target.value)}
                aria-label="JPG background fill color"
                className="w-8 h-8 rounded cursor-pointer border-0 bg-transparent"
              />
            </div>
          )}
        </div>

        <div className="lg:col-span-7 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 shadow-subtle flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#E9E7DF] dark:border-[#273541]">
              <h3 className="text-base font-bold text-[#172B3A] dark:text-[#F2F4F7]">Converted Preview</h3>
              {dimensions && (
                <span className="text-xs font-semibold text-[#52616B] dark:text-[#94A3B8] tabular-nums">
                  {dimensions.w} × {dimensions.h} px • {formatSize(outputSize)}
                </span>
              )}
            </div>

            <div className="min-h-[240px] max-h-[360px] mt-4 bg-[#F7F6F2] dark:bg-[#121A21] rounded-lg p-4 border border-[#E9E7DF] dark:border-[#273541] flex items-center justify-center">
              {outputUrl ? (
                <img src={outputUrl} alt="Converted preview" className="max-h-[320px] max-w-full object-contain rounded" />
              ) : (
                <div className="text-center p-8 text-[#52616B]">
                  <ImageIcon className="w-10 h-10 mx-auto mb-2 opacity-40" />
                  <p className="text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7]">No Image Loaded</p>
                  <p className="text-xs mt-1">Upload an image to convert formats instantaneously</p>
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#E9E7DF] dark:border-[#273541] flex justify-end">
            <button
              type="button"
              onClick={handleDownload}
              disabled={!outputUrl}
              className="px-6 py-2.5 rounded-lg bg-[#347568] hover:bg-[#295C52] disabled:opacity-40 text-white font-bold text-sm flex items-center space-x-2 transition-colors min-h-[44px]"
            >
              <Download className="w-4 h-4" />
              <span>Download {targetMime.split('/')[1].toUpperCase()}</span>
            </button>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

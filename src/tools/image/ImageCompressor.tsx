import React, { useState, useEffect } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { Download, Shield, Image as ImageIcon } from 'lucide-react';
import { FileUploader } from '../../components/ui/FileUploader';
import { Button } from '../../components/ui/Button';
import { InlineAlert } from '../../components/ui/Feedback';
import { useToast } from '../../context/ToastContext';

export const ImageCompressor: React.FC = () => {
  const tool = getToolById('image-compressor')!;
  const { showToast } = useToast();
  const [quality, setQuality] = useState<number>(80);
  const [targetFormat, setTargetFormat] = useState<'image/jpeg' | 'image/png' | 'image/webp'>('image/webp');
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [originalSize, setOriginalSize] = useState<number>(0);
  const [compressedBlob, setCompressedBlob] = useState<Blob | null>(null);
  const [compressedSize, setCompressedSize] = useState<number>(0);
  const [compressedUrl, setCompressedUrl] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [processError, setProcessError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (compressedUrl) URL.revokeObjectURL(compressedUrl);
    };
  }, [compressedUrl]);

  const processCompression = (file: File, q: number, format: string) => {
    setIsProcessing(true);
    setProcessError(null);
    const reader = new FileReader();
    reader.onerror = () => {
      setIsProcessing(false);
      setProcessError('Unable to read the selected file. Please verify the file is not corrupt.');
      showToast('Unable to read image file', 'error');
    };
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => {
        setIsProcessing(false);
        setProcessError('The selected file could not be decoded as a valid image.');
        showToast('Invalid or corrupt image file', 'error');
      };
      img.src = reader.result as string;
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            setIsProcessing(false);
            setProcessError('Your browser does not support HTML5 Canvas image processing.');
            return;
          }

          if (format === 'image/jpeg') {
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
          }
          ctx.drawImage(img, 0, 0);

          canvas.toBlob(
            (blob) => {
              setIsProcessing(false);
              if (!blob) {
                setProcessError('Canvas compression failed for this format. Try WebP or JPG.');
                return;
              }
              setCompressedBlob(blob);
              setCompressedSize(blob.size);
              setCompressedUrl((prev) => {
                if (prev) URL.revokeObjectURL(prev);
                return URL.createObjectURL(blob);
              });
            },
            format,
            q / 100
          );
        } catch {
          setIsProcessing(false);
          setProcessError('Unexpected browser error while compressing image.');
        }
      };
    };
    reader.readAsDataURL(file);
  };

  const handleFileSelect = (file: File) => {
    setOriginalFile(file);
    setOriginalSize(file.size);
    processCompression(file, quality, targetFormat);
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
    showToast(`Downloaded optimized-image.${ext}`, 'success');
  };

  const handleReset = () => {
    if (compressedUrl) URL.revokeObjectURL(compressedUrl);
    setOriginalFile(null);
    setCompressedUrl(null);
    setCompressedBlob(null);
    setOriginalSize(0);
    setCompressedSize(0);
    setQuality(80);
    setTargetFormat('image/webp');
    setProcessError(null);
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
        <div className="lg:col-span-5 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 sm:p-8 shadow-subtle space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-[#E9E7DF] dark:border-[#273541]">
            <h2 className="text-base font-bold text-[#172B3A] dark:text-[#F2F4F7]">Compression Settings</h2>
            <span className="flex items-center text-xs text-[#34704F] font-medium">
              <Shield className="w-3.5 h-3.5 mr-1" /> 100% Private (Local)
            </span>
          </div>

          {/* Upload Button */}
          <FileUploader
            accept="image/*"
            maxSizeMB={25}
            selectedFile={originalFile}
            onFileSelect={handleFileSelect}
            onClear={handleReset}
            helperText="Supports JPG, PNG, WebP. Browser-side compression only"
          />

          {processError && (
            <InlineAlert
              type="error"
              message={processError}
              onRetry={() => originalFile && processCompression(originalFile, quality, targetFormat)}
            />
          )}

          {/* Target Format */}
          <div>
            <label className="block text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] mb-2">
              Target Output Format
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleFormatChange('image/webp')}
                className={`py-2 rounded-lg text-xs font-bold border transition-all ${
                  targetFormat === 'image/webp'
                    ? 'border-[#347568] bg-[#347568]/10 text-[#347568] ring-1 ring-[#347568]'
                    : 'border-[#E9E7DF] dark:border-[#273541] text-[#52616B] dark:text-[#94A3B8]'
                }`}
              >
                WebP (Recommended)
              </button>
              <button
                type="button"
                onClick={() => handleFormatChange('image/jpeg')}
                className={`py-2 rounded-lg text-xs font-bold border transition-all ${
                  targetFormat === 'image/jpeg'
                    ? 'border-[#347568] bg-[#347568]/10 text-[#347568] ring-1 ring-[#347568]'
                    : 'border-[#E9E7DF] dark:border-[#273541] text-[#52616B] dark:text-[#94A3B8]'
                }`}
              >
                JPG / JPEG
              </button>
              <button
                type="button"
                onClick={() => handleFormatChange('image/png')}
                className={`py-2 rounded-lg text-xs font-bold border transition-all ${
                  targetFormat === 'image/png'
                    ? 'border-[#347568] bg-[#347568]/10 text-[#347568] ring-1 ring-[#347568]'
                    : 'border-[#E9E7DF] dark:border-[#273541] text-[#52616B] dark:text-[#94A3B8]'
                }`}
              >
                PNG
              </button>
            </div>
          </div>

          {/* Quality Slider */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7]">
                Quality: {quality}%
              </label>
              <span className="text-xs text-[#52616B] dark:text-[#94A3B8]">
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
              className="w-full h-2 bg-[#E9E7DF] dark:bg-[#273541] rounded appearance-none cursor-pointer accent-[#347568]"
            />
            <div className="flex justify-between text-[11px] text-[#52616B] dark:text-[#94A3B8] mt-1 tabular-nums">
              <span>Small Size</span>
              <span>80% (Recommended)</span>
              <span>Original</span>
            </div>
          </div>
        </div>

        {/* Preview & Savings Panel */}
        <div className="lg:col-span-7 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 sm:p-8 shadow-subtle flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#E9E7DF] dark:border-[#273541]">
              <h3 className="text-base font-bold text-[#172B3A] dark:text-[#F2F4F7]">
                Compression Preview
              </h3>
              {originalSize > 0 && (
                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#34704F]/10 text-[#34704F] border border-[#34704F]/30 tabular-nums">
                  Save ~{savingsPercent.toFixed(0)}%
                </span>
              )}
            </div>

            {/* Size comparison cards */}
            {originalSize > 0 && (
              <div className="grid grid-cols-2 gap-4 my-6">
                <div className="p-4 rounded-lg bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] text-center">
                  <span className="text-xs text-[#52616B] dark:text-[#94A3B8] font-medium">Original Size</span>
                  <div className="text-xl font-bold text-[#172B3A] dark:text-[#F2F4F7] tabular-nums mt-1">
                    {formatKB(originalSize)}
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-[#34704F]/10 border border-[#34704F]/30 text-center">
                  <span className="text-xs text-[#34704F] font-bold">Optimized Size</span>
                  <div className="text-xl font-bold text-[#34704F] tabular-nums mt-1">
                    {formatKB(compressedSize)}
                  </div>
                </div>
              </div>
            )}

            {/* Image Preview Box */}
            <div className="min-h-[220px] max-h-[360px] bg-[#F7F6F2] dark:bg-[#121A21] rounded-lg p-4 overflow-hidden border border-[#E9E7DF] dark:border-[#273541] flex items-center justify-center">
              {compressedUrl ? (
                <img
                  src={compressedUrl}
                  alt="Optimized preview"
                  className="max-h-[320px] max-w-full object-contain rounded shadow-xs"
                />
              ) : (
                <div className="text-center p-8 text-[#52616B]">
                  <ImageIcon className="w-10 h-10 mx-auto mb-2 text-[#52616B]/40" />
                  <p className="text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7]">No Image Uploaded</p>
                  <p className="text-xs text-[#52616B] dark:text-[#94A3B8] mt-1">Select an image to view instant compression</p>
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#E9E7DF] dark:border-[#273541] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="text-xs text-[#52616B] dark:text-[#94A3B8]">
              Processed locally with HTML5 Canvas API
            </span>
            <Button
              type="button"
              onClick={handleDownload}
              disabled={!compressedUrl}
              isLoading={isProcessing}
              loadingText="Compressing..."
              fullWidthMobile
            >
              <Download className="w-4 h-4" />
              <span>Download Compressed</span>
            </Button>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

import React, { useState, useRef, useEffect } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { Upload, Download, Shield } from 'lucide-react';

interface Preset {
  id: string;
  platform: string;
  name: string;
  width: number;
  height: number;
  aspect: string;
}

const PRESETS: Preset[] = [
  // Instagram
  { id: 'ig-sq', platform: 'Instagram', name: 'Square Post (1:1)', width: 1080, height: 1080, aspect: '1:1' },
  { id: 'ig-port', platform: 'Instagram', name: 'Portrait Post (4:5)', width: 1080, height: 1350, aspect: '4:5' },
  { id: 'ig-story', platform: 'Instagram', name: 'Story / Reel (9:16)', width: 1080, height: 1920, aspect: '9:16' },
  { id: 'ig-dp', platform: 'Instagram', name: 'Profile Picture', width: 320, height: 320, aspect: '1:1' },
  // YouTube
  { id: 'yt-thumb', platform: 'YouTube', name: 'Video Thumbnail', width: 1280, height: 720, aspect: '16:9' },
  { id: 'yt-banner', platform: 'YouTube', name: 'Channel Banner', width: 2560, height: 1440, aspect: '16:9' },
  { id: 'yt-pfp', platform: 'YouTube', name: 'Profile Icon', width: 800, height: 800, aspect: '1:1' },
  // Facebook
  { id: 'fb-post', platform: 'Facebook', name: 'Feed Post', width: 1200, height: 630, aspect: '1.91:1' },
  { id: 'fb-cover', platform: 'Facebook', name: 'Page Cover', width: 820, height: 312, aspect: '2.6:1' },
  // LinkedIn
  { id: 'li-post', platform: 'LinkedIn', name: 'Feed Post', width: 1200, height: 627, aspect: '1.91:1' },
  { id: 'li-banner', platform: 'LinkedIn', name: 'Company Banner', width: 1584, height: 396, aspect: '4:1' },
  // WhatsApp
  { id: 'wa-status', platform: 'WhatsApp', name: 'Status Story', width: 1080, height: 1920, aspect: '9:16' },
  { id: 'wa-pfp', platform: 'WhatsApp', name: 'Profile Picture', width: 500, height: 500, aspect: '1:1' },
  // Twitter / X
  { id: 'x-post', platform: 'X (Twitter)', name: 'Single Image Post', width: 1200, height: 675, aspect: '16:9' },
  { id: 'x-header', platform: 'X (Twitter)', name: 'Header / Banner', width: 1500, height: 500, aspect: '3:1' }
];

export const SocialMediaResizer: React.FC = () => {
  const tool = getToolById('social-media-resizer')!;
  const [selectedPreset, setSelectedPreset] = useState<Preset>(PRESETS[0]);
  const [fitMode, setFitMode] = useState<'cover' | 'contain'>('cover');
  const [bgColor, setBgColor] = useState<string>('#ffffff');
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [originalDimensions, setOriginalDimensions] = useState<{ width: number; height: number } | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!imageSrc || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = imageSrc;
    img.onload = () => {
      canvas.width = selectedPreset.width;
      canvas.height = selectedPreset.height;

      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (fitMode === 'cover') {
        const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
        const w = img.width * scale;
        const h = img.height * scale;
        const x = (canvas.width - w) / 2;
        const y = (canvas.height - h) / 2;
        ctx.drawImage(img, x, y, w, h);
      } else {
        const scale = Math.min(canvas.width / img.width, canvas.height / img.height);
        const w = img.width * scale;
        const h = img.height * scale;
        const x = (canvas.width - w) / 2;
        const y = (canvas.height - h) / 2;
        ctx.drawImage(img, x, y, w, h);
      }
    };
  }, [imageSrc, selectedPreset, fitMode, bgColor]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result as string;
        setImageSrc(result);
        const tempImg = new Image();
        tempImg.src = result;
        tempImg.onload = () => {
          setOriginalDimensions({ width: tempImg.width, height: tempImg.height });
        };
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDownload = () => {
    if (!canvasRef.current) return;
    setIsProcessing(true);
    const link = document.createElement('a');
    link.download = `${selectedPreset.platform.toLowerCase()}-${selectedPreset.id}-${selectedPreset.width}x${selectedPreset.height}.png`;
    link.href = canvasRef.current.toDataURL('image/png', 0.95);
    link.click();
    setTimeout(() => setIsProcessing(false), 500);
  };

  const handleReset = () => {
    setImageSrc(null);
    setOriginalDimensions(null);
    setSelectedPreset(PRESETS[0]);
    setFitMode('cover');
  };

  return (
    <ToolLayout
      tool={tool}
      onReset={handleReset}
      instructions={[
        'Upload your source image (JPG, PNG, WebP) directly from your device.',
        'Select the target social platform preset (Instagram, YouTube, Facebook, WhatsApp, etc.).',
        'Choose "Cover" (crop to fill cleanly) or "Contain" (fit entire photo with background margin).',
        'Download your pixel-perfect high-resolution image with zero server upload.'
      ]}
      assumptions={[
        'All image resizing operations occur purely inside your browser memory via the HTML5 Canvas API.',
        'No source images or processed files are transmitted to or stored on any server.'
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Controls Column */}
        <div className="lg:col-span-5 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 shadow-subtle space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-[#E9E7DF] dark:border-[#273541]">
            <h2 className="text-base font-bold text-[#172B3A] dark:text-[#F2F4F7]">Target Preset</h2>
            <span className="flex items-center text-xs text-[#34704F] font-semibold">
              <Shield className="w-3.5 h-3.5 mr-1" /> 100% Client-Side
            </span>
          </div>

          {/* Upload Button Area */}
          <div>
            <label className="block text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] mb-2">
              Source Image
            </label>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-full py-5 rounded-lg border border-dashed border-[#D5D2C7] hover:border-[#347568] bg-[#F7F6F2] dark:bg-[#121A21] text-[#172B3A] dark:text-[#F2F4F7] font-semibold text-xs sm:text-sm flex flex-col items-center justify-center space-y-1.5 transition-colors min-h-[44px]"
            >
              <Upload className="w-5 h-5 text-[#347568]" />
              <span>{imageSrc ? 'Select a Different Image' : 'Click to Upload Image'}</span>
              <span className="text-[11px] text-[#52616B] font-normal">PNG, JPG, WebP supported</span>
            </button>
            {originalDimensions && (
              <div className="mt-2 text-xs text-[#52616B] text-center tabular-nums">
                Original Size: {originalDimensions.width} × {originalDimensions.height} px
              </div>
            )}
          </div>

          {/* Preset Selector */}
          <div>
            <label className="block text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] mb-2">
              Platform Target Dimensions
            </label>
            <div className="max-h-56 overflow-y-auto space-y-1 border border-[#E9E7DF] dark:border-[#273541] rounded-lg p-2 bg-[#F7F6F2] dark:bg-[#121A21]">
              {PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => setSelectedPreset(preset)}
                  className={`w-full text-left px-2.5 py-2 rounded text-xs flex items-center justify-between transition-colors min-h-[36px] ${
                    selectedPreset.id === preset.id
                      ? 'bg-white dark:bg-[#1A242D] text-[#347568] dark:text-[#479585] font-bold border border-[#E9E7DF] dark:border-[#273541] shadow-subtle'
                      : 'hover:bg-white/60 dark:hover:bg-[#1A242D]/60 text-[#172B3A] dark:text-[#F2F4F7]'
                  }`}
                >
                  <div>
                    <span className="font-semibold">{preset.platform}: </span>
                    <span>{preset.name}</span>
                  </div>
                  <span className="font-mono text-[11px] text-[#52616B] tabular-nums">
                    {preset.width}×{preset.height}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Fit Mode */}
          <div>
            <label className="block text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7] mb-2">
              Fitting Behavior
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setFitMode('cover')}
                className={`py-2 rounded-lg text-xs font-semibold border transition-colors min-h-[38px] ${
                  fitMode === 'cover'
                    ? 'border-[#347568] bg-[#EBF2F0] dark:bg-[#182E29] text-[#347568] dark:text-[#479585]'
                    : 'border-[#E9E7DF] dark:border-[#273541] text-[#52616B]'
                }`}
              >
                Cover (Fill & Crop)
              </button>
              <button
                type="button"
                onClick={() => setFitMode('contain')}
                className={`py-2 rounded-lg text-xs font-semibold border transition-colors min-h-[38px] ${
                  fitMode === 'contain'
                    ? 'border-[#347568] bg-[#EBF2F0] dark:bg-[#182E29] text-[#347568] dark:text-[#479585]'
                    : 'border-[#E9E7DF] dark:border-[#273541] text-[#52616B]'
                }`}
              >
                Contain (Fit Entire)
              </button>
            </div>
          </div>

          {fitMode === 'contain' && (
            <div>
              <label className="block text-xs font-semibold text-[#52616B] mb-1">
                Background Margin Color
              </label>
              <div className="flex items-center space-x-2">
                <input
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="w-8 h-8 rounded border border-[#E9E7DF] cursor-pointer p-0 bg-transparent"
                />
                <input
                  type="text"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="w-24 px-2 py-1 text-xs font-mono border border-[#E9E7DF] dark:border-[#273541] rounded bg-white dark:bg-[#1A242D]"
                />
              </div>
            </div>
          )}
        </div>

        {/* Live Preview & Download */}
        <div className="lg:col-span-7 bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-6 shadow-subtle flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#E9E7DF] dark:border-[#273541]">
              <div>
                <span className="text-xs font-bold text-[#347568] dark:text-[#479585] uppercase tracking-wider">
                  Target Canvas
                </span>
                <h3 className="text-sm font-bold text-[#172B3A] dark:text-[#F2F4F7] mt-0.5">
                  {selectedPreset.platform} – {selectedPreset.name}
                </h3>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold text-[#172B3A] dark:text-[#F2F4F7] font-mono tabular-nums">
                  {selectedPreset.width} × {selectedPreset.height} px
                </span>
                <span className="text-[11px] text-[#52616B] block">
                  Aspect {selectedPreset.aspect}
                </span>
              </div>
            </div>

            {/* Canvas Viewport */}
            <div className="mt-4 flex items-center justify-center min-h-[300px] max-h-[420px] bg-[#F7F6F2] dark:bg-[#121A21] rounded-lg p-4 overflow-hidden border border-[#E9E7DF] dark:border-[#273541] relative">
              {imageSrc ? (
                <canvas
                  ref={canvasRef}
                  className="max-h-[380px] max-w-full object-contain rounded shadow-subtle"
                />
              ) : (
                <div className="text-center p-8 text-[#52616B]">
                  <Upload className="w-8 h-8 mx-auto mb-2 opacity-40 text-[#347568]" />
                  <p className="text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7]">No Image Selected</p>
                  <p className="text-xs text-[#52616B] mt-0.5">Upload a picture on the left to preview the resized result</p>
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#E9E7DF] dark:border-[#273541] flex items-center justify-between">
            <span className="text-xs text-[#52616B]">
              Processed locally with zero quality degradation
            </span>
            <button
              onClick={handleDownload}
              disabled={!imageSrc || isProcessing}
              className="px-5 py-2.5 rounded-lg bg-[#347568] hover:bg-[#295C52] disabled:opacity-40 text-white font-semibold text-xs sm:text-sm flex items-center space-x-1.5 shadow-subtle transition-colors min-h-[40px]"
            >
              <Download className="w-4 h-4" />
              <span>{isProcessing ? 'Exporting...' : 'Download Image'}</span>
            </button>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

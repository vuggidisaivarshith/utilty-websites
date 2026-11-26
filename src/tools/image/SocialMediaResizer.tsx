import React, { useState, useRef, useEffect } from 'react';
import { ToolLayout } from '../../components/layout/ToolLayout';
import { getToolById } from '../../registry/tools';
import { Upload, Download, RefreshCw, Check, Shield } from 'lucide-react';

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

  // Render to canvas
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

      // Fill background
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (fitMode === 'cover') {
        // Crop & fill whole canvas
        const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
        const w = img.width * scale;
        const h = img.height * scale;
        const x = (canvas.width - w) / 2;
        const y = (canvas.height - h) / 2;
        ctx.drawImage(img, x, y, w, h);
      } else {
        // Contain entire image without cropping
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
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Controls Column */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-subtle space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Preset & Fit</h2>
            <span className="flex items-center text-xs text-emerald-600 dark:text-emerald-400 font-medium">
              <Shield className="w-3.5 h-3.5 mr-1" /> Client-Side
            </span>
          </div>

          {/* Upload Button Area */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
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
              className="w-full py-6 rounded-2xl border-2 border-dashed border-rose-300 dark:border-rose-900/60 hover:bg-rose-50/50 dark:hover:bg-rose-950/20 text-rose-600 dark:text-rose-400 font-semibold text-sm flex flex-col items-center justify-center space-y-2 transition-colors"
            >
              <Upload className="w-6 h-6" />
              <span>{imageSrc ? 'Change Selected Image' : 'Click to Upload Image'}</span>
              <span className="text-[11px] text-slate-400 font-normal">PNG, JPG, WebP supported</span>
            </button>
            {originalDimensions && (
              <div className="mt-2 text-xs text-slate-500 text-center">
                Original Size: {originalDimensions.width} × {originalDimensions.height} px
              </div>
            )}
          </div>

          {/* Social Media Preset Select */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Choose Platform Target
            </label>
            <div className="max-h-60 overflow-y-auto space-y-1.5 pr-1 border border-slate-100 dark:border-slate-800 rounded-2xl p-2">
              {PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => setSelectedPreset(preset)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between transition-colors ${
                    selectedPreset.id === preset.id
                      ? 'bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 font-bold border border-rose-200 dark:border-rose-800'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <div>
                    <span className="font-semibold">{preset.platform}: </span>
                    <span>{preset.name}</span>
                  </div>
                  <span className="font-mono text-[11px] text-slate-400">
                    {preset.width}×{preset.height}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Fit Mode Options */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Scaling Behavior
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setFitMode('cover')}
                className={`py-2.5 rounded-xl text-xs font-semibold border transition-all ${
                  fitMode === 'cover'
                    ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 ring-2 ring-rose-500/20'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                Cover (Fill & Crop)
              </button>
              <button
                type="button"
                onClick={() => setFitMode('contain')}
                className={`py-2.5 rounded-xl text-xs font-semibold border transition-all ${
                  fitMode === 'contain'
                    ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 ring-2 ring-rose-500/20'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                Contain (Fit Entire)
              </button>
            </div>
          </div>

          {fitMode === 'contain' && (
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
                Background Margin Color
              </label>
              <div className="flex items-center space-x-2">
                <input
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="w-9 h-9 rounded-lg border border-slate-300 dark:border-slate-700 cursor-pointer p-0.5 bg-transparent"
                />
                <input
                  type="text"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="w-24 px-2 py-1.5 text-xs font-mono border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800"
                />
              </div>
            </div>
          )}
        </div>

        {/* Live Preview & Download */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-subtle flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <span className="text-xs font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider">
                  Target Canvas
                </span>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                  {selectedPreset.platform} – {selectedPreset.name}
                </h3>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold text-slate-900 dark:text-slate-100 font-mono">
                  {selectedPreset.width} × {selectedPreset.height} px
                </span>
                <span className="text-[11px] text-slate-400 block">
                  Aspect {selectedPreset.aspect}
                </span>
              </div>
            </div>

            {/* Canvas Display Viewport */}
            <div className="mt-6 flex items-center justify-center min-h-[320px] max-h-[460px] bg-slate-100 dark:bg-slate-950 rounded-2xl p-4 overflow-hidden border border-slate-200 dark:border-slate-800 relative">
              {imageSrc ? (
                <canvas
                  ref={canvasRef}
                  className="max-h-[400px] max-w-full object-contain shadow-md rounded-lg"
                />
              ) : (
                <div className="text-center p-8 text-slate-400">
                  <Upload className="w-10 h-10 mx-auto mb-2 text-slate-300 dark:text-slate-700" />
                  <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">No Image Uploaded</p>
                  <p className="text-xs text-slate-400 mt-1">Select an image on the left to preview the resizer</p>
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <span className="text-xs text-slate-500">
              Zero compression loss · Ready for export
            </span>
            <button
              onClick={handleDownload}
              disabled={!imageSrc || isProcessing}
              className="px-6 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-40 text-white font-bold text-xs sm:text-sm flex items-center space-x-2 shadow-md shadow-rose-500/20 transition-all"
            >
              <Download className="w-4 h-4" />
              <span>{isProcessing ? 'Generating...' : 'Download High-Res'}</span>
            </button>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
};

import React, { useRef, useState } from 'react';
import { Upload, X, FileCheck2 } from 'lucide-react';
import { InlineAlert } from './Feedback';

interface FileUploaderProps {
  accept: string;
  maxSizeMB?: number;
  selectedFile: File | null;
  onFileSelect: (file: File) => void;
  onClear?: () => void;
  helperText?: string;
}

export const FileUploader: React.FC<FileUploaderProps> = ({
  accept,
  maxSizeMB = 25,
  selectedFile,
  onFileSelect,
  onClear,
  helperText = 'Processed locally in your browser. Zero server uploads.'
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateAndEmit = (file: File) => {
    setError(null);
    if (accept.startsWith('image/') && !file.type.startsWith('image/')) {
      setError('Unsupported file format. Please select a valid JPG, PNG, WebP, or GIF image.');
      return;
    }
    const maxBytes = maxSizeMB * 1024 * 1024;
    if (file.size > maxBytes) {
      setError(`File exceeds ${maxSizeMB} MB limit (${(file.size / (1024 * 1024)).toFixed(1)} MB). Please choose a smaller file.`);
      return;
    }
    if (file.size === 0) {
      setError('The selected file appears to be empty (0 bytes).');
      return;
    }
    onFileSelect(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) validateAndEmit(file);
  };

  const formatSize = (bytes: number) =>
    bytes >= 1024 * 1024 ? `${(bytes / (1024 * 1024)).toFixed(2)} MB` : `${(bytes / 1024).toFixed(1)} KB`;

  return (
    <div className="space-y-3">
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) validateAndEmit(f);
          e.target.value = '';
        }}
        className="hidden"
      />

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`rounded-xl border-2 border-dashed p-6 text-center transition-colors motion-standard ${
          isDragging
            ? 'border-[#347568] bg-[#347568]/10'
            : 'border-[#E9E7DF] dark:border-[#273541] hover:border-[#347568] bg-[#F7F6F2]/50 dark:bg-[#121A21]/50'
        }`}
      >
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="w-full flex flex-col items-center justify-center space-y-2 focus:outline-none min-h-[44px]"
        >
          <Upload className="w-6 h-6 text-[#347568]" />
          <span className="text-sm font-semibold text-[#172B3A] dark:text-[#F2F4F7]">
            {selectedFile ? 'Replace File' : 'Click to upload or drag & drop'}
          </span>
          <span className="text-xs text-[#52616B] dark:text-[#94A3B8]">
            {helperText} (Max {maxSizeMB} MB)
          </span>
        </button>
      </div>

      {selectedFile && (
        <div className="flex items-center justify-between px-3.5 py-2.5 rounded-[10px] bg-[#F7F6F2] dark:bg-[#121A21] border border-[#E9E7DF] dark:border-[#273541] text-xs">
          <div className="flex items-center space-x-2 min-w-0">
            <FileCheck2 className="w-4 h-4 text-[#34704F] shrink-0" />
            <span className="font-semibold text-[#172B3A] dark:text-[#F2F4F7] truncate">
              {selectedFile.name}
            </span>
            <span className="text-[#52616B] tabular-nums shrink-0">
              ({formatSize(selectedFile.size)})
            </span>
          </div>
          {onClear && (
            <button
              type="button"
              onClick={onClear}
              aria-label="Remove selected file"
              className="p-1.5 rounded text-[#52616B] hover:text-[#A53D3D] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      )}

      {error && (
        <InlineAlert
          type="error"
          message={error}
          onRetry={() => inputRef.current?.click()}
        />
      )}
    </div>
  );
};

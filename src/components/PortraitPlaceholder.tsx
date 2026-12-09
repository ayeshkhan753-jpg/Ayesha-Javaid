import { Camera, RotateCcw, Upload } from 'lucide-react';
import { useRef, type ChangeEvent } from 'react';

interface PortraitPlaceholderProps {
  previewUrl: string | null;
  onUploadPreview: (url: string | null) => void;
  variant: 'dark' | 'light';
  caption: string;
  aspectClass?: string;
}

export function PortraitPlaceholder({
  previewUrl,
  onUploadPreview,
  variant,
  caption,
  aspectClass = 'aspect-[3/4]',
}: PortraitPlaceholderProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUploadPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const isDark = variant === 'dark';

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden rounded-sm border ${aspectClass} w-full ${
        isDark
          ? 'border-white/15 bg-[#151518] text-white'
          : 'border-[#0B0B0D]/15 bg-white text-[#0B0B0D]'
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="sr-only"
        aria-label="Preview local portrait photograph"
      />

      {previewUrl ? (
        <>
          <img
            src={previewUrl}
            alt="Ayesha Javaid professional portrait"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-black/85 via-black/50 to-transparent p-4 text-white">
            <span className="text-xs font-medium tracking-wide text-[#E6E6E8]">
              Local Portrait Preview
            </span>
            <button
              type="button"
              onClick={() => onUploadPreview(null)}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-sm bg-[#0B0B0D]/80 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#D92332]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Restore Placeholder</span>
            </button>
          </div>
        </>
      ) : (
        <div className="relative flex h-full w-full flex-col justify-between p-6 sm:p-8">
          {/* Editorial Viewfinder Corner Marks */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-4 h-4 w-4 border-t-2 border-l-2 border-[#D92332]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 right-4 h-4 w-4 border-t-2 border-r-2 border-[#D92332]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-4 h-4 w-4 border-b-2 border-l-2 border-[#D92332]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 right-4 h-4 w-4 border-b-2 border-r-2 border-[#D92332]"
          />

          {/* Top Placeholder Label */}
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-mono font-medium text-[#D92332]">
              IMAGE PLACEHOLDER
            </span>
            <span className={isDark ? 'text-[#A6A6AA]' : 'text-[#52525B]'}>
              3:4 Portrait
            </span>
          </div>

          {/* Minimal Editorial Portrait Frame Illustration */}
          <div className="my-auto flex flex-col items-center py-6 text-center">
            <div
              className={`mb-5 flex h-24 w-24 items-center justify-center rounded-full border ${
                isDark
                  ? 'border-white/15 bg-[#0B0B0D]'
                  : 'border-[#0B0B0D]/15 bg-[#E6E6E8]'
              }`}
            >
              <Camera
                className={`h-9 w-9 ${isDark ? 'text-[#E6E6E8]' : 'text-[#0B0B0D]'}`}
                strokeWidth={1.5}
              />
            </div>
            <p className="font-display text-lg font-semibold tracking-tight">
              Professional Photograph Placeholder
            </p>
            <p
              className={`mt-2 max-w-[26ch] text-xs leading-relaxed ${
                isDark ? 'text-[#A6A6AA]' : 'text-[#52525B]'
              }`}
            >
              {caption}
            </p>
          </div>

          {/* Bottom Interactive Local Preview Action */}
          <div
            className={`flex flex-wrap items-center justify-between gap-3 border-t pt-4 ${
              isDark ? 'border-white/10' : 'border-[#0B0B0D]/10'
            }`}
          >
            <span
              className={`text-xs ${isDark ? 'text-[#A6A6AA]' : 'text-[#52525B]'}`}
            >
              Ayesha Javaid · Portrait Slot
            </span>
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className={`inline-flex min-h-9 items-center gap-1.5 rounded-sm px-3 py-1.5 text-xs font-semibold transition-colors ${
                isDark
                  ? 'bg-[#E6E6E8] text-[#0B0B0D] hover:bg-[#D92332] hover:text-white'
                  : 'bg-[#0B0B0D] text-white hover:bg-[#D92332]'
              }`}
            >
              <Upload className="h-3.5 w-3.5" />
              <span>Preview Photo</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

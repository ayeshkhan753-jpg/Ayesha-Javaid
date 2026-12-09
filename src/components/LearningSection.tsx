import { Award, RotateCcw, Upload } from 'lucide-react';
import { useRef, useState, type ChangeEvent } from 'react';
import { LEARNING_CARDS } from '../data/portfolioData';

export function LearningSection() {
  const [certPreviews, setCertPreviews] = useState<Record<string, string>>({});
  const fileInputsRef = useRef<Record<string, HTMLInputElement | null>>({});

  const handleCertUpload = (id: string, e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCertPreviews((prev) => ({ ...prev, [id]: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <section
      id="learning"
      className="bg-[#E6E6E8] py-16 text-[#0B0B0D] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#0B0B0D]/15 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wider text-[#D92332]">
              07 · LEARNING &amp; CERTIFICATES
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold leading-tight tracking-tight text-[#0B0B0D] sm:text-4xl">
              Learning Today.{' '}
              <span className="text-[#D92332]">Building Tomorrow.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#3F3F46] sm:text-base">
            Continuous learning across AI, prompt engineering, web development, and
            WordPress. Official certificate scans can be placed directly into the slots
            below.
          </p>
        </div>

        {/* 6 Certificate & Learning Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {LEARNING_CARDS.map((card, idx) => {
            const previewUrl = certPreviews[card.id];
            return (
              <article
                key={card.id}
                className="flex flex-col justify-between rounded-sm border border-[#0B0B0D]/10 bg-white p-6"
              >
                <div>
                  <input
                    ref={(el) => {
                      fileInputsRef.current[card.id] = el;
                    }}
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleCertUpload(card.id, e)}
                    className="sr-only"
                    aria-label={`Upload certificate preview for ${card.area}`}
                  />

                  {/* Certificate Image Placeholder Frame */}
                  <div className="relative overflow-hidden rounded-sm border border-[#0B0B0D]/10 bg-[#E6E6E8]/70">
                    {previewUrl ? (
                      <div className="relative aspect-[4/3] w-full">
                        <img
                          src={previewUrl}
                          alt={`${card.area} certificate preview`}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setCertPreviews((prev) => {
                              const next = { ...prev };
                              delete next[card.id];
                              return next;
                            })
                          }
                          className="absolute right-2 bottom-2 inline-flex min-h-8 items-center gap-1 rounded-sm bg-[#0B0B0D]/85 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-[#D92332]"
                        >
                          <RotateCcw className="h-3 w-3" />
                          <span>Reset</span>
                        </button>
                      </div>
                    ) : (
                      <div className="flex aspect-[4/3] flex-col items-center justify-center p-5 text-center">
                        <Award
                          className="h-8 w-8 text-[#D92332]"
                          strokeWidth={1.6}
                        />
                        <p className="font-mono mt-3 text-[11px] font-medium tracking-wider text-[#D92332]">
                          {card.placeholderLabel.toUpperCase()}
                        </p>
                        <p className="mt-1 max-w-[24ch] text-xs text-[#52525B]">
                          {card.notes}
                        </p>
                        <button
                          type="button"
                          onClick={() => fileInputsRef.current[card.id]?.click()}
                          className="mt-4 inline-flex min-h-9 items-center gap-1.5 rounded-sm border border-[#0B0B0D]/20 bg-white px-3 py-1.5 text-xs font-semibold text-[#0B0B0D] transition-colors hover:border-[#D92332] hover:bg-[#D92332] hover:text-white"
                        >
                          <Upload className="h-3.5 w-3.5" />
                          <span>Preview Certificate</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Learning Area Metadata */}
                  <div className="mt-5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-medium tabular-nums text-[#D92332]">
                        0{idx + 1}
                      </span>
                      <span className="text-[#52525B]">Continuous Learning</span>
                    </div>
                    <h3 className="font-display mt-2 text-lg font-bold tracking-tight text-[#0B0B0D]">
                      {card.area}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#3F3F46]">
                      {card.focus}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useState } from 'react';
import { TESTIMONIAL_PLACEHOLDERS } from '../data/portfolioData';

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = TESTIMONIAL_PLACEHOLDERS.length;
  const current = TESTIMONIAL_PLACEHOLDERS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  return (
    <section className="bg-[#151518] py-16 text-white sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Carousel Controls */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-medium tracking-wider text-[#D92332]">
              08 · TESTIMONIALS
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              Words That <span className="text-[#D92332]">Build Trust.</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs tabular-nums text-[#A6A6AA]">
              0{activeIndex + 1} / 0{total}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial placeholder"
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/15 bg-[#0B0B0D] text-white transition-colors hover:border-[#D92332] hover:bg-[#D92332]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial placeholder"
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/15 bg-[#0B0B0D] text-white transition-colors hover:border-[#D92332] hover:bg-[#D92332]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Light Grey Placeholder Carousel Card */}
        <div className="mt-10 rounded-sm bg-[#E6E6E8] p-7 text-[#0B0B0D] sm:p-10 lg:p-12">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0B0B0D]/15 pb-5">
            <div className="flex items-center gap-3">
              <Quote className="h-6 w-6 text-[#D92332]" />
              <span className="font-mono text-xs font-semibold tracking-wider text-[#D92332]">
                {current.slotLabel.toUpperCase()}
              </span>
            </div>
            <span className="text-xs font-medium text-[#3F3F46]">
              {current.status}
            </span>
          </div>

          <blockquote className="font-display mt-7 text-xl font-medium leading-relaxed text-[#0B0B0D] sm:text-2xl">
            &ldquo;{current.guidance}&rdquo;
          </blockquote>

          <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#0B0B0D]/15 pt-6 text-sm sm:grid-cols-3">
            <div>
              <p className="text-xs font-medium text-[#52525B]">CLIENT / PARTNER</p>
              <p className="mt-1 font-semibold text-[#0B0B0D]">
                {current.placeholderFields.clientName}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#52525B]">ROLE &amp; ORGANIZATION</p>
              <p className="mt-1 font-medium text-[#27272A]">
                {current.placeholderFields.roleAndCompany}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#52525B]">ENGAGEMENT TYPE</p>
              <p className="mt-1 font-medium text-[#D92332]">
                {current.placeholderFields.projectContext}
              </p>
            </div>
          </div>
        </div>

        {/* Carousel Slide Selector Dots */}
        <div className="mt-6 flex items-center justify-center gap-2.5">
          {TESTIMONIAL_PLACEHOLDERS.map((item, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View ${item.slotLabel}`}
                className={`h-2.5 rounded-sm transition-all duration-200 ${
                  isCurrent
                    ? 'w-8 bg-[#D92332]'
                    : 'w-2.5 bg-white/25 hover:bg-white/50'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

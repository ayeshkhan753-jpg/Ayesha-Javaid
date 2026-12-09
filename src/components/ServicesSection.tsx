import { ArrowRight, Check, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SERVICES, type ServiceItem } from '../data/portfolioData';

interface ServicesSectionProps {
  onDiscussService: (serviceTitle: string) => void;
}

export function ServicesSection({ onDiscussService }: ServicesSectionProps) {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    if (!activeService) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveService(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeService]);

  return (
    <section
      id="services"
      className="bg-[#0B0B0D] py-16 text-white sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wider text-[#D92332]">
              04 · PROFESSIONAL SERVICES
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              Practical Digital Solutions{' '}
              <span className="text-[#D92332]">Built for Clarity.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A6A6AA] sm:text-base">
            From responsive websites and WordPress builds to structured prompt
            engineering and AI-assisted digital workflows.
          </p>
        </div>

        {/* 7 Service Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between rounded-sm bg-[#E6E6E8] p-6 text-[#0B0B0D] transition-transform duration-200 hover:-translate-y-1 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#0B0B0D]/15 pb-4">
                  <span className="font-mono text-sm font-semibold tabular-nums text-[#D92332]">
                    {service.number}
                  </span>
                  <span className="text-xs font-medium text-[#52525B]">
                    Service Scope
                  </span>
                </div>

                <h3 className="font-display mt-5 text-xl font-bold tracking-tight text-[#0B0B0D]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#27272A]">
                  {service.shortDescription}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#0B0B0D]/10 pt-5">
                <button
                  type="button"
                  onClick={() => setActiveService(service)}
                  className="inline-flex min-h-10 items-center justify-center rounded-sm border border-[#0B0B0D]/25 bg-white px-4 py-2 text-xs font-semibold text-[#0B0B0D] transition-colors duration-150 hover:border-[#0B0B0D] hover:bg-[#0B0B0D] hover:text-white"
                >
                  Learn More
                </button>
                <button
                  type="button"
                  onClick={() => onDiscussService(service.title)}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-sm bg-[#D92332] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#B81C29]"
                >
                  <span>Discuss Project</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Service Scope Detail Modal */}
      {activeService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setActiveService(null)}
        >
          <div
            className="w-full max-w-xl rounded-sm border border-white/15 bg-[#151518] p-6 text-white shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <p className="font-mono text-xs font-medium text-[#D92332]">
                  SERVICE {activeService.number}
                </p>
                <h3
                  id="service-modal-title"
                  className="font-display mt-1 text-2xl font-bold text-white"
                >
                  {activeService.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveService(null)}
                aria-label="Close service details"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 bg-[#0B0B0D] text-white transition-colors hover:border-[#D92332] hover:text-[#D92332]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#E6E6E8] sm:text-base">
              {activeService.detailedScope}
            </p>

            <div className="mt-6">
              <p className="text-xs font-semibold tracking-wide text-[#A6A6AA]">
                KEY DELIVERABLES
              </p>
              <ul className="mt-3 space-y-2.5">
                {activeService.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-white">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D92332]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-sm bg-[#0B0B0D] p-4 text-sm text-[#A6A6AA]">
              <span className="font-semibold text-white">Best suited for: </span>
              {activeService.idealFor}
            </div>

            <div className="mt-7 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveService(null)}
                className="min-h-11 rounded-sm border border-white/20 px-5 py-2.5 text-sm font-medium text-[#E6E6E8] transition-colors hover:border-white"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const title = activeService.title;
                  setActiveService(null);
                  onDiscussService(title);
                }}
                className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#D92332] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B81C29]"
              >
                <span>Discuss Project</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

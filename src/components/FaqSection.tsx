import { Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { FAQ_ITEMS } from '../data/portfolioData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="bg-[#E6E6E8] py-16 text-[#0B0B0D] sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Summary */}
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-medium tracking-wider text-[#D92332]">
              09 · FAQ
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold leading-tight tracking-tight text-[#0B0B0D] sm:text-4xl">
              Frequently Asked{' '}
              <span className="text-[#D92332]">Questions.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#3F3F46] sm:text-base">
              Clear answers on services, WordPress customization, AI integrations, and
              remote international availability.
            </p>
          </div>

          {/* Right Accordion List */}
          <div className="divide-y divide-[#0B0B0D]/15 border-y border-[#0B0B0D]/15 lg:col-span-8">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="py-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`panel-${item.id}`}
                    onClick={() => toggleItem(item.id)}
                    className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left transition-colors"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-xs font-semibold tabular-nums text-[#D92332]">
                        0{idx + 1}
                      </span>
                      <span
                        className={`font-display text-base font-bold sm:text-lg ${
                          isOpen ? 'text-[#D92332]' : 'text-[#0B0B0D]'
                        }`}
                      >
                        {item.question}
                      </span>
                    </span>

                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border transition-colors ${
                        isOpen
                          ? 'border-[#D92332] bg-[#D92332] text-white'
                          : 'border-[#0B0B0D]/20 bg-white text-[#0B0B0D]'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      id={`panel-${item.id}`}
                      className="pb-5 pl-8 pr-4 text-sm leading-relaxed text-[#27272A] sm:text-base"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

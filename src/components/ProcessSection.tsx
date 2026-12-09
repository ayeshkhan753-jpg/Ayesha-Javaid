import { PROCESS_STEPS } from '../data/portfolioData';

export function ProcessSection() {
  return (
    <section className="bg-[#0B0B0D] py-16 text-white sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-wider text-[#D92332]">
            06 · MY WORKING PROCESS
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
            From Ideas to <span className="text-[#D92332]">Implementation.</span>
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#A6A6AA]">
            A clear, collaborative four-step workflow designed to take projects from
            initial conversation to polished launch.
          </p>
        </div>

        {/* 4-Step Timeline with Connecting Hairlines */}
        <div className="relative mt-14">
          {/* Desktop Horizontal Connecting Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-7 right-8 left-8 hidden h-[1px] bg-white/15 lg:block"
          />

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="relative flex flex-col rounded-sm border border-white/10 bg-[#151518] p-6 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 min-w-11 items-center justify-center rounded-sm bg-[#0B0B0D] px-3 font-mono text-base font-bold tabular-nums text-[#D92332] ring-1 ring-white/10">
                    {step.number}
                  </span>
                  <span className="h-[1px] flex-1 bg-white/10 ml-4 lg:hidden" />
                </div>

                <h3 className="font-display mt-6 text-xl font-bold tracking-tight text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A6A6AA]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
